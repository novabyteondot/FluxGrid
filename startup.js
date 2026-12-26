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
  const clips = {company:'company.mp4', title:'title.mp4', intro:null};
  let phase, generation=0, muted=false;
  try{muted=localStorage.getItem('flux.muted')==='1'}catch{}
  window.fluxTheme("mute",muted);
  function setMuted(value){
    window.fluxTheme("mute",value);
    muted=value;
    try{localStorage.setItem('flux.muted',value?'1':'0')}catch{}
  }
  function disposeMovie(){
    generation++;
    movie.onended=movie.onerror=null;
    movie.pause();
    movie.removeAttribute('src');
    movie.load();
  }
  function enter(){
    phase='game';
    document.removeEventListener('visibilitychange',sync);
    disposeMovie();
    layer.remove();
    window.fluxTheme("opening",["#cyfur","#flux","#replay"].includes(location.hash));
    document.body.classList.remove('opening');
    resolve();
  }
  if(['#flux','#cyfur','#replay','#data-bridge'].includes(location.hash)){
    enter();
    return;
  }
  function finishFilm(){
    if(phase==='company')return film('title');
    if(phase==='intro')return enter();
    if(phase!=='title')return;
    phase='menu';
    disposeMovie();
    layer.classList.add('onTitle');
    title.hidden=false;
  }
  function labelSound(){
    sound.hidden=phase==='title';
    sound.textContent=movie.muted?'Sound off':'Sound on';
    sound.setAttribute('aria-pressed',String(!movie.muted));
  }
  async function sync(){
    if(!clips[phase])return;
    const attempt=++generation;
    if(document.hidden){movie.pause();return}
    try{await movie.play()}
    catch(error){
      if(attempt!==generation)return;
      if(error.name==='NotAllowedError'&&!movie.muted){
        movie.muted=true;labelSound();return sync();
      }
      if(movie.error)return finishFilm();
      sound.hidden=false;
      sound.textContent='Play video';
    }
  }
  function film(name){
    phase=name;
    movie.pause();
    window.fluxTheme("opening",name!=="title");
    layer.classList.toggle('portraitArt',name==='title');
    layer.classList.remove('onTitle');
    title.hidden=true;
    movie.onended=movie.onerror=finishFilm;
    movie.muted=muted||name==='title';
    movie.src=clips[name];
    labelSound();sync();
  }
  skip.onclick=finishFilm;
  sound.onclick=()=>{
    if(phase!=='title'){
      setMuted(movie.paused?false:!movie.muted);
      movie.muted=muted;
    }
    labelSound();if(movie.paused)sync();
  };
  function showAudio(){
    audio.textContent=muted?'Sound off':'Sound on';
    audio.setAttribute('aria-pressed',String(!muted));
  }
  byId('options').onclick=()=>{showAudio();prefs.showModal()};
  audio.onclick=()=>{setMuted(!muted);showAudio()};
  byId('replayTitle').onclick=()=>{prefs.close();film('title')};
  byId('doneOptions').onclick=()=>prefs.close();
  play.onclick=()=>{
    if(phase!=='menu')return;
    if(clips.intro)film('intro');
    else enter();
  };
  document.addEventListener('visibilitychange',sync);
  film('company');
});
