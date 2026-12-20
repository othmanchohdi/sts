(()=>{
 const origin=document.querySelector('.origin'),photo=origin?.querySelector('.origin-image');
 if(!origin||!photo)return;
 const glint=document.createElement('span');glint.className='origin-sparkle';glint.setAttribute('aria-hidden','true');glint.append(document.createElement('i'));origin.append(glint);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let visible=false;
 function state(){glint.classList.toggle('is-active',visible&&!document.hidden&&!reduced.matches)}
 function place(){
  if(!photo.naturalWidth)return;
  const box=photo.getBoundingClientRect(),parent=origin.getBoundingClientRect();
  const scale=Math.max(box.width/photo.naturalWidth,box.height/photo.naturalHeight);
  // Coordinates in the unchanged 1670 x 942 opening photograph; object-position is center.
  glint.style.left=(box.left-parent.left+(box.width-photo.naturalWidth*scale)/2+photo.naturalWidth*(835/1670)*scale)+'px';
  glint.style.top=(box.top-parent.top+(box.height-photo.naturalHeight*scale)/2+photo.naturalHeight*(340/942)*scale)+'px';
  glint.style.setProperty('--glint-size',Math.min(42,28*scale)+'px');
 }
 photo.addEventListener('load',place);place();
 if('ResizeObserver' in window)new ResizeObserver(place).observe(origin);else addEventListener('resize',place);
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;state()},{threshold:.1}).observe(origin);
 else{visible=true;state()}
 document.addEventListener('visibilitychange',state);reduced.addEventListener('change',state);
})();

// Three quiet highlights over the existing constellation, one every six seconds.
(()=>{
 const world=document.querySelector('.discovery-world');if(!world)return;
 const layer=document.createElement('div');layer.className='constellation-glints';layer.setAttribute('aria-hidden','true');
 layer.innerHTML="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 344 194\"><title>Aquarius constellation</title><desc>Star positions projected from the D3 Celestial Aquarius line dataset; north up and east left.</desc><defs><symbol id=\"constellation-glint-star\" viewBox=\"0 0 608.684 864.243\"><path d=\"M303.922,863.242h-.079V0c3.747-.079,7.493,2.248,9.939,6.982,2.642,5.088,3.9,11,5.009,16.685,17.393,92.5,34.036,185.112,52.3,277.412,7.888,39.878,32.655,66.582,72.686,77,47.169,12.307,94.535,23.824,141.822,35.7,15.381,3.826,22.283,9.664,22.086,18.618-.237,8.6-7.02,14.239-21.849,17.987-46.972,11.794-93.944,23.469-140.876,35.382-41.017,10.453-65.981,37.275-74.027,77.942-17.55,88.986-33.6,178.249-50.324,267.354-1.5,7.889-2.564,16.054-5.64,23.312-1.7,3.984-7.257,8.875-11,8.875Zm-.118,0h-.079c-3.786,0-9.308-4.852-11-8.875-3.116-7.258-4.141-15.423-5.64-23.312-16.722-89.1-32.774-178.367-50.364-267.354-8.006-40.667-33.01-67.489-73.948-77.942C115.8,473.847,68.827,462.172,21.855,450.378,7.065,446.631.242,440.99.006,432.391c-.237-8.954,6.744-14.792,22.086-18.618,47.287-11.873,94.614-23.39,141.783-35.7,40.07-10.413,64.877-37.117,72.725-77,18.26-92.3,34.9-184.915,52.3-277.412,1.065-5.68,2.327-11.636,4.969-16.685,2.366-4.576,5.916-6.9,9.544-6.982h.434v863.24Z\" transform=\"translate(0.5 0.5)\" /></symbol></defs><use href=\"#constellation-glint-star\" x=\"310.363\" y=\"88.850\" width=\"2.254\" height=\"3.2\" fill=\"#fff0fa\" opacity=\"0\" class=\"constellation-glint\" style=\"animation-delay:0s\" /><use href=\"#constellation-glint-star\" x=\"152.692\" y=\"18.100\" width=\"2.676\" height=\"3.8\" fill=\"#fff0fa\" opacity=\"0\" class=\"constellation-glint\" style=\"animation-delay:6s\" /><use href=\"#constellation-glint-star\" x=\"22.944\" y=\"149.020\" width=\"2.113\" height=\"3.0\" fill=\"#fff0fa\" opacity=\"0\" class=\"constellation-glint\" style=\"animation-delay:12s\" /></svg>";world.append(layer);
 const svg=layer.querySelector('svg');svg.setAttribute('aria-hidden','true');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let visible=false;
 function state(){layer.classList.toggle('is-active',visible&&!document.hidden&&!reduced.matches)}
 function place(){
  const mobile=matchMedia('(max-width:749px)').matches;
  const scale=Math.min(layer.clientWidth/344,layer.clientHeight/194);
  svg.style.width=344*scale+'px';svg.style.height=194*scale+'px';
  svg.style.left=(layer.clientWidth-344*scale)/2+'px';
  svg.style.top=(layer.clientHeight-194*scale)*(mobile?.3:.5)+'px';
 }
 place();if('ResizeObserver' in window)new ResizeObserver(place).observe(world);else addEventListener('resize',place);
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;state()},{threshold:.15}).observe(world);
 else{visible=true;state()}
 document.addEventListener('visibilitychange',state);reduced.addEventListener('change',state);
})();
