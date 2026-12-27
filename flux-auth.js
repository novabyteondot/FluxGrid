// These are the two public project settings. No elevated key belongs in the game.
(()=>{
  if(!window.supabase||location.protocol!=="https:")return;
  const url="https://feldjydtilxlcpzzcfyd.supabase.co";
  const key="sb_publishable_kuR9tdrOQtUnOFLdetwSLw_A4lFBlRf";
  const {auth}=window.supabase.createClient(url,key,{auth:{detectSessionInUrl:false}});
  let userId;
  async function session(){
    const {data,error}=await auth.getSession();
    if(error)throw error;
    return data.session;
  }
  const paymentsReleased=false
  async function request(path,body,signal){
    if(!paymentsReleased && (path==="flux-deposits" || path.startsWith("payments/") || (path==="pilot" && body)))throw Error("403");
    const current=await session();
    if(!current||current.user.id!==userId)throw Error("401");
    const res=await fetch(url+"/functions/v1/"+(path==="flux-deposits"?path:"fluxgrid/"+path),{
      method:body?"POST":"GET",cache:"no-store",redirect:"error",signal:signal||AbortSignal.timeout(10000),
      headers:{apikey:key,Authorization:"Bearer "+current.access_token,"Content-Type":"application/json"},
      ...(body?{body:JSON.stringify(body)}:{})
    });
    if(!res.ok)throw Error(String(res.status));
    const result=await res.json();
    if(!paymentsReleased && path==="pilot")return {...result,paidReady:false};
    return result;
  }
  window.fluxAccount={
    get userId(){return userId},
    request,
    async restore(){
      userId=(await session())?.user.id;
      return !!userId;
    },
    async signIn(wallet){
      // Some injected wallets wrap message signatures in an object.
      if(typeof wallet?.signMessage==="function"){
        const provider=wallet;
        wallet={publicKey:provider.publicKey,async signMessage(bytes,encoding){
          const result=await provider.signMessage(bytes,encoding);
          return result?.signature??result;
        }};
      }
      const {data,error}=await auth.signInWithWeb3({
        chain:"solana",wallet,statement:"Sign in to FluxGrid to save progress. No token transfer.",
        options:{url:location.origin+location.pathname}
      });
      if(error||!data?.session)throw Error("Sign-in failed");
      userId=data.session.user.id;
      try{
        const pilot=await request("pilot");
        if(!Array.isArray(pilot.best)||!Array.isArray(pilot.skips)||!Number.isSafeInteger(pilot.balance))throw Error("Invalid pilot");
      }
      catch(error){await auth.signOut({scope:"local"});userId=null;throw error}
      localStorage.setItem("flux.supabase","on");
      location.reload();
    },
    async signOut(){
      const {error}=await auth.signOut({scope:"local"});
      if(error)throw error;
      localStorage.removeItem("flux.supabase");
      userId=null;
      location.reload();
    }
  };
})();
