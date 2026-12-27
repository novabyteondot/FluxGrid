import {createClient} from 'npm:@supabase/supabase-js@2.121.0'
import bs58 from 'npm:bs58@6.0.0'
const mint='9F4hLLngEAhepsH2HLTH6kBYmmq6dzm4GXRrcpME3uam'
const treasury='6KTSpvxGR2xvje3BG42QvmFjg2XLnFneCCSyVXhSKvys'
const spl='TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'
const origin='https://novabyteondot.github.io'
import {env} from '../_shared/release.ts'
function requireValid(value:unknown):asserts value{if(!value)throw new RangeError()}
export function parseSignature(input:string){
  requireValid(typeof input==='string'&&input.length<=300)
  let sig=input.trim()
  if(sig.startsWith('https://')){
    const url=new URL(sig)
    requireValid(url.origin==='https://solscan.io'&&!url.username&&!url.password&&!url.hash)
    requireValid(url.searchParams.getAll('cluster').every(c=>c==='mainnet-beta'||c==='mainnet'))
    sig=url.pathname.match(/^\/tx\/([1-9A-HJ-NP-Za-km-z]+)\/?$/)?.[1]||''
  }
  requireValid(/^[1-9A-HJ-NP-Za-km-z]{64,88}$/.test(sig)&&bs58.decode(sig).length===64)
  return sig
}
export function verify(tx:any,sig:string,wallet:string,start:number){
  const {meta,transaction,blockTime}=tx
  requireValid(meta?.err===null&&transaction.signatures[0]===sig&&Number.isSafeInteger(blockTime)&&blockTime>=start)
  const msg=transaction.message
  requireValid(wallet!==treasury&&msg.accountKeys.some((k:any)=>k.signer===true&&k.pubkey===wallet))
  const transfers=msg.instructions.filter((ix:any)=>ix.programId===spl&&['transfer','transferChecked'].includes(ix.parsed?.type))
  requireValid(transfers.length===1)
  const ix=transfers[0],info=ix.parsed.info
  // Some wallets repeat the owner as a signer, so jsonParsed reports a
  // multisigAuthority even though the same owner signed the transaction.
  const direct=info.authority===wallet&&info.multisigAuthority===undefined&&info.signers===undefined
  const repeatedOwner=ix.parsed.type==='transferChecked'&&info.authority===undefined&&
    info.multisigAuthority===wallet&&Array.isArray(info.signers)&&
    info.signers.length===1&&info.signers[0]===wallet
  requireValid((direct||repeatedOwner)&&info.source!==info.destination)
  if(ix.parsed.type==='transferChecked')requireValid(info.mint===mint&&info.tokenAmount.decimals===8)
  const amount=BigInt(info.tokenAmount?.amount??info.amount)
  requireValid(amount>=100000000n)
  function delta(key:string,owner:string){
    const index=msg.accountKeys.findIndex((k:any)=>k.pubkey===key&&k.writable===true)
    requireValid(index>=0)
    function read(list:any[]){
      const b=list.find(r=>r.accountIndex===index)
      requireValid(b?.programId===spl&&b.owner===owner&&b.mint===mint&&b.uiTokenAmount.decimals===8)
      return BigInt(b.uiTokenAmount.amount)
    }
    return read(meta.postTokenBalances)-read(meta.preTokenBalances)
  }
  requireValid(delta(info.source,wallet)===-amount&&delta(info.destination,treasury)===amount)
  // The existing paid ledger denominates whole credits. Preserve any remainder in the receipt.
  const credits=amount/100000n
  requireValid(credits<=1000000000n)
  return {credits:Number(credits),remainder:String(amount%100000n)}
}
async function rpc(method:string,params:unknown[]){
  const res=await fetch('https://mainnet.helius-rpc.com/?api-key='+encodeURIComponent(env('HELIUS_API_KEY')),{
    method:'POST',headers:{'Content-Type':'application/json'},redirect:'error',signal:AbortSignal.timeout(10000),
    body:JSON.stringify({id:1,jsonrpc:'2.0',method,params})})
  if(!res.ok)throw Error()
  const data=await res.json()
  if(data.id!==1||data.error||data.jsonrpc!=='2.0')throw Error()
  return data.result
}
export async function handler(req:Request){
  const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization,apikey,content-type,x-client-info','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Cache-Control':'no-store'}
  const reply=(body:unknown,status=200)=>Response.json(body,{headers,status})
  if(req.method==='OPTIONS')return new Response(null,{headers,status:204})
  if(req.headers.get('origin')&&req.headers.get('origin')!==origin)return reply({},403)
  try{
    const jwt=req.headers.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1]
    if(!jwt)return reply({},401)
    const db=createClient(env('SUPABASE_URL'),env('SUPABASE_SERVICE_ROLE_KEY'),{auth:{persistSession:false,autoRefreshToken:false}})
    const {data:{user},error}=await db.auth.getUser(jwt)
    if(error||!user||user.is_anonymous)return reply({},401)
    const start=Number(env('DEPOSIT_START_UNIX'))
    const enabled=env('DEPOSITS_MODE')==='mainnet'&&!!env('HELIUS_API_KEY')&&Number.isSafeInteger(start)&&start>0&&start<=Date.now()/1000
    if(!enabled)return reply({enabled:false},req.method==='GET'?200:403)
    if(await rpc('getGenesisHash',[])!=='5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d')throw Error()
    if(req.method==='GET'){
      await db.from('flux_payments').select('signature').limit(0).throwOnError()
      return reply({enabled,treasury,mint,start})
    }
    if(req.method!=='POST')return reply({},405)
    const raw=await req.text()
    requireValid(raw.length<=1400)
    const {link,wallet,proof,expires}=JSON.parse(raw)
    const signature=parseSignature(link)
    requireValid(typeof wallet==='string'&&/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(wallet)&&bs58.decode(wallet).length===32)
    requireValid(Number.isSafeInteger(expires)&&expires>Date.now()&&expires<=Date.now()+300000&&typeof proof==='string')
    const message=['FluxGrid deposit on Solana mainnet',link,'Wallet '+wallet,'Account '+user.id,'Expires '+expires].join('\n')
    const pub=await crypto.subtle.importKey('raw',new Uint8Array(bs58.decode(wallet)),{name:'Ed25519'},false,['verify'])
    requireValid(await crypto.subtle.verify('Ed25519',pub,new Uint8Array(atob(proof).split('').map(c=>c.charCodeAt(0))),new TextEncoder().encode(message)))
    const tx=await rpc('getTransaction',[signature,{commitment:'finalized',encoding:'jsonParsed',maxSupportedTransactionVersion:0}])
    if(!tx)return reply({status:'pending'},202)
    const amount=verify(tx,signature,wallet,start)
    // signature has a global UNIQUE constraint. A single insert credits the paid balance.
    const {error:write}=await db.from('flux_payments').insert({uid:user.id,wallet,request_id:crypto.randomUUID(),kind:'deposit',credits:amount.credits,signature,status:'credited'})
    if(write?.code==='23505')return reply({status:'already used'},409)
    if(write)throw Error()
    return reply({status:'credited',...amount})
  }catch(e){
    return e instanceof RangeError||e instanceof SyntaxError||e instanceof TypeError?reply({},400):reply({},503)
  }
}
if(!Deno.env.get('FLUX_UNIT_TEST'))Deno.serve(handler)
