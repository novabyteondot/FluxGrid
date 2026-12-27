import assert from 'node:assert/strict'
import bs58 from 'npm:bs58@6.0.0'
Deno.env.set('FLUX_UNIT_TEST','1')
const {verify,parseSignature}=await import('./supabase/functions/flux-deposits/index.ts')
const sig=bs58.encode(crypto.getRandomValues(new Uint8Array(64)))
assert.equal(parseSignature('https://solscan.io/tx/'+sig),sig)
assert.equal(parseSignature(sig),sig)
assert.throws(()=>parseSignature('https://solscan.io/tx/'+sig+'?cluster=devnet'))
assert.throws(()=>parseSignature('https://fake.example/tx/'+sig))
const mint='9F4hLLngEAhepsH2HLTH6kBYmmq6dzm4GXRrcpME3uam',treasury='6KTSpvxGR2xvje3BG42QvmFjg2XLnFneCCSyVXhSKvys'
const programId='TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'
function balances(a:number,b:number){return [a,b].map((v,accountIndex)=>({accountIndex,programId,mint,owner:accountIndex?treasury:'alice',uiTokenAmount:{decimals:8,amount:String(v)}}))}
const msg={accountKeys:[{pubkey:'a',writable:true},{pubkey:'b',writable:true},{pubkey:'alice',signer:true}],instructions:[{programId,parsed:{type:'transfer',info:{source:'a',destination:'b',authority:'alice',amount:'100000000'}}}]}
const tx:any={blockTime:100,transaction:{signatures:[sig],message:msg},meta:{err:null,preTokenBalances:balances(100000000,0),postTokenBalances:balances(0,100000000)}}
assert.equal(verify(tx,sig,'alice',90).credits,1000)
assert.throws(()=>verify(tx,sig,'bob',90))
assert.throws(()=>verify(tx,sig,'alice',101))
for(const change of [(x:any)=>x.meta.err='fail',(x:any)=>x.meta.postTokenBalances[1].owner='other',(x:any)=>x.meta.postTokenBalances[1].mint='other',(x:any)=>x.transaction.message.instructions[0].parsed.info.amount='99999999']){
 const copy=structuredClone(tx);change(copy);assert.throws(()=>verify(copy,sig,'alice',90))
}
console.log('Direct deposit checks passed')

// The release follows project settings and defaults to off.
const {env}=await import('./supabase/functions/_shared/release.ts')
for (const mode of ['PAYMENTS_MODE','DEPOSITS_MODE','PAID_GAMEPLAY']){
  Deno.env.delete(mode)
  assert.equal(env(mode),'off')
  const enabled=mode==='PAID_GAMEPLAY'?'on':'mainnet'
  Deno.env.set(mode,enabled)
  assert.equal(env(mode),enabled)
  Deno.env.set(mode,'off')
  assert.equal(env(mode),'off')
}
const outbound=structuredClone(tx)
outbound.transaction.message.accountKeys[2].pubkey=treasury
Object.assign(outbound.transaction.message.instructions[0].parsed.info,{authority:treasury,source:'b',destination:'a'})
outbound.meta.preTokenBalances=balances(0,100000000)
outbound.meta.postTokenBalances=balances(100000000,0)
for(const claimant of [treasury,'alice'])assert.throws(()=>verify(outbound,sig,claimant,90))
console.log('PASS outbound payout cannot credit a deposit')

// SPL transferChecked with a repeated owner in the signer list.
const repeated=structuredClone(tx)
repeated.transaction.message.instructions[0].parsed={
  type:'transferChecked',info:{source:'a',destination:'b',mint,multisigAuthority:'alice',
    signers:['alice'],tokenAmount:{amount:'100000000',decimals:8}}}
assert.equal(verify(repeated,sig,'alice',90).credits,1000)
for(const override of [{signers:[]},{signers:['other']},{signers:['alice','other']},
  {multisigAuthority:'other'},{authority:'alice'},{mint:'wrong'}]){
  const bad=structuredClone(repeated)
  Object.assign(bad.transaction.message.instructions[0].parsed.info,override)
  assert.throws(()=>verify(bad,sig,'alice',90))
}
const unsigned=structuredClone(repeated)
unsigned.transaction.message.accountKeys[2].signer=false
assert.throws(()=>verify(unsigned,sig,'alice',90))
console.log('PASS repeated-owner transfer and mismatched signer rejection')
