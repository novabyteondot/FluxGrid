import {PublicKey} from '@solana/web3.js'

import bs58 from 'bs58'
const mint=new PublicKey('9F4hLLngEAhepsH2HLTH6kBYmmq6dzm4GXRrcpME3uam')
const vault=new PublicKey('6KTSpvxGR2xvje3BG42QvmFjg2XLnFneCCSyVXhSKvys')
let busy=false,version=0
export async function openWallet(el,account,provider,wallet,pilot,setBalance){
  if(!wallet||!provider)return
  const generation=++version
  if(!pilot?.paidReady){el.hidden=false;el.textContent='Payments offline. Do not send tokens.';return}
  const current=()=>generation===version&&provider.publicKey?.toString()===wallet&&!el.hidden
  const api=(op,body)=>account.request('payments/'+op,body,AbortSignal.timeout(25000))
  el.hidden=false
  el.textContent='Checking paid balance…'
  try{
    const status=await api('status')
    if(!current())return
    const record=status.balances.find(r=>r.wallet===wallet)
    if(pilot.paidWallet===wallet){
      setBalance(record?.available||0)
      document.getElementById('testFunds').textContent=(record?.available||0).toLocaleString()
    }
    el.textContent='CR · '+(record?.available||0)+' available · '+(record?.held||0)+' held'
    const live=status.enabled&&status.treasury===vault.toString()&&status.mint===mint.toString()&&status.creditsPerToken===1000
    const direct=await account.request('flux-deposits').catch(()=>null)
    if(!current())return
    const accepts=direct?.enabled&&direct.treasury===vault.toString()&&direct.mint===mint.toString()
    if(!live)el.append(accepts?' · Withdrawals offline.':' · Transfers offline. Do not send tokens.')
    const note=document.createElement('p')
    const input=document.createElement('input')
    input.type='number';input.min=status.min;input.max=status.max;input.placeholder='Paid CR amount'
    input.style.cssText='width:100%;padding:10px;color:white;background:#08182a;border:1px solid #46acc3'
    const text=document.createElement('p')
    text.textContent='Solana mainnet · 1 CYFUR = 1,000 paid CR. '+status.min+'–'+status.max+' CR per transfer. Network fees apply. Unspent credits and star bonuses are redeemable.'
    if(live)el.append(text,input)
    el.append(note)
    function action(label,fn){
      const b=document.createElement('button');b.textContent=label;b.style.cssText='width:100%;margin-top:7px'
      el.append(b)
      b.onclick=async()=>{
        if(busy||!current())return
        busy=true
        try{await fn()}catch{note.textContent='Unconfirmed. Refresh and check history before retrying.'}
        finally{busy=false}
      }
    }
    if(!pilot.paidWallet&&record?.available>0)action('Use this wallet for gameplay',async()=>{
      if(!confirm('Start a paid campaign using this wallet? This replaces your cloud test progress.'))return
      await account.request('pilot',{key:crypto.randomUUID(),economy:'paid-v1',version:pilot.version,action:'activate',wallet})
      location.reload()
    })
    if(accepts&&(!pilot.paidWallet||pilot.paidWallet===wallet)){
      const tip=document.createElement('p')
      tip.textContent='Direct deposit · Send at least 1 CYFUR from this wallet on Solana mainnet. 1 CYFUR = 1,000 paid CR. Use up to 3 decimal places. Fractions of a credit round down. Credits pay for attempts, hints and skips. Treasury '+vault
      const link=document.createElement('input')
      link.placeholder='Solscan transaction link or signature'
      link.setAttribute('aria-label',link.placeholder)
      link.style.cssText=input.style.cssText
      el.append(tip,link)
      action('Copy treasury address',async()=>{await navigator.clipboard.writeText(vault.toString());note.textContent='Treasury address copied.'})
      action('Verify Solscan deposit',async()=>{
        const value=link.value.trim()
        if(!/^(?:https:\/\/solscan\.io\/tx\/)?[1-9A-HJ-NP-Za-km-z]{64,88}\/?(?:\?[^\s#]*)?$/.test(value)||value.length>300){note.textContent='Enter a valid Solscan transaction link or signature.';return}
        const expires=Date.now()+180000
        const message=['FluxGrid deposit on Solana mainnet',value,'Wallet '+wallet,'Account '+account.userId,'Expires '+expires].join('\n')
        note.textContent='Sign to confirm ownership. This will not send funds.'
        const signed=await provider.signMessage(new TextEncoder().encode(message),'utf8')
        const proof=Buffer.from(signed.signature??signed).toString('base64')
        for(let i=0;i<6&&current();i++){
          note.textContent='Checking finalization…'
          try{
            const result=await account.request('flux-deposits',{link:value,wallet,expires,proof},AbortSignal.timeout(25000))
            if(!current())return
            if(result.status==='credited'){
              await openWallet(el,account,provider,wallet,pilot,setBalance)
              const receipt=document.createElement('p')
              receipt.textContent='Deposit approved · +'+result.credits+' paid CR'
              if(provider.publicKey?.toString()===wallet)el.prepend(receipt)
              return
            }
          }catch(e){
            note.textContent=e.message==='409'?'Transaction already used. Refresh to check your balance.':e.message==='400'?'Could not verify sender, amount, token or treasury.':'Verification unavailable. Retry this same link later.'
            return
          }
          await new Promise(resolve=>setTimeout(resolve,4000))
        }
        note.textContent='Not finalized yet. Retry the same link later. Do not send again.'
      })
    }
    async function watch(op,body){
      for(let i=0;i<9&&current();i++){
        note.textContent='Waiting for Solana finalization…'
        const r=await api(op,body)
        if(['credited','paid'].includes(r.status)){await openWallet(el,account,provider,wallet,pilot,setBalance);return}
        if(r.status==='reserved')break
        await new Promise(resolve=>setTimeout(resolve,3500))
      }
      note.textContent='Pending. Refresh and check history. Do not send again.'
    }
    if(live)for(const kind of ['withdraw'])action(kind==='deposit'?'Deposit CYFUR':'Withdraw CYFUR',async()=>{
      const credits=Number(input.value),key=crypto.randomUUID()
      if(!Number.isSafeInteger(credits)||credits<status.min||credits>status.max){note.textContent='Enter a whole number within the limits.';return}
      if(!confirm((kind==='deposit'?'Send ':'Receive ')+credits/1000+' CYFUR on Solana mainnet for '+credits+' paid CR?\nWallet '+wallet+'\n'+(kind==='deposit'?'Treasury '+vault:'Includes earned star bonuses.')))return
      note.textContent='Check your wallet…'
      if(kind==='withdraw'){
        const expires=Date.now()+180000
        const message=['FluxGrid withdrawal on Solana mainnet',credits+' paid CR to '+wallet,'Account '+account.userId,'Order '+key,'Expires '+expires].join('\n')
        const signed=await provider.signMessage(new TextEncoder().encode(message),'utf8')
        if(!current())return
        const row=await api(kind,{key,wallet,credits,expires,proof:bs58.encode(signed.signature??signed)})
        return watch('settle',{id:row.id})
      }
    })
    action('Refresh transfers',()=>openWallet(el,account,provider,wallet,pilot,setBalance))
    const history=(await api('history')).filter(r=>r.wallet===wallet)
    if(!current())return
    for(const row of history){
      const item=document.createElement('p')
      item.textContent=row.kind+' · '+row.credits+' CR · '+row.status+' · '+new Date(row.created*1000).toLocaleString()
      el.append(item)
      if(row.status==='open')action('Verify deposit',()=>{
        const signature=localStorage.getItem('flux.tx.'+row.id)||prompt('Paste this deposit’s transaction signature')
        if(signature)return watch('confirm',{id:row.id,signature})
      })
      if(['reserved','processing'].includes(row.status))action('Check payout',()=>watch('settle',{id:row.id}))
      if(row.status==='reserved')action('Cancel reservation',async()=>{await api('cancel',{id:row.id});await openWallet(el,account,provider,wallet,pilot,setBalance)})
    }
  }catch{if(current())el.textContent='Transfers unavailable. Do not send tokens.'}
}
