(()=>{
 const toggle=document.querySelector('.menu-toggle'),menu=document.getElementById('site-menu');if(!toggle||!menu)return;
 function close(){toggle.setAttribute('aria-expanded','false');menu.classList.remove('is-open');toggle.querySelector('span').textContent='+';}
 toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));menu.classList.toggle('is-open',open);toggle.querySelector('span').textContent=open?'−':'+';});
 menu.addEventListener('click',e=>{if(e.target.closest('a'))close();});
 document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!toggle.contains(e.target))close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){close();toggle.focus();}});
 matchMedia('(min-width:750px)').addEventListener('change',close);
 // Opening a linked study should reveal the cited context immediately.
 function reveal(){const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const target=document.getElementById(id);if(target?.matches('details'))target.open=true;}
 addEventListener('hashchange',reveal);reveal();
})();
