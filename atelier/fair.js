// Ярмарка: отдельный прилавок 5x6, своя цепочка вещей, вместо энергии билеты за заказы
const FAIR=api=>{
const W=5,H=6,N=W*H,DAY=864e5,EP=Date.UTC(2026,11,28),ON=8,PER=16,LVL=8,DAYT=45,GIFT=15;
// Цена одной вещи в билетах и шанс (в процентах) сразу получить второй уровень
const COST=3,Q2=40,TOOL=9,TOP=8;
// Клетка: 0 пусто, 1-8 вещь, 9 инструмент, 11-18 вещь под чехлом
const START=[12,11,12,11,12, 11,12,11,12,11, 12,1,1,0,12, 0,0,9,0,0, 0,0,0,0,0, 0,0,0,0,0];
const SKIN=[['winter','Зимняя ярмарка',['neck','globe']],['garden','Садовая ярмарка',['hat','bloom']]],skin=n=>SKIN[(n%2+2)%2];
// Имя по времени года: садовый прилавок зимой стоит в оранжерее, призы и вещи те же
const title=n=>(n%2+2)%2&&[11,0,1].includes(new Date(EP+n*PER*DAY).getUTCMonth())?'Ярмарка в оранжерее':skin(n)[1];
const PAY={3:{e:10},4:{c:30},5:{g:['box']},6:{st:2},7:{c:80,g:['thr']}};
const lvl=()=>typeof api.lvl=='function'?api.lvl():api.lvl,int=(x,d=0)=>Number.isFinite(x)?Math.max(0,Math.floor(x)):d;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- календарь и состояние ----------
// n номер ярмарки, on идёт ли она, left сколько осталось до закрытия или до следующей
const cal=()=>{const d=(Date.now()-EP)/DAY,n=Math.floor(d/PER),q=d-n*PER,on=n>=0&&q<ON;return{n,on,left:((on?ON:PER)-q)*DAY}};
const span=ms=>{const d=Math.floor(ms/DAY),h=Math.floor(ms/36e5);return d?`${d} ${api.plural(d,'день','дня','дней')}`:h?`${h} ${api.plural(h,'час','часа','часов')}`:''};
const leftTxt=ms=>span(ms)?'ещё '+span(ms):'меньше часа',soonTxt=ms=>'через '+span(ms>DAY?Math.round(ms/DAY)*DAY:Math.ceil(ms/36e5)*36e5);
const make=(n,o)=>({n,t:GIFT,h:0,g:0,b:[...START],q:o?.q||[0,0],i:o?.i?1:0,...(o?.z&&{z:o.z})});
const okCell=x=>Number.isInteger(x)&&(x>=0&&x<=TOOL||x>10&&x<=10+TOP)?x:0;
// Чиним любое старое или битое сохранение: билеты и отметки о наградах важнее стола
let good=null;
const norm=()=>{const s=api.S;if(!s)return null;let f=s.fair;if(f==null)return null;if(f===good)return f;
 if(typeof f!='object'||Array.isArray(f)||!Number.isInteger(f.n)){delete s.fair;return null}
 f.t=int(f.t);f.h=Math.min(TOP,int(f.h));f.g=int(f.g)&504;f.i=f.i?1:0;f.q=Array.isArray(f.q)?[int(f.q[0]),Math.min(DAYT,int(f.q[1]))]:[0,0];if(f.k!=null&&!Number.isInteger(f.k))delete f.k;
 if(f.z&&(typeof f.z!='object'||f.z.g&&!Array.isArray(f.z.g)))delete f.z;
 if(!Array.isArray(f.b)||f.b.length!=N)f.b=[...START];f.b=f.b.map(okCell);
 let tool=-1;f.b.forEach((x,i)=>{if(x==TOOL){if(tool<0)tool=i;else f.b[i]=0}});
 if(tool<0){let i=f.b[17]?f.b.indexOf(0):17;if(i<0)i=f.b.indexOf(Math.min(...f.b));f.b[i]=TOOL}
 for(const x of f.b)if(x<TOOL&&x>f.h)f.h=x;
 return good=f};
const has=(f,l)=>!!(f.g>>l&1),ready=(f,l)=>f.h>=l&&!has(f,l),owed=f=>[3,4,5,6,7,8].filter(l=>ready(f,l));
const prize=f=>{const[k,x]=skin(f.n)[2];return{k,x,own:api.S.own.includes(k+x),name:api.WEAR?.[k]?.find(w=>w[0]==x)?.[1]||(k=='hat'?'Шляпка с цветами':'Подвеска со снегом')}};
const pay=(f,l)=>l<TOP?PAY[l]:prize(f).own?{c:300,e:60,st:2,g:['chest']}:{c:200,e:60,g:['chest']};
const big=x=>x>5&&x<=TOP;
// Отметка ставится до выдачи, поэтому награда приходит один раз
const mark=(f,l)=>{f.g|=1<<l;if(l==TOP){const p=prize(f),i=f.b.indexOf(TOP);if(!p.own)api.S.own.push(p.k+p.x);if(i>=0)f.b[i]=0}};
const due=f=>f.t||owed(f).length||has(f,TOP)&&f.b.some(big);
const settle=f=>{const r={c:f.t,e:0,st:0,g:[]},add=q=>{r.c+=q.c||0;r.e+=q.e||0;r.st+=q.st||0;r.g.push(...q.g||[])};let wear='';
 for(const l of owed(f)){add(pay(f,l));if(l==TOP&&!prize(f).own)wear=prize(f).name;mark(f,l)}
 if(has(f,TOP))f.b.forEach((x,i)=>{if(big(x)){const k=2**(x-6);add({c:25*k,st:k});f.b[i]=0}});
 f.t=0;if(!r.c&&!r.e&&!r.st&&!r.g.length&&!wear)return;
 for(const k in r)if(!r[k]||!r[k].length&&k=='g')delete r[k];
 f.z=r;const t=api.reward(r)||api.rtext(r);setTimeout(()=>api.toast('Ярмарка закончилась. '+[wear,t].filter(Boolean).join(', ')),900)};
// Приводит сохранение к сегодняшнему дню. Часы, переведённые назад, ничего не стирают:
// начатая ярмарка продолжается, а k помнит, при каком номере это случилось
const sync=()=>{const s=api.S;if(!s)return{c:cal()};const c=cal();let f=norm(),ch=0;
 if(f){if(c.n>f.n||f.k!=null&&c.n>f.k&&c.n<f.n){if(due(f)){settle(f);ch=2}if(c.on){s.fair=good=make(c.n,f);ch||=1}}
  else if(c.n<f.n){if(f.k!==c.n){f.k=c.n;ch=1}}
  else{if(f.k!=null){delete f.k;ch=1}if(!c.on&&due(f)){settle(f);ch=2}}
  f=s.fair}
 else if(c.on&&lvl()>=LVL){f=s.fair=good=make(c.n);ch=1}
 if(ch>1)api.done();else if(ch)api.save();
 return{c,f,live:c.on&&!!f&&f.n>=c.n}};
// ---------- рисунки ----------
const M=()=>api.MORE||{},body=x=>x?''+x:''; // записи art-more при подстановке в строку отдают готовый svg
const set=f=>M()[skin(f.n)[0]]||{items:[]},name=(f,l)=>set(f).items[l-1]?.[0]||'Вещь';
const art=(f,x)=>!x?'':x>10?COVER:x==TOOL?body(set(f).tool):body(set(f).items[x-1]);
const gico={box:()=>ICON.gift,chest:()=>body(M().chest),cut:()=>body(M().cut),thr:()=>body(M().thr)};
const icons=(f,l)=>{const r=pay(f,l),a=[];if(l==TOP)return ICON.gift;if(r.e)a.push(ICON.e+r.e);if(r.c)a.push(ICON.c+(r.g?'':r.c));if(r.st)a.push(body(M().sticker)+r.st);for(const g of r.g||[])a.push(gico[g]());return a.join('')};
// ---------- прилавок ----------
let root=null,host=null,back=null,cells=[],sel=-1,held=-1,sold=null,note=null,dr=null,idle=0,ro=null,view='';
const $=q=>root?.querySelector(q),F=()=>api.S.fair,put=api.put;
const same=(a,b)=>a>0&&a<TOP&&a==b,item=x=>x>0&&x<=TOP;
const label=(f,x)=>!x?'пусто':x>10?'под чехлом':x==TOOL?`${set(f).tool?.[0]||'Инструмент'}, новая вещь за ${COST} билета`:`${name(f,x)}, уровень ${x}`;
const pop=i=>{const e=cells[i];if(!e)return;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')};
const sparks=i=>{if(!cells[i]||calm())return;const r=cells[i].getBoundingClientRect();for(let k=0;k<8;k++){const s=document.createElement('i'),a=k*.785;s.className='sp';s.style.cssText=`left:${r.left+r.width/2-4}px;top:${r.top+r.height/2-4}px;--x:${Math.cos(a)*r.width*.8}px;--y:${Math.sin(a)*r.width*.8}px`;if(k%2)s.style.background='#ff7161';document.body.append(s);setTimeout(()=>s.remove(),520)}};
const near=(b,i)=>{let r=-1,d=99;for(let j=0;j<N;j++)if(!b[j]){const q=Math.hypot(j%W-i%W,(j/W|0)-(i/W|0));if(q<d){d=q;r=j}}return r};
const no=t=>{api.toast(t);api.beep(150)};
const bil=n=>`${n} ${api.plural(n,'билет','билета','билетов')}`;
const open=()=>{const s=sync();if(s.live)return s.f;draw();return null};
const spawn=i=>{const f=open();if(!f)return;const j=near(f.b,i);
 if(f.t<COST){no(`Нужно ${bil(COST)}, у тебя ${f.t}. Билеты дают за заказы на столе.`);return}
 if(j<0){no('Прилавок занят. Соедини пару или продай мелочь.');return}
 f.t-=COST;const l=f.b[j]=Math.random()*100<Q2?2:1;f.h=Math.max(f.h,l);sold=note=null;api.beep(420);api.save();draw();pop(j)};
const move=(a,b)=>{const f=a!=b&&open();if(!f)return;const A=f.b[a],B=f.b[b];if(!A||A>10||B>10){api.beep(150);return}
 sold=note=null;sel=b;
 if(!same(A,B)){f.b[a]=B;f.b[b]=A;api.save();draw();return}
 const l=A+1,first=l>2&&f.h<l;f.b[a]=0;f.b[b]=l;f.h=Math.max(f.h,l);
 const x=b%W,y=b/W|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,j=Y*W+X;if(X>=0&&X<W&&Y>=0&&Y<H&&f.b[j]>10){f.b[j]-=10;f.h=Math.max(f.h,f.b[j])}}
 api.save();draw();pop(b);sparks(b);api.tell?.('fair',{l});
 if(!first){api.beep(380+A*90);return}
 if(l<TOP){api.chord([523,659,784]);api.toast('Новинка: '+name(f,l).toLowerCase()+'. Забери награду!')}
 else{api.chord([392,523,659,784,1047]);api.toast('Главный приз собран!');setTimeout(()=>{if(root?.offsetParent&&document.getElementById('dlg')?.hidden&&F()&&ready(F(),TOP))grand()},700)}};
// Лишнее уходит за билет, а после главного приза крупные вещи сдаются за награду
const drop1=i=>{const f=open();if(!f)return;const x=f.b[i];note=null;
 if(x==TOOL){no('Без него ярмарки не будет.');return}if(!item(x))return;
 if(x<3){f.b[i]=0;f.t++;sold={i,x};sel=-1;api.beep(300);api.save();draw();return}
 if(x>5&&has(f,TOP)){const k=2**(x-6);f.b[i]=0;sel=-1;sold=null;const t=api.reward({c:25*k,st:k});api.done();api.chord([523,659,784]);api.toast('Сдано: '+(t||api.rtext({c:25*k,st:k})));draw();return}
 no(x>5?'Крупные вещи принимают после главного приза.':'Эта вещь ещё пригодится для главного приза.')};
const undo=()=>{const f=open();if(!f||!sold)return;const i=f.b[sold.i]?near(f.b,sold.i):sold.i;if(i<0||!f.t){sold=null;no('Вернуть уже не получится');draw();return}f.t--;f.b[i]=sold.x;sold=null;sel=i;api.save();draw();cells[i].focus({preventScroll:true})};
const claim=l=>{const f=open();if(!f)return;if(l==TOP&&ready(f,l)){grand();return}
 if(!ready(f,l)){sel=-1;sold=null;note=l;draw();return}
 mark(f,l);const t=api.reward(PAY[l]);api.done();api.chord([659,784,988]);api.toast('Награда: '+(t||api.rtext(PAY[l])));sparks2(l);note=null;draw()};
const sparks2=l=>{const c=cells;cells={0:$(`[data-f="m${l}"]`)};sparks(0);cells=c};
const grand=()=>{const f=F(),p=prize(f),r=pay(f,TOP),S=api.S;
 api.plain(`<h2>Главный приз</h2><div class="fr-g"><div class="fr-d">${api.doll({...S.wear,[p.k]:p.x}).replace(/viewBox="[^"]*"/,'viewBox="60 72 180 230"')}</div><div><p>${p.own?`${p.name} у тебя уже есть, поэтому монет больше, и к ним две наклейки.`:`${p.name}: такую можно получить только на ярмарке.`}</p><p><b>${api.rtext(r)}</b></p>${api.ricons(r)}</div></div><button class="btn mid" data-a="1">${p.own?'Забрать':'Забрать и надеть'}</button>${p.own?'':'<button class="btn alt mid" data-a="2">Просто забрать</button>'}`);
 api.dlg(n=>{api.close();if(!n||!open()||!ready(F(),TOP))return;mark(F(),TOP);if(n==1&&!p.own)S.wear[p.k]=p.x;api.reward(r);sel=-1;sold=null;note='done';api.done();api.chord([523,659,784,1047]);api.toast('Приз твой! Он ждёт в гардеробе.');draw()})};
const intro=()=>{const f=F();if(!f)return;const s=set(f);
 api.plain(`<h2>${title(f.n)}</h2><p>Самая большая вещь здесь: ${name(f,TOP).toLowerCase()}. За неё дают украшение, монеты и сундучок. Спешить некуда, играй понемногу.</p><div class="row"><span class="ic">${body(M().ticket)}</span><span>За каждый заказ на столе дают билеты. ${bil(GIFT)} уже у тебя, это подарок.</span></div><div class="row"><span class="ic">${body(s.tool)}</span><span>Это инструмент. Нажми его на прилавке, и за ${COST} билета появится новая вещь.</span></div><div class="row"><span class="ic">${body(s.items[2])}</span><span>Соединяй одинаковые: перетащи одну на другую или нажми по очереди. За новинки дают награды.</span></div><button class="btn mid" data-a="0">За прилавок</button>`);
 api.dlg(()=>{api.close();nudge(1800)})};
const past=f=>{const z=f.z;delete f.z;api.save();api.plain(`<h2>Новая ярмарка</h2><p>Прошлая закончилась. Всё, что осталось, уже у тебя: ${api.rtext(z)}.</p><p>Прилавок снова пуст, а ${bil(GIFT)} в подарок лежат сверху.</p><button class="btn mid" data-a="0">За прилавок</button>`);api.dlg(()=>api.close())};
// ---------- вид ----------
const FRAME=`<header class="fr-h"><button class="fr-k" data-f="back" aria-label="Назад в город"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="fr-n"><h2></h2><small></small></div><span class="pill fr-p"></span><button class="fr-k" data-f="help" aria-label="Как играть на ярмарке"><b aria-hidden="true">?</b></button></header>`;
const BOARD=`<div class="fr-m" role="group" aria-label="Награды за новые вещи">${[3,4,5,6,7,8].map(l=>`<button data-f="m${l}"></button>`).join('')}</div><div class="fr-s"><div class="fr-w" aria-hidden="true"></div><div class="fr-b" role="group" aria-label="Прилавок">${'<button class="c"></button>'.repeat(N)}</div></div><div class="fr-i"><div class="fr-t" aria-live="polite"></div><button class="fr-x" data-f="bin"></button></div>`;
const info=f=>{const x=f.b[sel],n=note;
 if(n=='done')return`<p>Главный приз у тебя!<small>Теперь вещи от 6 уровня можно сдавать: за каждую 25 монет и наклейка.</small></p>`;
 if(n)return`<p>${name(f,n)}, уровень ${n}<small>${has(f,n)?'Награда получена':n==TOP?'Главный приз: '+api.rtext(pay(f,n))+(prize(f).own?'':', '+prize(f).name.toLowerCase()):'Награда за первую: '+api.rtext(pay(f,n))}</small></p>`;
 if(item(x))return`<p>${name(f,x)}, уровень ${x}<small>${x>5&&has(f,TOP)?`Можно сдать: ${api.rtext({c:25*2**(x-6),st:2**(x-6)})}`:x<TOP?`Две такие дают: ${name(f,x+1).toLowerCase()}`:'Забери главный приз наверху'}</small></p>`;
 if(sold)return`<p>Продано: ${name(f,sold.x).toLowerCase()}</p><button class="btn alt" data-f="undo">Вернуть</button>`;
 if(x==TOOL)return`<p>${set(f).tool?.[0]||'Инструмент'}<small>Вещь стоит ${bil(COST)}. Шанс на второй уровень ${Q2}%.</small></p>`;
 if(x>10)return'<p>Под чехлом что-то есть<small>Соедини две вещи на соседней клетке, и чехол спадёт.</small></p>';
 return f.t<COST?'<p>Билетов пока не хватает<small>Сдавай заказы на столе и возвращайся. Прилавок подождёт.</small></p>':f.h<3?'<p>Соединяй одинаковые<small>Перетащи или нажми по очереди.</small></p>':has(f,TOP)?'<p>Главный приз у тебя<small>Вещи от 6 уровня можно сдавать: 25 монет и наклейка за каждую.</small></p>':`<p>Впереди: ${name(f,Math.min(TOP,f.h+1)).toLowerCase()}<small>Нажми инструмент со звёздочкой: новая вещь за ${bil(COST)}.</small></p>`};
const rest=c=>{const n=c.n+1,f=norm(),sk=skin(n),z=f?.z,lock=lvl()<LVL&&!f,on=c.on;
 return`<div class="fr-o"><div class="fr-pic">${body(M().tiles?.fair)}</div><h2>${lock?'Ярмарка ждёт':'Ярмарка отдыхает'}</h2><p>${lock?`Прилавок откроется с ${LVL} уровня. Сейчас у тебя ${lvl()}. Опыт дают соединения и заказы.`:`Следующая, ${title(n).toLowerCase()}, откроется ${soonTxt(c.left)}.`}</p>${z?`<div class="row"><span><b>С прошлой ярмарки тебе пришло</b><br>${api.rtext(z)}</span></div>`:''}${lock?'':`<h3>Что там можно собрать</h3><div class="cat">${(M()[sk[0]]?.items||[]).map(x=>`<span title="${x[0]}">${body(x)}</span>`).join('')}</div>`}</div>`};
const draw=()=>{if(!root)return;const{c,f,live}=sync();if(!root)return;const v=live?'b'+f.n:'r';
 if(view!=v){stop();root.className='fr '+skin(live?f.n:c.n+1)[0]+(live?'':' off');root.innerHTML=FRAME+(live?BOARD:'<div class="fr-r"></div>');view=v;cells=live?[...root.querySelectorAll('.fr-b .c')]:[];sel=held=-1;sold=note=null;
  if(live)wire($('.fr-b'));else $('[data-f="help"]').hidden=$('.fr-p').hidden=true}
 // Если «Назад» уже нарисовал город, второй кнопки не нужно
 $('[data-f="back"]').hidden=!back||!!host.closest('.tw')?.querySelector('.tw-h:not([hidden]) .tw-back');
 put($('.fr-h h2'),live?title(f.n):'Ярмарка');put($('.fr-h small'),live?leftTxt(c.left):'');
 if(!live){put($('.fr-r'),rest(c));fit();return}
 put($('.fr-p'),`${body(M().ticket)}<span>${f.t}</span>`);$('.fr-p').setAttribute('aria-label','Билеты: '+f.t);
 for(let l=3;l<=TOP;l++){const e=$(`[data-f="m${l}"]`),d=has(f,l),r=ready(f,l),k=d?'on':r?'rdy':l>f.h+1?'far':'';if(e.className!==k)e.className=k;
  put(e,`<span class="fr-a">${body(set(f).items[l-1])}</span><span class="fr-q">${d?ICON.check:r?'Взять':icons(f,l)}</span>`);
  const t=`${name(f,l)}, уровень ${l}. ${d?'Награда получена':(r?'Забрать награду: ':'Награда: ')+api.rtext(pay(f,l))}`;if(e._l!==t){e._l=t;e.setAttribute('aria-label',t)}}
 const g=f.b[sel],s=held>=0?held:sel;
 f.b.forEach((x,i)=>{const e=cells[i],k=view+x;if(e.dataset.k!==k){e.innerHTML=art(f,x);e.dataset.k=k}
  const lb=label(f,x);if(e._l!==lb){e._l=lb;e.setAttribute('aria-label',lb)}
  const cn='c'+(i==sel?' sel':'')+(i==held?' held':'')+(i!=s&&same(f.b[s],x)?' mate':'')+(dr?.on&&dr.i==i?' drag':'');if(e.className!==cn)e.className=cn});
 put($('.fr-t'),info(f));
 const b=$('.fr-x'),sell=item(g)&&g<3,turn=item(g)&&g>5&&has(f,TOP);b.className='fr-x'+(sell||turn?' go':'');
 put(b,`<i>${turn?ICON.c+'+'+25*2**(g-6):body(M().ticket)+'+1'}</i><span>${turn?'Сдать':'Продать'}</span>`);b.setAttribute('aria-label',turn?'Сдать за '+api.rtext({c:25*2**(g-6),st:2**(g-6)}):sell?'Продать за 1 билет':'Продать за 1 билет: выбери вещь 1 или 2 уровня или перетащи её сюда');
 fit()};
// Размер клетки: чтобы прилавок помещался целиком, но не мельче 44 точек (42 на маленьком телефоне, положенном на бок)
const box=()=>{let e=host;while(e&&e!=document.body){if(/auto|scroll|hidden/.test(getComputedStyle(e).overflowY))return e;e=e.parentElement}return document.documentElement};
const fit=()=>{if(!root||!root.clientWidth)return;const b=box(),h=Math.max(260,b.clientHeight-(root.getBoundingClientRect().top-b.getBoundingClientRect().top+(b==document.documentElement?0:b.scrollTop))),w=root.clientWidth,wide=w>=430&&w>h*1.12||w>=350&&w<430&&w>h*.95,slim=wide&&w<430;
 root.classList.toggle('wide',wide);root.classList.toggle('slim',slim);root.classList.toggle('low',!wide&&h<520);root.style.minHeight=h+'px';if(!cells.length)return;
 const o=q=>$(q).offsetHeight,c=slim?42:wide?Math.min((w-202)/W,(h-48)/H):Math.min((w-30)/W,(h-o('.fr-h')-o('.fr-m')-o('.fr-i')-(h<520?53:71))/H);
 root.style.setProperty('--c',Math.floor(slim?42:Math.max(44,Math.min(78,c)))+'px')};
const nudge=(ms=7000)=>{clearTimeout(idle);idle=setTimeout(()=>{const f=root&&F();if(!f||!cells.length||dr||document.querySelector('#dlg:not([hidden])'))return;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(same(f.b[i],f.b[j])){for(const k of[i,j])cells[k].classList.add('hint');return}},ms)};
// ---------- ввод, как на главном столе ----------
const at=(x,y)=>{const e=document.elementFromPoint(x,y);if(e?.closest?.('.fr-x'))return-2;const c=e?.closest?.('.c');return c?cells.indexOf(c):-1};
const stop=()=>{document.querySelector('#ghost.fg')?.remove();$('.fr-x')?.classList.remove('hot');if(dr)cells[dr.i]?.classList.remove('drag');dr=null};
const tap=i=>{const f=open();if(!f)return;const x=f.b[i];held=-1;if(x==TOOL){sel=i;spawn(i)}else if(sel>=0&&sel!=i&&same(f.b[sel],x))move(sel,i);else{sel=x?i:-1;sold=note=null;draw()}nudge()};
const wire=bd=>{
 bd.addEventListener('pointerdown',e=>{if(dr||e.button)return;const i=at(e.clientX,e.clientY);if(i<0)return;dr={i,x:e.clientX,y:e.clientY,p:e.pointerId};try{bd.setPointerCapture(e.pointerId)}catch{}});
 bd.addEventListener('pointermove',e=>{if(!dr||e.pointerId!=dr.p)return;const b=F().b,o=b[dr.i];
  if(!dr.on){if(!o||o>10||Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<7)return;dr.on=1;const c=cells[dr.i],g=document.createElement('div');dr.w=c.offsetWidth*1.2;g.id='ghost';g.className='fg';g.style.cssText=`width:${dr.w}px;height:${dr.w}px`;g.innerHTML=c.innerHTML;document.body.append(g);
   b.forEach((x,j)=>cells[j].classList.toggle('mate',j!=dr.i&&same(o,x)));c.classList.add('drag')}
  document.querySelector('#ghost.fg').style.transform=`translate(${e.clientX-dr.w/2}px,${e.clientY-dr.w*.6}px)`;$('.fr-x').classList.toggle('hot',at(e.clientX,e.clientY)==-2)});
 bd.addEventListener('pointerup',e=>{if(!dr||e.pointerId!=dr.p)return;const{i,on}=dr;stop();const j=at(e.clientX,e.clientY);if(!on){tap(i);return}held=-1;if(j==-2)drop1(i);else if(j>=0&&j!=i)move(i,j);draw();nudge()});
 bd.addEventListener('pointercancel',()=>{stop();draw()});
 // Жест на прилавке целиком наш: иначе после быстрого броска браузер съедает следующее касание
 for(const t of['touchstart','touchmove','touchend'])bd.addEventListener(t,e=>e.cancelable&&e.preventDefault(),{passive:false});
 bd.addEventListener('contextmenu',e=>e.preventDefault());
 bd.addEventListener('keydown',e=>{const i=cells.indexOf(document.activeElement);if(i<0)return;const d={ArrowLeft:i%W?-1:0,ArrowRight:i%W<W-1?1:0,ArrowUp:-W,ArrowDown:W}[e.key],x=F().b[i];
  if(d!=null){e.preventDefault();cells[i+d]?.focus()}
  else if(e.key=='Enter'||e.key==' '){e.preventDefault();if(held>=0){const a=held;held=-1;if(a!=i)move(a,i);draw()}else if(item(x)){held=sel=i;sold=note=null;draw()}else tap(i)}
  else if(e.key=='Escape'&&held>=0){e.stopPropagation();held=-1;draw()}
  else if(e.key=='Delete'&&item(x)){held=-1;drop1(i);draw()}})};
const click=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('c'))return;const k=b.dataset.f;if(!k)return;
 if(k=='back'){const g=back;unmount();g?.()}
 else if(k=='help')intro();else if(k=='undo')undo();
 else if(k=='bin'){if(sel>=0&&item(F()?.b[sel]))drop1(sel);else no('Выбери вещь 1 или 2 уровня. За неё дадут 1 билет.')}
 else if(k[0]=='m')claim(+k[1])};
const unmount=()=>{if(!root)return;stop();clearTimeout(idle);ro?.disconnect();ro=null;root.remove();root=host=back=null;cells=[];view='';sel=held=-1;sold=note=null};
const mount=(el,bk)=>{if(root&&host==el&&root.isConnected){back=bk||back;draw();return}
 unmount();host=el;back=typeof bk=='function'?bk:null;root=document.createElement('div');root.addEventListener('click',click);el.append(root);draw();if(!root)return;
 if(self.ResizeObserver){ro=new ResizeObserver(fit);ro.observe(root);const b=box();if(b!=document.documentElement)ro.observe(b)}
 const s=sync();if(s.live){if(!s.f.i){s.f.i=1;delete s.f.z;api.save();intro()}else if(s.f.z)past(s.f);nudge(s.f.h<3?2500:7000)}};
// ---------- связь с игрой ----------
return{
 // На заказ возвращает число полученных билетов
 on:(ev,x)=>{const s=sync();if(ev=='give'&&s.live){const d=Math.floor(Date.now()/DAY),q=s.f.q;if(q[0]!=d){q[0]=d;q[1]=0}const n=Math.min(DAYT-q[1],Math.max(2,Math.round((+x?.cost||0)/3)));if(n<1)return 0;q[1]+=n;s.f.t+=n;api.save();if(root)draw();return n}if(ev=='enter'&&root)draw();return 0},
 tick:()=>{if(root&&!root.isConnected)unmount();const s=sync();if(!root||dr)return;if(view!=(s.live?'b'+s.f.n:'r')||!s.live)draw();else put($('.fr-h small'),leftTxt(s.c.left))},
 title,tile:()=>{const{c,f,live}=sync();return live?owed(f).length?'Награда ждёт!':`${bil(f.t)}, ${leftTxt(c.left)}`:lvl()<LVL&&!f?`Откроется с ${LVL} уровня`:`Откроется ${soonTxt(c.left)}`},
 // Точка: есть что забрать, новая ярмарка ещё не открыта или билетов накопилось на несколько вещей
 dot:()=>{const{f,live}=sync();return!!live&&(!!owed(f).length||!!f.z)},
 can:()=>{const{f,live}=sync();return!!live&&(!!owed(f).length||!f.i||!!f.z||f.t>=COST*10&&f.b.includes(0)||has(f,TOP)&&f.b.some(big))},
 // Сколько билетов дал бы заказ этой силы
 peek:c=>{const s=sync();if(!s.live)return 0;const q=s.f.q;return Math.max(0,Math.min(DAYT-(q[0]==Math.floor(Date.now()/DAY)?q[1]:0),Math.max(2,Math.round((+c||0)/3))))},
 mount,unmount}};
