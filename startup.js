// One continuous theme across the title, campaign and puzzle board.
window.fluxTheme=(()=>{
  const music=new Audio();
  music.loop=true;
  music.preload="none";
  music.src="theme.m4a";
  const holds=new Set(["opening"]);
  function syncMusic(){
    if(holds.size||document.hidden){music.pause();return}
    if(music.paused)music.play().catch(()=>{}); // Retry on the next user gesture.
  }
  document.addEventListener("visibilitychange",syncMusic);
  document.addEventListener("click",syncMusic);
  window.addEventListener("pagehide",()=>music.pause());
  window.addEventListener("pageshow",syncMusic);
  return (reason,pause)=>{
    if(pause)holds.add(reason);else holds.delete(reason);
    syncMusic();
  };
})();
window.fluxReady = new Promise(resolve => {
  const byId = id => document.getElementById(id);
  const layer = byId('opening'), movie = byId('cinema'), title = byId('startTitle');
  const skip = byId('skipFilm'), sound = byId('filmAudio'), play = byId('playNow');
  const prefs = byId('preferences'), audio = byId('toggleAudio');
  const unlock=byId('enableIntro');
  let phase='company',generation=0,muted=false;
  try{muted=localStorage.getItem('flux.muted')==='1'}catch{}
  window.fluxTheme("mute",muted);
  function labels(){
    audio.textContent=sound.textContent=muted?'Sound off':'Sound on';
    for(const item of [audio,sound])item.setAttribute('aria-pressed',String(!muted));
    unlock.querySelector('b').textContent=muted?'Play intro':'Play with sound';
  }
  function setMuted(value){
    muted=value;
    movie.muted=phase==='title'||value;
    window.fluxTheme("mute",value);
    try{localStorage.setItem('flux.muted',value?'1':'0')}catch{}
    labels();
  }
  function enter(){
    phase='game';generation++;
    document.removeEventListener('visibilitychange',sync);
    movie.onended=movie.onerror=null;
    movie.pause();movie.removeAttribute('src');movie.load();
    layer.remove();
    window.fluxTheme("opening",["#cyfur","#flux","#replay"].includes(location.hash));
    document.body.classList.remove('opening');
    resolve();
  }
  if(['#flux','#cyfur','#replay','#data-bridge'].includes(location.hash)){
    enter();return;
  }
  async function sync(){
    const attempt=++generation;
    if(document.hidden){movie.pause();return}
    if(phase==='game')return;
    try{
      await movie.play();
      if(attempt===generation)unlock.hidden=true;
    }catch(error){
      if(attempt!==generation)return;
      if(phase==='company'){
        if(movie.error)return showTitle();
        // Keep the original soundtrack and wait for a gesture instead of silently autoplaying.
        unlock.hidden=false;
      }
    }
  }
  function showTitle(){
    if(phase==='game')return;
    phase='title';generation++;
    movie.pause();movie.onended=null;movie.onerror=null;
    unlock.hidden=true;
    layer.classList.add('portraitArt');
    title.hidden=false;
    movie.muted=true;movie.loop=true;
    movie.setAttribute('aria-label','Animated FluxGrid title');
    movie.src='title.mp4';
    window.fluxTheme('opening',false);
    sync();
  }
  skip.onclick=showTitle;
  unlock.onclick=()=>{unlock.hidden=true;sync()};
  sound.onclick=()=>{setMuted(!muted);if(movie.paused)sync()};
  byId('options').onclick=()=>{labels();prefs.showModal();if(movie.paused)sync()};
  audio.onclick=()=>setMuted(!muted);
  byId('replayTitle').onclick=()=>{prefs.close();movie.currentTime=0;sync()};
  byId('doneOptions').onclick=()=>prefs.close();
  play.onclick=()=>{if(phase==='title')enter()};
  document.addEventListener('visibilitychange',sync);
  labels();
  movie.onended=movie.onerror=showTitle;
  movie.muted=muted;movie.volume=1;
  movie.src='company.mp4';
  sync();
});
