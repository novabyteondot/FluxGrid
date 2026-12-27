import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const calls=[]
let paidReady=false
const auth={getSession:async()=>({data:{session:{user:{id:'fixture'},access_token:'fixture'}}})}
const window={supabase:{createClient:()=>({auth})}}
vm.runInNewContext(fs.readFileSync('flux-auth.js','utf8'),{
  window,location:{protocol:'https:'},AbortSignal,
  fetch:async(url,opts)=>{
    calls.push(new URL(url).pathname)
    assert.equal(opts.headers.Authorization,'Bearer fixture')
    if(!paidReady&&opts.method==='POST')return {ok:false,status:403}
    return {ok:true,json:async()=>({paidReady})}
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
console.log('PASS client respects server modes, auth and routing')
