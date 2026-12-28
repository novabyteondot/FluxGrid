// One continuous theme across the title, campaign and puzzle board.
window.fluxTheme=(()=>{
  const music=new Audio();
  music.loop=true;
  music.preload="none";
  music.src="theme.m4a";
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
    music.volume=volume;music.muted=volume===0;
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
  const canPlay=()=>!document.hidden&&!holds.size&&volume>0;
  // One player and one watchdog. Checking the playhead also catches Android
  // restoring a WebView with paused=false but no actual media progress.
  let watchdog=0, previous=null, stalled=0, lastTime=0;
  function playIfNeeded(){
    if(canPlay()&&music.paused)music.play().catch(()=>{});
  }
  function recover(){
    if(!canPlay()){syncMusic();return}
    const now=music.currentTime;
    if(!music.error&&now>0)lastTime=now;
    if(music.error||(!music.seeking&&!music.paused&&music.readyState>=2&&now===previous)){
      if(music.error||++stalled>=2){
        music.load();
        if(lastTime>0)music.currentTime=lastTime;
        stalled=0;
      }else music.pause();
    }else stalled=0;
    previous=now;
    playIfNeeded();
  }
  function syncMusic(){
    if(!canPlay()){
      clearInterval(watchdog);watchdog=0;
      previous=null;stalled=0;
      if(music.currentTime>0)lastTime=music.currentTime;
      music.pause();
      return;
    }
    if(!watchdog){
      previous=music.currentTime;
      watchdog=setInterval(recover,3000);
    }
    if(music.error)recover();
    else playIfNeeded();
  }
  function setHold(reason,pause){
    if(pause)holds.add(reason);else holds.delete(reason);
    syncMusic();
  }
  document.addEventListener("visibilitychange",syncMusic);
  window.addEventListener("pagehide",()=>setHold("page",true));
  window.addEventListener("pageshow",()=>setHold("page",false));
  window.addEventListener("focus",syncMusic);
  document.addEventListener("resume",syncMusic);
  // A puzzle drag need never produce a click. Capture the gesture before the board.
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
    window.fluxTheme("opening",["#cyfur","#flux","#replay"].includes(location.hash));
    document.body.classList.remove('opening');
    if(['#flux','#cyfur','#replay','#data-bridge'].includes(location.hash)){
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
  if(['#flux','#cyfur','#replay','#data-bridge','#phantom-wallet','#wallet'].includes(location.hash)){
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
