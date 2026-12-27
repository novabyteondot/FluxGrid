import {payments} from './payments.js'
import { createClient } from 'npm:@supabase/supabase-js@2.121.0'
import {update,treasury,finalizedTransfer,publicOrder,verifiedSOL,mainnetRPC,uuid,validAddress,check} from './rules.js'

const allowed = ['https://novabyteondot.github.io','https://fluxgrid-data-bridge-4vn7.littleplover6.chatgpt.site']
import {env} from '../_shared/release.ts'
const config={HELIUS_API_KEY:env('HELIUS_API_KEY')}
Deno.serve(async req=>{
  const origin=req.headers.get('origin')||''
  const headers={'Access-Control-Allow-Origin':allowed.includes(origin)?origin:allowed[0],
    'Access-Control-Allow-Headers':'authorization,apikey,content-type,x-client-info',
    'Access-Control-Allow-Methods':'GET,POST,OPTIONS','Cache-Control':'no-store','Vary':'Origin'}
  const reply=(data:unknown,status=200)=>Response.json(data,{status,headers})
  if(origin&&!allowed.includes(origin))return reply({},403)
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
  const token=req.headers.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1]
  if(!token)return reply({},401)
  try{
    const db=createClient(env('SUPABASE_URL'),env('SUPABASE_SERVICE_ROLE_KEY'),{auth:{persistSession:false,autoRefreshToken:false}})
    // Validate every caller with Auth, including when gateway legacy JWT verification is off.
    const {data,error}=await db.auth.getUser(token)
    if(error||!data.user||data.user.is_anonymous)return reply({},401)
    const uid=data.user.id
    const path=new URL(req.url).pathname.split('/fluxgrid/')[1]
    const post=req.method==='POST'
    if(!post&&req.method!=='GET')return reply({},405)
    if(Number(req.headers.get('content-length'))>2048)return reply({},413)
    const raw=post?await req.text():'{}'
    check(raw.length<=2048)
    const input=JSON.parse(raw)
    check(input&&typeof input==='object')
    if(path==='ranks'&&!post){
      const {data}=await db.from('flux_pilots').select('alias,stars,cleared').gt('stars',0).order('stars',{ascending:false}).order('cleared',{ascending:false}).order('alias').limit(50).throwOnError()
      return reply(data)
    }
    if(path==='pilot'){
      const read=async()=> (await db.from('flux_pilots').select('*').eq('uid',uid).maybeSingle().throwOnError()).data
      let row=await read()
      if(!post&&!row){
        await db.from('flux_pilots').upsert({uid},{onConflict:'uid',ignoreDuplicates:true}).throwOnError()
        row=await read()
      }
      if(!row)return reply({},409)
      async function balanceFor(wallet:string){
        const {data}=await db.rpc('flux_balances',{p_uid:uid}).throwOnError()
        const amount=data.find((r:any)=>r.wallet===wallet)?.available??0
        check(Number.isSafeInteger(amount)&&amount>=0)
        return amount
      }
      if(post){
        check(uuid(input.key))
        if(input.key!==row.last_request){
          if(row.version!==input.version)return reply({},409)
          const activate=input.action==='activate'
          let state=row.state
          check(input.economy==='paid-v1'&&(activate||state.paidWallet))
          if(activate){
            check(!state.paidWallet&&validAddress(input.wallet)&&env('PAID_GAMEPLAY')==='on')
            // Never carry a free attempt, hint, reward or balance into paid play.
            state={paidWallet:input.wallet,active:null,best:[],skips:[],balance:0,hint:false}
          }
          if(state.paidWallet){
            check(env('PAID_GAMEPLAY')==='on'&&input.action!=='refill')
            state.balance=await balanceFor(state.paidWallet)
          }
          const before=state.balance
          if(!activate)update(state,input)
          const stars=state.best.reduce((n:number,v:number)=>n+(v||0),0)
          const cleared=state.best.filter(Boolean).length
          {
            const {data,error}=await db.rpc('flux_move',{p_uid:uid,p_version:row.version,p_key:input.key,p_state:state,
              p_stars:stars,p_cleared:cleared,p_action:input.action,p_level:activate?0:input.id,p_delta:state.balance-before}).single()
            if(error||!data)return reply({},409)
            row=data
          }
        }
      }
      row.state.balance=row.state.paidWallet?await balanceFor(row.state.paidWallet):0
      if(!row.state.paidWallet)row.state.active=null
      return reply({...row.state,version:row.version,alias:row.alias,paidReady:env('PAID_GAMEPLAY')==='on'})
    }
    if(path==='balances'&&post){
      check(validAddress(input.address))
      const urls=[mainnetRPC]
      if(config.HELIUS_API_KEY)urls.unshift('https://mainnet.helius-rpc.com/?api-key='+encodeURIComponent(config.HELIUS_API_KEY))
      const result=await verifiedSOL(input.address,req.signal,urls)
      return reply({sol:result.sol,cyfur:result.cyfur?.toString()??null})
    }
    if(!path?.startsWith('payments/'))return reply({},404)
    const op=path.slice(9)
    return await payments({env,db,uid,config,post,input,op,reply})
  }catch(e){
    if(e instanceof RangeError||e instanceof SyntaxError)return reply({error:'Invalid request'},400)
    return reply({error:'Service unavailable'},503)
  }
})
