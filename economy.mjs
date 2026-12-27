import { PGlite } from '@electric-sql/pglite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {update} from './supabase/functions/fluxgrid/rules.js'
const db=new PGlite()
await db.exec('create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key);')
const folder='supabase/migrations/'
for(const file of fs.readdirSync(folder).sort())await db.exec(fs.readFileSync(folder+file,'utf8'))
const uid=crypto.randomUUID(), wallet='11111111111111111111111111111111'
await db.query('insert into auth.users values ($1)',[uid])
await db.exec('set role service_role')
let row=(await db.query('insert into public.flux_pilots(uid) values ($1) returning *',[uid])).rows[0]
assert.equal(row.state.balance,0)
assert.throws(()=>update(row.state,{id:0,action:'refill',item:'enter'}))
const order=async(kind,cr)=>(await db.query('select * from public.flux_order($1,$2,$3,$4,$5)',[uid,wallet,crypto.randomUUID(),kind,cr])).rows[0]
await assert.rejects(order('withdraw',1),/Insufficient/)
const deposit=await order('deposit',1000)
await db.query("update public.flux_payments set status='credited',signature='mock' where id=$1",[deposit.id])
await assert.rejects(db.query("insert into public.flux_payments(uid,wallet,request_id,kind,credits,status,signature) values($1,$2,gen_random_uuid(),'deposit',1000,'credited','mock')",[uid,wallet]),/unique/)
const move=async(args)=>(await db.query('select * from public.flux_move($1,$2,$3,$4,$5,$6,$7,$8,$9)',args)).rows[0]
row.state.paidWallet=wallet
row=await move([uid,0,crypto.randomUUID(),row.state,0,0,'activate',0,0])
assert.equal(row.state.balance,1000)
update(row.state,{id:0,action:'enter'})
row=await move([uid,1,crypto.randomUUID(),row.state,0,0,'enter',0,-50])
assert.equal(row.state.balance,950)
update(row.state,{id:0,action:'finish',paths:['glqrs','hin'],relay:false,slide:false})
assert.equal(row.state.balance,990)
const args=[uid,2,crypto.randomUUID(),row.state,3,1,'finish',0,40]
row=await move(args)
assert.equal((await move(args)).state.balance,990)
await assert.rejects(order('withdraw',991),/Insufficient/)
const withdraw=await order('withdraw',990)
await assert.rejects(move([uid,3,crypto.randomUUID(),row.state,3,1,'enter',0,-50]),/Insufficient/)
const stage=async budget=>(await db.query("select public.flux_stage($1,$2,$3,990,'mock','mock_sig','mock_from',$4) as ok",[uid,withdraw.id,wallet,budget])).rows[0].ok
assert.equal(await stage(900),false)
assert.equal(await stage(5000),true)
assert.equal(await stage(5000),false)
await db.close()
console.log('PASS zero start, no refill, unique deposit, debit, bonus, replay, cash-out, limits')
