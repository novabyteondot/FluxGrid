// One continuous theme across the title, campaign and puzzle board.
window.fluxTheme=(()=>{
  // The packaged app owns a native loop. Only its volume goes over the
  // bridge. Browsers and devices without the native player use HTML audio.
  let native=window.FluxAudio, music=null, lastTime=0;
  let volume=1;
  try{
    const stored=localStorage.getItem('flux.volume');
    if(stored!==null&&Number.isFinite(+stored))volume=Math.max(0,Math.min(1,+stored));
  }catch{}
  const slider=document.getElementById('masterVolume');
  function apply(){
    window.fluxVolume=volume;
    slider.value=Math.round(volume*100);
    document.getElementById('volumeValue').textContent=slider.value+'%';
    if(music){music.volume=volume;music.muted=volume===0}
    for(const video of document.querySelectorAll('video'))video.volume=volume;
    window.dispatchEvent(new Event('fluxvolume'));
  }
  slider.oninput=()=>{
    volume=Number(slider.value)/100;
    try{localStorage.setItem('flux.volume',String(volume))}catch{}
    apply();syncMusic();
  };
  apply();
  const holds=new Set(["opening"]);
  let androidPaused=false,pageHidden=false,background=false;
  let watchdog=0,wake=0,previous=null,stalled=0;
  const permitted=()=>!holds.size&&volume>0;
  const canPlay=()=>permitted()&&!background&&!document.hidden;
  function savePosition(){
    if(music&&Number.isFinite(music.currentTime)&&music.currentTime>0)
      lastTime=music.currentTime;
  }
  function releasePlayer(){
    if(!music)return;
    savePosition();
    const old=music;music=null;
    old.pause();old.removeAttribute("src");old.load();
  }
  function playIfNeeded(){
    if(native||!canPlay())return;
    if(!music){
      const audio=music=new Audio();
      audio.loop=true;audio.volume=volume;
      if(lastTime>0)audio.addEventListener("loadedmetadata",()=>{
        if(music===audio&&lastTime<audio.duration){
          try{audio.currentTime=lastTime}catch{}
        }
      },{once:true});
      audio.src="theme.m4a";
    }
    if(music.paused)music.play().catch(()=>{});
  }
  function recover(){
    if(!canPlay()||native)return;
    // A WebView may leave play() pending indefinitely without an error.
    const time=music?.currentTime;
    stalled=music&&time===previous?stalled+1:0;
    if(music?.error||stalled>=2){
      releasePlayer();stalled=0;
    }
    previous=time;
    playIfNeeded();
  }
  function syncMusic(){
    if(native){
      try{
        // The Activity suspends playback independently of the page. This
        // preserves the desired volume even if the WebView misses resume.
        if(native.setLevel(permitted()?Math.round(volume*100):0))return;
      }catch{}
      native=null;
    }
    if(!canPlay()){
      clearInterval(watchdog);watchdog=0;clearTimeout(wake);
      previous=null;stalled=0;
      if(background)releasePlayer();
      else if(music){savePosition();music.pause()}
      return;
    }
    if(!watchdog)watchdog=setInterval(recover,3000);
    playIfNeeded();
  }
  function lifecycle(){
    const hidden=androidPaused||pageHidden||document.hidden;
    if(hidden!==background){
      background=hidden;
      window.dispatchEvent(new Event(hidden?"fluxsuspend":"fluxresume"));
    }
    syncMusic();
    if(!hidden&&!native&&canPlay()){
      clearTimeout(wake);
      wake=setTimeout(playIfNeeded,450);
    }
  }
  function setHold(reason,pause){
    if(reason==="android"){
      androidPaused=pause;
      if(!pause)pageHidden=false;
      lifecycle();
      return;
    }
    if(pause)holds.add(reason);else holds.delete(reason);
    syncMusic();
  }
  window.addEventListener("fluxaudiofallback",()=>{native=null;syncMusic()});
  document.addEventListener("visibilitychange",lifecycle);
  window.addEventListener("pagehide",()=>{pageHidden=true;lifecycle()});
  document.addEventListener("freeze",()=>{pageHidden=true;lifecycle()});
  function foreground(){
    if(!document.hidden)pageHidden=false;
    lifecycle();
  }
  window.addEventListener("pageshow",foreground);
  window.addEventListener("focus",foreground);
  document.addEventListener("resume",()=>{pageHidden=false;lifecycle()});
  for(const event of ["pointerdown","pointerup","keydown","click"]){
    document.addEventListener(event,playIfNeeded,true);
  }
  return setHold;
})();
window.fluxReady = new Promise(resolve => {
  const byId = id => document.getElementById(id);
  const layer = byId('opening'), movie = byId('cinema'), title = byId('startTitle');
  const skip = byId('skipFilm'), play = byId('playNow');
  const prefs = byId('preferences');
  let phase='company',generation=0;
  byId('doneOptions').onclick=()=>prefs.close();
  function enter(){
    phase='game';generation++;
    document.removeEventListener('visibilitychange',sync);
    movie.onended=movie.onerror=null;
    movie.pause();movie.removeAttribute('src');movie.load();
    byId('replayTitle').hidden=true;
    document.body.append(prefs);
    layer.remove();
    window.fluxTheme("opening",["#cyfur","#flux","#generator","#replay"].includes(location.hash));
    document.body.classList.remove('opening');
    if(['#flux','#cyfur','#generator','#replay','#data-bridge'].includes(location.hash)){
      resolve();return;
    }
    const menu=byId('campaignHub');
    menu.setAttribute('aria-busy','true');
    menu.oncancel=event=>event.preventDefault();
    byId('hubStars').textContent=byId('hubBalance').textContent='—';
    byId('hubSector').textContent='Campaign';
    byId('hubMission').textContent='FluxGrid';
    byId('hubLevel').textContent='Loading progress…';
    byId('hubAction').textContent='Start game';
    byId('hubSettings').onclick=()=>prefs.showModal();
    for(const button of menu.querySelectorAll('#hubPlay, .sectorTile, #showRanks, #showWallet'))button.disabled=true;
    menu.showModal();
    // Give the browser a paint before starting the 3D renderer.
    requestAnimationFrame(()=>requestAnimationFrame(resolve));
  }
  if(['#flux','#cyfur','#generator','#replay','#data-bridge','#phantom-wallet','#wallet'].includes(location.hash)){
    enter();return;
  }
  async function sync(){
    const attempt=++generation;
    if(document.hidden){movie.pause();return}
    if(phase==='game')return;
    try{
      await movie.play();
    }catch(error){
      if(attempt!==generation)return;
      if(phase==='company'||phase==='intro'){
        if(movie.error)return phase==='intro'?enter():showTitle();
        if(error.name==='NotAllowedError'&&!movie.muted){
          movie.muted=true;
          return sync();
        }
      }
    }
  }
  function showTitle(){
    if(phase==='game')return;
    phase='title';generation++;
    movie.pause();movie.onended=null;movie.onerror=null;
    // Only touch browsers should request portrait. The CSS handles unsupported locks.
    const orientation=window.screen?.orientation;
    if(orientation?.lock&&matchMedia('(pointer:coarse)').matches){
      try{
        orientation.lock('portrait').then(()=>{
          if(phase!=='title')orientation.unlock();
          else play.addEventListener('click',()=>orientation.unlock(),{once:true});
        }).catch(()=>{});
      }catch{}
    }
    layer.classList.add('portraitArt');
    title.hidden=false;
    movie.muted=true;movie.loop=true;
    movie.setAttribute('aria-label','Animated FluxGrid title');
    movie.src='title.mp4';
    window.fluxTheme('opening',false);
    sync();
  }
  movie.onclick=()=>{
    if(phase!=='title'&&movie.muted&&window.fluxVolume>0)movie.muted=false;
    if(movie.paused)sync();
  };
  skip.onclick=()=>phase==='intro'?enter():showTitle();
  byId('options').onclick=()=>{prefs.showModal();if(movie.paused)sync()};
  byId('replayTitle').onclick=()=>{prefs.close();movie.currentTime=0;sync()};
  play.onclick=()=>{
    if(phase!=='title')return;
    phase='intro';generation++;
    window.fluxTheme('opening',true);
    movie.pause();
    title.hidden=true;
    layer.classList.remove('portraitArt');
    movie.loop=false;movie.muted=window.fluxVolume===0;
    movie.setAttribute('aria-label','FluxGrid story intro');
    movie.onended=movie.onerror=enter;
    movie.src='game-intro.mp4';
    sync();
  };
  document.addEventListener('visibilitychange',sync);
  
  movie.onended=movie.onerror=showTitle;
  movie.muted=window.fluxVolume===0;movie.volume=window.fluxVolume;
  movie.src='company.mp4';
  sync();
});
