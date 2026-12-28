import assert from 'node:assert/strict'
import {openWallet} from './payments.js'

// Exercise the shipped browser module with a local wallet and no network.
class Element {
  constructor(tag){this.tag=tag;this.style={};this.children=[];this.fields=new Map()}
  set textContent(value){this.children=[String(value)]}
  get textContent(){return this.children.map(node=>node.textContent??node).join('')}
  append(...nodes){this.children.push(...nodes)}
  setAttribute(key,value){this[key]=value}
  querySelector(key){
    if(!this.fields.has(key))this.fields.set(key,{value:'',validity:{},disabled:false,setAttribute:this.setAttribute})
    return this.fields.get(key)
  }
}
const wallet='test-wallet',funds=new Element('strong')
globalThis.document={createElement:tag=>new Element(tag),getElementById:()=>funds}
const status={
  treasury:'6KTSpvxGR2xvje3BG42QvmFjg2XLnFneCCSyVXhSKvys',
  assetVerified:true,
  enabled:true,creditsPerToken:1000,min:100,max:1000,balances:[{wallet,available:1000,held:0}]
}
const calls=[]
let approval='',proofMessage='',accept=false
globalThis.confirm=message=>{approval=message;return accept}
globalThis.fetch=()=>{throw Error('Unexpected network request')}
const provider={publicKey:wallet,async signMessage(data){
  proofMessage=new TextDecoder().decode(data)
  return new Uint8Array(64)
}}
const account={userId:'test',async request(path,body){
  calls.push({path,body})
  if(path==='payments/status'||path==='flux-deposits')return status
  if(path==='payments/history')return [{wallet,kind:'withdraw',status:'paid',credits:500,created:123}]
  if(path==='payments/withdraw')return {id:'order'}
  if(path==='payments/settle')return {status:'paid'}
  throw Error(path)
}}
const el=new Element('section')
async function render(withdrawUnlocked=true){
  await openWallet(el,account,provider,wallet,{paidReady:true,paidWallet:wallet,withdrawUnlocked},()=>{})
  return el.children.find(node=>node.className==='withdrawal')
}
assert.equal(await render(false),undefined)
assert.match(el.textContent,/Copy treasury address/)
assert.match(el.textContent,/Refresh transfers/)
assert.doesNotMatch(el.textContent,/Withdraw CYFUR/)
const box=await render()
assert.match(el.textContent,/Withdrawal · 500 Credit = 0.5 CYFUR · paid/)
assert.doesNotMatch(box.innerHTML,/withdrawLimits|\bmin=|\bmax=/)
const button=box.children.find(node=>node.tag==='button')
const input=box.querySelector('input')
for(const [value,quote,disabled] of [
  ['100','0.1 CYFUR',false],['125','0.125 CYFUR',false],['500','0.5 CYFUR',false],
  ['999','0.999 CYFUR',false],['1000','1 CYFUR',false],['','0 CYFUR',true],
  ['-20','—',true],['0','—',true],['99','—',true],['1001','—',true],['100.5','—',true]
]){
  input.value=value
  input.oninput()
  assert.equal(box.querySelector('output').value,quote)
  assert.equal(button.disabled,disabled)
  if(value==='99'||value==='1001'){
    assert.equal(box.querySelector('#withdrawHint').textContent,'Fail')
    await button.onclick()
    assert.equal(approval,'')
  }
}
input.value='500'
input.oninput()
await button.onclick()
assert.match(approval,/Withdraw 500 Credit\?\nYou receive 0\.5 CYFUR/)
assert.equal(proofMessage,'')
assert(!calls.some(call=>call.body))
accept=true
await button.onclick()
const requests=calls.filter(call=>call.body)
assert.deepEqual(requests.map(r=>r.path),['payments/withdraw','payments/settle'])
assert.equal(requests[0].body.credits,500)
assert.equal(requests[0].body.wallet,wallet)
assert.match(proofMessage,/\n500 paid CR to test-wallet\n/)
status.balances[0].available=200
status.max=5000
const short=await render()
short.querySelector('input').value='1500'
short.querySelector('input').oninput()
assert.equal(short.querySelector('output').value,'1.5 CYFUR')
assert.equal(short.children.find(node=>node.tag==='button').disabled,true)
assert.match(short.querySelector('#withdrawHint').textContent,/200 Credit/)
status.enabled=false
assert.equal(await render(),undefined)
status.enabled=true
status.assetVerified=false
assert.equal(await render(),undefined)
assert.doesNotMatch(el.textContent,/Copy treasury address/)
status.assetVerified=true
status.creditsPerToken=500
assert.equal(await render(),undefined)
console.log('PASS withdrawal preview, limits, confirmation, signing format and transaction units (mock wallet)')
