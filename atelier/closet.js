// Гардероб: разделы, поиск, отбор по теме и плитки с картинками. Об игре знает только то, что ей передали в g:
// S, WEAR, SLOTS, THEME, ICON, doll(образ), id(раздел, вещь), draw() перерисовать вкладку
const CLOSET=g=>{
 const $=q=>document.querySelector(q),NAME={dress:'Платья',hair:'Волосы',hat:'Шляпы',neck:'Бусы',shoe:'Обувь',own:'Пошив'},K=Object.keys(g.SLOTS);
 const TI={sea:'M3 9q3-4 6 0t6 0 6 0M3 16q3-4 6 0t6 0 6 0',fire:'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2.500-7 2 1 3 2 3 4 1-2 1-5 .5-8z',snow:'M12 3v18M4.200 7.500l15.600 9M4.200 16.500l15.600-9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500',forest:'M12 21v-9M5 4c8 0 11 4 11 12C8 16 5 12 5 4zM16 16c0-5 1-7 4-9'};
 const ln=(d,x='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}><path d="${d}"/></svg>`;
 const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.200 6.700 7.300 1-5.300 5 1.300 7.300L12 18.400 5.500 22l1.300-7.300-5.300-5 7.300-1z" fill="#ffb62e" stroke="#b9731c" stroke-width="1.200"/></svg>',LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 11V7.500a4.500 4.500 0 0 1 9 0V11" fill="none" stroke="#a5721d" stroke-width="2.600"/><rect x="4.500" y="10.500" width="15" height="11" rx="3.500" fill="#f0a92e"/><circle cx="12" cy="16" r="1.900" fill="#7a4a1a"/></svg>',CUP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v5a6 6 0 0 1-12 0zM6 5H3c0 4 1 5 4 6M18 5h3c0 4-1 5-4 6" fill="#ffd25e" stroke="#8a4a10" stroke-width="1.500" stroke-linejoin="round"/><path d="M10.500 14h3v3h-3zM7 17h10v4H7z" fill="#e23f7d" stroke="#8a1c50" stroke-width="1.300" stroke-linejoin="round"/></svg>',NONE='<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="26" fill="none" stroke="#a28fd0" stroke-width="6"/><path d="M30 66L66 30" stroke="#a28fd0" stroke-width="6"/></svg>',NEEDLE='<svg viewBox="16 14 68 68" aria-hidden="true"><path d="M22 24h32v8H22zM22 66h32v8H22z" fill="#c98c56"/><path d="M26 32h24v34H26z" fill="#ff7161"/><path d="M26 38h24M26 46h24M26 54h24" stroke="#c94a40" stroke-width="3"/><path d="M50 60c18 6 22-8 14-16" fill="none" stroke="#ff7161" stroke-width="3.500"/><path d="M60 78L78 18" stroke="#8fa9b4" stroke-width="6" stroke-linecap="round"/><path d="M76.500 23l1.200-4" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/></svg>';
 // ---------- картинка вещи ----------
 // Кукла в одной этой вещи, обрезанная по месту. Каждая рисуется один раз и только когда до неё долистали.
 // Новый цвет волос, кожи или деталь платья меняют рисунок, тогда считаем заново
 const BOX={dress:'26 172 248 424',hair:'66 38 168 168',hat:'62 2 176 176',neck:'94 148 112 112',shoe:'100 522 120 100'},BOX2={neckamber:'92 100 116 116',neckstars:'86 124 132 132'};
 const pics=new Map,defs=new Map;let sig='',sn=0;
 const look=(k,x)=>g.doll({...(k=='neck'||k=='dress'?{hair:'knot'}:{}),[k]:x});
 const refs=s=>FX.refs(s);
 // Снимок нужного размера: лента листается без повторного рисования
 const shot=(k,x)=>{const s=look(k,x),b=BOX2[k+x]||BOX[k],[,,w,h]=b.split(' '),z=(k=='dress'?142:104)*Math.min(2,devicePixelRatio||1)/h;return FX.shot(s,b,w*z|0,h*z|0,1,defs)};
 // Готовые картинки вещей: CLOSET.pic=(раздел, вещь)=>'<img …>'. Вернёт пустое: рисуем куклой
 const ready=(k,x)=>{try{return CLOSET.pic?.(k,x)||''}catch{return''}};
 const kq=(k,x)=>k+':'+x+(x.startsWith('own')?JSON.stringify(g.S.mk||''):'');
 // Сразу, если картинка есть. Иначе true: нужна очередь
 const fillPic=e=>{const[k,x]=e.dataset.p.split(':'),key=kq(k,x);if(!x||e._q===sn+key)return;const r=x=='none'?NONE:ready(k,x);if(r){e._q=sn+key;e.innerHTML=r;return}
  if(!pics.has(key))return true;e._q=sn+key;const u=pics.get(key);if(!u){e.innerHTML=look(k,x).replace(/viewBox="[^"]*"/,`viewBox="${BOX2[k+x]||BOX[k]}"`);return}
  const i=document.createElement('canvas');i.width=u.width;i.height=u.height;i.getContext('2d').drawImage(u,0,0);e.replaceChildren(i)};
 // По одной за раз, между ними страница успевает ответить на нажатие. Видимые впереди, остальные вещи раздела потом
 const queue=[];let later=[],busy=0;const rest=()=>new Promise(r=>self.requestIdleCallback?requestIdleCallback(r,{timeout:260}):setTimeout(r,34));
 // Сначала то, что сейчас на экране
 const next=()=>{const i=queue.findIndex(e=>{const r=e.getBoundingClientRect();return r.height&&r.bottom>0&&r.top<innerHeight});return queue.splice(Math.max(i,0),1)[0]};
 const run=async()=>{if(busy)return;busy=1;try{for(;;){if($('#vw').hidden)break;let k,x,e=next();if(e){if(!e.isConnected||!fillPic(e))continue;[k,x]=e.dataset.p.split(':')}else{const w=later.shift();if(!w)break;[k,x]=w;if(x=='none'||pics.has(kq(k,x))||ready(k,x))continue}
   const n=sn,key=kq(k,x),u=await shot(k,x);if(n!=sn){if(e)queue.push(e);continue}pics.set(key,u);if(e)fillPic(e);await(e?new Promise(r=>requestAnimationFrame(r)):rest())}}finally{busy=0}};
 const want=e=>{if(!fillPic(e))return;queue.push(e);run()};
 const io=self.IntersectionObserver?new IntersectionObserver(a=>{for(const x of a)if(x.isIntersecting)want(x.target)},{root:null,rootMargin:'260px 0px'}):null;
 const watch=e=>fillPic(e)&&(io?(io.unobserve(e),io.observe(e)):want(e));
 const resign=()=>{const s=g.doll({}),n=s+[...refs(s).values()].join('');if(n===sig)return;sig=n;sn++;if(box)box._k=null;pics.clear();defs.clear();for(const e of document.querySelectorAll('#vw [data-p]'))e._q=null};
 // ---------- состояние экрана (в сохранение не идёт) ----------
 let sec='dress',mine=0,nw=0,th='',txt='',find=0,c={};
 const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[«»"]/g,'').trim();
 const stem=s=>{s=norm(s);return s.length>4?s.replace(/[аеиоуыюя]$/,''):s};// «шляпа» находит и раздел «Шляпы»
 const has=x=>g.has?g.has(x):g.S.own.includes(x),pod=(k,w)=>!!g.pod?.(k,w[0]),own=(k,w)=>!w[2]||has(g.id(k,w[0])),fresh=w=>w[6]&&Date.now()/864e5<w[6]+60;
 const seen=(k,w)=>!w[5]||has(g.id(k,w[0]));// подарки и вещи Подиума видны, когда они уже есть
 const list=k=>g.WEAR[k].filter(w=>seen(k,w)&&(!mine||own(k,w))&&(!nw||fresh(w))&&(!th||w[3]==th||w[3]=='*')&&(!txt||norm(w[1]+' '+g.SLOTS[k]+' '+(g.THEME[w[3]]||'')+(pod(k,w)?' подиум':'')).includes(stem(txt)))).sort((a,b)=>c.theme?hit(b)-hit(a):0);
 const hit=w=>c.theme&&(w[3]==c.theme||w[3]=='*')?1:0;
 // ---------- верхняя полоса: разделы и отбор ----------
 let bar,row,inp,box;
 const build=()=>{const v=$('#vw');bar=document.createElement('div');bar.id='clb';bar.innerHTML=`<div class="cl-s" role="group" aria-label="Раздел гардероба">${[...K,'own'].map(k=>`<button data-cl="s:${k}" aria-label="${k=='own'?'Платье главы':g.SLOTS[k]}"><i ${k=='own'?'':`data-p="${k}:"`}>${k=='own'?NEEDLE:''}</i><span>${NAME[k]||g.SLOTS[k]}</span></button>`).join('')}</div><div class="cl-f"><button data-cl="find" aria-label="Найти вещь по названию">${ln('M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500L20 20')}</button><button data-cl="mine">Мои</button><button data-cl="new">Новые</button>${Object.keys(g.THEME).map(t=>`<button data-cl="t:${t}" class="t-${t}" data-n="${g.THEME[t][0].toUpperCase()+g.THEME[t].slice(1)}" aria-label="Тема: ${g.THEME[t]}">${ln(TI[t]||'')}</button>`).join('')}<label hidden><input type="search" enterkeyhint="search" autocomplete="off" maxlength="30" placeholder="Название или тема" aria-label="Найти вещь"><button data-cl="nofind" aria-label="Закрыть поиск">${ln('M6 6l12 12M18 6L6 18')}</button></label></div>`;
  v.prepend(bar);row=bar.querySelector('.cl-f');inp=bar.querySelector('input');let t;
  inp.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(()=>{txt=inp.value;grid();top()},120)});
  inp.addEventListener('keydown',e=>{if(e.key=='Escape'){e.stopPropagation();shut()}else if(e.key=='Enter')inp.blur()});
  bar.addEventListener('click',e=>{const b=e.target.closest('[data-cl]');if(!b)return;const[a,x]=b.dataset.cl.split(':');
   if(a=='s'){sec=x;if(find)shut(1)}else if(a=='mine')mine^=1;else if(a=='new')nw^=1;else if(a=='t')th=th==x?'':x;else if(a=='find'){find=1;if(sec=='own')sec='dress'}else if(a=='nofind'){shut();return}
   g.beep?.(520,.06);g.draw();top();if(a=='find')inp.focus();});
  box=document.createElement('div');box.className='clo';};
 const shut=q=>{find=0;txt=inp.value='';if(!q){g.draw();top();bar.querySelector('[data-cl=find]').focus()}};
 const top=()=>{const v=$('#vw');v.scrollTop=0};
 // ---------- плитки ----------
 const tile=(k,w)=>{const[x,n,,t,p]=w,e=document.createElement('button');e.className='w cl-t';e.dataset.k=k;e.dataset.x=x;e.innerHTML=`<i class="cl-p k-${t||'no'} s-${k}" data-p="${k}:${x}" aria-hidden="true"></i>${t?`<i class="cl-m t-${t}" title="${t=='*'?'Всегда в тему':'Тема: '+g.THEME[t]}">${t=='*'?STAR:ln(TI[t]||'')}</i>`:''}${p?`<i class="cl-n">${p}${STAR}</i>`:''}${pod(k,w)?`<i class="cl-pd" title="Вещь с Подиума">${CUP}</i>`:''}<b>${n}</b><em></em>`;watch(e.firstChild);return e};
 const paint=(e,k,w)=>{const[x,n,p,t,s]=w,S=g.S,o=own(k,w),on=S.wear[k]==x,tr=c.trying?.k==k&&c.trying.x==x,no=!o&&S.coins<p,f=!o&&fresh(w),q=[o,on,tr,no,f,hit(w),tr&&no?p-S.coins:0].join();if(e._s===q)return;e._s=q;
  e.className='w cl-t'+(on||tr?' on':'')+(tr?' tr':'')+(o?'':' cl-lk')+(no?' no':'')+(hit(w)?' hit':'')+(f?' nw':'');
  const say=tr?no?`Ещё ${p-S.coins}`:`Купить ${p}`:on?'Надето':o?'Надеть':p;e.lastChild.innerHTML=(tr&&no||!on&&!o&&!tr?g.ICON.c:'')+`<span>${say}</span>`+(!o&&!tr?LOCK:'');
  e.setAttribute('aria-label',`${n}. ${t=='*'?'Всегда в тему показа, очки: '+s:t?`Тема: ${g.THEME[t]}, очки: ${s}`:s?'Очки: '+s:'Без очков'}. ${f?'Новинка. ':''}${pod(k,w)?'С Подиума. ':''}${tr?no?`Не хватает монет: ${p-S.coins}`:`Примеряется. Купить, цена ${p}`:on?'Надето':o?'Есть, надеть':`Цена ${p}, примерить`}`);e.setAttribute('aria-pressed',on||tr)};
 const grid=()=>{const ks=find&&txt?K:[sec],G=[...ks.map(k=>[k,list(k)])].filter(([k,l])=>l.length),key=G.map(([k,l])=>k+':'+l.map(w=>w[0])).join('|');
  if(box._k!==key){box._k=key;io?.disconnect();for(const e of bar.querySelectorAll('[data-p]'))watch(e);const old=new Map([...box.querySelectorAll('.cl-t')].map(e=>[e.dataset.k+e.dataset.x,e])),f=document.createDocumentFragment();
   for(const[k,l]of G){if(ks.length>1){const h=document.createElement('h3');h.textContent=g.SLOTS[k];f.append(h)}const d=document.createElement('div');d.className='cl-g s-'+k;for(const w of l){const e=old.get(k+w[0]);if(e)watch(e.firstChild);d.append(e||tile(k,w))}f.append(d)}
   if(!G.length){const p=document.createElement('p');p.className='cl-0';p.innerHTML=`${ln('M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500L20 20')}<span>${txt?'Такой вещи нет. Попробуй другое слово.':mine||nw||th?'С таким отбором здесь пусто.':'Здесь пока пусто.'}</span>`;f.append(p)}
   box.replaceChildren(f)}
  later=G.flatMap(([k,l])=>l.map(w=>[k,w[0]]));run();
  for(const e of box.querySelectorAll('.cl-t')){const w=g.WEAR[e.dataset.k].find(w=>w[0]==e.dataset.x);if(w)paint(e,e.dataset.k,w)}};
 const put=(e,h)=>{if(e._h!==h){e._h=h;e.innerHTML=h}};
 return{
  // какой раздел открыть при входе во вкладку
  enter(k){if(k)sec=k;mine=nw=0;th=txt='';find=0;if(inp)inp.value='';const v=$('#vw');v.scrollTop=0},
  get sec(){return sec},
  // o: {trying, theme, head: html над плитками, note: строка об очках, own: функция с html пошива или пусто, dot: есть шаг платья по карману}
  draw(o){c=o;if(!bar)build();const s=$('#shop');if(sec=='own'&&!o.own)sec='dress';resign();
   if(!s.querySelector('.cl-h')){s.innerHTML='<div class="cl-h"></div><div class="cl-o"></div><p class="cl-w"></p>';s.append(box)}
   put(s.querySelector('.cl-h'),o.head||'');put(s.querySelector('.cl-o'),sec=='own'?o.own():'');put(s.querySelector('.cl-w'),o.note||'');s.querySelector('.cl-w').hidden=!o.note||sec=='own'||find;box.hidden=sec=='own';
   for(const b of bar.querySelectorAll('.cl-s button')){const k=b.dataset.cl.slice(2);b.setAttribute('aria-pressed',k==sec&&!(find&&txt));b.hidden=k=='own'&&!o.own;b.classList.toggle('dot',k=='own'&&!!o.dot);if(k!='own'){const x=o.trying?.k==k?o.trying.x:g.S.wear[k],e=b.firstChild,v=k+':'+x;if(e.dataset.p!==v){e.dataset.p=v;want(e)}else watch(e)}}
   row.hidden=sec=='own';row.querySelector('label').hidden=!find;const set=(q,v)=>{const b=row.querySelector(`[data-cl="${q}"]`);b.setAttribute('aria-pressed',!!v);b.hidden=!!find};set('mine',mine);set('new',nw);for(const t in g.THEME)set('t:'+t,th==t);row.querySelector('[data-cl=find]').hidden=!!find;
   const N=row.querySelector('[data-cl=new]');N.hidden=!!find||!K.some(k=>g.WEAR[k].some(w=>fresh(w)&&seen(k,w)));
   if(sec!='own')grid();else run();const D=$('#doll2');D.dataset.n=o.score==null?'':o.theme&&o.score<o.goal?`${o.score} из ${o.goal}`:`Очки: ${o.score}`;D.classList.toggle('ok',!!o.theme&&o.score>=o.goal);const h=bar.offsetHeight;if(h)$('#vw').style.setProperty('--cb',h+'px')}}};
