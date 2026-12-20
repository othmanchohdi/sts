(()=>{
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  if(preference.matches||!('IntersectionObserver' in window))return;
  const root=document.documentElement;
  const selectors=['.benefits-introduction','.ssland-formula-head','.discovery-copy','.labs-visual-heading','.founder-story','.footer-signature'];
  const nodes=selectors.flatMap(s=>[...document.querySelectorAll(s)]);
  const showAll=()=>{nodes.forEach(n=>n.classList.remove('is-pending'));root.classList.remove('motion-ready')};
  let observer;
  try{
    observer=new IntersectionObserver(entries=>{entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.remove('is-pending');observer.unobserve(target)}})},{threshold:.08,rootMargin:'0px 0px -24px 0px'});
    root.classList.add('motion-ready');
    nodes.forEach(n=>{const r=n.getBoundingClientRect();if(r.top>innerHeight){n.classList.add('quiet-reveal','is-pending');observer.observe(n)}});
    preference.addEventListener('change',e=>{if(e.matches){observer.disconnect();showAll()}});
    addEventListener('beforeprint',()=>{observer.disconnect();showAll()},{once:true});
    addEventListener('pageshow',e=>{if(e.persisted){observer.disconnect();showAll()} });
  }catch(e){if(observer)observer.disconnect();showAll()}
})();
