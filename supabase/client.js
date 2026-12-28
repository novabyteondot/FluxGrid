import {PublicKey} from '@solana/web3.js'

import bs58 from 'bs58'
const vault=new PublicKey('6KTSpvxGR2xvje3BG42QvmFjg2XLnFneCCSyVXhSKvys')
const creditsPerToken=1000
const amount=new Intl.NumberFormat('en-US',{maximumFractionDigits:3})
const credit=n=>amount.format(n)+' Credit'
const cyfur=n=>amount.format(n/creditsPerToken)+' CYFUR'
const rate=credit(creditsPerToken)+' = 1 CYFUR'

function withdrawalForm(el,status,available,action,submit){
  const box=document.createElement('section')
  box.className='withdrawal'
  box.setAttribute('aria-label','Withdraw CYFUR')
  box.innerHTML=`
    <div class="withdrawHead">
      <label for="withdrawCredit">Credit amount</label>
    </div>
    <input id="withdrawCredit" type="number" inputmode="numeric" step="1" placeholder="0"
      autocomplete="off" aria-describedby="withdrawHint">
    <div class="withdrawQuote">
      <span>You receive</span>
      <output for="withdrawCredit" id="withdrawCyfur" aria-live="polite" aria-atomic="true"></output>
    </div>
    <div class="withdrawRate"></div>
    <div id="withdrawHint" role="status"></div>`
  const input=box.querySelector('input')
  const output=box.querySelector('output')
  const label=box.querySelector('.withdrawQuote span')
  const hint=box.querySelector('#withdrawHint')
  const {min,max}=status
  box.querySelector('.withdrawRate').textContent=rate
  const button=action('Withdraw CYFUR',async()=>{
    const credits=preview()
    if(credits===null)return
    input.disabled=button.disabled=true
    try{await submit(credits)}
    finally{input.disabled=false;preview()}
  },box)
  function preview(){
    const credits=Number(input.value)
    const empty=!input.value&&!input.validity.badInput
    const whole=/^\d+$/.test(input.value)&&Number.isSafeInteger(credits)
    const inRange=whole&&credits>=min&&credits<=max
    const error=empty?'':!whole?'Enter a whole number.':
      !inRange?'Fail':
      credits>available?'Only '+credit(available)+' available.':''
    label.textContent=inRange&&error?'Equivalent':'You receive'
    output.value=empty?cyfur(0):inRange?cyfur(credits):'—'
    hint.textContent=error
    input.setAttribute('aria-invalid',String(!!error))
    button.disabled=empty||!!error||input.disabled
    return button.disabled?null:credits
  }
  input.oninput=preview
  preview()
  const network=document.createElement('small')
  network.textContent='Solana mainnet · Network fees apply.'
  box.append(network)
  el.append(box)
}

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
    const available=Number(record?.available||0)
    el.textContent=credit(available)+' available · '+credit(record?.held||0)+' held'
    const live=status.enabled&&status.treasury===vault.toString()&&status.assetVerified===true&&status.creditsPerToken===creditsPerToken&&
      Number.isSafeInteger(status.min)&&Number.isSafeInteger(status.max)&&status.min>0&&status.max>=status.min
    const direct=await account.request('flux-deposits').catch(()=>null)
    if(!current())return
    const accepts=direct?.enabled&&direct.treasury===vault.toString()&&direct.assetVerified===true
    const showWithdrawal=pilot.withdrawUnlocked===true
    if(!live&&!accepts)el.append(' · Transfers offline. Do not send tokens.')
    else if(!live&&showWithdrawal)el.append(' · Withdrawals offline.')
    const note=document.createElement('p')
    note.setAttribute('role','status')
    function action(label,fn,parent=el){
      const b=document.createElement('button');b.textContent=label;b.style.cssText='width:100%;margin-top:7px'
      parent.append(b)
      b.onclick=async()=>{
        if(busy||!current())return
        busy=true
        try{await fn()}catch{note.textContent='Unconfirmed. Refresh and check history before retrying.'}
        finally{busy=false}
      }
      return b
    }
    if(live&&showWithdrawal)withdrawalForm(el,status,available,action,withdraw)
    el.append(note)
    if(!pilot.paidWallet&&record?.available>0)action('Use this wallet for gameplay',async()=>{
      if(!confirm('Start a paid campaign using this wallet? This replaces your cloud test progress.'))return
      await account.request('pilot',{key:crypto.randomUUID(),economy:'paid-v1',version:pilot.version,action:'activate',wallet})
      location.reload()
    })
    if(accepts&&(!pilot.paidWallet||pilot.paidWallet===wallet)){
      const tip=document.createElement('p')
      tip.textContent='Direct deposit · Send at least 1 CYFUR from this wallet on Solana mainnet. '+rate+'. Use up to 3 decimal places. Fractions of a credit round down. Credits pay for attempts, hints and skips. Treasury '+vault
      const link=document.createElement('input')
      link.placeholder='Solscan transaction link or signature'
      link.setAttribute('aria-label',link.placeholder)
      link.style.cssText='width:100%;padding:10px;color:white;background:#08182a;border:1px solid #46acc3'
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
              receipt.textContent='Deposit approved · +'+credit(result.credits)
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
    async function withdraw(credits){
      if(!confirm('Withdraw '+credit(credits)+'?\nYou receive '+cyfur(credits)+' on Solana mainnet.\nWallet '+wallet+'\nIncludes earned star bonuses.'))return
      const key=crypto.randomUUID(),expires=Date.now()+180000
      note.textContent='Check your wallet…'
      // The deployed verifier reconstructs this exact message, including its original unit.
      const message=['FluxGrid withdrawal on Solana mainnet',credits+' paid CR to '+wallet,'Account '+account.userId,'Order '+key,'Expires '+expires].join('\n')
      const signed=await provider.signMessage(new TextEncoder().encode(message),'utf8')
      if(!current())return
      let row
      try{
        row=await api('withdraw',{key,wallet,credits,expires,proof:bs58.encode(signed.signature??signed)})
      }catch(error){
        // A rejected amount can come from a limit changed since the form opened.
        // Do not describe an ambiguous network or settlement result as a failure.
        if(error.message==='400'){note.textContent='Fail';return}
        throw error
      }
      return watch('settle',{id:row.id})
    }
    action('Refresh transfers',()=>openWallet(el,account,provider,wallet,pilot,setBalance))
    const history=(await api('history')).filter(r=>r.wallet===wallet)
    if(!current())return
    for(const row of history){
      const item=document.createElement('p')
      const payout=row.kind==='withdraw'
      item.textContent=(payout?'Withdrawal':'Deposit')+' · '+credit(row.credits)+(payout?' = '+cyfur(row.credits):'')+' · '+row.status+' · '+new Date(row.created*1000).toLocaleString()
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
