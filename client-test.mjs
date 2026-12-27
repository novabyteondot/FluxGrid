import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const calls=[]
const auth={getSession:async()=>({data:{session:{user:{id:'fixture'},access_token:'fixture'}}})}
const window={supabase:{createClient:()=>({auth})}}
vm.runInNewContext(fs.readFileSync('flux-auth.js','utf8'),{
  window,location:{protocol:'https:'},AbortSignal,
  fetch:async(url,opts)=>{
    calls.push(new URL(url).pathname)
    assert.equal(opts.method,'GET')
    return {ok:true,json:async()=>({paidReady:true})}
  }
})
const api=window.fluxAccount
assert(await api.restore())
assert.equal((await api.request('pilot')).paidReady,false)
for(const path of ['flux-deposits','payments/withdraw','payments/settle','pilot']){
  await assert.rejects(api.request(path,{}),/403/)
}
assert.deepEqual(calls,['/functions/v1/fluxgrid/pilot'])
console.log('PASS client payment hold')
