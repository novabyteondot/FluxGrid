import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const js=fs.readFileSync('game.js','utf8')
const rules=fs.readFileSync('supabase/functions/fluxgrid/rules.js','utf8')
const boards=JSON.parse(rules.split('\n')[0].slice('const boards='.length,-1))
const campaign=vm.runInNewContext(js.match(/const campaign=(.*);/)[1],{qa:boards})
const price=vm.runInNewContext(js.slice(js.indexOf('  const sectors=['),js.indexOf('  const fmt=',js.indexOf('  const sectors=[')))+';price',{levelNumber:id=>campaign.indexOf(id)+1})
const ranges=[
 [50,150,15,50,40,120],[175,350,60,115,140,275],
 [400,700,130,225,310,530],[750,1250,235,390,560,925],
 [1350,2200,410,665,980,1580],[2400,3800,715,1115,1700,2660],
 [4100,6500,1200,1850,2870,4420],[7000,12000,2000,3275,4760,7800]
]
assert.equal(new Set(campaign).size,160)
let gross=0,two=0,three=0,previous=0
for(const [i,id] of campaign.entries()){
 const p=boards[id].price
 assert.deepEqual(JSON.parse(JSON.stringify(price(id))),p)
 const {entry,bonus,sector}=p
 assert.equal(sector,Math.floor(i/20))
 assert.equal(p.hint,Math.round(entry*.25))
 assert.equal(p.skip,Math.round(entry*1.5))
 assert.equal(bonus[1],0)
 assert(entry>previous && entry>bonus[3] && bonus[3]>bonus[2])
 previous=entry
 for(const [j,v] of [entry,bonus[2],bonus[3]].entries()){
   const [lo,hi]=ranges[sector].slice(2*j)
   assert(v>=lo&&v<=hi)
   if(i%20===0)assert.equal(v,lo)
   if(i%20===19)assert.equal(v,hi)
 }
 gross+=entry;two+=bonus[2];three+=bonus[3]
}
assert.deepEqual([gross,two,three,gross-three],[420000,120000,285000,135000])
console.log('PASS all 160 client/server prices, sector ranges, hints, skips and campaign totals')
