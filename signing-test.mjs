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
