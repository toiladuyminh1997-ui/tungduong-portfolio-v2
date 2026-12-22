import {ME,WORK} from './data.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],page=document.body.dataset.page;
export const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const AR='<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10h15M11 4l6 6-6 6"/></svg>',PL=(t='')=>`<div class="pl" aria-hidden="true"><s>+</s><s>+</s>${t?`<span class="cap">${t}</span>`:'<s>+</s>'}<s>+</s><s>+</s></div>`;
const src=c=>c.startsWith('../')?c.slice(3):'img/'+c;
const card=w=>`<a class="card up" href="project.html?p=${w.id}" data-tags="${w.tags}"><div class="im"><img src="${src(w.cover)}" alt="${w.title}" loading="lazy" style="object-position:${w.pos||'50% 50%'}"></div><p class="cap">${w.tags.join(' • ')}</p><h3>${AR}<span>${w.title}</span></h3></a>`;
const NAV=[['Home','index.html','home'],['About me','about.html','about'],['Projects','projects.html','projects']],NEXT={home:NAV[1],about:NAV[2],projects:NAV[1],project:NAV[2]};
// ---- shell
document.body.insertAdjacentHTML('afterbegin',`<div class="ld" aria-hidden="true"><b>0</b></div><header class="hd"><a class="logo" href="index.html">${ME.name}</a><nav><a class="pill dk tk1" href="mailto:${ME.email}">Let's talk <i></i></a><button class="pill" id="mb" aria-expanded="false" aria-controls="mn"><span>Menu</span><i></i><i></i></button></nav></header>
<div class="menu" id="mn"><div class="ls">${NAV.map(n=>`<a href="${n[1]}" ${n[2]==page?'aria-current="page"':''}>${n[0]}</a>`).join('')}<a href="#contact">Contact</a></div><a class="tk k" href="mailto:${ME.email}">Let's talk <span>→</span></a></div>`);
const n=NEXT[page]||NAV[0];
$('main').insertAdjacentHTML('afterend',`<footer class="ft" id="contact"><div class="g"><p>${ME.place.join('<br>')}</p><div>${ME.socials.length?`<p>${ME.socials.map(s=>`<a href="${s[1]}">${s[0]}</a>`).join('<br>')}</p>`:''}<p>Email<br><a href="mailto:${ME.email}">${ME.email}</a></p><p>Phone<br><a href="tel:${ME.tel}">${ME.phone}</a></p></div><div><h2>Have an idea?<br>Tell me about it.</h2><a class="pill dk" href="mailto:${ME.email}">Write to me <i></i></a></div></div><div class="cp"><span>©2026 ${ME.name}</span><span>3D, motion and visual design</span><button class="tt" aria-label="Back to top">${AR}</button></div></footer>
<a class="nx" href="${n[1]}"><span class="cap">Keep going<br>to see more</span><div class="r"><h2>${n[0]}</h2><span class="go cap">Next page <u></u>${AR}</span></div>${PL()}</a>`);
$$('[data-plus]').forEach(e=>e.outerHTML=PL(e.dataset.plus));
const g=$('#work');if(g)g.innerHTML=WORK.map(card).join('');
// ---- project page
if(page=='project'){const w=WORK.find(x=>x.id==new URLSearchParams(location.search).get('p'))||WORK[0],o=WORK[(WORK.indexOf(w)+1)%WORK.length];document.title=`${w.title} – ${ME.name}`;
 $('main').innerHTML=`<section class="top"><h1 class="big sp"><span class="ln"><span>${w.title}</span></span></h1><div class="meta up"><p class="cap">${w.tags.join(' • ')}</p><p class="lead">${w.text}</p></div></section>${w.model?`<div class="vw" data-dark="${w.model=='rabbit'?0:1}" data-model="${w.model}" style="background:${w.bg}"><span class="cap">Drag to turn</span></div>`:w.video?`<video class="vv" src="media/${w.video}" poster="media/phenakistoscope.jpg" autoplay muted loop playsinline></video>`:''}<section class="gal">${[...(w.model||w.video?[]:[w.cover]),...w.imgs].map(i=>`<img src="${src(i)}" alt="${w.title}" loading="lazy">`).join('')}</section>`;
 const x=$('.nx');x.href=`project.html?p=${o.id}`;$('h2',x).textContent=o.title;$('.go',x).firstChild.textContent='Next project ';
 if(w.model)import('./viewer.js').then(m=>m.view($('.vw'),w.model))}
if(page=='projects'){const T=['all','character','3d','branding','space','print','motion'],f=$('.flt');f.innerHTML=T.map((t,i)=>`<button class="pill" aria-pressed="${!i}">${t}</button>`).join('');f.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',f).forEach(x=>x.setAttribute('aria-pressed',x==b));$$('.card').forEach(c=>c.hidden=c.style.display=(b.textContent=='all'||c.dataset.tags.split(',').includes(b.textContent))?'':'none');window.dispatchEvent(new Event('resize'))}}
// ---- menu , transitions
const mb=$('#mb'),mn=$('#mn'),tog=v=>{mn.classList.toggle('on',v);mb.setAttribute('aria-expanded',v);$('span',mb).textContent=v?'Close':'Menu'};mb.onclick=()=>tog(!mn.classList.contains('on'));addEventListener('keydown',e=>{if(e.key=='Escape'){tog(false);lb&&close()}});document.addEventListener('click',e=>{if(!e.target.closest('#mn,#mb'))tog(false)});
const ld=$('.ld');document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||calm)return;const h=a.getAttribute('href');if(h[0]=='#'){e.preventDefault();tog(false);go($(h));return}if(!/^[\w-]+\.html/.test(h))return;e.preventDefault();$('b',ld).textContent='';ld.classList.add('go');setTimeout(()=>location.href=h,480)});
addEventListener('pageshow',e=>{if(e.persisted)ld.classList.remove('go')});
// ---- smooth scroll
let len=null;if(!calm&&window.Lenis){len=new Lenis({lerp:.095});const r=t=>{len.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}
const go=t=>len?len.scrollTo(t,{duration:1.6}):(typeof t=='number'?scrollTo(0,0):t.scrollIntoView());$('.tt').onclick=()=>go(0);
// ---- reveals , tilt , ribbons
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.up,.sp').forEach(e=>io.observe(e));
if(matchMedia('(hover:hover)').matches&&!calm)$$('.card').forEach(c=>{const m=$('.im',c);c.onpointermove=e=>{const r=m.getBoundingClientRect();m.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*7+'deg');m.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*7+'deg')};c.onpointerleave=()=>{m.style.removeProperty('--rx');m.style.removeProperty('--ry')}});
const ribs=$$('.rib path').map(p=>{const l=p.getTotalLength();p.style.strokeDasharray=l+' '+(l+80);return{p,l,s:p.closest('section')}}),rv=$('.rv'),rs=$('.reel'),hd=$('.hd'),darks=$$('[data-dark]');
const tick=()=>{const H=innerHeight;for(const r of ribs){const b=r.s.getBoundingClientRect(),k=Math.min(1,Math.max(0,(H*.95-b.top)/(b.height*.95)));r.p.style.strokeDashoffset=calm?0:r.l*(1-k)+(k<=0?60:0)}
 if(rs&&innerWidth>800&&!calm){const b=rs.getBoundingClientRect(),k=Math.min(1,Math.max(0,(H*.9-b.top)/(H*.9))),e=1-(1-k)**3;rv.style.transform=`translateX(${-26*(1-e)}%) scale(${.45+.55*e}) rotate(${-7*(1-e)}deg)`}
 const L=$('.logo').getBoundingClientRect(),y=L.top+L.height/2;hd.classList.toggle('inv',darks.some(d=>{const b=d.getBoundingClientRect();return b.top<y&&b.bottom>y&&d.dataset.dark=='1'})||(()=>{const b=$('.nx').getBoundingClientRect();return b.top<y})());hd.classList.toggle('off',$('.ft').getBoundingClientRect().top<y+20);hd.classList.toggle('chip',darks.some(d=>{const b=d.getBoundingClientRect();return d.dataset.dark=='2'&&b.top<y&&b.bottom>y}));requestAnimationFrame(tick)};tick();
// ---- reel lightbox
let lb=null;const close=()=>{lb.remove();lb=null;len&&len.start()};if(rv)rv.onclick=()=>{document.body.insertAdjacentHTML('beforeend','<div class="lb on" role="dialog" aria-label="Reel"><button class="pill wh">Close <i></i></button><video src="media/reel.mp4" controls autoplay playsinline></video></div>');lb=$('.lb');len&&len.stop();lb.onclick=e=>{if(e.target==lb||e.target.closest('button'))close()};$('button',lb).focus()};
// ---- loader : counts while the first 3D view gets ready
const num=$('b',ld);let v=0,ready=page!='home';const done=()=>document.documentElement.classList.add('ok');setTimeout(()=>ready=true,7000);
if(calm||sessionStorage.seen&&page!='home')done();else{const st=()=>{v=Math.min(ready?100:86,v+(ready?5:1.6));num.textContent=Math.floor(v);v>=100?setTimeout(done,150):requestAnimationFrame(st)};st()}sessionStorage.seen=1;sessionStorage.removeItem('again');
if(page=='home'){import('./hero.js').then(m=>{m.hero($('.box'));ready=true}).catch(e=>{console.error(e);ready=true});import('./world.js').then(m=>m.world($('.world'))).catch(e=>console.error(e))}
