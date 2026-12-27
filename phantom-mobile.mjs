// Build with esbuild phantom-mobile.mjs --bundle --minify --outfile=phantom-mobile.js
// Browser-side app session only. Phantom keeps the wallet's signing key.
import nacl from 'tweetnacl'
import bs58 from 'bs58'

const base=location.origin+location.pathname
const prefix='flux.phantom.v1.'+location.pathname
const saved=prefix+'.session',pending=prefix+'.pending'
const encode=bs58.encode,decode=bs58.decode,utf=new TextEncoder(),text=new TextDecoder()
const ok=value=>{if(!value)throw Error('Invalid or expired Phantom response')}
function get(key){
  try{
    const entry=JSON.parse(localStorage.getItem(key))
    if(entry?.until>Date.now())return entry
    if(entry)localStorage.removeItem(key)
  }catch{}
}
const json=value=>utf.encode(JSON.stringify(value))
function begin(method,message){
  const state=encode(nacl.randomBytes(24))
  const query=new URLSearchParams({redirect_link:base+'?fluxPhantom='+state})
  let key
  if(method==='connect'){
    key=nacl.box.keyPair()
    query.set('app_url',base)
    query.set('cluster','mainnet-beta')
  }else{
    const s=get(saved)
    ok(s&&s.wallet===provider.publicKey)
    key=nacl.box.keyPair.fromSecretKey(decode(s.secret))
    const nonce=nacl.randomBytes(nacl.box.nonceLength)
    const payload={session:s.session}
    if(message)Object.assign(payload,{message:encode(message),display:'utf8'})
    query.set('nonce',encode(nonce))
    query.set('payload',encode(nacl.box(json(payload),nonce,decode(s.peer),key.secretKey)))
  }
  query.set('dapp_encryption_public_key',encode(key.publicKey))
  localStorage.setItem(pending,JSON.stringify({state,method,secret:encode(key.secretKey),
    message:message&&encode(message),until:Date.now()+180000}))
  location.assign('https://phantom.com/ul/v1/'+method+'?'+query)
}
const provider={
  get publicKey(){return get(saved)?.wallet},
  async connect(){if(!this.publicKey)begin('connect');return {publicKey:this.publicKey}},
  async disconnect(){
    try{if(this.publicKey)begin('disconnect')}finally{localStorage.removeItem(saved)}
  },
  signMessage(bytes){
    begin('signMessage',bytes)
    // Full-page return handles completion, including redirects to a new tab.
    return new Promise((_,reject)=>{
      const finish=()=>{clearTimeout(timer);removeEventListener('storage',changed);reject(Error('Check Phantom response'))}
      const changed=e=>{if(e.key===pending)finish()}
      const timer=setTimeout(finish,180000)
      addEventListener('storage',changed)
    })
  }
}
const api=window.fluxPhantom={provider,notice:'',returned:false}
const q=new URLSearchParams(location.search)
if(q.has('fluxPhantom')){
  api.returned=true
  history.replaceState(null,'',location.pathname+'#wallet')
  try{
    const job=get(pending)
    ok(job&&job.state===q.get('fluxPhantom'))
    localStorage.removeItem(pending)
    if(q.has('errorCode')){
      api.notice='Phantom request declined or unavailable. Try again.'
    }else if(job.method==='disconnect'){
      localStorage.removeItem(saved)
      api.notice='Wallet disconnected.'
    }else{
      const s=get(saved)
      const connecting=job.method==='connect'
      if(!connecting)ok(s&&s.secret===job.secret)
      const peer=connecting?q.get('phantom_encryption_public_key'):s.peer
      const raw=nacl.box.open(decode(q.get('data')),decode(q.get('nonce')),decode(peer),decode(job.secret))
      ok(raw)
      const result=JSON.parse(text.decode(raw))
      if(connecting){
        ok(typeof result.session==='string'&&result.session.length&&decode(result.public_key).length===32)
        localStorage.setItem(saved,JSON.stringify({wallet:result.public_key,peer,secret:job.secret,
          session:result.session,until:Date.now()+3600000}))
        api.notice='Phantom connected. Tap Sign in with Solana to continue.'
      }else{
        const bytes=decode(job.message),signature=decode(result.signature)
        ok(nacl.sign.detached.verify(bytes,signature,decode(s.wallet)))
        api.approval={message:text.decode(bytes),signature,wallet:s.wallet}
      }
    }
  }catch{api.notice='Phantom reply expired or opened in another browser. Retry in your default browser.'}
}
api.resume=async(account)=>{
  const signed=api.approval
  if(!signed)return
  delete api.approval
  const {message,signature,wallet}=signed
  const lines=message.split('\n')
  ok(wallet===provider.publicKey)
  if(lines[0]===location.host+' wants you to sign in with your Solana account:'&&lines[1]===wallet){
    return account.signIn(provider,wallet,signed)
  }
  const uid=account.userId
  ok(uid&&lines[lines[0]==='FluxGrid deposit on Solana mainnet'?3:2]==='Account '+uid)
  const expires=Number(lines.at(-1).replace(/^Expires /,''))
  ok(expires>Date.now())
  if(lines[0]==='FluxGrid deposit on Solana mainnet'&&lines[2]==='Wallet '+wallet){
    const result=await account.request('flux-deposits',{link:lines[1],wallet,expires,
      proof:btoa(String.fromCharCode(...signature))},AbortSignal.timeout(25000))
    return result.status==='credited'?'Deposit credited.':'Pending. Verify the same link later. Do not send again.'
  }
  ok(lines[0]==='FluxGrid withdrawal on Solana mainnet'&&lines[1].endsWith(' paid CR to '+wallet))
  const credits=Number(lines[1].split(' ')[0]),key=lines[3].replace(/^Order /,'')
  const result=await account.request('payments/withdraw',{key,wallet,credits,expires,proof:encode(signature)},AbortSignal.timeout(25000))
  return result.status==='paid'?'Withdrawal complete.':'Withdrawal pending. Use Check payout to refresh.'
}
