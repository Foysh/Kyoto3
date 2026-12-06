const get=id=>P.find(x=>x.id==id),img=id=>timg(id);
document.getElementById('feat').innerHTML=['24351','61118','35146','14130'].map(id=>{const p=get(id);return`<a class="card prod rv" href="catalog.html?q=${id}"><div class="im"><span class="pill">${PILL(p)}</span><img loading="lazy" decoding="async" referrerpolicy="no-referrer" data-id="${id}" src="${img(id)}" alt="${p.n}"></div><div class="bd"><h3>${p.n}</h3><div class="meta">${SHORT[p.c]} · № ${id}</div></div></a>`}).join('');
reveal(document.querySelectorAll('#feat .rv'));
const KIT=['74001','74004','87038','87030'];
document.getElementById('kimg').innerHTML=KIT.map(id=>`<div class="im"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" data-id="${id}" src="${img(id)}" alt="${get(id).n}"></div>`).join('');
document.getElementById('kit').onclick=()=>{let c={};try{c=JSON.parse(localStorage.getItem('kh')||'{}')}catch(e){}KIT.forEach(id=>c[id]=(c[id]||0)+1);try{localStorage.setItem('kh',JSON.stringify(c))}catch(e){}badge();location.href='catalog.html?cart=1'};
/* slider */
const IC={l:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',pause:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1h3v10H2zM7 1h3v10H7z"/></svg>',play:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1l8 5-8 5z"/></svg>'};
const SL=[['24300','Nissan GT-R','Автомобили · 1:24','catalog.html?c=cars'],['61040','P-51D Mustang','Авиация · 1:48','catalog.html?c=air'],['35203','Jagdpanther','Военная техника · 1:35','catalog.html?c=mil'],['74001','Всё для первой сборки','Инструменты и материалы','catalog.html?c=tools']];
const sl=document.getElementById('sl');let cur=0,timer,paused=false;
sl.innerHTML=`<div class="tr">${SL.map(([id,t,s,h],i)=>`<div class="s" role="group" aria-roledescription="slide" aria-label="${i+1} из ${SL.length}"><div><span class="tag">${s}</span><p class="stl">${t}</p><p class="lead">Японские сборные модели и инструменты в каталоге «Киото Хобби».</p><a class="btn" href="${h}">Смотреть в каталоге</a></div><div class="im"><img referrerpolicy="no-referrer" data-id="${id}" src="${img(id)}" alt="${get(id).n}"></div></div>`).join('')}</div><button type="button" class="sb p" aria-label="Назад">${IC.l}</button><button type="button" class="sb n" aria-label="Вперёд">${IC.r}</button><button type="button" class="sb pp" aria-label="Остановить автопрокрутку" aria-pressed="false">${IC.pause}</button><div class="dots">${SL.map((_,i)=>`<button type="button" aria-label="Слайд ${i+1}"></button>`).join('')}</div>`;
const tr=sl.querySelector('.tr'),dots=[...sl.querySelectorAll('.dots button')],slides=[...sl.querySelectorAll('.s')];
function go(i){cur=(i+SL.length)%SL.length;tr.style.transform=`translateX(-${cur*100}%)`;dots.forEach((d,k)=>{d.classList.toggle('on',k==cur);d.setAttribute('aria-current',k==cur)});slides.forEach((e,k)=>{e.classList.toggle('act',k==cur);e.toggleAttribute('inert',k!=cur)})}
function play(){clearInterval(timer);if(paused)return;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>go(cur+1),5500)}
sl.querySelector('.p').onclick=()=>{go(cur-1);play()};sl.querySelector('.n').onclick=()=>{go(cur+1);play()};
dots.forEach((d,i)=>d.onclick=()=>{go(i);play()});
sl.addEventListener('mouseenter',()=>clearInterval(timer));sl.addEventListener('mouseleave',play);sl.addEventListener('focusin',()=>clearInterval(timer));
let x0=null;sl.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});sl.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50){go(cur+(d<0?1:-1));play()}x0=null});
go(0);play();
const pb=sl.querySelector('.pp');pb.onclick=()=>{paused=!paused;pb.innerHTML=paused?IC.play:IC.pause;pb.setAttribute('aria-label',paused?'Включить автопрокрутку':'Остановить автопрокрутку');pb.setAttribute('aria-pressed',paused);tr.setAttribute('aria-live',paused?'polite':'off');if(paused)clearInterval(timer);else play()};
const nm=document.getElementById('nmod');if(nm)nm.textContent=P.length;
