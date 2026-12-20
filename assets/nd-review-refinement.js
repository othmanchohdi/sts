(()=>{
 // Native hash navigation cannot reveal closed ancestors of research targets.
 const revealHash=()=>{let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}if(!id)return;const target=document.getElementById(id);if(!target)return;for(let n=target;n;n=n.parentElement){if(n.tagName==='DETAILS')n.open=true;}};
 addEventListener('hashchange',revealHash);revealHash();
 // Re-align direct links after reserved images and web fonts settle, only if the reader has not moved.
 const initial=location.hash;let touched=false;const stop=()=>{touched=true};for(const e of ['wheel','touchstart','pointerdown','keydown'])addEventListener(e,stop,{once:true,passive:true});
 addEventListener('load',()=>{if(!initial)return;Promise.resolve(document.fonts?.ready).then(()=>{if(touched||location.hash!==initial)return;revealHash();const t=document.getElementById(decodeURIComponent(initial.slice(1)));t?.scrollIntoView({behavior:'instant',block:'start'});});},{once:true});
})();
