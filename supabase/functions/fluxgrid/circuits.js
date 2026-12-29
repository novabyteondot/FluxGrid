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
// Compact stages keep the two base routes on a five by five grid. Each
// row adds the spare cells, traps, tier cuts, two more pairs and rail gaps.
export const compactBoards=[
  [["chijotsxy","edinmrwvu","vtdm","i","gqp","",""],"lb","",["z",[1],["in","jo"]],[-2,"bA","bAzE","IDCBGF"],["ty"]],
  [["kfghcdej","bglqrwxyt","xdwr","g","io","h",""],"avsm","",["z",[2],["lq"]],[3,"vA","vAzEJKLGHC","DINM"],[]],
  [["upqrmni","lqvwxyto","vymt","q","kj","","pg"],"shd","",["z",[1],["in"]],[-3,"dC","dCDINML","KJEzABGH"],[]],
  [["ytsnojed","qpkfgbchi","thgs","","vmr","",""],"ux","l",["z",[2],["kp","ns","lq"]],[3,"xCuz","xCDINMLKJE","uzABGH"],[]],
  [["rmnojedcb","hinstyx","tsmi","n","qw","y",""],"la","g",["z",[2],["mr","ns"]],[-2,"az","azABCDI","HGFE"],["sx"]],
  [["qrmnojedc","instyxwv","reyj","n","u","","xb"],"hl","H",["z",[1],["in","jo"]],[3,"vA","CDINMLGF","BAzEJK"],[]],
  [["abghmnoje","kpqvwxst","nvjo","","cu","",""],"yl","fr",["x",[1],["gh","vw","qr"]],[3,"yD","yDIHMLK","zEFGBC"],[]],
  [["lmrsty","onsxwvqpkfgb","tfqp","s","ca","k",""],"jhui","",["z",[1],["fk"]],[3,"uz","uzAFGHCD","INMLKJE"],[]],
  [["lmrsty","onsxwvupkfgb","npxk","s","ah","","wc"],"ij","",["z",[1],["fk"]],[-2,"bA","BAFE","GHCD"],["af","mn"]],
  [["hcbgfa","lkpuvwrsnij","cupn","","mxt","w","vo"],"ed","q",["x",[2],["rs"]],[3,"ez","ezEJKLMNIDC","ABGH"],[]],
  [["wrsnojed","qvupkfg","rnkv","","tam","",""],"hc","l",["z",[1],["fk","jo","gl"]],[-3,"cB","cBCDINMLKJEz","AFGH"],["ot","pq"]],
  [["abghinot","pklmrsxy","skmg","","cuw","r",""],"dq","f",["z",[2],["kp","mr","ot"]],[-3,"dC","dCDINMLKFEz","HGBA"],[]],
  [["rmnije","upklghcd","cljh","","vf","","po"],"wq","bs",["z",[2],["kp","mr","ns"]],[2,"wB","wBAFE","DCHG"],["pq"]],
  [["uvwxsnije","abghmrq","wnsr","","ly","",""],"dpof","c",["z",[1],["hm","in"]],[-3,"dC","dCBGFEJ","DIHMLK"],[]],
  [["bghidejo","chmnsty","ngti","h","rl","s",""],"xf","",["z",[2],["ns"]],[3,"xC","xCDINMLKFE","zABGH"],["ij"]],
  [["afglmrwxy","bcdijots","wrxd","","vn","","ok"],"eq","h",["x",[2],["cd","wx"]],[3,"ez","ezAFGHCD","NMLKJE"],[]],
  [["klqrwxy","abghmnsto","sxtr","","pj","",""],"vi","f",["z",[1],["hm","fk"]],[2,"vA","vAzE","FGBCDI"],[]],
  [["gfklqrwx","ytonihcba","htfr","","psj","i",""],"dv","m",["z",[2],["lq","ot"]],[3,"vA","vABGHID","zEFKLMN"],[]],
  [["rstojed","mnsxwvqpkf","pqxv","s","ay","","tc"],"guhl","",["z",[2],["kp","ns","ot"]],[3,"uz","uzABCHIN","MLGFEJ"],[]],
  // Maelstrom: q catches the short cyan route r-q-p-k. Leave n-s open
  // so the orange shortcut n-s-t feeds the other vortex from either end.
  [["rmlgfk","abchinot","ignh","","j","c","lp"],"dvw","qs",["z",[1],["fk","gl","in"]],[-3,"dC","dCDINMLKFEz","ABGH"],["kl"]],
  [["uvqrmnot","lgbchinsxy","xhsmq","n","akw","","if"],"djp","",["z",[1],["gl","in"]],[-2,"dC","dCHI","zEFGB"],[]],
  [["hijotyx","edinmlqpu","qmdot","i","vrk","j","nc"],"gsw","",["x",[1],["lm"]],[3,"yD","IDCBAzE","JKFGHMN"],["st"]],
  [["mrstoj","nsxwvqpkf","okpwx","s","liu","","vh"],"yea","B",["x",[1],["vw"]],[3,"yDez","yDINMLKJE","ezAFGHC"],["kl"]],
  [["glmrsxwvu","bchinoty","rwtim","","dpj","","lk"],"af","q",["z",[2],["mr","ot","lq"]],[-3,"az","azEFKLMNIDC","ABGH"],[]],
  [["klmhcdejo","glqpuvwx","duhec","l","rt","q","py"],"bfsn","",["z",[1],["gl","hm","jo"]],[-2,"bA","bAFE","GBCDI"],["mn","qv"]],
  [["fglmnoty","hmrqvup","glrvn","m","aws","","qk"],"jix","",["z",[1],["gl","hm"]],[3,"xC","xCDINMLGF","KJEzAB"],[]],
  [["hcdijo","bafglmrs","iadcl","","xkt","","fn"],"ew","q",["x",[2],["cd","rs"]],[3,"ez","ezEJKLGH","BCDINM"],[]],
  [["fghmnotyx","bglkpuvw","olhtv","g","rjc","u","ks"],"ia","q",["z",[2],["kp","ot","lq"]],[-3,"az","azABCHIN","JEFGLM"],[]],
  [["mnotyx","hinsrwvup","isrvo","n","jk","","ug"],"qlc","",["z",[2],["ns","ot"]],[-2,"cB","cBCDI","HGFAz"],[]],
  [["rsnojed","qpkfgbc","kjpns","","vu","g","om"],"wilx","aH",["z",[1],["fk","jo"]],[3,"xCwB","xCDINMLGF","wBAzEJK"],["ij","kl"]],
  [["jedihmlq","wxston","ihesd","","kc","",""],"gyvp","",["z",[2],["lq","ot"]],[3,"vAyD","vAzEJKLMHI","yDCBGF"],[]],
  [["ghijotsxw","cdinmrqvu","ojdnm","i","fl","t",""],"yb","",["z",[1],["in","jo"]],[-3,"bA","bAzEJKL","FGBCDINM"],["ty"]],
  [["qlmnidej","hmrsxyto","syxer","m","cv","","nk"],"wgp","",["z",[1],["hm","in"]],[2,"wB","wBAzE","DCHGF"],["ij","st"]],
  [["xytojidcbg","uvqrsn","rojti","","ehm","",""],"fp","w",["x",[2],["cd","rs","wx"]],[-3,"fApC","fAzEJKLMNID","pCBGF"],[]],
  [["lmnstyxw","dihmrqvu","snytx","m","og","v",""],"pk","H",["x",[2],["hi","mn","wx"]],[-3,"pCkB","pCDINMLKJEzA","kBGF"],[]],
  [["rmnojedcb","instyxw","eojts","n","lh","","ya"],"vq","",["z",[1],["in","jo"]],[3,"vA","vAzEJKLMHID","FGBC"],[]],
  [["fghmnojed","instyxw","esxtg","n","kr","",""],"blv","c",["z",[1],["hm","in","jo"]],[-2,"bA","bAzE","FGBCDI"],[]],
  [["lqrsnojid","mrwxyt","xwnsy","r","gk","q",""],"hp","",["z",[2],["lq","mr","ns"]],[3,"xC","IDCBGF","HMLKJEzA"],["in"]],
  [["rstojidc","nsxwvup","oudiv","s","my","","wk"],"he","qJ",["x",[2],["cd","rs","wx"]],[3,"ez","ezEFKLMNIDC","ABGH"],[]],
  [["lqrsxytoj","inmrwvupk","xvmtq","r","d","y","ph"],"gf","L",["z",[1],["in","jo"]],[3,"xC","NIHCBAzE","GFKJ"],["ns","st"]],
  [["snmhgba","klqrwxytoj","hrbxn","","pef","t",""],"cv","i",["z",[1],["hm","jo","in"]],[2,"vA","vAzE","FGBCDI"],["bc"]],
  [["tsnmhgba","rwvupkl","gkmnp","","xi","h",""],"yoc","fq",["z",[1],["hm","fk"]],[-3,"cB","cBGFEz","DIHMLKJ"],[]],
  [["ihcbafkpq","glmrsxy","rabhx","","jvu","l","kt"],"dw","n",["z",[2],["kp","mr","ns"]],[3,"wB","wBCHIN","zAFGLM"],["cd"]],
  [["nihmlqvu","gbcdejot","qhbdi","","wsk","",""],"ry","p",["z",[2],["lq","ot"]],[3,"yD","yDIHMLKJEzA","FGBC"],[]],
  [["chijotyxw","dinmrqvu","mthjx","i","gb","v",""],"pl","sF",["x",[2],["hi","mn","wx"]],[-2,"pC","pCDI","HGBAzE"],["lm"]],
  [["bchije","dinotyxwvqp","nhvxq","i","la","","yr"],"kusg","I",["x",[1],["bc","vw"]],[-3,"uDkB","uDCHGLK","kBAFEJ"],[]],
  [["lmnstyx","afghmrwvup","trvus","m","iq","n",""],"boc","k",["x",[1],["gh","lm","vw"]],[3,"oB","oBCHIN","zAFGLM"],[]],
  [["yxstojid","hcbafkl","jfbxk","","nrw","i",""],"qmp","eg",["z",[2],["ot"]],[3,"yD","AFGHCD","INMLKJEz"],[]],
  [["glmnije","hmrqvupkfa","liqru","m","sbd","j","nw"],"oc","",["z",[2],["kp","mr"]],[-2,"cB","cBAFE","GHCD"],["jo","pq"]],
  [["chijots","dinmrqvu","jhnqr","i","gxe","o","vb"],"ylw","p",["z",[1],["in","jo"]],[3,"wByD","wBAzEJKLMNI","yDCHGF"],[]],
  [["lmnijed","pqvwxsto","qmews","","uyh","t",""],"kg","r",["z",[2],["ot"]],[3,"vA","MNIDCBA","HGLKJEz"],[]],
  [["afglmnsty","edihmrqvu","iqdfn","m","bpc","v","hw"],"xok","",["z",[2],["mr","ns"]],[3,"xC","xCDINMLGFA","KJEz"],["fk"]],
  [["qrsnojidc","lmrwvup","jvdoi","r","hbt","s","mg"],"kx","",["z",[2],["mr","ns"]],[2,"xC","xCDI","EzABGH"],[]],
  [["jotsxwrml","bgfkpqvu","sqxow","","hi","p","fn"],"ey","aA",["z",[2],["kp","mr","ot"]],[3,"yD","yDIHMLKJ","BGFEz"],[]],
  [["qrmnojedc","hinsty","sdreo","n","lg","m",""],"xw","",["x",[2],["cd","hi","mn"]],[3,"yD","AFGHCD","EJKLMNI"],[]],
  [["rstojedcb","ghmnsxy","ntxom","s","afw","e","cq"],"il","",["z",[1],["hm","jo"]],[3,"xC","NMLKJEzABC","DIHGF"],["di"]],
  [["kpqrwxyt","ihmlqvu","mxvph","q","cog","w",""],"dnfj","s",["x",[1],["lm","qr"]],[-2,"fA","fABCDI","zEFGH"],["mn"]],
  [["bglmnije","hmrsxyto","txgrl","m","qa","i","jf"],"kc","",["z",[1],["gl","hm","in"]],[-3,"cB","cBAzEJKLMNI","FGHCD"],[]],
  [["pqrwxytonidc","fklqvu","lyxvk","q","hjs","d","tm"],"gaeb","",["z",[1],["fk","in"]],[-3,"bAaz","bABGHIN","azEFKLM"],[]],
  [["pklmnoty","bafglqrwx","trgqm","l","vih","o","ku"],"cj","s",["z",[2],["kp","lq","ot"]],[-3,"cB","cBAFEJ","DCHGLK"],["bg"]],
  [["glmnije","hmrwvupk","ujpiw","m","cbs","r",""],"qxo","",["z",[1],["gl","hm","in"]],[2,"xC","xCDI","EzABGH"],["pq","qr"]],
  [["uvwrsty","abghmnsx","mnhbv","s","lo","r","wq"],"fi","cF",["x",[2],["mn","rs"]],[-3,"fA","fAzEJKLGHC","MNID"],[]],
  [["kfghcdej","bglmrsxy","lecrh","g","niq","d","mo"],"tp","",["z",[2],["mr"]],[-3,"eD","HCBAzE","DINMLGF"],[]],
  [["ytsnmrqv","ihglkpu","tphln","","cb","","sd"],"fo","wN",["z",[1],["gl"]],[3,"yD","DIHMLK","CBGFEJ"],["no","rs"]],
  [["lmnijed","hmrqvupkf","jvque","m","gs","r",""],"ac","",["x",[2],["mn"]],[-2,"az","azEFGHI","ABCD"],[]],
  [["rmnojed","instyxwv","sojmw","n","ch","","el"],"uq","",["x",[2],["mn","wx"]],[-3,"uD","uDINMLG","JEFABCH"],["sx"]],
  [["klmhidejo","bglqpu","gpdhm","l","rv","e",""],"ta","c",["z",[1],["gl","hm","jo"]],[-3,"az","azEJKLGHIN","FABCD"],[]],
  [["kfghcde","bglmrsxy","lcrfh","g","ja","d","mi"],"ntqp","",["x",[2],["cd","rs"]],[-3,"pC","pCDINMLKFEz","HGBA"],[]],
  [["fghidejot","bglmrsxy","idxmo","g","kq","j","ha"],"wc","n",["x",[2],["hi","rs"]],[2,"tC","GHCD","EFAB"],["ij"]],
  [["lmnijedc","ghmrqvu","hienv","m","bf","q","js"],"ow","p",["z",[1],["hm","in"]],[3,"wB","wBCHIN","zAFGLM"],["di"]],
  [["ejotsxw","nmrqvupkf","krsop","","ag","m","xi"],"ydh","",["z",[1],["fk","jo"]],[-3,"dC","dCHGFAz","INMLKJE"],["pq","ty"]],
  [["mrstojidc","nsxwvqpk","jropd","s","beh","i","wy"],"lu","",["z",[1],["jo"]],[3,"uz","uzAFGHCD","JKLMNI"],[]],
  [["upqlmhij","edinotsxwv","plsox","i","rg","q","wy"],"kc","",["x",[1],["lm","vw"]],[-2,"kB","kBAzE","DCHGF"],[]],
  [["onsrwv","jedchglq","nhcwl","","pu","","ri"],"kmft","x",["z",[2],["lq","ns"]],[3,"vA","KJEzABCH","NMLGF"],[]],
  [["pqrsnojidc","glmrwvu","mjvws","r","eht","d","ik"],"bfx","",["z",[2],["mr","ns"]],[3,"xC","xCDINML","HGBAzEJK"],["in"]],
  [["hmrsty","nsxwvqlkf","vqxmw","s","ci","","la"],"pugo","",["x",[2],["rs","wx"]],[-3,"pCuD","pCBGFEz","uDIHMLKJ"],[]],
  [["hmnotyx","jinsrwvqpk","tsmpv","n","de","o","qg"],"lc","uI",["z",[2],["kp","ns","ot"]],[-2,"cB","cBAFE","GHCD"],["lm","qr"]],
  [["afglmnstyx","chmrqpk","flrnt","m","ub","y","go"],"dv","H",["z",[1],["gl","hm"]],[-3,"dC","dCBAzEJK","FGLMNID"],[]],
  [["pqrwxyton","fklqvu","tkyvl","q","gm","w","xa"],"ji","s",["z",[2],["lq","ot","ns"]],[3,"yD","zEFGBC","LMHID"],[]],
  [["lmnojed","bchinstyxw","ymesh","n","va","o","iq"],"k","gr",["z",[1],["in","jo","gl"]],[-3,"cB","BCDINMLKJE","zAFGH"],["sx"]],
  [["qvwxsto","rmlgfabc","lgtwa","","dkn","f",""],"uy","h",["x",[1],["bc","lm","vw","gh"]],[-2,"uD","uDIHGFE","CBAz"],[]],
  [["tsnmhgbaf","uvqrwxy","qwgxh","","ck","b","np"],"ol","i",["x",[1],["gh","qr"]],[3,"oB","oBAzEJKL","FGHMN"],[]],
  [["abglmrsxy","tonihcde","hmgcn","","q","r","bf"],"kw","j",["z",[2],["mr","ot"]],[3,"wB","wBAzEJKLMNID","FGHC"],[]],
  [["bchmlkf","otsxwvupq","twpsh","","ij","","cy"],"dn","ar",["z",[1],["fk","hm"]],[-3,"dC","dCDINMLGF","BAzEJK"],[]],
  [["rstojidc","mnsxwvqpk","wjotq","s","bf","i",""],"hl","",["z",[2],["kp","ns","ot"]],[2,"xC","BCHI","GFAz"],[]],
  [["kpqrwxsnoj","ghmlqvu","hvlpw","q","ec","","ni"],"fy","t",["z",[1],["hm","jo"]],[3,"yD","yDINMLKJEzAB","CHGF"],["mr","rs"]],
  [["qrsnojidc","lmrwvup","insmv","r","xeg","j",""],"bh","kt",["z",[1],["jo"]],[-3,"bA","bABGHMN","zEFKL"],[]],
  [["klghcba","stojide","cbtgl","","np","i","hr"],"xmqy","f",["x",[1],["bc","gh"]],[3,"yD","yDIHMLKJEzA","CBGF"],[]],
  [["klmhide","fglqrsxyt","rqmiy","l","wv","s","hb"],"cjan","",["z",[1],["gl","hm"]],[-2,"cBaz","cBCHI","azAFG"],["ij","st"]],
  [["pqrwxyto","edihmlqvu","xvydl","q","ks","r","mn"],"gc","j",["z",[2],["lq","ot"]],[-3,"cB","cBAzEJK","CDINMLGF"],["gh"]],
  [["upqlmhide","rwxyton","modqw","","jks","h","yv"],"gc","",["x",[2],["hi","wx"]],[-3,"uD","AzEJKL","FGBCDINM"],["gh"]],
  [["chijotyx","dinsrwv","jrywn","i","eb","s","om"],"guq","",["z",[1],["in","jo"]],[3,"uz","uzEJKLMNID","CHGFA"],["qr"]],
  [["qrsxytojid","lmrwvup","smuwt","r","kc","o","xe"],"gh","n",["x",[2],["rs","mn"]],[-2,"pC","ABCHI","GFEz"],[]],
  [["bgfkpu","styxwvql","qwvfg","","nh","","pr"],"ca","mo",["z",[2],["kp","lq","mr","ns","ot"]],[-3,"cBaz","cBCDINMLKJE","azAFGH"],[]],
  [["rmnojedc","hinstyx","ioeds","n","gw","m","yb"],"lq","",["z",[1],["in","jo"]],[3,"xC","MLGFAz","BCHIN"],["lm","sx"]],
  [["upqrmnije","lqvwxst","rjixn","q","ykh","","mo"],"dg","",["z",[2],["lq","mr"]],[-3,"dC","dCDINMLGF","KJEzAB"],["xy"]],
  [["fghmnoj","cbglkpuvw","hnlpu","g","sxt","v","ke"],"qa","i",["z",[1],["gl","hm","jo","in"]],[-2,"az","azABCDI","HGFE"],[]],
  [["fklmhide","glqpuvwx","kwiqv","l","sjb","d","hc"],"na","",["z",[1],["fk","gl","hm"]],[-3,"az","azAFGHC","EJKLMNID"],["qv"]],
  [["ghinotsxwr","dchmlkpu","spclt","h","bfj","i","ov"],"ey","q",["x",[2],["cd","hi","wx"]],[3,"yDez","yDIHGBA","ezEFKLMN"],["ns"]],
  [["kpqrwxyton","dchmlqvu","vclyp","q","bf","t","wg"],"se","iA",["z",[2],["kp","lq","ot"]],[-3,"eD","eDIHMLK","zEFGBC"],[]],
  [["fgbchide","puvwrsnoj","ohrbn","","tl","s",""],"kx","",["z",[2],["ns"]],[2,"xC","xCDI","HGBAzE"],[]],
  [["bchije","dinotyxwrq","hcxtj","i","map","r","yl"],"gv","s",["z",[1],["in"]],[3,"vA","vAzEJKLMHID","CBGF"],[]],
  [["lqrsnidej","mrwxyto","ynqts","r","gkc","w","xv"],"hp","",["x",[2],["rs","wx"]],[-3,"pC","pCBAFEJ","KLGHIN"],["ij"]],
  [["vupklghc","otsxwrq","lwxrs","","dy","g","pm"],"fijb","F",["z",[1],["gl"]],[-3,"bA","bAzEJKLGH","MNIDCB"],[]],
  [["klqrsxyt","jinmrwv","wmlsq","r","eug","x",""],"dhf","op",["z",[1],["in","jo"]],[-2,"dC","dCDI","EzABGH"],["lm","st"]],
  [["pklghijed","bchmnsty","cskni","h","ao","g","lr"],"qx","",["z",[2],["kp","ns"]],[3,"xC","xCDINMLKFEz","HGBA"],[]],
  [["lmnstyxw","ghmrqvup","vuhqx","m","cb","t",""],"kf","oF",["x",[2],["mn","wx"]],[-3,"kBfA","kBCHIN","fAzEJKLG"],["pq","sx"]],
  [["lmnijedc","hmrqpuv","qrnud","m","kg","j","ib"],"os","",["x",[1],["lm","qr"]],[3,"oB","oBCDINMLKJ","HGFAz"],["di","qv"]],
  [["qlmnijedc","hmrsxyto","iedyt","m","kp","j","xg"],"bw","D",["z",[1],["hm","in"]],[2,"wB","wBCHI","GFAz"],[]],
  [["mnojedcbg","insrwxy","exjcs","n","lv","w","bq"],"fat","h",["z",[2],["ns"]],[-3,"az","azABCDINML","HGFKJ"],[]],
  [["onmhcde","lqrwxyt","qndcx","","vbg","w",""],"kp","sF",["z",[1],["hm"]],[3,"yD","LMNIDC","KJEzABGH"],["kp"]],
  [["uvwxstoj","kpqlmhide","xqhmw","","cy","o","sg"],"fn","r",["z",[2],["kp","lq","ot","mr"]],[-3,"dC","DCBAzEJ","IHMLKF"],["kl","mn"]],
  [["ejonsrw","vupklghc","norgp","","fx","u","ld"],"btq","m",["x",[1],["gh"]],[2,"tC","tCBAFE","GHID"],[]],
  [["pkfgba","hcdejotsxw","oxcgb","","iqr","","dl"],"vm","ny",["x",[2],["cd","wx"]],[3,"oB","IDCBGF","HMLKJEzA"],[]],
  [["klqrsnojedc","hmrwxyt","osxyl","r","ifv","e",""],"bpg","",["x",[2],["cd","rs","wx"]],[-3,"pC","pCBAFEJ","KLGHID"],["bg"]],
  [["cbglmnije","hmrsxyt","gnrib","m","afk","","jq"],"od","H",["x",[2],["mn","rs"]],[3,"oB","oBAzEJK","FGLMNIDC"],["di","st"]],
  [["lqrsxyt","inmrwvupkfg","xuspv","r","ojb","w",""],"ad","h",["z",[2],["kp","lq","mr"]],[-2,"azdC","azEFGB","dCHI"],[]],
  [["qlgfabc","vwrsnoj","olfws","","itd","r","ge"],"phxu","m",["z",[1],["gl","jo"]],[3,"uzxC","uzEFKLMHID","xCBG"],[]],
  [["fghmnoj","cbglkpuvw","bpnhv","g","req","k","mi"],"sxa","",["z",[1],["gl","hm","jo"]],[-3,"az","azEJKLMHID","CBGF"],["hi"]],
  [["qlmnijedc","ghmrsxy","xnldj","m","vwf","e","ip"],"ok","tH",["x",[1],["gh","lm"]],[3,"oB","oBAzEJK","CDINMLGF"],["di"]],
]

export function extraTier(id,compact=false){
  const entry=compact&&id>=40?compactBoards[id-40][4]:extensions[id-10]
  if(!entry)return null
  const [depth,links,...paths]=entry
  const size=compact||id<40?5:7, first=size*size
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
export function validExtraRoutes(id,paths,base,tier=extraTier(id)){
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
