import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const js=fs.readFileSync('game.js','utf8')
const rules=fs.readFileSync('supabase/functions/fluxgrid/rules.js','utf8')
const boards=JSON.parse(rules.split('\n')[0].slice('const boards='.length,-1))
const campaign=vm.runInNewContext(js.match(/const campaign=(.*);/)[1],{qa:boards})
const price=vm.runInNewContext(js.slice(js.indexOf('  const sectors=['),js.indexOf('  const fmt=',js.indexOf('  const sectors=[')))+';price',{levelNumber:id=>campaign.indexOf(id)+1})
const ranges=[
 [50,150,40,120,65,195],[175,350,140,275,228,455],
 [400,700,310,530,520,910],[750,1250,560,925,975,1625],
 [1350,2200,980,1580,1755,2860],[2400,3800,1700,2660,3120,4940],
 [4100,6500,2870,4420,5330,8450],[7000,12000,4760,7800,9100,15600]
]
const previousThreeStar=[
  40,44,48,78,53,57,61,65,69,74,82,86,91,95,99,103,107,112,116,120,
  140,147,154,161,168,176,183,190,197,204,211,218,225,232,239,247,254,261,268,275,
  310,316,322,329,336,344,353,363,373,384,396,407,421,435,448,464,479,496,512,530,
  560,569,579,591,604,617,632,647,665,683,702,722,744,767,790,815,840,868,896,925,
  980,995,1012,1031,1051,1074,1098,1124,1152,1182,1214,1246,1282,1320,1358,1399,1441,1486,1531,1580,
  1700,1725,1751,1782,1814,1851,1889,1931,1975,2023,2073,2127,2183,2243,2305,2370,2438,2509,2583,2660,
  2870,2909,2953,3002,3054,3113,3175,3243,3315,3391,3473,3559,3651,3747,3847,3952,4062,4177,4295,4420,
  4760,4837,4922,5018,5122,5236,5359,5491,5632,5783,5943,6112,6291,6479,6676,6882,7098,7322,7557,7800
]
assert.equal(new Set(campaign).size,160)
const timedText=fs.readFileSync('supabase/migrations/20261228000200_timed_boards.sql','utf8')
const timedBoards=[]
for(const line of timedText.split('\n')){
 const row=line.match(/^\((\d+),'(.*)'::jsonb\),?$/)
 if(row)timedBoards[Number(row[1])]=JSON.parse(row[2])
}
assert.equal(timedBoards.filter(Boolean).length,160)
const payoutMigration=fs.readFileSync('supabase/migrations/20261231000100_star_payouts.sql','utf8')
const migrationPrices=[...payoutMigration.matchAll(/^\s*\((\d+), (\d+)\),?$/gm)]
assert.equal(migrationPrices.length,160)
for(const [,id,entry] of migrationPrices)assert.equal(Number(entry),boards[Number(id)].price.entry)
let gross=0,two=0,three=0,previous=0
for(const [i,id] of campaign.entries()){
 const p=boards[id].price
 assert.deepEqual(JSON.parse(JSON.stringify(price(id))),p)
 assert.deepEqual(timedBoards[id].bonus,p.bonus)
 const {entry,bonus,sector}=p
 assert.equal(sector,Math.floor(i/20))
 assert.equal(p.hint,Math.round(entry*.25))
 assert.equal(p.skip,Math.round(entry*1.5))
 assert.equal(bonus[1],0)
 assert(entry>previous && bonus[3]>entry && bonus[3]>bonus[2])
 assert.equal(bonus[2],previousThreeStar[id])
 assert.equal(bonus[3],Math.round(entry*1.3))
 previous=entry
 for(const [j,v] of [entry,bonus[2],bonus[3]].entries()){
   const [lo,hi]=ranges[sector].slice(2*j)
   assert(v>=lo&&v<=hi)
   if(i%20===0)assert.equal(v,lo)
   if(i%20===19)assert.equal(v,hi)
 }
 gross+=entry;two+=bonus[2];three+=bonus[3]
}
assert.deepEqual([gross,two,three,gross-three],[420000,285000,546007,-126007])
console.log('PASS all 160 client/server/timed payouts, sector ranges, hints, skips and campaign totals')
