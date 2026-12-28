// Levels 11–160. Each entry adds a tier to the existing board without
// renumbering any of its saved sockets. Signed depth, ramp ends, then one
// reference path per extra colour. The first ten levels keep their old layout.
const extensions = [
  // 3 pairs from Level 11
  [2,"uz","zEFGBCDI"],
  [2,"wB","wBGFEz"],
  [-2,"eD","eDIHGBAzE"],
  [-2,"bA","bAFGHCD"],
  [-2,"cB","cBGFEz"],
  [2,"vA","vABGHID"],
  [2,"wB","wBGHID"],
  [-2,"az","azEFGBCDI"],
  [2,"wB","wBGFEz"],
  [3,"yD","JKFGBCDINM"],
  [3,"yD","yDCHGLKJEzA"],
  [-2,"eD","eDIHGBAzE"],
  [3,"wB","wBAzEJKLMHID"],
  [3,"uz","BAzEJKLMHID"],
  [2,"wB","wBGFEz"],
  [-3,"cB","cBCDINMLKFEz"],
  [3,"uz","uzAFGLMNIDC"],
  [-2,"cB","EzABGHID"],
  [-3,"uD","CDINMLGFAz"],
  [-3,"bA","bAzEJKLGHCD"],
  [-2,"az","IDCBGFEz"],
  [-3,"eD","eDCHGLKJEzA"],
  [-3,"uD","uDCHGLKJEzA"],
  [-2,"az","azEFGBCDI"],
  [-3,"az","azAFGLMNIDC"],
  [3,"yD","yDCHGLKJEzA"],
  [2,"wB","EzABGHID"],
  [3,"wB","DIHMLKJEzAB"],
  [3,"wB","MNIDCBGFKJ"],
  [-2,"az","DIHGBAzE"],
  // 4 pairs from Level 41
  [-3,"d0","d0123αθη","β4XYZ6δεζ89"],
  [3,"W3","W3α9810ZYX4β","γ567εζηθ"],
  [-3,"cZ","cZ0129αθ","ηζ876δγβ4XY"],
  [-3,"d0cZ","d0123αθηζ","cZYX4βγδε789"],
  [3,"T0W3","T0ZYX4βγδ","W3α9ηζε765"],
  [-3,"aX","670123αθη","98ζεδγ54X"],
  [-3,"aX","aXYZ078923","β456δεζηθα"],
  [3,"RY","RYX4βγδε78","θη9210Z65"],
  [3,"T0","T0ZYX4βγδεζ","ηθα3218765"],
  [-3,"g3","g3α9ηζεδγ54X","YZ67812"],
  [3,"T0V2","T0ZY54β","V23αθηζ876δγ"],
  [-3,"g3aX","g321876ZY","aX45γδεζη9α"],
  [3,"SZT0","SZYX4βγδε789","T0123αθηζ"],
  [3,"T0","T0Z65γβ","ηθα32187εδ"],
  [3,"T0","T0Z65γβ","ηθα32187εδ"],
  [-3,"f2","f21876ZYX4β","3α9ηζεδγ5"],
  [3,"U1T0","U123αθηζε765","T0ZYX4βγδ"],
  [3,"SZT0","SZYX4βγδε789","T0123αθηζ"],
  [3,"W3T0","W3298ζεδγβ4","T0765YX"],
  [3,"U1T0","U123αθηζε765","T0ZYX4βγδ"],
  [3,"T0","T0189ηθ","γβ4XYZ67εζ"],
  [3,"RYT0","RYX4βγδ678ζη","T0129αθ"],
  [3,"U1T0","U123αθηζε76","T0ZYX4βγδ"],
  [3,"T0V2","T0ZY54β","V23αθηζ876δγ"],
  [-3,"e1","e10ZY54β","γδ678ζηθα32"],
  [3,"T0U1","T0ZYX4βγδ","U123αθηζε765"],
  [-3,"d0","d0123αθηζεδγ","9876ZYX4β"],
  [3,"W3","W3α9ηζε765γ","β4XYZ018"],
  [3,"T0W3","T0ZY54β","W3αθηζ876δγ"],
  [3,"T0SZ","T0123αθηζ","SZYX4βγδε789"],
  [3,"QX","QX4βγδεζ89","ηθα3210765Y"],
  [3,"V2QX","V23αθηζ870Z","QXY56δε"],
  [3,"T0V2","T0ZYX4βγδε","V23αθηζ8765"],
  [-3,"e1d0","e123αθηζε765","d0ZYX4βγδ"],
  [3,"U1T0","U123αθηζε765","T0ZYX4βγδ"],
  [3,"T0","T0ZYX4βγδεζ","5678123αθη"],
  [3,"T0","T0Z65γβ","δε78123αθη"],
  [-3,"aX","aX4βγδ678ζη","YZ0129αθ"],
  [-3,"e1","e1076δγβ4XY","εζ8923"],
  [3,"QXT0","QXY56δε","T078ζηθα32"],
  // 5 pairs from Level 81
  [3,"W3","W3α9ηζεδ65","0ZYX4βγ","2187"],
  [3,"U1T0V2","U187εδγβ","T0Z654X","V23αθηζ"],
  [-3,"d0e1","d0ZY54β","e129αθ","γδ678ζη"],
  [-3,"f2","f23αθηζ","56δε","γβ4XYZ0189"],
  [3,"T0","T0123αθηζ","5γδε789","β4XYZ6"],
  [3,"T0U1","T0Z654X","U187εδγβ","23αθηζ"],
  [3,"W3","W3α9ηζ","4βγδε7812","56Z0"],
  [-3,"d0","d018ζεδγ54","θη923","76ZYX"],
  [3,"W3","W3αθηζε","γδ670129","ZY54β"],
  [3,"RY","RYX4βγ","αθηζεδ65","329870Z"],
  [-3,"g3","98ζεδγ5","76ZYX4β","0123αθη"],
  [3,"W3V2T0","W3α9ηζεδ65","V2187","T0ZYX4βγ"],
  [3,"T0SZV2","T018ζεδ65","SZYX4βγ","V23αθη"],
  [-3,"d0","d0ZYX4βγδε","θα921","5678ζη"],
  [3,"RYSZ","RYX4βγδ6","SZ078923","εζηθα"],
  [3,"T0","T0123αθ","YZ678ζη","εδγ54X"],
  [3,"QX","QX4βγδ","3α9810Z","Y567εζηθ"],
  [3,"T0SZ","T0129αθ","SZY54β","γδ678ζη"],
  [-3,"d0bY","d0189ηθ","bYZ67εζ","δγ54X"],
  [3,"SZT0","SZYX4βγδε","T0129αθ","5678ζη"],
  [3,"U1T0","U123αθηζε","T0ZY54β","9876δγ"],
  [3,"W3SZ","W321076δγβ","SZY54","θα98ζε"],
  [3,"RYW3","RYX4βγδε78","W3α9ηζ","56Z012"],
  [3,"W3","W321076δγ","θα98ζε","ZY54β"],
  [4,"T0","T0Z65γβι","2187εδλκ","3α9ηζνμ"],
  [4,"SZ","SZ0129αθο","ζ8765YX","ηξνμεδγβ4"],
  [4,"T0U1SZ","T076δγ","U189ηθο","SZY54βικλμεζ"],
  [-4,"f2","f2187εδλκι","3α9ηζνμ","β456Z0"],
  [-4,"e1","e1076δγβ4X","98ζεμλκι","νξοθα32"],
  [-4,"cZe1","cZY54βικλ","e1076δγ","3298ζνξοθ"],
  [4,"RYT0W3","RY54βικλμε","T076δγ","W3298ζνξοθ"],
  [4,"T0","T0129η","λκιβ45YZ","γδ678ζνξοθα"],
  [4,"gX","gX4βικλδεζ","θηξνμ","3α9810Z65γ"],
  [4,"QX","QX456Z018","ξοθα32","9ηζνμλδγβι"],
  [-4,"g3d0","g3αθοξνμεδ","d0129ηζ","κγβ4XYZ678"],
  [-4,"bY","bYZ078ζηξ","οθα921","56δεμν"],
  [-4,"e1","e1876ZYX4","οθη923","ξνζεδλκιβ"],
  [4,"T0SZ","T0189ηθο","SZYX4βικλδ","ξνζε765γ"],
  [4,"T0","T0Z65γβι","κλδε781","23αθηξνμ"],
  [-4,"d0","d0189αθοξν","γδ67","ζεμλκιβ45YZ"],
  // 6 pairs from Level 121
  [4,"V2","V21876δγ","λκιβ45YZ0","εμνξοθ","3α9ηζ"],
  [4,"QXRY","QX45γδλμν","RYZ67εζ","0189ηξο","23αθ"],
  [-4,"hY","hYX4βικλδε","θοξνζ812","η9α3","γ56Z0"],
  [4,"SZT0","SZY54βικ","T0189ηθο","ξνζε76","μλδγ"],
  [4,"T0","T078ζηξο","XY5γκι","θα921","Z6δεμν"],
  [-4,"Q3J2","Q3α9ηζνμ","J2187εδ","4XYZ0","65γβι"],
  [4,"T0SZU1","T078ζηξ","SZ6δεμν","U129αθο","λκγβ4XY"],
  [4,"T0","T0Z65γκι","YX4β","δλμνζ","ξηθα32187ε"],
  [-4,"e1","e10765YX","ζ8923","εμλκγβ4","νξηθα"],
  [-4,"aXe1","aXY56δε","e123αθοξνζ","Z0789η","μλκγβ4"],
  [4,"U1T0SZ","U123αθηξν","T076δγκι","SZY54β","μεζ89"],
  [4,"T0SZ","T076δγκι","SZY54β","3298ζ","θηξνμε"],
  [4,"T0SZ","T078ζηξο","SZ654X","κγδεμν","129αθ"],
  [4,"T0RY","T0Z65γκι","RYX4β","θοξνζ","α32187εδλ"],
  [4,"U1T0","U123αθηξν","T076δγ","45YZ","κλμεζ89"],
  [-4,"f2bYd0g3","f2187εδλ","bYX4βικ","d0Z65γ","g3α9ηζνμ"],
  [4,"V2U1T0","V23αθο","U189ηξν","T076δγ","ζεμλκιβ45YZ"],
  [4,"U1V2T0","U187εδλκ","V23αθοξ","T0Z65γβι","9ηζνμ"],
  [-4,"d0","d0ZY5γδλμ","X4βικ","νξοθα3218","9ηζε76"],
  [-4,"cZ","cZYX4βγκλμ","23αθοξνζ","56δε","η9810"],
  [4,"T0","T076δγ","123αθηξν","εζ89","Y54βικλμ"],
  [4,"U1T0","U129αθοξ","T078ζη","μεδ65Y","4βγκλ"],
  [4,"T0U1","T078ζηξ","U129αθο","4XYZ6δεμν","βικλ"],
  [-4,"cZe1","cZY54β","e1076δγκι","23αθηξν","μεζ89"],
  [4,"T0U1","T078ζηξο","U129αθ","6ZYX4βικ","νμεδγ5"],
  [4,"U1","U129αθοξν","εμλκιβ4X","Z078ζη","Y56δ"],
  [4,"U1","U10765Y","γδλμνξηθα","X4βικ","εζ8923"],
  [-4,"e1bY","e1076δγ","bY54βι","κλμεζ892","3αθηξν"],
  [-4,"e1","e1076δ","3298ζεμλκ","αθηξν","ιβγ5YZ"],
  [-4,"cZ","cZYX4βγκλ","αθηξνμεδ","0765","ζ8923"],
  [4,"V2","3298ζε","β4XYZ01","αθηξνμλ","ικγ567"],
  [-4,"d0g3","d0765γβι","g3298ζεμλκ","ZYX4","αθηξν"],
  [4,"QX","QXY56δεμνξ","4βγκλ","ηζ870Z","129αθο"],
  [-4,"f2e1","f23αθοξν","e1076δγκι","λμεζη9","β45YZ"],
  [4,"RY","RYX4βικλδε","αθοξνμ","ζη923","γ56Z018"],
  [4,"U1","U1076δγκι","αθηξνμλ","298ζε","ZYX4β"],
  [4,"U1","U1076δ","23αθηξν","λμεζ89","Y54βικ"],
  [-4,"aX","aX4βγκλμνζ","εδ65Y","ξοθα321","η9870Z"],
  [-4,"bYf2e1","bYX4βγκλμ","f23αθο","e10Z65","νξη987εδ"],
  [4,"QX","YX4βικλμε","αθηξν","ζ8923","1076δγ"],
]

const keys='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789αβγδεζηθικλμνξοπρστυφχψω'
export function extraTier(id){
  const entry=extensions[id-10]
  if(!entry)return null
  const [depth,links,...paths]=entry
  const size=id<40?5:7, first=size*size
  const ramps=links.match(/../g)
  const tiles=[...new Set(paths.join(''))].filter(k=>keys.indexOf(k)>=first).join('')
  return {size,depth,ramps,tiles,paths}
}

// Build the physical grid, including the empty spaces between tiles. Rows
// on the new tier are numbered from the ramp outwards in either direction.
export function tierGrid(tier,axis){
  const {size,depth}=tier, extra=Math.abs(depth)
  const width=size+(axis==='x'?extra:0), height=size+(axis==='z'?extra:0)
  let grid=''
  for(let z=0;z<height;z++)for(let x=0;x<width;x++){
    const a=(axis==='x'?x:z)-Math.max(0,-depth)
    const b=axis==='x'?z:x
    const row=a<0?-1-a:a-size
    const index=a<0||a>=size?size*size+row*size+b:axis==='x'?b*size+a:a*size+b
    grid+=keys[index]
  }
  return {grid,width,height}
}

// The new routes use a separate tier with ramps terminating at the original
// boundary. The same move total is required by every solution of that tier.
// This preserves the star calculation of installed two-route clients.
export function validExtraRoutes(id,paths,base){
  const tier=extraTier(id)
  if(!Array.isArray(paths))return false
  if(!tier)return paths.length===0
  const {tiles,ramps,size}=tier
  if(paths.length!==tier.paths.length)return false
  const used=new Set(base.join(''))
  let steps=0
  for(const [i,path] of paths.entries()){
    const ref=tier.paths[i]
    if(typeof path!=='string'||path.length<2||path.length>tiles.length+1)return false
    if(!((path[0]===ref[0]&&path.at(-1)===ref.at(-1))||
         (path[0]===ref.at(-1)&&path.at(-1)===ref[0])))return false
    for(let j=0;j<path.length;j++){
      const k=path[j]
      if(used.has(k)||(!tiles.includes(k)&&k!==ref[0]))return false
      used.add(k)
      if(!j)continue
      const prev=path[j-1]
      if(ramps.includes(prev+k)||ramps.includes(k+prev))continue
      if(!tiles.includes(k)||!tiles.includes(prev))return false
      const a=keys.indexOf(k),b=keys.indexOf(prev)
      if(Math.abs(a%size-b%size)+Math.abs(Math.floor(a/size)-Math.floor(b/size))!==1)return false
    }
    steps+=path.length
  }
  return steps===tier.paths.join('').length
}
