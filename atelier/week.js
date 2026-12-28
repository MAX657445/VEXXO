// Задания недели, достижения с полкой кубков и портовое лото
// Общие мелочи трёх экранов: неделя кончается в понедельник 00:00 UTC, рисунки PARK могут не загрузиться
const WK_=api=>{const T=api.T,DAY=864e5;
 const pic=(k,i)=>{try{const s=typeof PARK=='object'&&PARK.svg(k,i);if(s&&s.includes('<svg'))return s}catch{}return''};
 const more=(k,i)=>{try{const s=api.MORE.svg(k,i);if(s.includes('<svg'))return s}catch{}return''};
 // Конец недели. Если до понедельника меньше четырёх дней, начатое живёт и всю следующую неделю
 const end=d=>{const u=d+7-(d+3)%7;return u-d<4?u+7:u};
 const left=u=>{const n=u-T.D(),h=Math.ceil((u*DAY-Date.now())/36e5);return n>1||h>47?`${n} ${api.plural(n,'день','дня','дней')}`:h>1?`${Math.min(h,24)} ${api.plural(Math.min(h,24),'час','часа','часов')}`:'час'};
 // Искры из кнопки
 const burst=(root,e,n=12)=>{if(!root||!e||T.calm())return;const r=e.getBoundingClientRect();for(let k=0;k<n;k++){const s=document.createElement('i'),a=k/n*6.283,q=34+26*(k%3);s.className='wk-sp';s.style.cssText=`left:${r.left+r.width/2-5}px;top:${r.top+r.height/2-5}px;--x:${(Math.cos(a)*q*1.4).toFixed()}px;--y:${(Math.sin(a)*q-14).toFixed()}px;--h:${['#ffd25e','#ff7161','#fff','#7fe0c4'][k%4]}`;root.append(s);setTimeout(()=>s.remove(),750)}};
 // Перерисовка не теряет фокус: возвращаем его на ту же кнопку или на ближайшую живую
 const keep=(root,k,f)=>{const a=document.activeElement,v=root.contains(a)?a.dataset[k]:null;f();if(v!=null&&!root.contains(document.activeElement)){const q=[...root.querySelectorAll(`[data-${k}]`)];(q.find(b=>b.dataset[k]==v&&!b.disabled)||q.find(b=>!b.disabled))?.focus({preventScroll:true})}};
 const later=(t,ms=2400)=>setTimeout(()=>api.toast(t),ms);
 const z=o=>{const q=T.obj(o);if(!q)return null;const r={};for(const k of['c','e','st','k'])if(q[k]>0)r[k]=T.num(q[k],0,0,9999);const g=T.arr(q.g).filter(x=>['box','chest','cut','thr','tea1','tea2','tea3'].includes(x)).slice(0,8);if(g.length)r.g=g;return Object.keys(r).length?r:null};
 // «сундучок, сундучок» в общей награде превращаем в «сундучок ×2»
 const txt=t=>{const m=new Map;for(const x of t.split(', '))m.set(x,(m.get(x)||0)+1);return[...m].map(([x,n])=>n>1?`${x} ×${n}`:x).join(', ')};
 return{T,DAY,pic,more,end,left,burst,keep,later,z,txt,live:e=>!!e&&e.isConnected}};

// ---------- задания недели ----------
const WEEK=api=>{const W=WK_(api),{T}=W,LVL=6,P=(n,...a)=>`${n} ${api.plural(n,...a)}`,low=t=>t[0].toLowerCase()+t.slice(1);
// Запас. Номера хранятся в сохранении: новые дописывать в конец, порядок не менять
// [что считаем, сложность 0..2, 1 если это обычная игра за столом, уровень, [[с уровня, сколько], ...], текст, куда вести]
const POOL=[
['give',0,1,3,[[3,8],[11,20],[16,45],[24,180],[36,350]],n=>`Сдай ${P(n,'заказ','заказа','заказов')}`,'vb'],
['merge',0,1,3,[[3,50],[11,60],[16,140],[24,500],[36,1000]],n=>`Соедини ${P(n,'пару','пары','пар')}`,'vb'],
['spend',0,1,3,[[3,100],[11,150],[16,400],[24,2000],[36,4000]],n=>`Потрать ${n} энергии`,'vb'],
['scene',0,1,3,[[3,2],[5,1]],n=>n>1?`Проживи ${P(n,'сцену','сцены','сцен')} истории`:'Проживи сцену истории','vs'],
['spin',0,0,3,[[3,7]],n=>`Поверни колесо маяка ${P(n,'раз','раза','раз')}`,'wheel'],
['pairs',0,0,9,[[3,9]],n=>`Сыграй в «Найди пару» ${P(n,'раз','раза','раз')}`,'pairs'],
['vote',0,0,7,[[4,9]],n=>`Пройди ${P(n,'круг','круга','кругов')} голосования`,'vote'],
['fish',0,0,10,[[4,12],[24,20]],n=>`Поймай на пирсе ${P(n,'морского жителя','морских жителей','морских жителей')}`,'fish'],
['cat',0,0,12,[[6,8],[24,15]],n=>`Прими в гости ${P(n,'кошку','кошки','кошек')}`,'cats'],
['day',1,1,3,[[3,7]],n=>`Закрой ${P(n,'дело','дела','дел')} дня`,'day'],
['make',1,1,3,[[3,8],[11,15],[16,60],[24,300],[36,700]],n=>`Собери ${P(n,'вещь','вещи','вещей')} 5 уровня или выше`,'vb'],
['guest',1,1,5,[[3,3],[11,5],[16,10],[24,30],[36,55]],n=>`Сдай ${P(n,'заказ','заказа','заказов')} кошки Пуговицы`,'vb'],
['put',1,0,7,[[4,3]],n=>`Участвуй в «Образе дня» ${P(n,'день','дня','дней')}`,'look'],
['fair',1,0,8,[[5,40]],n=>`Соедини ${P(n,'пару','пары','пар')} на ярмарке`,'fair'],
['ship',1,0,13,[[6,2],[24,5]],n=>`Загрузи ${P(n,'корабль','корабля','кораблей')} в порту`,'ship'],
['dig',1,0,14,[[7,1],[24,5],[36,10]],n=>n>1?`Найди ${P(n,'клад','клада','кладов')} на пляже`:'Найди клад на пляже','dig'],
['loto',1,0,15,[[8,3]],n=>`Закрой ${P(n,'ряд','ряда','рядов')} в портовом лото`,'loto'],
['pairs',1,0,9,[[4,12]],n=>`Сыграй в «Найди пару» ${P(n,'раз','раза','раз')}`,'pairs'],
['give',2,1,3,[[3,40],[11,50],[16,90],[24,280],[36,600]],n=>`Сдай ${P(n,'заказ','заказа','заказов')}`,'vb'],
['merge',2,1,3,[[3,150],[11,180],[16,300],[24,600],[36,1300]],n=>`Соедини ${P(n,'пару','пары','пар')}`,'vb'],
['spend',2,1,3,[[3,300],[11,400],[16,900],[24,2800],[36,6000]],n=>`Потрать ${n} энергии`,'vb'],
['make6',2,1,8,[[8,8],[16,30],[24,110],[36,200]],n=>`Собери ${P(n,'вещь','вещи','вещей')} 6 уровня или выше`,'vb'],
['gala',0,0,11,[[5,1]],()=>'Поставь выход на Гранд-показ','gala']];
// Награда принадлежит месту в списке, а не заданию: замена ничего не отнимает
const PAY=[{c:15},{e:8},{c:15},{c:25},{e:12},{st:1},{c:40,e:15}],BOX=[[3,{e:15,g:['tea1']}],[5,{c:40,g:['box']}],[7,{c:100,k:1,g:['chest']}]];
const HEAD=['Лёгкие','Средние','Большое дело'],WHERE={spin:()=>typeof WHEEL,pairs:()=>typeof PAIRS,fish:()=>typeof FISH,cat:()=>typeof CATS,ship:()=>typeof SHIP,dig:()=>typeof DIG,loto:()=>typeof LOTO,gala:()=>typeof GALA};
const ICO={give:()=>api.face('efim','happy','face'),merge:()=>api.item('f',3),spend:()=>api.ICON.e,scene:()=>W.more('secrets',1),spin:()=>W.pic('tiles.wheel'),pairs:()=>W.pic('tiles.pairs'),vote:()=>W.more('tiles.look'),fish:()=>W.pic('tiles.fish'),cat:()=>{try{return typeof PETS=='object'&&PETS.svg('catFace',0)}catch{}},
 day:()=>api.ICON.gift,make:()=>api.item('j',5),make6:()=>api.item('f',6),guest:()=>api.MORE.cat,put:()=>W.more('tiles.look'),fair:()=>W.more('tiles.fair'),ship:()=>W.pic('tiles.ship'),dig:()=>W.pic('tiles.dig'),loto:()=>W.pic('keg'),gala:()=>W.pic('tiles.gala')};
const ico=(m=>k=>m[k]??=(()=>{let s='';try{s=ICO[k]()}catch{}return s||W.more('sticker')})())({});
const kind=i=>POOL[i][0].replace('6',''),need=(i,l)=>{let n=1;for(const[a,b]of POOL[i][4])if(l>=a)n=b;return n};
// Сколько прибавляет событие
const plus=(k,ev,x)=>k=='guest'?ev=='give'&&x?.guest?1:0:k=='make'?ev=='merge'&&x?.l>4?1:0:k=='make6'?ev=='merge'&&x?.l>5?1:0:ev!=k?0:k=='spend'?T.num(x?.n,1,0,99):1;
// Ярмарка идёт 8 дней из 16, с 28 декабря 2026 (как в fair.js): даём задание, если до конца недели она открыта хотя бы 4 дня
const fairDays=(d,u)=>{let n=0;for(;d<u;d++)if(((d-20815)%16+16)%16<8)n++;return n};
// Гранд-показ: даём задание, только если на неделе точно найдётся свободный выход (в этом месяце или в новом)
const galaFree=(d,u)=>{const mo=x=>{const t=new Date(x*864e5);return t.getUTCFullYear()*12+t.getUTCMonth()},g=T.obj(api.S.gp);return mo(u-2)!=mo(d)||!g||T.num(g.m,0,0,99999)<mo(d)||T.arr(g.e).filter(Boolean).length<3};
const can=(i,l,d,u)=>{const[k,,,min]=POOL[i],S=api.S;if(l<min)return false;if(WHERE[k])try{if(WHERE[k]()!='function')return false}catch{return false}
 return k=='scene'?(api.scenes?.()??0)>1:k=='fair'?!!api.FAIR&&fairDays(d,u)>3:k=='guest'?S.tut==99||S.tut==null:k=='gala'?galaFree(d,u):true};
// Набор одинаковый у всех, кто на одном уровне: три лёгких, три средних, одно большое. В каждой тройке хотя бы одно задание за столом
const choose=(l,d,u)=>{const r=T.seed(u*7919+11),av=T.mix(POOL.map((_,i)=>i).filter(i=>can(i,l,d,u)),r),used=new Set;
 const grab=(n,f)=>{const o=[];for(const i of av){if(o.length>=n)break;if(used.has(kind(i))||!f(POOL[i]))continue;used.add(kind(i));o.push(i)}return o};
 const three=t=>{const o=[...grab(1,p=>p[1]==t&&p[2]),...grab(2,p=>p[1]==t&&!p[2])];return[...o,...grab(3-o.length,p=>p[1]==t),]};
 const big=av.filter(i=>POOL[i][1]==2).sort((a,b)=>a-b),b=big[u/7%big.length|0];used.add(kind(b));
 const e=three(0);while(e.length<3){const x=grab(1,p=>p[1]<2);if(!x.length)break;e.push(...x)}const m=three(1);while(m.length<3){const x=grab(1,p=>p[1]<2);if(!x.length)break;m.push(...x)}
 const o=[...e,...m];for(const i of av)if(o.length<6&&POOL[i][1]<2&&!o.includes(i))o.push(i);return[...o.slice(0,6),b]};
// u день, когда неделя кончается; t номера заданий, m сколько нужно, n сколько есть; g взятые награды битами, c взятые сундуки; x замена была; z что пришло само с прошлой недели
const norm=o=>{const s=T.obj(o)||{},ids=T.arr(s.t),ok=ids.length==7&&ids.every(i=>Number.isInteger(i)&&i>=0&&i<POOL.length)&&new Set(ids).size==7,a=k=>{const q=T.arr(s[k]);return ids.map((_,i)=>T.num(q[i],0,0,9999))};
 const m=ok?a('m').map((x,i)=>x||need(ids[i],Math.min(16,api.lvl))):[],n=ok?a('n').map((x,i)=>Math.min(x,m[i])):[];
 return{u:T.num(s.u),t:ok?[...ids]:[],m,n,g:T.num(s.g,0,0,127),c:T.num(s.c,0,0,7),x:s.x?1:0,r:T.num(s.r,0,0,99999),p:T.num(s.p,0,0,99999),z:W.z(s.z)}};
let last;const st=()=>{const S=api.S;if(!last||S.wk!==last)last=S.wk=norm(S.wk);return last};
const ready=(s,i)=>s.n[i]>=s.m[i]&&!(s.g>>i&1),count=s=>s.t.filter((_,i)=>s.n[i]>=s.m[i]||s.g>>i&1).length,boxOk=(s,k)=>count(s)>=BOX[k][0]&&!(s.c>>k&1);
// После истории цели зависят не от уровня, а от темпа: сколько заказов игрок сдал за прошлый список (p; r считает нынешний). Ступени 24 и 36 в POOL для тех, кто играет много.
// Если до конца списка меньше недели (k дней), цели за столом и клады уменьшаются
const pace=()=>{const l=api.lvl,r=st().p;return l<16?l:r<300?16:r<700?24:36},aim=(i,k)=>{const n=need(i,pace()),q=n>99?10:1;return(POOL[i][2]||POOL[i][0]=='dig')&&k<7?Math.max(1,Math.ceil(n*k/7/q)*q):n};
const fill=(s,d)=>{s.t=choose(api.lvl,d,s.u);s.m=s.t.map(i=>aim(i,s.u-d));s.n=s.t.map(()=>0)};
// Приводит неделю к сегодняшнему дню. Часы вернулись издалека: те же задания живут до ближайшего понедельника
const sync=()=>{const s=st(),d=T.D();
 if(s.u>d&&s.t.length){if(s.u-d>14){s.u=W.end(d);api.save()}return s}
 const a=s.t.length&&s.u?[...s.t.map((_,i)=>ready(s,i)&&PAY[i]),...BOX.map((b,k)=>boxOk(s,k)&&b[1])].filter(Boolean):[],same=!s.t.length&&s.u>d&&s.u-d<15,r=a.length?T.sum(a):null;
 // Список сломан, а неделя та же: отметки о наградах остаются
 const n=api.S.wk=last={u:same?s.u:W.end(d),t:[],m:[],n:[],g:same?s.g:0,c:same?s.c:0,x:same?s.x:0,r:same?s.r:0,p:same?s.p:s.r,z:r};fill(n,d);
 if(r){const t=W.txt(T.pay(r));W.later('Новые задания недели. С прошлой пришло: '+t,1800)}api.save();return n};
const on=(ev,x)=>{if(api.lvl<LVL)return;const s=sync();let ch=0;if(ev=='give')s.r++;s.t.forEach((id,i)=>{if(s.g>>i&1||s.n[i]>=s.m[i])return;const k=plus(POOL[id][0],ev,x);if(!k)return;ch=1;s.n[i]=Math.min(s.m[i],s.n[i]+k);if(s.n[i]>=s.m[i])W.later(`Задание недели готово: ${low(POOL[id][5](s.m[i]))}`)});
 // после заказа, соединения и траты энергии игра сохраняется сама
 if(ch&&!['give','merge','spend'].includes(ev))api.save()};
// ---------- экран ----------
let root=null,swap=0,fresh=-1,was=-1,oldSeen=0;
const CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const card=(s,i)=>{const id=s.t[i],p=POOL[id],n=s.n[i],m=s.m[i],took=s.g>>i&1,ok=ready(s,i),t=p[5](m);
 return[`wk-t${took?' got':ok?' ok':''}${i==6?' big':''}${i==fresh?' new':''}`,`<span class="wk-i k${p[0]}">${ico(p[0])}</span><div class="wk-x">${i==6?'<em>Большое дело недели</em>':''}<b>${t}</b>${took?'<small>Награда у тебя</small>':`<span class="wk-n"><span class="bar"><i style="width:${100*n/m}%"></i></span><small>${n} из ${m}</small></span>${T.rIcons(PAY[i])}`}</div>${took?`<span class="wk-ok">${CHECK}</span>`:ok?`<button class="btn" data-week="take:${i}" aria-label="Забрать: ${T.rText(PAY[i])}. ${t}">Забрать</button>`:swap?`<button class="btn alt wk-sw" data-week="swap:${i}" aria-label="Заменить задание: ${t}">Сменить</button>`:`<button class="btn alt" data-week="go:${p[6]}" aria-label="Пойти: ${t}">Пойти</button>`}`]};
const draw=()=>{if(!W.live(root)||api.lvl<LVL)return;const s=sync(),k=count(s),q=x=>root.querySelector(x),nx=BOX.findIndex((b,i)=>k<b[0]),rd=BOX.findIndex((_,i)=>boxOk(s,i));
 if(s.z)oldSeen=1;if(s.x)swap=0;
 W.keep(root,'week',()=>{
  api.put(q('.wk-h'),`<div class="wk-pic" aria-hidden="true">${W.pic('tiles.week')||W.more('tiles.look')}</div><div><h3>${k>6?'Неделя закрыта!':k?`Сделано ${k} из 7`:'Семь дел на неделю'}</h3><p>${k>6?'Можно пить чай с чистой совестью. ':''}Новые задания в понедельник, через ${W.left(s.u)}.</p></div>`);
  api.put(q('.wk-w'),`<div class="wk-l"><i style="width:${k?(k-.5)/7*100:0}%"></i></div>${[1,2,3,4,5,6,7].map(i=>`<span class="wk-b${i<=k?' on':''}${i==k&&k>was&&was>=0?' pop':''}">${i<=k?CHECK:i}</span>`).join('')}${BOX.map(([n,r],i)=>{const got=s.c>>i&1,ok=boxOk(s,i);return`<button class="wk-c c${i}${got?' got':ok?' ok':''}" style="--p:${(n-.5)/7}" data-week="box:${i}" aria-label="Сундук за ${P(n,'задание','задания','заданий')}: ${T.rText(r)}. ${got?'Уже открыт':ok?'Открыть':'Ещё '+(n-k)}">${W.more('chest')}<b>${got?'Взято':ok?'Открыть':n+' из 7'}</b></button>`}).join('')}`);
  api.put(q('.wk-nx'),rd>=0?'<p>Сундук ждёт. Нажми, он сам не откроется.</p>':nx>=0?`<p>До сундука ${k?'ещё ':''}${P(BOX[nx][0]-k,'задание','задания','заданий')}. Внутри: ${T.rText(BOX[nx][1])}.</p>`:'<p>Все три сундука открыты. Вот это неделя.</p>');
  api.put(q('.wk-z'),s.z?`<p>С прошлой недели пришло само: <b>${W.txt(T.rText(s.z))}</b></p>`:'');
  root.querySelectorAll('.wk-t').forEach((e,i)=>{const[c,h]=card(s,i);if(e.className!=c)e.className=c;api.put(e,h)});
  const free=s.t.some((_,i)=>s.n[i]<s.m[i]);api.put(q('.wk-f'),k>6?'':s.x?'<p>Замена на этой неделе уже была. В понедельник будет новая.</p>':!free?'':swap?'<p>Какое задание сменим? Начатое пропадёт, награда останется той же.</p><button class="btn alt" data-week="keep">Передумать</button>':'<p>Какое-то задание не по душе? Раз в неделю одно можно сменить.</p><button class="btn alt" data-week="pick">Сменить задание</button>')});
 was=k};
const FRAME=`<div class="wk"><div class="wk-h"></div><div class="wk-w"></div><div class="wk-nx" role="status"></div><div class="wk-z"></div>${HEAD.map((h,k)=>`<h3 class="wk-s${k>1?' hid':''}">${h}</h3><div class="wk-g">${(k>1?[6]:[k*3,k*3+1,k*3+2]).map(()=>'<div class="wk-t"></div>').join('')}</div>`).join('')}<div class="wk-f"></div><p class="wk-q">Пропускать дни можно. Всё, что заработано и не взято, в понедельник придёт само.</p></div>`;
// Замена посреди недели: задание должно успеться за оставшиеся полные дни. Сколько можно сделать за день
const DAYMAX={put:1,spin:2,vote:3,pairs:3,fish:3,day:3,cat:4,ship:2,loto:1},inTime=(j,n)=>{const k=POOL[j][0];return!(DAYMAX[k]&&aim(j,Math.max(.5,n))>DAYMAX[k]*n)&&!(k=='loto'&&T.num(T.obj(api.S.lo)?.r)>70)};
const A={
 take:(i,b)=>{const s=sync();i=+i;if(!(i in PAY)||!ready(s,i))return;s.g|=1<<i;const t=T.pay(PAY[i]);W.burst(root,b);T.got(t)},
 box:(i,b)=>{const s=sync();i=+i;if(!BOX[i])return;const[n,r]=BOX[i];if(!boxOk(s,i)){if(!(s.c>>i&1))api.toast(`За ${P(n,'задание','задания','заданий')}: ${T.rText(r)}`);return}
  s.c|=1<<i;const ic=T.rIcons(r),t=T.pay(r);W.burst(root,b,18);api.done();api.chord(i>1?[392,523,659,784,1047]:[523,659,784,1047]);
  api.plain(`<div class="wk-op${i>1?' top':''}">${W.more('chest')}</div><h2 class="tw-c">${['Первый сундук открыт','Второй сундук открыт','Неделя закрыта целиком'][i]}</h2><p class="tw-c">${['Хорошее начало. Дальше только интереснее.','Больше половины позади. Соседи уже шепчутся.','Семь из семи. Ефим зажёг маяк на минуту раньше, в твою честь.'][i]}</p><div class="wk-r">${ic}</div><p class="tw-c">${t}</p><button class="btn mid" data-a="0">Забрать</button>`);
  api.dlg(()=>{api.close();draw()})},
 go:v=>{if(v=='day'){api.toast('Дела дня прячутся наверху, под значком подарка');api.beep(420);return}if(v=='vb'||v=='vs')api.go(v);else api.TOWN?.open(v)},
 pick:()=>{swap=1;draw();root.querySelector('.wk-sw')?.focus({preventScroll:true})},keep:()=>{swap=0;draw()},
 swap:i=>{const s=sync();i=+i;if(s.x||!(s.n[i]<s.m[i])||s.g>>i&1)return;const d=T.D(),l=api.lvl,id=s.t[i],has=s.t.filter((_,j)=>j!=i).map(kind),av=T.mix(POOL.map((_,j)=>j).filter(j=>!s.t.includes(j)&&can(j,l,d,s.u)&&kind(j)!=kind(id)&&inTime(j,s.u-d-1)),T.seed(s.u*131+i)),f=t=>av.find(j=>POOL[j][1]==t&&!has.includes(kind(j)));
  const tier=i>5?2:i>2?1:0,j=f(tier)??(tier>1?av.find(j=>POOL[j][1]==2):f(1-tier))??av.find(j=>POOL[j][1]<2);swap=0;if(j==null){api.toast('Сейчас менять не на что');draw();return}
  s.t[i]=j;s.m[i]=aim(j,Math.max(.5,s.u-d-1));s.n[i]=0;s.x=1;fresh=i;api.save();api.chord([587,784]);api.toast('Новое задание: '+low(POOL[j][5](s.m[i])));draw();const e=root.querySelectorAll('.wk-t')[i];e?.querySelector('button')?.focus({preventScroll:true})}};
return{id:'week',name:'Задания недели',lvl:LVL,sec:'day',on,
 tick:()=>{if(api.lvl<LVL)return;sync();draw()},
 st:()=>{if(api.lvl<LVL)return'';const s=sync(),k=count(s);return BOX.some((_,i)=>boxOk(s,i))?'Сундук ждёт':s.t.some((_,i)=>ready(s,i))?'Награда ждёт':k>6?'Неделя закрыта':`Сделано ${k} из 7`},
 dot:()=>{if(api.lvl<LVL)return false;const s=sync();return s.t.some((_,i)=>ready(s,i))||BOX.some((_,i)=>boxOk(s,i))},
 mount:el=>{if(root!==el||!el.firstElementChild){root=el;el.innerHTML=FRAME;was=fresh=-1;swap=0;if(!el._wk){el._wk=1;el.addEventListener('click',e=>{const b=e.target.closest?.('[data-week]');if(!b||b.disabled)return;const[a,x]=b.dataset.week.split(':');A[a]?.(x,b)})}}draw()},
 leave:()=>{root=null;swap=0;if(oldSeen){oldSeen=0;const s=st();if(s.z){s.z=null;api.save()}}}}};

// ---------- достижения ----------
const CUPS=api=>{const W=WK_(api),{T}=W,LVL=7;
const own=s=>T.arr(s.own).filter(x=>!['work','none','plain','curls'].includes(x)).length,vals=o=>Object.values(T.obj(o)||{});
// [ключ, название, что считаем, три ступени, рисунок, с какого уровня (если позже кубков), готовое число из сохранения]. Номера хранятся: новые в конец
const LIST=[
['give','Золотые руки','Сдано заказов',[50,500,3000],()=>api.face('efim','happy','face')],
['merge','Два в одном','Соединено пар',[200,2000,10000],()=>api.item('f',3)],
['make','Тонкая работа','Собрано вещей 5 уровня и выше',[20,300,2000],()=>api.item('j',5)],
['level','Рост мастера','Уровень',[10,25,60],()=>api.ICON.x,0,s=>s.lvl],
['day','Всё по списку','Закрыто дел дня',[10,50,150],()=>api.ICON.gift],
['cap','Хранитель маяка','Пройдено глав',[1,2,3],()=>W.more('secrets',2),0,s=>s.cap],
['side','Душа компании','Прожито отступлений',[3,8,14],()=>W.more('secrets',1),0,s=>vals(s.side).filter(x=>x===1).length-Object.keys(T.obj(s.side)||{}).filter(k=>k[0]=='-'&&s.side[k]===1).length],
['stars','Свет софитов','Звёзд за показы',[3,6,9],()=>W.pic('star5')||api.ICON.x,0,s=>T.arr(s.shows).reduce((a,n)=>a+T.num(n,0,0,3),0)],
['room','Дом Агаты','Восстановлено в мастерской',[3,6,8],()=>api.ICON.broom,0,s=>T.arr(s.room).length],
['own','Полный шкаф','Вещей в гардеробе',[6,14,25],()=>T.wearPic('hat','gull'),0,own],
['album','Собиратель','Наклеек в альбоме',[12,24,36],()=>W.more('sticker'),0,s=>[...String(s.tw?.al||'')].filter(x=>x=='1').length],
['put','Икона стиля','Нарядов на «Образе дня»',[3,15,50],()=>W.more('tiles.look')],
['spin','Попутный ветер','Поворотов колеса',[7,30,100],()=>W.pic('tiles.wheel')],
['pairs','Цепкая память','Партий в «Найди пару»',[10,50,150],()=>W.pic('tiles.pairs'),9],
['fish','Терпеливый рыбак','Поймано на пирсе',[10,60,200],()=>W.pic('tiles.fish'),10],
['ship','Друг капитанов','Загружено кораблей',[2,10,40],()=>W.pic('tiles.ship'),13],
['dig','Чутьё на клады','Найдено кладов',[2,12,50],()=>W.pic('tiles.dig'),14],
['cat','Свой у кошек','Кошек в гостях',[10,50,200],()=>api.MORE.cat,12],
['far','Дальний свет','Пройдено глав',[6,17,50],()=>W.more('secrets',2),0,s=>s.cap]];
const N=LIST.length,PAY=[{c:20},{c:40},{c:80,k:1,g:['chest']}],TIER=['Бронза','Серебро','Золото'];
// v счётчики (у готовых из сохранения всегда 0), t взятые ступени: по цифре 0..3 на достижение. Хвост длиннее списка оставляем: он из новой версии игры
// При первом запуске засчитываем прожитое: заказы прошлых глав, соединения с запасом в меньшую сторону, вещи высших уровней, старые конкурсы
const init=()=>{const S=api.S,g=[0,15,33,53][T.num(S.cap,0,0,3)]+T.num(S.done),v=Array(N).fill(0);v[0]=g;v[1]=g*6;v[2]=vals(S.seen).reduce((a,l)=>a+Math.max(0,T.num(l,0,0,9)-4),0);v[11]=T.arr(S.tw?.bk).filter(e=>/^[0-9a-z]+-c-/.test(e)).length;return{v,t:'0'.repeat(N)}};
const norm=o=>{const s=T.obj(o);if(!s)return init();const a=T.arr(s.v),t=typeof s.t=='string'?s.t:'';const n=Math.min(30,Math.max(N,a.length,t.length)),k=[...Array(n).keys()];return{v:k.map(i=>T.num(a[i],0,0,999999)),t:k.map(i=>/[0-3]/.test(t[i]||'')?t[i]:'0').join('')}};
let last,know=null;const st=()=>{const S=api.S;if(!last||S.cu!==last){last=S.cu=norm(S.cu);know=null}return last};
const val=(s,i)=>{const f=LIST[i][6];if(!f)return s.v[i];try{return T.num(f(api.S))}catch{return 0}};
const tier=(s,i)=>LIST[i][3].filter(n=>val(s,i)>=n).length,ready=(s,i)=>Math.max(0,tier(s,i)-s.t[i]);
const total=s=>[...s.t.slice(0,N)].reduce((a,x)=>a+ +x,0);
// Новая ступень: один раз говорим об этом. Первый подсчёт молчит
const look=()=>{const s=st(),k=LIST.map((_,i)=>tier(s,i));if(know&&api.lvl>=LVL){const i=k.findIndex((x,i)=>x>know[i]);if(i>=0)W.later(`Кубок «${LIST[i][1]}»: ${TIER[k[i]-1].toLowerCase()}!`,3600)}know=k};
const on=(ev,x)=>{const b=!T.obj(api.S.cu),s=st();let ch=0;const add=(k,n=1)=>{const i=LIST.findIndex(q=>q[0]==k);if(i>=0&&!LIST[i][6]){s.v[i]=Math.min(999999,s.v[i]+n);ch=1}};
 // заказ, с которого всё началось, уже посчитан по сохранению
 if(ev=='give'){if(!b||x?.guest)add('give')}else if(ev=='merge'){add('merge');if(x?.l>4)add('make')}else if(ev!='level')add(ev);
 if(ch&&!['give','merge'].includes(ev))api.save()};
// ---------- экран ----------
let root=null,fresh=-1;
const cup=k=>W.pic('cup',k)||W.more('sticker'),ico=(m=>i=>m[i]??=(()=>{let s='';try{s=LIST[i][4]()}catch{}return s||W.more('sticker')})())({});
const next=(s,i)=>LIST[i][3][Math.min(2,tier(s,i))],lock=i=>LIST[i][5]>api.lvl;
const cell=(s,i)=>{const[,name,,st3]=LIST[i],t=+s.t[i],r=ready(s,i),n=val(s,i),m=next(s,i),full=t>2,sh=r?t:t-1;
 return`<button class="cu-b${r?' ok':''}${t?'':' no'}${i==fresh?' new':''}" data-cups="${r?'take':'see'}:${i}" aria-label="${name}. ${r?`Готово, ${TIER[t].toLowerCase()}. Забрать`:full?'Золото':`${t?TIER[t-1]+'. ':''}${n} из ${m}`}"><span class="cu-c t${sh+1}">${cup(Math.max(0,sh))}<i>${ico(i)}</i></span><span class="cu-l"><b>${name}</b>${r?'<em>Забрать</em>':full?'<small>Золото!</small>':lock(i)?`<small>с ${LIST[i][5]} уровня</small>`:`<span class="bar"><i style="width:${Math.min(100,100*n/m)}%"></i></span><small>${n} из ${m}</small>`}</span></button>`};
const draw=()=>{if(!W.live(root)||api.lvl<LVL)return;const s=st(),k=total(s),r=LIST.map((_,i)=>ready(s,i)),n=r.reduce((a,b)=>a+b,0),q=x=>root.querySelector(x);
 W.keep(root,'cups',()=>{
  // ближайший кубок: у кого доля до следующей ступени больше
  let near=-1,best=0;LIST.forEach((_,i)=>{const p=val(s,i)/next(s,i);if(!r[i]&&s.t[i]<3&&!lock(i)&&p<1&&p>best){best=p;near=i}});
  api.put(q('.cu-h'),`<div class="cu-sum">${[0,1,2].map(j=>`<span>${cup(j)}<b>${[...s.t.slice(0,N)].filter(x=>x>j).length}</b></span>`).join('')}</div><p>Кубков на полке: <b>${k} из ${N*3}</b></p><span class="bar"><i style="width:${100*k/N/3}%"></i></span>${n>1?`<button class="btn" data-cups="all">Забрать всё: ${n}</button>`:n?'<p>Один кубок готов встать на полку. Нажми на него.</p>':near>=0?`<p>Ближе всех «${LIST[near][1]}»: осталось ${next(s,near)-val(s,near)}.</p>`:'<p>Все кубки твои. Полка скрипит, но держит.</p>'}`);
  root.querySelectorAll('.cu-s').forEach((e,i)=>api.put(e,cell(s,i)))})};
const pay=(s,i)=>{const t=+s.t[i];s.t=s.t.slice(0,i)+(t+1)+s.t.slice(i+1);return PAY[t]};
const A={
 take:(i,b)=>{const s=st();i=+i;if(!LIST[i]||!ready(s,i))return;const r=pay(s,i),t=T.pay(r);fresh=i;W.burst(root,b.querySelector('.cu-c'),16);T.got(t)},
 all:(_,b)=>{const s=st(),a=[];LIST.forEach((_,i)=>{while(ready(s,i))a.push(pay(s,i))});if(!a.length)return;fresh=-1;const t=W.txt(T.pay(T.sum(a)));W.burst(root,b,20);T.got(t)},
 see:i=>{const s=st(),q=LIST[i];if(!q)return;const n=val(s,i),t=+s.t[i];api.plain(`<div class="cu-big${t?'':' no'}">${cup(Math.max(0,t-1))}<i>${ico(i)}</i></div><h2 class="tw-c">${q[1]}</h2><p class="tw-c">${q[2]}: ${n}${lock(i)?`. Откроется с ${q[5]} уровня`:''}</p>${q[3].map((m,j)=>`<div class="row cu-r${t>j?' on':''}"><span class="ic">${cup(j)}</span><span><b>${TIER[j]}: ${m}</b><br>${t>j?'Стоит на полке':T.rText(PAY[j])}</span></div>`).join('')}<button class="btn mid" data-a="0">Закрыть</button>`);api.dlg(()=>api.close())}};
const FRAME=`<div class="cu"><div class="cu-h"></div><div class="cu-w">${'<div class="cu-s"></div>'.repeat(N)}</div><p class="wk-q">Счётчики копятся сами и никогда не сбрасываются. Нажми на кубок, чтобы узнать, что нужно дальше.</p></div>`;
return{id:'cups',name:'Достижения',lvl:LVL,sec:'col',on,
 tick:()=>{look();draw()},
 st:()=>{if(api.lvl<LVL)return'';const s=st();return LIST.some((_,i)=>ready(s,i))?'Новый кубок ждёт':`Кубков: ${total(s)} из ${N*3}`},
 dot:()=>{const s=st();return api.lvl>=LVL&&LIST.some((_,i)=>ready(s,i))},
 mount:el=>{if(root!==el||!el.firstElementChild){root=el;fresh=-1;el.innerHTML=FRAME;if(!el._cu){el._cu=1;el.addEventListener('click',e=>{const b=e.target.closest?.('[data-cups]');if(!b||b.disabled)return;const[a,x]=b.dataset.cups.split(':');A[a]?.(x,b)})}}draw()},
 leave:()=>{root=null;fresh=-1}}};

// ---------- портовое лото ----------
const LOTO=api=>{const W=WK_(api),{T}=W,LVL=15,P=(n,...a)=>`${n} ${api.plural(n,...a)}`;
// В мешке 118 бочонков: 60 чисел и 58 с подарком. 20 чисел билета лежат ближе к началу, последние четыре где-то дальше:
// при 6..10 заказах в день за неделю закрывается 5..8 линий, весь билет собирают самые усердные.
// Больше 20 бочонков в день заказы не приносят: иначе у тех, кто играет много, билет кончится в понедельник
const BAG=118,NEAR=58,START=3,GIFT=3,DEAR=20,MOST=20;
const LINE=[...[0,1,2,3,4].map(r=>[0,1,2,3,4].map(c=>r*5+c)),...[0,1,2,3,4].map(c=>[0,1,2,3,4].map(r=>r*5+c)),[0,6,12,18,24],[20,16,12,8,4]];
const PAY=[{c:20},{c:20},{st:1},{c:20},{c:20},{e:8},{e:8},{g:['tea1']},{e:8},{e:8},{g:['box']},{g:['cut']}],FULL={c:150,k:1,st:2,g:['chest']};
const LN=i=>i<5?`${['Первый','Второй','Средний','Четвёртый','Нижний'][i]} ряд`:i<10?`${i-4} столбец`:i<11?'Косая вниз':'Косая вверх';
const SAY=['Один маяк на весь берег','Пара пуговиц','Три чайки спорят за рыбу','Четыре лапы Пуговицы','Пять пальцев, все в нитках','Шесть утра, булочная уже пахнет','Семь раз отмерь','Снеговик в порту','Девятый вал, держите шляпы','Десять минут до чаепития',
'Барабанные палочки','Дюжина катушек','Чёртова дюжина, обойдётся','Две недели до отпуска','Четверть часа на примерку','Шестнадцать лоскутков','Семнадцатый причал, самый ветреный','В первый раз на балу','Ступеньки до чердака','Двадцать иголок, все на месте',
'Одна булавка лишняя. Где она?','Две уточки','Одиннадцать вечера, пора спать','Сутки на срочный заказ','Опять двадцать пять','Чайки на крыше, все голодные','Трамвай до рынка','Февраль, самый короткий','День раз в четыре года','Тридцать метров шёлка',
'Тридцать первое, ставим ёлку','Все зубы, улыбаемся','Кудри','Нитка за ниткой, вот и моток','Полпути до семидесяти','Полный альбом наклеек','Тёплый, как чай','Размер туфель Жанны','Булочки. Одну уже съели','Сорок изразцов на печке',
'Ем один, не делюсь','Пирожки с рынка','Ветер северный, шарф шерстяной','Стульчики','Ягодка опять','Сапоги боцмана','Письма в сумке у Ольхи','Половина от девяноста шести. Рута считала','Без одной полсотни','Полсотни, шапки долой',
'Чайка Фома, кольцо на лапке','Недели в году','И ещё одна, запасная','Катушка укатилась под стол','Перчатки','Клетки на твоём столе','Банки с пуговицами','Почти шестьдесят, а пляшет','Минута до полного часа','Полный час, бьют склянки'];
const GIFTS=['Внутри звенит','Кто-то прятал здесь сдачу','Без числа, зато с монетами','Подарок от грузчиков'];
// Билет и порядок бочонков целиком выходят из семени: cell[25] (0 звёздочка), seq[118] (0 подарок)
let memo={};const plan=s=>{if(memo.s===s)return memo;const r=T.seed(s),cell=Array(25).fill(0);
 for(let c=0;c<5;c++){const a=T.mix([...Array(12).keys()].map(i=>c*12+i+1),r).slice(0,c==2?4:5).sort((a,b)=>a-b);if(c==2)a.splice(2,0,0);a.forEach((n,i)=>cell[i*5+c]=n)}
 // первая линия через звёздочку складывается рано, обычно на второй день
 const one=LINE[[2,7,10,11][r()*4|0]].map(i=>cell[i]).filter(Boolean),m=T.mix(cell.filter(n=>n&&!one.includes(n)),r),mine=[...T.mix([...one,...m.slice(0,4)],r),...m.slice(4)],rest=T.mix([...Array(60).keys()].map(i=>i+1).filter(n=>!cell.includes(n)).concat(Array(BAG-60).fill(0)),r),seq=Array(BAG).fill(-1);
 const put=(n,p)=>{p=Math.min(BAG-1,Math.max(0,p|0));while(seq[p]>=0)p=(p+1)%BAG;seq[p]=n};
 mine.forEach((n,i)=>put(n,i<20?NEAR*((i+r())/20)**1.4:NEAR+r()**.7*(BAG-NEAR)));for(let i=0;i<BAG;i++)if(seq[i]<0)seq[i]=rest.pop();return memo={s,cell,seq}};
// u день конца билета, s семя, n сколько бочонков принесли, r сколько открыто, g взятые линии битами, f взят полный билет, d день последнего бесплатного, o [день, сколько принесли заказы], z что пришло само
const norm=o=>{const s=T.obj(o)||{},n=T.num(s.n,0,0,BAG);return{u:T.num(s.u),s:T.num(s.s,0,0,4294967295),n,r:T.num(s.r,0,0,n),g:T.num(s.g,0,0,4095),f:s.f?1:0,d:T.num(s.d),o:[T.num(s.o?.[0]),T.num(s.o?.[1],0,0,99)],z:W.z(s.z)}};
let last;const st=()=>{const S=api.S;if(!last||S.lo!==last)last=S.lo=norm(S.lo);return last};
const hits=(s,r=s.r)=>{const{cell,seq}=plan(s.s),o=new Set(seq.slice(0,r));return cell.map(n=>!n||o.has(n))},done=h=>LINE.map(l=>l.every(i=>h[i])),all=h=>h.every(Boolean);
const lines=s=>{const d=done(hits(s));return d.map((x,i)=>x&&!(s.g>>i&1)?i:-1).filter(i=>i>=0)},fullOk=s=>!s.f&&all(hits(s));
// Открыть бочонки с r по to: сколько монет внутри. После полного билета пустых не бывает
const open=(s,to)=>{const{cell,seq}=plan(s.s),o=[];for(;s.r<to;s.r++){const n=seq[s.r],f=all(hits(s)),k=cell.indexOf(n);o.push(n&&k>=0?{n,k}:!n||f?{n:0,k:-1}:{n,k})}return o};
const sync=()=>{const s=st(),d=T.D();if(s.d>d)s.d=d;if(s.o[0]>d)s.o[0]=d;else if(s.o[0]<d)s.o=[d,0];if(s.u>d){if(s.u-d>14){s.u=W.end(d);api.save()}return s}
 let r=null;if(s.u&&s.s){const c=GIFT*open(s,s.n).filter(x=>!x.n).length,a=[c&&{c},...lines(s).map(i=>PAY[i]),fullOk(s)&&FULL].filter(Boolean);if(a.length)r=T.sum(a)}
 const u=W.end(d),n=api.S.lo=last={u,s:T.hash((api.S.net?.id||'')+u)||1,n:START,r:0,g:0,f:0,d:s.d,o:s.o,z:r};now=[];sel=-1;if(r){const t=W.txt(T.pay(r));W.later('Портовое лото, новый билет. С прошлого пришло: '+t,3900)}api.save();return n};
const freeOk=s=>T.D()>s.d&&s.n<BAG,wait=s=>s.n-s.r;
const on=(ev,x)=>{if(ev!='give'||api.lvl<LVL)return;const s=sync(),a=wait(s),k=Math.min(x?.cost>=DEAR?2:1,MOST-s.o[1],BAG-s.n);if(k<1)return;s.n+=k;s.o[1]+=k;if(a<5&&wait(s)>4)W.later('Портовое лото: в мешке уже '+P(wait(s),'бочонок','бочонка','бочонков'),2600)};
// ---------- экран ----------
let root=null,now=[],sel=-1,at0=0;
const keg=(x,c='')=>`<span class="lo-k${c}${x.n?'':' gift'}">${W.pic('keg')||'<i class="lo-w"></i>'}<b>${x.n||api.ICON.c}</b></span>`;
const lineNote=(s,i)=>{const h=hits(s),n=LINE[i].filter(j=>!h[j]).length,t=T.rText(PAY[i]);return s.g>>i&1?`${LN(i)}: подарок уже у тебя`:n?`${LN(i)}: осталось ${P(n,'число','числа','чисел')}. Подарок: ${t}`:`${LN(i)} закрыт`};
const prize=(s,i,d,h)=>{const got=s.g>>i&1,ok=d[i]&&!got,n=LINE[i].filter(j=>!h[j]).length;return`<button class="lo-p${got?' got':ok?' ok':n<2?' near':''}${sel==i?' sel':''}" data-loto="line:${i}" aria-label="${lineNote(s,i)}${ok?'. Забрать: '+T.rText(PAY[i]):''}">${got?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>':T.rIcons(PAY[i])}</button>`};
const draw=()=>{if(!W.live(root)||api.lvl<LVL)return;const s=sync(),{cell}=plan(s.s),h=hits(s),d=done(h),w=wait(s),fr=freeOk(s),q=x=>root.querySelector(x),k=h.filter(Boolean).length-1,x=now[now.length-1],nl=d.filter(Boolean).length;
 W.keep(root,'loto',()=>{
  const hit=now.filter(x=>x.k>=0).length,gift=now.filter(x=>!x.n).length;
  api.put(q('.lo-st'),!x?`<span class="lo-k idle">${W.pic('keg')||'<i class="lo-w"></i>'}<b>?</b></span>`:now.length>1?`<div class="lo-row">${[...now].sort((a,b)=>(b.k>=0)-(a.k>=0)).slice(0,21).map((x,i)=>`<b style="--i:${Math.min(i,20)}"${x.k>=0?' class="hit"':x.n?'':' class="gift"'}>${x.n||api.ICON.c}</b>`).join('')}</div>`:keg(x,(x.k>=0?' hit':'')+' roll'));
  api.put(q('.lo-say'),!x?(s.z?`<b>С прошлого билета пришло: ${W.txt(T.rText(s.z))}</b>`:`<b>${s.r?(w||fr?'Мешок ждёт':'Мешок пуст'):'Новый билет на столе'}</b>`)+`<small>${w||fr?'Тяни бочонок. Если число есть на билете, на него встанет печать.':s.n>=BAG?'Мешок пуст до дна. Новый билет в понедельник.':s.o[1]>=MOST?'На сегодня грузчики устали. Завтра принесут ещё.':'Пусто. Каждый заказ на столе приносит бочонок.'}</small>`
   :now.length>1?`<b>Достали ${P(now.length,'бочонок','бочонка','бочонков')}</b><small>${[hit?`на билет ${P(hit,'печать','печати','печатей')}`:'на билет в этот раз ничего',gift&&`монет внутри ${gift*GIFT}`].filter(Boolean).join(', ')}</small>`
   :x.n?`<b>${SAY[x.n-1]}</b><small${x.k>=0?' class="yes"':''}>${x.k>=0?'Есть на билете! Ставим печать':'На билете такого нет, едем дальше'}</small>`:`<b>${GIFTS[(s.r*7)%GIFTS.length]}</b><small class="yes">Подарок: ${api.coins(GIFT)}</small>`);
  api.put(q('.lo-bt'),`${fr?'<button class="btn" data-loto="free">Бочонок дня</button>':w?`<button class="btn" data-loto="pull" aria-label="Достать бочонок, в мешке ${w}">Достать<i>${w}</i></button>`:`<button class="btn alt" data-loto="table">${s.n>=BAG?'Мешок пуст, до понедельника':s.o[1]>=MOST?'К столу':'К заказам за бочонками'}</button>`}${(w>1||w&&fr)?`<button class="btn alt" data-loto="${fr?'pull':'all'}">${fr?`Из мешка<i>${w}</i>`:'Все сразу'}</button>`:''}`);
  const nw=now.filter(x=>x.k>=0).map(x=>x.k),L=sel>=0?LINE[sel]:[],lit=new Set(d.flatMap((x,i)=>x?LINE[i]:[]));
  api.put(q('.lo-tk'),`<div class="lo-t"><b>Портовое лото</b><small>${k} из 24, ещё ${W.left(s.u)}</small></div>${prize(s,11,d,h)}${[0,1,2,3,4].map(r=>[0,1,2,3,4].map(c=>{const i=r*5+c,j=nw.indexOf(i);return`<span class="lo-c${h[i]?' on':''}${lit.has(i)?' lit':''}${j>=0?' new':''}${L.includes(i)?' see':''}"${j>0?` style="--i:${Math.min(j,14)}"`:''}>${i==12?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4l9 18 19 3-14 14 3 20-17-9-17 9 3-20L4 25l19-3z" fill="#ffb62e" stroke="#b77a10" stroke-width="3" stroke-linejoin="round"/></svg>':cell[i]}</span>`}).join('')+prize(s,r,d,h)).join('')}${[5,6,7,8,9,10].map(i=>prize(s,i,d,h)).join('')}`);
  q('.lo-tk').setAttribute('aria-label',`Билет: закрыто ${k} из 24 чисел, линий ${nl} из 12`);
  api.put(q('.lo-nt'),sel>=0?lineNote(s,sel):lines(s).length?'Линия закрыта! Нажми на подарок рядом с ней.':nl?`Закрыто линий: ${nl} из 12`:'Закрой ряд, столбец или косую линию, и подарок рядом станет твоим');
  api.put(q('.lo-fl'),`${T.rIcons(FULL)}<span><b>Весь билет</b><small>${s.f?'Собран и забран. Ничего себе!':fullOk(s)?'Собран целиком!':`осталось ${P(24-k,'число','числа','чисел')}`}</small><span class="bar"><i style="width:${k/.24}%"></i></span></span>${fullOk(s)?'<button class="btn" data-loto="full">Забрать</button>':''}`)});
 if(s.z&&!x)at0=1};
const pull=(s,to,b)=>{const a=new Set(done(hits(s)).flatMap((x,i)=>x?[i]:[]));now=open(s,to);sel=-1;const c=GIFT*now.filter(x=>!x.n).length;if(c)T.pay({c});api.save();
 const nl=done(hits(s)).flatMap((x,i)=>x&&!a.has(i)?[i]:[]),hit=now.some(x=>x.k>=0);draw();
 if(nl.length){api.chord([523,659,784,988]);api.toast(nl.length>1?`Закрыто сразу ${P(nl.length,'линия','линии','линий')}!`:'Линия закрыта! Забери подарок');nl.forEach(()=>api.tell('loto',{}));const e=root?.querySelector(`[data-loto="line:${nl[0]}"]`);e?.scrollIntoView({block:'nearest',behavior:T.calm()?'auto':'smooth'});nl.forEach(i=>W.burst(root,root?.querySelector(`[data-loto="line:${i}"]`),10))}
 else if(hit)api.chord([659,880]);else api.beep(c?784:300)};
const A={
 free:()=>{const s=sync();if(!freeOk(s))return;s.d=T.D();
  // бесплатный открывается сразу, а те, что ждали в мешке, остаются ждать
  s.n++;pull(s,s.r+1)},
 pull:()=>{const s=sync();if(wait(s)>0)pull(s,s.r+1)},all:()=>{const s=sync();if(wait(s)>0)pull(s,s.n)},
 table:()=>{const s=sync();if(s.n>=BAG)api.toast('Ты вытянул всё до дна. Новый билет в понедельник');else api.go('vb')},
 line:(i,b)=>{const s=sync();i=+i;if(!LINE[i])return;if(!lines(s).includes(i)){sel=sel==i?-1:i;api.beep(420);draw();return}s.g|=1<<i;sel=-1;const t=T.pay(PAY[i]);W.burst(root,b);T.got(t)},
 full:(_,b)=>{const s=sync();if(!fullOk(s))return;s.f=1;const ic=T.rIcons(FULL),t=T.pay(FULL);W.burst(root,b,20);api.done();api.chord([392,523,659,784,1047]);api.plain(`<div class="wk-op top">${W.more('chest')}</div><h2 class="tw-c">Весь билет закрыт</h2><p class="tw-c">Грузчики хлопают, чайки кричат, Рута ставит печать «Проверено».</p><div class="wk-r">${ic}</div><p class="tw-c">${t}</p><button class="btn mid" data-a="0">Ура</button>`);api.dlg(()=>{api.close();draw()})}};
const FRAME=`<div class="lo"><div class="lo-top"><div class="lo-st" aria-hidden="true"></div><div class="lo-say" aria-live="polite"></div><div class="lo-bt"></div></div><div class="lo-mid"><div class="lo-tk" role="group"></div><div class="lo-nt" role="status"></div></div><div class="lo-end"><div class="row lo-fl"></div><div class="lo-how"><h3>Как играть</h3><ul><li>Бочонок дают за каждый заказ, за большой, например с вещью 6 уровня, сразу два, до ${MOST} в день. И ещё один бесплатный каждый день.</li><li>Мешок добрый: в начале недели твои числа попадаются чаще. Бочонок без числа приносит ${api.coins(GIFT)}.</li><li>Новый билет в понедельник. Что не успеешь открыть и забрать, придёт само.</li></ul></div></div></div>`;
return{id:'loto',name:'Портовое лото',lvl:LVL,sec:'big',on,
 tick:()=>{if(api.lvl<LVL)return;sync();draw()},
 st:()=>{if(api.lvl<LVL)return'';const s=sync(),w=wait(s);return lines(s).length||fullOk(s)?'Линия закрыта, забери подарок':freeOk(s)?'Бочонок дня ждёт':w?`В мешке ${P(w,'бочонок','бочонка','бочонков')}`:`Закрыто линий: ${done(hits(s)).filter(Boolean).length} из 12`},
 dot:()=>{if(api.lvl<LVL)return false;const s=sync();return lines(s).length>0||fullOk(s)},
 can:()=>{if(api.lvl<LVL)return false;const s=sync();return freeOk(s)||wait(s)>4||lines(s).length>0||fullOk(s)},
 mount:el=>{if(root!==el||!el.firstElementChild){root=el;now=[];sel=-1;el.innerHTML=FRAME;if(!el._lo){el._lo=1;el.addEventListener('click',e=>{const b=e.target.closest?.('[data-loto]');if(!b||b.disabled)return;const[a,x]=b.dataset.loto.split(':');A[a]?.(x,b)})}}draw()},
 leave:()=>{root=null;now=[];sel=-1;if(at0){at0=0;const s=st();if(s.z){s.z=null;api.save()}}}}};
