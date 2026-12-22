/*
  Star Sweat purchase controls. Based on the reference agency-review/purchase.js.
  Plan selection, ?plan= handling, keyboard radiogroup and the home sticky bar are
  unchanged. The preview dialog is replaced by a real Shopify cart add: the selected
  variant, plus its selling plan for subscriptions. Prices and labels come from
  the nearest section config (script[data-nd-purchase]) or the page default
  #nd-purchase-data, both from snippets/nd-purchase-data.liquid.
  Pre-order (tracked stock at 0, still sellable): the config already carries the
  pre-order labels, and the cart line gets a visible pre-order property.
  Sold out: the button stays disabled.
*/
(()=>{
 const root=document.documentElement;
 const parse=el=>{try{return JSON.parse(el?.textContent||'{}')}catch(e){return {}}};
 // Page default (theme settings), overridden per section by a product chosen on that section.
 const fallback=parse(document.getElementById('nd-purchase-data'));
 const configs=new Map();
 const configFor=el=>{const root=el?.closest('[data-nd-purchase-root]');if(!root)return fallback;if(!configs.has(root)){const own=parse(root.querySelector('script[data-nd-purchase]'));configs.set(root,own.labels?own:fallback);}return configs.get(root);};
 const hasOrder=document.querySelector('[data-order]');
 let plan='sub',busy=false;
 function setStatus(text,scope){const root=scope?.closest('[data-nd-purchase-root]');(root?root.querySelectorAll('[data-nd-status]'):document.querySelectorAll('[data-nd-status]')).forEach(el=>el.textContent=text||'');if(root&&text)document.querySelectorAll('[data-nd-status]').forEach(el=>{if(!root.contains(el))el.textContent='';});}
 function setPlan(value){
  plan=value==='once'?'once':'sub';root.dataset.sslandPlan=plan;
  document.querySelectorAll('[data-plan]').forEach(el=>{const selected=el.dataset.plan===plan;el.setAttribute('aria-checked',String(selected));el.tabIndex=selected?0:-1;});
  document.querySelectorAll('[name="quick-plan"]').forEach(el=>el.checked=el.value===plan);
  document.querySelectorAll('[data-order-label]').forEach(el=>{const labels=configFor(el).labels||{};const text=plan==='sub'?(el.closest('.quick-buy')?labels.subQuick:labels.sub):labels.once;if(text)el.textContent=text;});
  document.querySelectorAll('[data-quick-terms]').forEach(el=>{const terms=configFor(el).terms||{};const text=plan==='sub'?terms.sub:terms.once;if(text)el.textContent=text;});
  setStatus('');
 }
 document.querySelectorAll('[name="quick-plan"]').forEach(el=>el.addEventListener('change',()=>setPlan(el.value)));
 document.querySelectorAll('[data-plan]').forEach(el=>el.addEventListener('click',()=>setPlan(el.dataset.plan)));
 document.querySelectorAll('[data-select-plan]').forEach(el=>el.addEventListener('click',()=>setPlan(el.dataset.selectPlan)));
 document.querySelectorAll('[role="radiogroup"]').forEach(group=>group.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'].includes(e.key)){e.preventDefault();setPlan(e.key==='Home'?'sub':e.key==='End'?'once':plan==='sub'?'once':'sub');group.querySelector('[data-plan="'+plan+'"]').focus();}}));

 async function order(event){
  if(busy)return;
  const button=event.currentTarget,data=configFor(button),messages=data.messages||{};
  if(!data.variantId){setStatus(messages.noProduct,button);return;}
  if(!data.available){setStatus(messages.soldOut||messages.unavailable,button);return;}
  if(plan==='sub'&&!data.sellingPlanId){setStatus(messages.noSubscription,button);return;}
  if(plan==='once'&&data.requiresSellingPlan){setStatus(messages.unavailable,button);return;}
  const item={id:data.variantId,quantity:1};if(plan==='sub')item.selling_plan=data.sellingPlanId;
  if(data.preorder&&data.preorderProperty)item.properties={[data.preorderProperty]:'Yes'};
  const buttons=[...document.querySelectorAll('[data-order]')];
  busy=true;buttons.forEach(b=>{b.disabled=true;b.setAttribute('aria-busy','true');});setStatus(messages.adding,button);
  try{
   const response=await fetch(data.cartAddUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({items:[item]})});
   const result=await response.json().catch(()=>({}));
   if(!response.ok)throw new Error(result.description||result.message||messages.error);
   location.href=data.afterAddUrl;
  }catch(error){
   setStatus(error.message||messages.error,button);
   busy=false;release();
  }
 }
 function release(){document.querySelectorAll('[data-order]').forEach(b=>{b.disabled=configFor(b).available===false;b.removeAttribute('aria-busy');});}
 document.querySelectorAll('[data-order]').forEach(button=>button.addEventListener('click',order));
 addEventListener('pageshow',e=>{if(e.persisted){busy=false;release();setStatus('');}});

 const sticky=document.querySelector('.ssland-sticky-bar'),origin=document.querySelector('.origin'),offer=document.getElementById('offer'),footer=document.querySelector('footer');
 const cta=sticky?.querySelector('.ssland-sticky-bar-cta');if(cta)cta.addEventListener('click',()=>setPlan(cta.dataset.selectPlan||'sub'));
 if(hasOrder)setPlan(new URLSearchParams(location.search).get('plan')==='once'?'once':'sub');
 if(!sticky||!origin||!offer||!footer)return;
 let queued=false;
 function update(){const shown=scrollY>24,over=origin.getBoundingClientRect().bottom<=sticky.offsetHeight;sticky.classList.toggle('visible',shown);sticky.inert=!shown;sticky.classList.toggle('over-content',over);const o=offer.getBoundingClientRect();if(cta)cta.hidden=!(over&&(o.top>innerHeight||o.bottom<0)&&footer.getBoundingClientRect().top>innerHeight);queued=false;}
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update);}},{passive:true});addEventListener('resize',update);update();
})();
