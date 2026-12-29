{
const $$=(q,r=document)=>[...r.querySelectorAll(q)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

// header: mobile menu + shrink on scroll
const nav=document.getElementById('nav'),mb=document.getElementById('mbtn'),hd=document.querySelector('body>header');
mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
const onScroll=()=>hd.classList.toggle('sc',scrollY>24);
addEventListener('scroll',onScroll,{passive:true});onScroll();

// scroll reveal (staggered within each group)
const groups=['main h2','.band>.wrap>.lead','.vals>*','.diff>*','.steps>.step','.svcs>*','.prod','.logos>*','.grid2>*','.grid3>*','.commit>*','.hub .mod','.flow>.stage','.jobs>*','.cbig>*','.quote blockquote','.cinfo>*'];
const items=new Set();
groups.forEach(g=>$$(g).forEach(el=>{if(el.closest('.hero,.ph'))return;const sib=[...el.parentElement.children].filter(c=>c.matches(g));el.style.setProperty('--d',Math.min(sib.indexOf(el),6)*0.08+'s');items.add(el)}));
$$('.band:not(.hero):not(.ph) h2').forEach(h=>items.add(h));
items.forEach(el=>el.classList.add('rv'));
const show=el=>el.classList.add('in');
if(reduce||!('IntersectionObserver' in window)){items.forEach(show)}
else{
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(e.target);io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  items.forEach(el=>io.observe(el));
  setTimeout(()=>items.forEach(show),6000); // never leave content hidden
}

// count-up figures
const fmt=(v,d)=>v.toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d}).replace('-','−');
$$('[data-count]').forEach(el=>{
  const to=+el.dataset.count,d=+el.dataset.dec||0,pre=el.dataset.pre||'',suf=el.dataset.suf||'';
  const set=v=>el.textContent=pre+fmt(v,d)+suf;
  if(reduce){set(to);return}
  const t0=performance.now()+500,dur=1600;
  const step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/dur)),e=1-(1-k)**3;set(to*e);if(k<1)requestAnimationFrame(step)};
  set(0);requestAnimationFrame(step);
});

// dialogs
document.addEventListener('click',e=>{
  const o=e.target.closest('[data-open]');
  if(o){const d=document.getElementById(o.dataset.open);if(d){const ok=d.querySelector('.ok');if(ok){ok.textContent='';ok.classList.remove('err')}
    if(o.dataset.pick){const sel=d.querySelector('select[name=brochure]');if(sel)sel.value=o.dataset.pick}
    try{d.showModal()}catch(_){d.setAttribute('open','')}}}
  const c=e.target.closest('[data-close]');if(c)c.closest('dialog').close();
});
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));

// forms: post to the site's existing PHP handler, with loading and result states
$$('form[data-mock]').forEach(f=>f.addEventListener('submit',async e=>{
  e.preventDefault();
  const btn=f.querySelector('[type=submit]'),ok=f.querySelector('.ok');
  btn.disabled=true;btn.classList.add('loading');ok.textContent='';ok.classList.remove('err');
  try{
    const r=await fetch(f.action,{method:'POST',body:new URLSearchParams(new FormData(f))});
    if(!r.ok)throw 0;
    ok.textContent='Votre message a été envoyé avec succès.';f.reset();
  }catch(_){
    ok.textContent="Envoi indisponible dans cet aperçu : sur le site, ce formulaire est relié au service d'envoi existant.";ok.classList.add('err');
  }
  btn.disabled=false;btn.classList.remove('loading');
}));
}
