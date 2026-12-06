const nv=document.querySelector('nav'),bg=document.querySelector('.burger');
const setNav=o=>{nv.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>setNav(!nv.classList.contains('open'));
nv.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
document.addEventListener('keydown',e=>{if(e.key=='Escape')setNav(false)});
document.addEventListener('click',e=>{if(!e.target.closest('header'))setNav(false)});
/* ---------- появление блоков при прокрутке: элементы, вошедшие в экран вместе, идут «волной» ---------- */
function reveal(list){
  list=[...list];if(!list.length)return;
  const show=(el,k)=>{el.style.setProperty('--i',Math.min(k,5));el.classList.add('in');setTimeout(()=>el.classList.add('done'),1500)};
  if(!('IntersectionObserver' in window)){list.forEach(el=>el.classList.add('in','done'));return}
  const io=new IntersectionObserver(es=>{let k=0;es.forEach(x=>{if(x.isIntersecting){show(x.target,k++);io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  list.forEach(el=>{if(!el.classList.contains('in'))io.observe(el)});
}
window.reveal=reveal;reveal(document.querySelectorAll('.rv'));
document.querySelectorAll('.steps .step').forEach((s,i)=>s.style.setProperty('--i',i));
let nb=null;function badge(){let n=0;try{const o=JSON.parse(localStorage.getItem('kh')||'{}');for(const v of Object.values(o))n+=Math.min(99,Math.max(0,Math.floor(+v)||0))}catch(e){}document.querySelectorAll('#cc').forEach(e=>e.textContent=n);if(nb!==null&&n>nb){const l=document.querySelector('.cartlnk');if(l){l.classList.remove('bump');void l.offsetWidth;l.classList.add('bump')}}nb=n}badge();
const SRC=[(i,d)=>`https://d7z22c0gz59ng.cloudfront.net/cms/img/usr/item/${d}/${i}/${i}_1.jpg`,(i,d)=>`https://d7z22c0gz59ng.cloudfront.net/japan_contents/img/usr/item/${d}/${i}/${i}_1.jpg`,(i,d)=>`https://www.tamiya.com/japan_contents/img/usr/item/${d}/${i}/${i}_s.jpg`];
const timg=id=>SRC[0](id,id[0]);
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!='IMG'||!i.dataset.id)return;const n=(+i.dataset.f||0)+1,id=i.dataset.id;if(n<SRC.length){i.dataset.f=n;i.src=SRC[n](id,id[0])}else i.replaceWith(Object.assign(document.createElement('div'),{className:'noimg',textContent:'京'}))},true);
document.addEventListener('load',e=>{const i=e.target;if(i.tagName=='IMG'&&i.dataset.id)i.classList.add('ok')},true);
const sh=document.getElementById('share');
if(sh)sh.onclick=async()=>{const d={title:document.title,url:location.href};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);sh.textContent='Ссылка скопирована ✓'}}catch(e){}};
/* ---------- прокрутка: инерция колеса, полоса прогресса, лёгкий параллакс ---------- */
(()=>{
const root=document.documentElement,hd=document.querySelector('header');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const maxY=()=>Math.max(0,root.scrollHeight-innerHeight),clampY=v=>Math.min(maxY(),Math.max(0,v));
let cur=scrollY,aim=scrollY,run=false;
function loop(){const d=aim-cur;cur=Math.abs(d)<.4?aim:cur+d*.11;scrollTo({top:cur,behavior:'instant'});if(cur!==aim)requestAnimationFrame(loop);else run=false}
function smoothTo(y){if(reduce||!fine){scrollTo({top:y,behavior:reduce?'auto':'smooth'});return}aim=clampY(y);if(!run){cur=scrollY;run=true;requestAnimationFrame(loop)}}
if(fine&&!reduce){
  addEventListener('wheel',e=>{
    if(e.ctrlKey||e.metaKey||e.defaultPrevented||root.classList.contains('lock'))return;
    if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||!maxY())return;
    if(e.target.closest&&e.target.closest('.cart,.modal,textarea,select'))return;
    e.preventDefault();
    if(!run){cur=aim=scrollY}
    aim=clampY(aim+e.deltaY*(e.deltaMode===1?34:e.deltaMode===2?innerHeight:1));
    if(!run){run=true;requestAnimationFrame(loop)}
  },{passive:false});
  addEventListener('scroll',()=>{if(!run)cur=aim=scrollY},{passive:true});
}
const UP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
const tb=document.createElement('button');tb.type='button';tb.className='top';tb.innerHTML=UP;tb.setAttribute('aria-label','Наверх');tb.onclick=()=>smoothTo(0);document.body.appendChild(tb);
const pr=document.createElement('div');pr.className='prog';pr.setAttribute('aria-hidden','true');document.body.appendChild(pr);
let tk=false;
let ly=scrollY;
function frame(){tk=false;const y=scrollY,m=maxY(),dy=y-ly;ly=y;
  if(y>420&&dy>5&&!nv.classList.contains('open'))hd.classList.add('hide');else if(dy<-5||y<320)hd.classList.remove('hide');
  root.style.setProperty('--sy',Math.min(y,1400));pr.style.setProperty('--p',m?(y/m).toFixed(4):0);tb.classList.toggle('on',y>600);hd.classList.toggle('sc',y>20)}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();
hd.addEventListener('focusin',()=>hd.classList.remove('hide'));
/* бегущая строка ускоряется, пока вы листаете страницу */
const mq=document.querySelector('.mq div');let vel=0,my=scrollY,mrun=false;
function mtick(){const y=scrollY;vel+=(Math.abs(y-my)-vel)*.08;my=y;const a=mq.getAnimations()[0];if(a)a.playbackRate=1+Math.min(vel/5,6);if(vel>.05)requestAnimationFrame(mtick);else{mrun=false;if(a)a.playbackRate=1}}
if(mq&&!reduce)addEventListener('scroll',()=>{if(!mrun){mrun=true;my=scrollY;requestAnimationFrame(mtick)}},{passive:true});
})();
/* ---------- плавный переход между страницами ---------- */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a[href]');
    if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
    let u;try{u=new URL(a.href,location.href)}catch(x){return}
    if(u.origin!==location.origin||!/(\.html?|\/)$/.test(u.pathname))return;
    if(u.pathname===location.pathname&&u.search===location.search)return;
    e.preventDefault();document.documentElement.classList.add('leave');setTimeout(()=>{location.href=a.href},240);
  });
  addEventListener('pageshow',e=>{if(e.persisted)document.documentElement.classList.remove('leave')});
}
/* ---------- подсветка карточки следует за курсором ---------- */
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});

/* Форма: если сайт открыт через наш Node-сервер — отправляем на /api/contact, иначе открываем письмо (mailto) */
const cf=document.getElementById('cf');
async function sendApi(data){
  if(!location.protocol.startsWith('http'))return 0;
  const ac=new AbortController(),t=setTimeout(()=>ac.abort(),6000);
  try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:ac.signal});return r.status}
  catch(e){return 0}finally{clearTimeout(t)}
}
if(cf)cf.addEventListener('submit',async e=>{
  e.preventDefault();
  const f=new FormData(cf),d={name:(f.get('Имя')||'').trim(),email:(f.get('Email')||'').trim(),message:(f.get('Сообщение')||'').trim(),website:f.get('website')||''},o=document.getElementById('ok');
  if(!d.name||!/^\S+@\S+\.\S+$/.test(d.email)){o.className='note er';o.textContent='Укажите имя и корректный e-mail.';(!d.name?cf.elements['Имя']:cf.elements['Email']).focus();return}
  const btn=cf.querySelector('button');btn.disabled=true;
  const st=await sendApi(d);btn.disabled=false;
  if(st===200){o.className='note ok';o.textContent='Сообщение отправлено. Мы свяжемся с вами по e-mail.';cf.reset();return}
  if(st===429){o.className='note er';o.textContent='Слишком много запросов. Попробуйте через минуту.';return}
  const body=`Имя: ${d.name}\nE-mail: ${d.email}\n\n${d.message||'(без текста)'}`;
  o.className='note ok';o.innerHTML='Письмо подготовлено. Если почтовая программа не открылась — <a href="#" id="cp" style="color:var(--red);font-weight:700">скопируйте текст</a> и отправьте на info@kyoto-hobby.ru.';
  document.getElementById('cp').onclick=ev=>{ev.preventDefault();navigator.clipboard&&navigator.clipboard.writeText(body).catch(()=>{});ev.target.textContent='скопировано ✓'};
  location.href='mailto:info@kyoto-hobby.ru?subject='+encodeURIComponent('Сообщение с сайта')+'&body='+encodeURIComponent(body);
});
/* цифры в блоке статистики плавно «набираются» при прокрутке (без анимации — если включено «уменьшить движение») */
addEventListener('DOMContentLoaded',()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
  document.querySelectorAll('.stats b').forEach(b=>{
    const t=b.textContent.trim();if(!/^\d+\+?$/.test(t))return;
    const n=parseInt(t),suf=t.endsWith('+')?'+':'';b.textContent='0';
    const o=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;o.disconnect();const t0=performance.now();
      (function f(t1){const k=Math.min(1,(t1-t0)/1200);b.textContent=Math.round(n*(1-Math.pow(1-k,3)))+(k===1?suf:'');if(k<1)requestAnimationFrame(f)})(t0)},{threshold:.6});
    o.observe(b)});
});
/* заявка, открытая в другой вкладке, обновляет счётчик здесь */
addEventListener('storage',e=>{if(e.key==='kh')badge()});
