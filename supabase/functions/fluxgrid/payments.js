import {PublicKey,Keypair,Transaction,TransactionInstruction,Connection} from 'npm:@solana/web3.js@1.98.4'
import {TOKEN_PROGRAM_ID,getAssociatedTokenAddressSync as ata,createTransferCheckedInstruction as transfer} from 'npm:@solana/spl-token@0.4.14'
import bs58 from 'npm:bs58@6.0.0'
import {Buffer} from 'node:buffer'
import {treasury,check,publicOrder,finalizedTransfer,uuid,validAddress} from './rules.js'
const mint=new PublicKey(treasury.mint),vault=new PublicKey(treasury.treasuryWallet)
const memo=new PublicKey('MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr')
export function settings(env){
  const mode=env('PAYMENTS_MODE'),test=mode==='test-mainnet'
  if((!test&&mode!=='mainnet')||!env('HELIUS_API_KEY'))return null
  const testSig=env('PAYOUT_TEST_DEPOSIT')||''
  // A leftover test selector must never open public payouts.
  if(test!==Boolean(testSig))return null
  try{
    if(test&&bs58.decode(testSig).length!==64)return null
    const [min,max,budget]=test?[1000,1000,1000]:
      ['MIN_WITHDRAW_CR','MAX_WITHDRAW_CR','DAILY_PAYOUT_CR'].map(k=>Number(env(k)))
    if(![min,max,budget].every(Number.isSafeInteger)||min<1||min>max||max>1e9||max>budget)return null
    const json=env('PAYOUT_KEYPAIR_JSON')
    if(json&&env('PAYOUT_SECRET_BASE58'))return null
    const bytes=json?JSON.parse(json):Array.from(bs58.decode(env('PAYOUT_SECRET_BASE58')))
    if(!Array.isArray(bytes)||bytes.length!==64||!bytes.every(n=>Number.isInteger(n)&&n>=0&&n<=255))return null
    const signer=Keypair.fromSecretKey(Uint8Array.from(bytes))
    if(signer.publicKey.toString()!==env('PAYOUT_ADDRESS'))return null
    if(signer.publicKey.equals(vault)&&env('ALLOW_TREASURY_PAYOUTS')!=='true')return null
    return {min,max,budget,signer,testSig}
  }catch{return null}
}
async function network(rpc,opts){
  const from=opts.signer.publicKey
  const [genesis,accounts]=await Promise.all([rpc.getGenesisHash(),rpc.getMultipleAccountsInfo([mint,ata(mint,vault),ata(mint,from),from])])
  check(genesis==='5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d')
  check(accounts[0]?.owner.equals(TOKEN_PROGRAM_ID)&&accounts[0].data[44]===8&&accounts[0].data[45]===1)
  for(const [i,key] of [[1,vault],[2,from]]){
    const a=accounts[i]
    check(a?.owner.equals(TOKEN_PROGRAM_ID)&&a.data[108]===1&&new PublicKey(a.data.slice(32,64)).equals(key)&&new PublicKey(a.data.slice(0,32)).equals(mint))
  }
  check(accounts[3]?.lamports>=10000&&accounts[2].data.readBigUInt64LE(64)>=BigInt(opts.max)*100000n)
}
export function makeTransfer(row,from,blockhash){
  const wallet=new PublicKey(row.wallet)
  check(row.units===String(BigInt(row.credits)*100000n)&&row.credits>0&&PublicKey.isOnCurve(wallet)&&!wallet.equals(vault))
  check(row.kind==='withdraw'&&!from.equals(wallet))
  return new Transaction({feePayer:from,recentBlockhash:blockhash}).add(
    transfer(ata(mint,from),mint,ata(mint,wallet),from,BigInt(row.units),8),
    new TransactionInstruction({keys:[],programId:memo,data:Buffer.from(publicOrder(row).memo)}))
}
export async function payments({env,db,uid,config,post,input,op,reply}){
  let opts=settings(env)
  let trial=null
  if(opts?.testSig){
    // The signature selects an existing receipt. Auth and wallet proof are still mandatory.
    const {data}=await db.from('flux_payments').select('id,wallet').eq('uid',uid)
      .eq('kind','deposit').eq('status','credited').eq('signature',opts.testSig).maybeSingle().throwOnError()
    if(!data||!uuid(data.id)||!validAddress(data.wallet))opts=null
    else trial=data
  }
  const rpc=opts?new Connection('https://mainnet.helius-rpc.com/?api-key='+encodeURIComponent(config.HELIUS_API_KEY),{commitment:'confirmed',disableRetryOnRateLimit:true}):null
  const table=()=>db.from('flux_payments')
  const read=async id=>(await table().select('*').eq('uid',uid).eq('id',id).maybeSingle().throwOnError()).data
  if(!post){
    if(op==='history'){
      const {data}=await table().select('*').eq('uid',uid).order('created',{ascending:false}).limit(100).throwOnError()
      return reply(data.map(publicOrder))
    }
    if(op!=='status')return reply({},404)
    const {data:balances}=await db.rpc('flux_balances',{p_uid:uid}).throwOnError()
    let enabled=false
    if(trial){
      const {data}=await table().select('id').eq('uid',uid).eq('request_id',trial.id).maybeSingle().throwOnError()
      if(data)opts=null
    }
    if(opts)try{
      await table().select('payout_sig').limit(0).throwOnError()
      await network(rpc,opts)
      enabled=true
    }catch{}
    return reply({enabled,balances,min:opts?.min,max:opts?.max,mint:treasury.mint,treasury:treasury.treasuryWallet,creditsPerToken:1000})
  }
  if(!opts)return reply({},403)
  const {id,wallet,key,credits,signature,expires,proof}=input
  async function finish(row,sig){
    if(!await finalizedTransfer(config,row,sig))return null
    const {data}=await table().update({status:row.kind==='deposit'?'credited':'paid',signature:sig,updated:Math.floor(Date.now()/1000)})
      .eq('uid',uid).eq('id',row.id).eq('status',row.status).select('*').maybeSingle().throwOnError()
    return data||await read(row.id)
  }
  async function broadcast(row){
    const done=await finish(row,row.payout_sig)
    if(done)return done
    const wire=Buffer.from(row.payout_wire,'base64'),tx=Transaction.from(wire)
    check(tx.verifySignatures()&&bs58.encode(tx.signature)===row.payout_sig&&opts.signer.publicKey.toString()===row.payout_from)
    check(tx.serializeMessage().equals(makeTransfer(row,opts.signer.publicKey,tx.recentBlockhash).serializeMessage()))
    // Never sign a new blockhash for an ambiguous transfer.
    if((await rpc.isBlockhashValid(tx.recentBlockhash)).value){
      await rpc.sendRawTransaction(wire,{skipPreflight:false,maxRetries:3})
    }
    return row
  }
  async function settle(row){
    check(row.kind==='withdraw')
    if(trial)check(row.wallet===trial.wallet&&row.request_id===trial.id&&row.credits===1000)
    if(row.status==='reserved'){
      check(row.credits>=opts.min&&row.credits<=opts.max)
      await network(rpc,opts)
      const from=opts.signer.publicKey
      const tx=makeTransfer(row,from,(await rpc.getLatestBlockhash()).blockhash)
      tx.sign(opts.signer)
      const wire=tx.serialize()
      check(!(await rpc.simulateTransaction(Transaction.from(wire))).value.err)
      const {data}=await db.rpc('flux_stage',{p_uid:uid,p_id:row.id,p_wallet:row.wallet,p_credits:row.credits,
        p_wire:wire.toString('base64'),p_sig:bs58.encode(tx.signature),p_from:from.toString(),p_budget:opts.budget}).throwOnError()
      row=await read(row.id)
      if(data&&row.status==='processing'){
        globalThis.EdgeRuntime?.waitUntil((async()=>{
          for(let i=0;i<8;i++){
            await new Promise(resolve=>setTimeout(resolve,4500))
            try{if(await finish(row,row.payout_sig))break}catch{}
          }
        })())
      }
    }
    if(row.status==='processing')row=await broadcast(row)
    return reply(publicOrder(row))
  }
  if(op==='withdraw'){
    if(trial&&(wallet!==trial.wallet||credits!==1000))return reply({},403)
    check(validAddress(wallet)&&wallet!==treasury.treasuryWallet&&wallet!==opts.signer.publicKey.toString()&&PublicKey.isOnCurve(new PublicKey(wallet)))
    check(uuid(key)&&Number.isSafeInteger(credits)&&credits>=opts.min&&credits<=opts.max)
    {
      check(Number.isSafeInteger(expires)&&expires>Date.now()&&expires<=Date.now()+300000&&typeof proof==='string')
      const message=['FluxGrid withdrawal on Solana mainnet',credits+' paid CR to '+wallet,'Account '+uid,'Order '+key,'Expires '+expires].join('\n')
      const pub=await crypto.subtle.importKey('raw',bs58.decode(wallet),{name:'Ed25519'},false,['verify'])
      check(await crypto.subtle.verify('Ed25519',pub,bs58.decode(proof),new TextEncoder().encode(message)))
    }
    // The unique (uid,request_id) constraint makes concurrent or repeated
    // test requests resolve to the same reservation, even with new client keys.
    const {data,error}=await db.rpc('flux_order',{p_uid:uid,p_wallet:wallet,p_key:trial?.id??key,p_kind:op,p_credits:credits}).single()
    if(error)return reply({},error.code==='P0001'?409:503)
    return settle(data)
  }
  check(uuid(id))
  const row=await read(id)
  if(!row)return reply({},404)
  if(trial&&(row.request_id!==trial.id||row.wallet!==trial.wallet||row.kind!=='withdraw'))return reply({},403)
  if(op==='settle')return settle(row)
  if(op==='cancel'&&row.status==='reserved'){
    const {data}=await table().update({status:'cancelled'}).eq('uid',uid).eq('id',id).eq('status','reserved').select('*').single().throwOnError()
    return reply(publicOrder(data))
  }
  if(op!=='confirm'||row.kind!=='deposit')return reply({},403)
  check(typeof signature==='string'&&/^[1-9A-HJ-NP-Za-km-z]{64,88}$/.test(signature))
  if(row.signature===signature)return reply(publicOrder(row))
  check(row.status==='open')
  const done=await finish(row,signature)
  return done?reply(publicOrder(done)):reply({},202)
}
