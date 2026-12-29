// Run with node vortex-test.mjs. Exercise the same maps and links as the board.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import * as circuits from "./supabase/functions/fluxgrid/circuits.js";

const source=fs.readFileSync(new URL("./game.js",import.meta.url),"utf8");
const start=source.indexOf('  var vi = "abcdefgh');
const end=source.indexOf("  function vh(r, t = false)",start);
assert(start>=0 && end>start);
const game=vm.runInNewContext(
  "class L { constructor(x,y,z){Object.assign(this,{x,y,z})} }"+
  source.slice(start,end)+
  ";({qa,Em,wells,Ya,crystalPaths,boardKeys,canRoute,useCompactBoards})",
  {...circuits}
);

// A trap must sit on a possible turn or shortcut between two points of one
// colour. Keep the other colours drawn and allow a free tile on either side.
function tempting(id,trap,paths) {
  const [,,,,bridge,walls,gap,gate]=game.qa[id];
  const blocked=(gap ? walls : walls.slice(1))+gate.slice(1)+game.wells[id];
  const keys=game.boardKeys(id);
  const link=(a,b)=>game.canRoute(id,a,b);
  const clear=[...game.Ya(id)].filter(k=>!blocked.includes(k)&&!paths.join("").includes(k));
  const options=[trap,...clear.filter(k=>link(k,trap)).flatMap(k=>[k+trap,trap+k])];
  for(const path of paths) {
    for(const branch of options) {
      for(let i=0;i<path.length-1;i++) {
        if(!link(path[i],branch[0]))continue;
        for(let j=i+1;j<path.length;j++) {
          if(!link(branch.at(-1),path[j]))continue;
          const alt=path.slice(0,i+1)+branch+path.slice(j);
          if(bridge && alt.includes(bridge)){
            const n=alt.indexOf(bridge);
            if(keys.indexOf(alt[n-1])+keys.indexOf(alt[n+1])!==2*keys.indexOf(bridge))continue;
          }
          return true;
        }
      }
    }
  }
  return false;
}

for(const mode of ["legacy","compact"]) {
  if(mode==="compact")game.useCompactBoards();
  game.Em();
  let levels=0,traps=0;
  for(const [id,spots] of game.wells.entries()){
    if(!spots)continue;
    levels++;
    const paths=game.crystalPaths(id);
    for(const k of spots){
      const label=mode+" / "+game.qa[id][0]+" / "+k;
      assert(!paths.join("").includes(k),label+" blocks a winning beam");
      assert(tempting(id,k,paths),label+" sits off the routes");
      traps++;
    }
  }
  assert.deepEqual([levels,traps],[90,114]);
  console.log(mode,levels+" levels,",traps+" reachable vortexes");
}
