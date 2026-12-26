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
  let phase='company',generation=0,muted=false;
  try{muted=localStorage.getItem('flux.muted')==='1'}catch{}
  window.fluxTheme("mute",muted);
  function labels(){
    audio.textContent=sound.textContent=muted?'Sound off':'Sound on';
    for(const item of [audio,sound])item.setAttribute('aria-pressed',String(!muted));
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
    }catch(error){
      if(attempt!==generation)return;
      if(phase==='company'||phase==='intro'){
        if(movie.error)return phase==='intro'?enter():showTitle();
        if(error.name==='NotAllowedError'&&!movie.muted){
          movie.muted=true;
          sound.textContent='Sound off';
          sound.setAttribute('aria-pressed','false');
          return sync();
        }
      }
    }
  }
  function showTitle(){
    if(phase==='game')return;
    phase='title';generation++;
    movie.pause();movie.onended=null;movie.onerror=null;
    layer.classList.add('portraitArt');
    title.hidden=false;
    movie.muted=true;movie.loop=true;
    movie.setAttribute('aria-label','Animated FluxGrid title');
    movie.src='title.mp4';
    window.fluxTheme('opening',false);
    sync();
  }
  movie.onclick=()=>{
    if(phase!=='title'&&movie.muted&&!muted)setMuted(false);
    if(movie.paused)sync();
  };
  skip.onclick=()=>phase==='intro'?enter():showTitle();
  sound.onclick=()=>{setMuted(!movie.muted);if(movie.paused)sync()};
  byId('options').onclick=()=>{labels();prefs.showModal();if(movie.paused)sync()};
  audio.onclick=()=>setMuted(!muted);
  byId('replayTitle').onclick=()=>{prefs.close();movie.currentTime=0;sync()};
  byId('doneOptions').onclick=()=>prefs.close();
  play.onclick=()=>{
    if(phase!=='title')return;
    phase='intro';generation++;
    window.fluxTheme('opening',true);
    movie.pause();
    title.hidden=true;
    layer.classList.remove('portraitArt');
    movie.loop=false;movie.muted=muted;
    movie.setAttribute('aria-label','FluxGrid story intro');
    movie.onended=movie.onerror=enter;
    movie.src='game-intro.mp4';
    labels();sync();
  };
  document.addEventListener('visibilitychange',sync);
  labels();
  movie.onended=movie.onerror=showTitle;
  movie.muted=muted;movie.volume=1;
  movie.src='company.mp4';
  sync();
});
