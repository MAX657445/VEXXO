// «Зеркало»: внешность Какуси. Списки и проверка в art-look.js, выбор в S.lk. Меняется сразу и сохраняется после каждого нажатия
const MIRROR=api=>{
const $=s=>document.querySelector('#box .mr '+s),cap=t=>t[0].toUpperCase()+t.slice(1),calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// Порядок на экране. Вариант, которого здесь нет, сам встаёт в конец
const ORD={0:[1,2,0,3,4,5,6,7,8,9],1:[0,1,10,5,4,6,8,9,7,2,3,11],3:[0,16,1,2,3,4,5,6,7,8,9,10,11,12,17,15,13,18,14,19],4:[0,4,1,7,2,3,5,6],5:[1,0,2,3]};
const ord=f=>{const n=LOOK.OPT[f].map((_,i)=>i),o=(ORD[f]||n).filter(i=>i in n);return[...o,...n.filter(i=>!o.includes(i))]};
const NAME={0:'Цвет кожи',1:'Цвет глаз',2:'Правый глаз',3:'Цвет волос',4:'Помада',5:'Веснушки',6:'Родинка',7:'Ресницы',8:'Очки'};
const TAB=[['face','Лицо',[0,5,6]],['eyes','Глаза',[1,7]],['hair','Волосы',[3]],['lips','Губы',[4]],['spec','Очки',[8]]];
// Куда приближается портрет: [x, y, во сколько раз]
const FOC={all:[160,160,1],0:[163,146,1.55],1:[163,153,2.5],2:[190,153,3],3:[160,142,1.12],4:[166,195,3],5:[163,164,2.3],6:[163,172,2.1],7:[163,151,2.5],8:[163,154,1.85]};
const MOLE=[0,[181,185],[202,163],[130,182],[178,208]];
let l,was,tab,at,end;
const nm=(f,v)=>{const o=LOOK.OPT[f][v];return Array.isArray(o)?o[0]:o||LOOK.EYE[l[1]][0]};
// ---------- образцы ----------
const sv=(b,x='0 0 48 48')=>`<svg viewBox="${x}" aria-hidden="true">${b}</svg>`;
const SW={
 0:i=>{const[,a,b,c,d,e]=LOOK.SKIN[i];return sv(`<circle cx="24" cy="24" r="20" fill="${b}"/><path d="M34 6.700A20 20 0 1 1 12 40Q36 38 34 6.700Z" fill="${c}" opacity=".6"/><ellipse cx="17" cy="15" rx="8" ry="5.500" fill="${a}" transform="rotate(-32 17 15)"/><ellipse cx="17" cy="30" rx="6" ry="4" fill="${e}" opacity=".42"/><circle cx="24" cy="24" r="20" fill="none" stroke="${d}" stroke-opacity=".35" stroke-width="1.500"/>`)},
 1:i=>{const[,a,b,c]=LOOK.EYE[i];return sv(`<path d="M2 26C10 9 36 7 46 22C38 41 12 42 2 26Z" fill="#fffdf8"/><circle cx="24" cy="24" r="13" fill="${c}"/><circle cx="24" cy="24.500" r="11" fill="${b}"/><path d="M15 27Q24 42 33 27Q24 35 15 27Z" fill="${a}"/><circle cx="24" cy="24" r="5.200" fill="#160e1c"/><circle cx="19.500" cy="19" r="3.400" fill="#fff"/><circle cx="29" cy="29" r="1.600" fill="#fff"/><path d="M2 26C10 9 36 7 46 22" fill="none" stroke="#3a2230" stroke-width="3" stroke-linecap="round"/>`)},
 3:i=>{const[,a,b,c,d]=LOOK.HAIR[i];return sv(`<path d="M24 3C38 3 45 13 42 23C39 32 45 37 39 45H9C3 37 9 32 6 23C3 13 10 3 24 3Z" fill="${c}"/><path d="M24 4C13 5 8 14 12 23C16 31 9 37 14 45H24C17 37 25 31 21 22C18 14 20 8 24 4Z" fill="${b}"/><path d="M25 4C37 6 41 14 37 23C33 31 41 37 35 45H27C32 37 25 31 28 22C31 14 29 8 25 4Z" fill="${b}"/><path d="M19 8C11 14 17 21 16 28C15 34 12 38 16 43M30 8C37 14 32 21 33 28C34 34 36 38 32 43" fill="none" stroke="${a}" stroke-width="2.600" stroke-linecap="round"/><path d="M24 5C21 15 27 22 24 30C22 37 25 40 24 45" fill="none" stroke="${d}" stroke-width="1.600" opacity=".6"/>`)},
 4:i=>{const[,a,b]=LOOK.LIPS[i];return sv(`<path d="M3 23C11 20 16 12 21 12Q24 14.500 27 12C32 12 37 20 45 23Q24 27 3 23Z" fill="${b}"/><path d="M3 23Q24 27 45 23C39 36 31 38 24 38C17 38 9 36 3 23Z" fill="${a}"/><path d="M3 23Q14 26 24 24.500Q34 26 45 23" fill="none" stroke="#2a0f1c" stroke-width="1.400" opacity=".6"/><path d="M17 31Q23 33.500 29 31" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".6"/>`)}};
SW[2]=i=>SW[1](i?i-1:l[1]);
// Детали показываем кусочком настоящего портрета
const BOX={5:'104 156 118 59',6:'104 154 118 62',7:'112 128 104 50',8:'98 118 128 70'};
const part=(f,i)=>{const q=[...l];q[f]=i;if(f<8)q[8]=0;return portrait('taya','calm','bust',q).replace('0 0 320 320',(LV()?BOL:BOX)[f])};
const row=f=>{const pic=f>4,a=f==2?LOOK.EYE.map((_,i)=>ORD[1][i]+1):ord(f);return`<div class="mr-g${pic?' pc':''}" role="group" aria-label="${NAME[f]}">${a.map(i=>{const on=l[f]==i;return`<button data-mir="${f}:${i}"${pic?' data-w':''} aria-pressed="${on}" aria-label="${nm(f,i)}">${pic?`<svg viewBox="0 0 2 1"></svg><small>${nm(f,i)}</small>`:SW[f](i)}</button>`}).join('')}</div>`};
const head=(f,t)=>`<h3>${t||NAME[f]} <small>${nm(f,l[f])}</small></h3>`;
const list=()=>TAB.find(t=>t[0]==tab)[2].map(f=>f==1?head(1,l[2]?'Левый глаз':'')+row(1)+`<button class="mr-tw" data-mir="two" aria-pressed="${!!l[2]}"><i></i>Глаза разного цвета</button>`+(l[2]?head(2)+row(2):''):head(f)+row(f)).join('');
// ---------- показ ----------
// у живого портрета лицо стоит чуть иначе, чем у рисованного
const FOL={all:[160,160,1],0:[146,132,1.7],1:[144,119,2.9],2:[168,116,3.6],3:[152,122,1.12],4:[147,163,3.6],5:[146,133,2.500],6:[146,145,2.3],7:[144,119,2.9],8:[145,122,2]},BOL={5:'92 106 112 56',6:'94 116 118 62',7:'97 98 92 44.200',8:'81 88 124 67.800'},LV=()=>globalThis.LIVE?.ok('taya');
const zoom=f=>{at=f;const z=$('.mr-z'),w=z?.parentNode;if(!w)return;const F=LV()?FOL:FOC;let[x,y,s]=F[f]||F.all;if(f==6&&l[6]){[x,y]=LV()?LIVE.EYES.mole[l[6]-1]:MOLE[l[6]];x=(x+(LV()?146:163))/2;s=LV()?2.500:2.1}
 // рама бывает выше своей ширины: портрет тогда чуть крупнее и стоит на нижнем крае
 const W=w.clientWidth,H=w.clientHeight,q=Math.max(W,Math.min(H,W*1.3)),k=q*s,c=(n,v)=>Math.max(n-k,Math.min(n>k?n-k:0,n/2-v/320*k)).toFixed(1);z.style.width=q+'px';z.style.transform=`translate(${c(W,x)}px,${c(H,y)}px) scale(${s})`};
addEventListener('resize',()=>l&&zoom(at));
// картинки деталей рисуем по одной и после портрета: иначе на телефоне каждый выбор ждёт целую секунду
let tm;const fill=()=>{const b=l&&$('[data-w]');if(!b)return;const[f,v]=b.dataset.mir.split(':');b.firstElementChild.outerHTML=part(+f,+v);b.removeAttribute('data-w');tm=setTimeout(fill)};
// f: выбрали вариант в ряду f, сам список тот же. Без f список собираем заново
const draw=f=>{const g=$('.mr-l');if(!g)return;clearTimeout(tm);tm=setTimeout(fill,f>=0?250:30);api.put($('.mr-z'),portrait('taya',at==4||at=='all'?'happy':'calm','bust'));api.put($('.mr-d'),api.doll(api.wear()));api.put($('.mr-t'),TAB.map(t=>`<button data-mir="tab:${t[0]}" aria-pressed="${t[0]==tab}">${t[1]}</button>`).join(''));
 if(f>=0){const a=[...g.querySelectorAll(`[data-mir^="${f}:"]`)];for(const b of a)b.setAttribute('aria-pressed',b.dataset.mir==f+':'+l[f]);a[0].parentNode.previousElementSibling.lastElementChild.textContent=nm(f,l[f]);for(const b of g.querySelectorAll('.pc button'))if(b.dataset.mir[0]!=f&&f<8)b.dataset.w=''}else{
 // список перерисовывается целиком: держим место и выбранную кнопку
 const y=g.scrollTop,k=document.activeElement?.dataset?.mir;g._h=null;api.put(g,list());g.scrollTop=y;if(k)[...document.querySelectorAll('#box .mr [data-mir]')].find(b=>b.dataset.mir==k)?.focus({preventScroll:true})}
 $('.mr-w').classList.toggle('warm',[12,13,14,18,19].includes(l[3]));$('[data-mir=was]').disabled=''+l==''+was};
const shine=()=>{const w=$('.mr-w');w.classList.remove('sh');void w.offsetWidth;w.classList.add('sh')};
const keep=()=>{api.S.lk=[...l];api.save()};
const click=e=>{let n;const b=e.target.closest?.('[data-mir]');if(!b||b.disabled||!l)return;const[f,v]=b.dataset.mir.split(':');
 if(f=='tab'){tab=v;zoom(TAB.find(t=>t[0]==v)[2][0]);$('.mr-l').scrollTop=0;draw();$('.mr-l').scrollTop=0;api.beep(440);return}
 if(f=='rnd'){let q;do q=LOOK.rnd(Math.random);while(''+q==''+l);l=q;zoom('all')}
 else if(f=='was'){l=[...was];zoom('all')}
 else if(f=='two'){l[2]=l[2]?0:(l[1]+5)%LOOK.EYE.length+1;zoom(1)}
 else{if(l[f]==+v){zoom(+f);return}l[f]=+v;n=+f;if(l[2]&&l[2]-1==l[1]){l[2]=0;n=-1}zoom(+f)}
 keep();draw(n);shine();api.beep(560)};
const open=(done,first)=>{l=LOOK.fix(api.S.lk)||[...LOOK.ZERO];was=[...l];tab='face';end=done;
 api.plain(`<div class="mr"><h2>${first?'Как выглядит Какуся?':'Зеркало'}</h2><div class="mr-s"><div class="mr-w"><div class="mr-z"></div></div><div class="mr-d"></div></div><div class="mr-c"><div class="mr-t" role="group" aria-label="Что меняем"></div><div class="mr-l"></div><div class="mr-b"><button class="btn alt" data-mir="rnd">Случайно</button><button class="btn alt" data-mir="was">Как было</button><button class="btn" data-a="0">Готово</button></div></div></div>`);
 zoom('all');draw();$('').addEventListener('click',click);$('.mr-b [data-a]').focus({preventScroll:true});
 // «Готово»: портрет отъезжает, остаётся фигура в полный рост, и окно закрывается
 let out=0;api.dlg(()=>{if(out)return;out=1;if(!api.S.lk)keep();const f=()=>{l=null;api.close();end?.()};if(calm()){f();return}
  zoom('all');const s=$('.mr-s'),d=$('.mr-d'),a=s.getBoundingClientRect(),c=d.getBoundingClientRect();d.style.transform=`translateX(${a.left+a.width/2-c.left-c.width/2}px) scale(1.04)`;s.classList.add('fin');api.chord([523,659,784]);setTimeout(f,620)})};
const ICON=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M20 38h8v6h-8z" fill="#8a5230"/><path d="M14 44.500h20" stroke="#5a371d" stroke-width="3.400" stroke-linecap="round"/><ellipse cx="24" cy="21" rx="15.500" ry="18" fill="#c98f2c"/><ellipse cx="24" cy="21" rx="12" ry="14.500" fill="#8fd6cc"/><path d="M14 27C18 16 24 9 32 9.500C28 6 21 5.500 16.500 11C12.500 16 12 22 14 27Z" fill="#fff" opacity=".75"/><path d="M20 32L33 17" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".7"/><circle cx="24" cy="3.600" r="3" fill="#ff7161"/></svg>`;
return{open,ICON}};
