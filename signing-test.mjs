import {Buffer} from 'node:buffer'
import {Keypair,Transaction} from 'npm:@solana/web3.js@1.98.4'
import bs58 from 'npm:bs58@6.0.0'
import {settings,makeTransfer} from './supabase/functions/fluxgrid/payments.js'
import assert from 'node:assert/strict'
const signer=Keypair.generate(),receiver=Keypair.generate()
const config={PAYMENTS_MODE:'mainnet',HELIUS_API_KEY:'mock',MIN_WITHDRAW_CR:'100',MAX_WITHDRAW_CR:'1000',DAILY_PAYOUT_CR:'5000',PAYOUT_ADDRESS:signer.publicKey.toString(),PAYOUT_SECRET_BASE58:bs58.encode(signer.secretKey)}
assert.equal(settings(k=>''),null)
assert.equal(settings(k=>k==='PAYOUT_ADDRESS'?'bad':config[k]),null)
assert(settings(k=>config[k]))
assert(settings(k=>k==='PAYOUT_KEYPAIR_JSON'?JSON.stringify(Array.from(signer.secretKey)):k==='PAYOUT_SECRET_BASE58'?'':config[k]))
const row={wallet:receiver.publicKey.toString(),kind:'withdraw',credits:1000,units:'100000000',id:crypto.randomUUID()}
const hash=Keypair.generate().publicKey.toString()
const tx=makeTransfer(row,signer.publicKey,hash)
tx.sign(signer)
assert(Transaction.from(tx.serialize()).verifySignatures())
assert.equal(tx.instructions.length,2)
assert.equal(tx.instructions[0].data.readBigUInt64LE(1),100000000n)
assert.equal(tx.instructions[1].data.toString(),'FluxGrid/withdraw/'+row.id)
assert.throws(()=>makeTransfer({...row,credits:20},signer.publicKey,hash))
assert.throws(()=>makeTransfer(row,receiver.publicKey,hash))
console.log('PASS Deno signer and transaction')

// Use an ephemeral key as a simulated vault. Never load a real signing key.
const {treasury}=await import('./supabase/functions/fluxgrid/rules.js')
const original=treasury.treasuryWallet
try {
  treasury.treasuryWallet=signer.publicKey.toString()
  const shared=await import('./supabase/functions/fluxgrid/payments.js?shared-test')
  assert.equal(shared.settings(k=>config[k]),null)
  const allowed={...config,ALLOW_TREASURY_PAYOUTS:'true'}
  const opts=shared.settings(k=>allowed[k])
  assert(opts)
  assert.equal(shared.settings(k=>k==='PAYOUT_ADDRESS'?receiver.publicKey.toString():allowed[k]),null)
  const payout=shared.makeTransfer(row,opts.signer.publicKey,hash)
  payout.sign(opts.signer)
  assert(Transaction.from(payout.serialize()).verifySignatures())
  assert.throws(()=>shared.makeTransfer({...row,wallet:treasury.treasuryWallet},opts.signer.publicKey,hash))
  console.log('PASS shared treasury opt-in, matching signer and self-transfer rejection')
} finally { treasury.treasuryWallet=original }

const {payments}=await import('./supabase/functions/fluxgrid/payments.js')
const trialSig=bs58.encode(crypto.getRandomValues(new Uint8Array(64)))
const trialConfig={...config,PAYMENTS_MODE:'test-mainnet',PAYOUT_TEST_DEPOSIT:trialSig}
const env=k=>trialConfig[k]
assert.equal(settings(k=>k==='PAYOUT_TEST_DEPOSIT'?'':env(k)),null)
assert.equal(settings(k=>k==='PAYMENTS_MODE'?'mainnet':env(k)),null)
const trialOpts=settings(env)
assert.deepEqual([trialOpts.min,trialOpts.max,trialOpts.budget],[1000,1000,1000])
const uid=crypto.randomUUID(),receipt={id:crypto.randomUUID(),wallet:row.wallet}
let orders=[]
const db={
  from(name){
    assert.equal(name,'flux_payments')
    const filters={}
    return {select(){return this},eq(k,v){filters[k]=v;return this},maybeSingle(){return this},
      throwOnError(){return {data:filters.uid===uid&&filters.signature===trialSig&&filters.kind==='deposit'&&filters.status==='credited'?receipt:null}}}
  },
  rpc(name,args){
    assert.equal(name,'flux_order')
    orders.push(args.p_key)
    return {single:()=>({data:{...row,status:'paid',request_id:args.p_key}})}
  }
}
async function trialRequest(user,changes={}){
  const key=crypto.randomUUID(),expires=Date.now()+90000
  const message=['FluxGrid withdrawal on Solana mainnet','1000 paid CR to '+row.wallet,'Account '+user,'Order '+key,'Expires '+expires].join('\n')
  const priv=await crypto.subtle.importKey('jwk',{kty:'OKP',crv:'Ed25519',x:Buffer.from(receiver.publicKey.toBytes()).toString('base64url'),d:Buffer.from(receiver.secretKey.slice(0,32)).toString('base64url')},'Ed25519',false,['sign'])
  const proof=bs58.encode(new Uint8Array(await crypto.subtle.sign('Ed25519',priv,new TextEncoder().encode(message))))
  return payments({env,db,uid:user,config,post:true,op:'withdraw',input:{wallet:row.wallet,credits:1000,key,expires,proof,...changes},reply:(v,status)=>status||v.status})
}
assert.equal(await trialRequest(crypto.randomUUID()),403)
assert.equal(await trialRequest(uid,{wallet:config.PAYOUT_ADDRESS}),403)
assert.equal(await trialRequest(uid,{credits:1001}),403)
await assert.rejects(trialRequest(uid,{proof:trialSig}))
assert.equal(orders.length,0)
assert.equal(await trialRequest(uid),'paid')
assert.equal(await trialRequest(uid),'paid')
assert.deepEqual(orders,[receipt.id,receipt.id])
console.log('PASS one-receipt payout scope, wallet proof, amount and stable reservation')
