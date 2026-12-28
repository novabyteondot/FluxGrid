// These are the two public project settings. No elevated key belongs in the game.
(()=>{
  if(!window.supabase||location.protocol!=="https:")return;
  const url="https://feldjydtilxlcpzzcfyd.supabase.co";
  const key="sb_publishable_kuR9tdrOQtUnOFLdetwSLw_A4lFBlRf";
  const {auth}=window.supabase.createClient(url,key,{auth:{detectSessionInUrl:false}});
  let userId,username="";
  // User metadata is presentation only. It never authorizes account actions.
  function profileName(value){
    return typeof value==="string" && value.length<=20 && /^[\p{L}\p{N}][\p{L}\p{M}\p{N}_. -]*$/u.test(value)?value.trim():"";
  }
  async function readUsername(){
    const id=userId;
    if(!id)throw Error("401");
    const {data,error}=await auth.getUser();
    if(error||id!==userId||data?.user?.id!==id)throw Error("401");
    username=profileName(data.user?.user_metadata?.fluxgrid_username)||username;
    return username;
  }
  async function saveUsername(name){
    const id=userId;
    if(!id||!name||profileName(name)!==name)throw Error("Invalid username");
    // Re-read before saving in case this account chose a name on another device.
    const saved=await readUsername();
    if(saved)return saved;
    const current=await session();
    if(current?.user?.id!==id||userId!==id)throw Error("401");
    const {data,error}=await auth.updateUser({data:{fluxgrid_username:name}});
    if(error||userId!==id||data?.user?.id!==id||profileName(data.user?.user_metadata?.fluxgrid_username)!==name)throw Error("Name not saved");
    username=name;
    return name;
  }
  async function session(){
    const {data,error}=await auth.getSession();
    if(error)throw error;
    return data.session;
  }
  // Validate the server's token identifier before passing status to the UI.
  // The wallet only needs the result. Never forward the raw mint to a view.
  async function checkedStatus(data){
    const {mint,...status}=data;
    if(!status.enabled)return status;
    let verified=false;
    if(typeof mint==="string"&&/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(mint)){
      const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(mint));
      const pin=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
      verified=pin==="0089f904f6c3f68cd846e4fe5ad0fa973f3fc003f2c7ae18f14a280d950438d3";
    }
    return {...status,assetVerified:verified};
  }
  async function request(path,body,signal){
    const current=await session();
    if(!current||current.user.id!==userId)throw Error("401");
    const route=path==="timed-play"?"/rest/v1/rpc/flux_timed_play":
      path==="credit-leaderboard"?"/rest/v1/rpc/flux_credit_leaderboard":
      "/functions/v1/"+(path==="flux-deposits"?path:"fluxgrid/"+path);
    const res=await fetch(url+route,{
      method:body?"POST":"GET",cache:"no-store",redirect:"error",signal:signal||AbortSignal.timeout(10000),
      headers:{apikey:key,Authorization:"Bearer "+current.access_token,"Content-Type":"application/json"},
      ...(body?{body:JSON.stringify(body)}:{})
    });
    if(!res.ok)throw Error(String(res.status));
    const result=await res.json();
    if(!body&&(path==="payments/status"||path==="flux-deposits"))return checkedStatus(result);
    return result;
  }
  function loginFailure(stage,error){
    const reason=String(error?.message||"");
    const code=String(error?.code||"");
    const tag=/^[a-z_]{2,50}$/.test(code)?code:
      String(error?.status||reason).match(/^[45]\d\d$/)?.[0];
    const detail=tag?" ("+tag+")":"";
    let message;
    if(stage==="profile")message="Signed in, but FluxGrid could not load your player profile"+detail+". Retry sign-in.";
    else if(stage==="storage")message="Allow site storage in the wallet browser, then retry.";
    else if(code==="4001"||/declined|rejected by user|cancelled/i.test(reason))message="Sign-in cancelled. Approve the message in your wallet to continue.";
    else if(stage==="wallet")message="Wallet signature unavailable. Reconnect your wallet and retry.";
    else if(/redirect|origin|domain|\buri\b|\burl\b/i.test(reason))message="Supabase rejected the game URL. Check the FluxGrid redirect URL.";
    else if(/disabled|not enabled|unsupported_provider/i.test(reason+" "+code))message="Check that Solana sign-in is enabled in Supabase"+detail+".";
    else if(tag==="429"||/rate_limit/.test(code))message="Too many sign-in attempts. Wait a minute and retry.";
    else message="Supabase sign-in failed"+detail+". Check Solana login and the game redirect URL.";
    return Object.assign(new Error(message),{playerMessage:message});
  }
  window.fluxAccount={
    get userId(){return userId},
    get username(){return username},
    profileName,readUsername,saveUsername,
    request,
    async restore(){
      const user=(await session())?.user;
      userId=user?.id;
      username=profileName(user?.user_metadata?.fluxgrid_username);
      return !!userId;
    },
    async signIn(provider,connectedAddress,approval){
      let stage="wallet";
      try{
        const address=provider?.publicKey?.toString()||connectedAddress;
        if(!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address)||address!==connectedAddress)throw Error();
        const wallet={publicKey:{toBase58:()=>address},async signMessage(bytes,encoding){
          const signed=await provider.signMessage(bytes,encoding);
          const raw=signed?.signature??signed;
          const values=raw?.data??raw;
          if(values?.length!==64||!Array.from(values).every(v=>Number.isInteger(v)&&v>=0&&v<=255))throw Error();
          if(provider.publicKey&&provider.publicKey.toString()!==address)throw Error();
          stage="auth";
          return Uint8Array.from(values);
        }};
        if(typeof provider.signMessage!=="function"&&typeof provider.signIn==="function"){
          wallet.signIn=async input=>{
            const result=await provider.signIn(input);
            stage="auth";
            return result;
          };
        }
        if(approval)stage="auth";
        const {data,error}=await auth.signInWithWeb3(approval?{
          chain:"solana",message:approval.message,signature:approval.signature
        }:{
          chain:"solana",wallet,statement:"Sign in to FluxGrid to save progress. No token transfer.",
          options:{url:location.origin+location.pathname}
        });
        if(error)throw error;
        if(!data?.session)throw Error();
        userId=data.session.user.id;
        username=profileName(data.session.user.user_metadata?.fluxgrid_username);
        stage="profile";
        const pilot=await request("pilot");
        if(!Array.isArray(pilot.best)||!Array.isArray(pilot.skips)||!Number.isSafeInteger(pilot.balance))throw Error();
        stage="storage";
        localStorage.setItem("flux.supabase","on");
      }catch(error){
        if(stage==="profile"||stage==="storage"){
          userId=null;
          try{await auth.signOut({scope:"local"})}catch{}
        }
        throw loginFailure(stage,error);
      }
      location.reload();
    },
    async signOut(){
      const {error}=await auth.signOut({scope:"local"});
      if(error)throw error;
      localStorage.removeItem("flux.supabase");
      userId=null;username="";
      location.reload();
    }
  };
})();
