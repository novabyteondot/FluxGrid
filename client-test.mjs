import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import {treasury,verifiedSOL} from './supabase/functions/fluxgrid/rules.js'
const {mint}=treasury
let response
const calls=[]
let paidReady=false
const auth={getSession:async()=>({data:{session:{user:{id:'fixture'},access_token:'fixture'}}})}
const window={supabase:{createClient:()=>({auth})}}
vm.runInNewContext(fs.readFileSync('flux-auth.js','utf8'),{
  window,location:{protocol:'https:'},AbortSignal,crypto,TextEncoder,
  fetch:async(url,opts)=>{
    calls.push(new URL(url).pathname)
    assert.equal(opts.headers.Authorization,'Bearer fixture')
    if(!paidReady&&opts.method==='POST')return {ok:false,status:403}
    return {ok:true,json:async()=>response??{paidReady}}
  }
})
const api=window.fluxAccount
assert(await api.restore())
assert.equal((await api.request('pilot')).paidReady,false)
await assert.rejects(api.request('flux-deposits',{}),/403/)
paidReady=true
assert.equal((await api.request('pilot')).paidReady,true)
for(const path of ['flux-deposits','payments/withdraw','payments/settle','pilot']){
  await api.request(path,{})
  assert.equal(calls.at(-1),'/functions/v1/'+(path==='flux-deposits'?path:'fluxgrid/'+path))
}
await api.request('credit-leaderboard',{p_page:2})
assert.equal(calls.at(-1),'/rest/v1/rpc/flux_credit_leaderboard')
for(const route of ['payments/status','flux-deposits']){
  for(const [asset,expected] of [[mint,true],['1'.repeat(32),false],[undefined,false]]){
    response={mint:asset,enabled:true,min:100,max:1000}
    const status=await api.request(route)
    assert.equal(status.assetVerified,expected)
    assert.equal(status.max,1000)
    assert.equal('mint' in status,false)
  }
  response={enabled:false,mint}
  assert.equal('mint' in await api.request(route),false)
}
// Both the hosted fallback and the standalone game must check exactly CYFUR
// and expose only numeric balances to the view. These tests make no RPC calls.
const offline=fs.readFileSync('offline/part-04','utf8')
const standalone=offline.slice(offline.indexOf('  const mainnetRPC='),offline.indexOf('  let pendingSOL=null;'))
const address='test-wallet'
const signal=new AbortController().signal
let sent
async function rpc(_url,{body}){
  const {id,method,params}=JSON.parse(body)
  const context={slot:1234}
  if(method==='getTokenAccountsByOwner')sent=params[1].mint
  const account={owner:'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',data:{parsed:{info:{
    owner:address,mint,tokenAmount:{amount:'50000000',decimals:8}
  }}}}
  const result=id===1?'5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d':
    id===2?{context,value:10000}:{context,value:[{pubkey:'token-account',account}]}
  return {ok:true,json:async()=>({id,jsonrpc:'2.0',result})}
}
const standaloneCheck=vm.runInNewContext(standalone+';verifiedSOL',{
  fetch:rpc,setTimeout,clearTimeout,AbortController
})
const realFetch=globalThis.fetch
try{
  globalThis.fetch=rpc
  for(const check of [verifiedSOL,standaloneCheck]){
    sent=null
    const result=await check(address,signal)
    assert.equal(sent,mint)
    assert.deepEqual({...result},{sol:10000,cyfur:50000000n})
  }
}finally{globalThis.fetch=realFetch}
for(const file of ['index.html','game.js','flux-auth.js','payments.js','supabase/client.js','offline/part-04']){
  assert.equal(fs.readFileSync(file,'utf8').includes(mint),false,file)
}
console.log('PASS server modes, auth, routing, mint validation and balance checks')
