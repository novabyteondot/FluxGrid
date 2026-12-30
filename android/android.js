// Navigation uses the game's existing controls. No JavaScript-to-Java interface.
(() => {
  const byId = id => document.getElementById(id);
  window.fluxAndroidBack = () => {
    if (byId('preferences')?.open) byId('doneOptions').click();
    else if (byId('pilotPanel')?.open) byId('closePilot').click();
    else if (byId('storyPlayer')?.open) byId(byId('storyHome')?.hidden===false?'storyHome':'storySkip').click();
    else if (byId('campaignHub')?.open && !byId('sectorDetail').hidden) byId('hubBack').click();
    else if (byId('modal')?.open) {
      const action = byId('modal').querySelector('#back, #resume, #toMenu');
      if (!action) return false;
      action.click();
    } else if (!byId('campaignHub')?.open && !byId('opening') && !byId('levels')?.disabled) {
      byId('levels')?.click();
    } else return false;
    return true;
  };
  // Compatible with WebViews that predate AbortSignal.timeout.
  if (typeof AbortSignal.timeout !== 'function') {
    AbortSignal.timeout = ms => {
      const c = new AbortController();
      setTimeout(() => c.abort(), ms);
      return c.signal;
    };
  }
})();

// The title is portrait. Let the player turn the menu either way.
// A local WebChromeClient recognizes only these three display modes.
(() => {
  const opening=document.getElementById('opening');
  const hub=document.getElementById('campaignHub');
  const story=document.getElementById('storyPlayer');
  const wallet=document.getElementById('pilotPanel');
  function updateDisplay(){
    const mode=opening.isConnected
      ? (opening.classList.contains('portraitArt')?'Title':'Play')
      : story.open?'Play':hub.open||wallet.open?'Menu':'Play';
    const caption='FluxGrid - '+mode;
    if(document.title!==caption)document.title=caption;
  }
  const displayObserver=new MutationObserver(updateDisplay);
  displayObserver.observe(opening,{attributes:true,attributeFilter:['class']});
  displayObserver.observe(document.body,{childList:true});
  for(const el of [hub,story,wallet])displayObserver.observe(el,{attributes:true,attributeFilter:['open']});
  updateDisplay();
})();
