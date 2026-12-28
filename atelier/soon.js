// Письмо всем игрокам и таймеры до обновлений. Тексты и сроки в soon.json: чтобы сдвинуть срок, выпуск не нужен, достаточно отправить этот файл в main.
// Пустой список u убирает полоску. Новый id покажет письмо ещё раз. В сохранение ничего не пишет.
{const K='atelier-lighthouse-1-soon',q=s=>document.querySelector(s),safe=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
let D=null,off=0,next=0,calm=Date.now(),back=null;
const bar=document.createElement('button'),box=document.createElement('div');bar.id='sn';bar.hidden=true;box.id='snl';box.hidden=true;
q('#hud').after(bar);q('#dlg').after(box);
const z=n=>String(n).padStart(2,'0'),left=(at,sh)=>{const s=Math.ceil((Date.parse(at)-Date.now()-off)/1e3);if(!(s>0))return'вот-вот';const d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60;if(sh&&d)return`${d} д ${h} ч`;return(d?d+' д ':'')+`${z(h)}:${z(m)}:${z(s%60)}`};
const when=at=>{const d=new Date(at),n=new Date(),day=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime(),k=Math.round((day(d)-day(n))/864e5);return(k==0?'сегодня':k==1?'завтра':d.toLocaleDateString('ru',{day:'numeric',month:'long'}))+' около '+d.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'})};
const tick=()=>{if(!D)return;for(const e of document.querySelectorAll('[data-sn]')){const u=D.u[e.dataset.sn],t=u?left(u.at,e.closest('#sn')):'';if(e.textContent!=t)e.textContent=t}};
const draw=()=>{const on=!!D?.u?.length;bar.hidden=!on;if(!on){shut();return}bar.innerHTML=D.u.map((u,i)=>`<span>${safe(u.n)}<b data-sn="${i}"></b></span>`).join('');bar.setAttribute('aria-label','Скоро обновления. Открыть письмо');tick()};
const shut=()=>{if(box.hidden)return;box.hidden=true;back?.focus?.({preventScroll:true});back=null};
const letter=()=>{if(!D?.u?.length)return;try{localStorage.setItem(K,D.id)}catch{}back=document.activeElement;box.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="snh"><h2 id="snh">${safe(D.h)}</h2><p>${safe(D.p)}</p>${D.u.map((u,i)=>`<div class="u${i%2?' b':''}"><small>${safe(u.n)}, ${when(u.at)}</small><h3>${safe(u.h)}</h3><b class="t" data-sn="${i}"></b><ul>${(u.l||[]).map(x=>`<li>${safe(x)}</li>`).join('')}</ul></div>`).join('')}<p class="e">${safe(D.e)}</p><button class="btn">Жду!</button></div>`;box.hidden=false;tick();box.querySelector('.btn').focus({preventScroll:true})};
// Признание на весь экран: вылетает, сияет и исчезает само. Один раз на каждый id из soon.json, нажатиям не мешает
const love=()=>{const l=D?.love;if(!l?.id||!l.t)return false;try{if(localStorage.getItem(K+'-l')==l.id)return false;localStorage.setItem(K+'-l',l.id)}catch{return false}
 const e=document.createElement('div'),H='<svg viewBox="0 0 32 30" aria-hidden="true"><path d="M16 29C5 20 1 14 1 9a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 5-4 11-15 20z"/></svg>';e.id='lov';e.setAttribute('role','status');
 e.innerHTML=Array.from({length:26},(_,i)=>`<i style="left:${(i*37+5)%98}%;--s:${18+i*13%34}px;--d:${(i*7%20)/10}s;--r:${i*29%50-25}deg;--c:${['#ff7161','#ff9fb0','#ffd25e','#ff4f7b'][i%4]}">${H}</i>`).join('')+`<div><i class="big">${H}</i><b>${safe(l.t)}</b></div>`;q('#dlg').after(e);setTimeout(()=>e.remove(),5600);return true};
const load=async()=>{if(document.hidden||Date.now()<next||location.protocol=='file:')return;next=Date.now()+12e4;try{const r=await fetch('soon.json?'+Date.now(),{cache:'no-store'});if(!r.ok)return;const d=await r.json(),t=Date.parse(r.headers.get('date'));if(t)off=Math.abs(t-Date.now())>6e4?t-Date.now():0;if(!Array.isArray(d.u))return;d.u=d.u.filter(u=>Date.parse(u.at));if(JSON.stringify(d)!=JSON.stringify(D)){D=d;draw()}}catch{}};
bar.onclick=letter;box.onclick=e=>{if(e.target==box||e.target.closest('.btn'))shut()};
box.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Escape')shut();if(e.key=='Tab'){e.preventDefault();box.querySelector('.btn').focus()}});
for(const x of['pointerdown','keydown'])addEventListener(x,()=>calm=Date.now(),{passive:true,capture:true});
// Письмо само открывается один раз, в спокойную минуту: не в сцене, не в обучении и не посреди хода
setInterval(()=>{load();tick();if(!D||!box.hidden||q('#lov')||document.hidden||Date.now()-calm<2500||!q('#dlg').hidden||!q('#tut').hidden)return;if(love()||!D.u.length)return;let s;try{s=localStorage.getItem(K)}catch{return}if(s!=D.id)letter()},1e3);load()}
