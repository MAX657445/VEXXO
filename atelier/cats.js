// Кошкин двор и «Найди пару». Рисунки кошек лежат в art-pets.js (PETS)
const CATS=api=>{
const T=api.T,{num,obj}=T,LVL=12,CREAM=6,ORD=2,OWN=5,NC=10;
// Игрушка: название, цена, винительный падеж. Клубок достаётся сразу, рисунок лежит в PETS.toy(номер+2)
const TOYS=[['Клубок',0,'клубок'],['Коробка',60,'коробку'],['Подушка',120,'подушку'],['Рыбка-удочка',200,'рыбку-удочку']];
// Любимая игрушка каждой кошки и как часто она ходит в гости: самые важные (Зефирка, Корица, Лесник) редко и почти всегда к своей игрушке
const FAV=[3,0,0,2,1,1,2,1,3,2],OFTEN=[10,12,12,3,6,9,3,3,7,9],BEST=25;
const GOAL=[[3,{g:['cut']}],[6,{g:['chest']}],[10,{c:150,k:1}]];
const EMPTY=['Миска пустая. Я не намекаю, я прямо говорю.','Пустая миска портит вид на море.','Гости спрашивали про сливки. Два раза.','В миске видно дно. Неприятное зрелище.'],
 WAIT=['Пока тихо. Гости не любят, когда на них смотрят.','Никого. Но трава вон там шевелится.','Сиди спокойно. Они уже всё учуяли.'],
 SOON=['За забором кто-то шуршит. Не оборачивайся.','Слышу мягкие лапы. Сейчас кто-то придёт.'],
 ONE=['Гости есть. Руки помой и гладь.','Вот и компания. Нажми на гостью, она не против.'],MANY=['Во дворе людно. То есть кошачно.','Полный двор. Сливки сделали своё дело.'],
 COME=['приш{ла|ёл}, но делает вид, что просто мимо.','уже здесь. Калитка, как всегда, ни при чём.','наш{ла|ёл} сливки по запаху.'],GONE=['уш{ла|ёл} по делам и кое-что оставил{а|}.','поел{а|}, умыл{ась|ся} и уш{ла|ёл}. Загляни в подарки.'],
 PURR=['Мррр.','И за ухом. Да, там.','Левее. Ещё левее.','Мур. Продолжай.','Ладно, разрешаю.','А сливки ещё есть?','Мне щекотно, но я молчу.','Мрр. Хорошие руки.'],
 TIPS=['Мои условия просты: сливки и уважение.','Коробка лучше дворца. Это знает каждый.','Не пришли? Значит, у них планы. Кошачьи.','Хвост трубой: всё хорошо. Хвост щёткой: неси сливки.','Я тут не главная. Я просто всё решаю.','Гладить по шерсти. Против шерсти гладят только лодки.'],
 NAP=['Мрр... пять минуточек.','Хррр. Мур. Хррр.','Тсс. Снится рыба.'];
// ---------- рисунки ----------
const pet=(n,...a)=>{const P=typeof PETS=='object'&&PETS;if(!P)return'';try{const s=''+(typeof P[n]=='function'?P[n](...a):P.svg(n,...a));return s.includes('<svg')?s:''}catch{return''}};
const cname=i=>(typeof PETS=='object'&&PETS.cats?.[i]?.[0])||'Гостья',male=i=>typeof PETS=='object'&&PETS.cats?.[i]?.[2]=='m',sex=(s,i)=>s.replace(/\{([^|}]*)\|([^}]*)\}/g,(_,f,m)=>i>=0&&male(i)?m:f),ctext=i=>(typeof PETS=='object'&&PETS.cats?.[i]?.[1])||'';
const PAW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 11c3 0 6 3.200 6 6.200 0 2-1.500 2.800-3 2.800-1.200 0-2-.6-3-.6s-1.800.6-3 .6c-1.500 0-3-.8-3-2.800C6 14.200 9 11 12 11z"/><ellipse cx="5" cy="10.500" rx="2" ry="2.700" transform="rotate(-24 5 10.500)"/><ellipse cx="9.300" cy="6" rx="2" ry="2.900" transform="rotate(-8 9.300 6)"/><ellipse cx="14.700" cy="6" rx="2" ry="2.900" transform="rotate(8 14.700 6)"/><ellipse cx="19" cy="10.500" rx="2" ry="2.700" transform="rotate(24 19 10.500)"/></svg>',
 JUG='<svg viewBox="0 0 28 32" aria-hidden="true"><path d="M7 3h11l4 3-3 4c4 3 5 7 5 11 0 6-4 9-11 9S3 27 3 21c0-5 1-8 5-11z" fill="#fffdf4" stroke="#0b5f6b" stroke-width="2" stroke-linejoin="round"/><path class="ct-m" d="M5 19c3-2 6 1 9-1s5-1 8 1c1 6-2 9-9 9s-9-3-8-9z" fill="#ffe3a3"/><path d="M6 14c5 2 10 2 15 0" fill="none" stroke="#ff7161" stroke-width="2"/></svg>',
 PACK='<svg viewBox="0 0 40 38" aria-hidden="true"><ellipse cx="20" cy="34" rx="16" ry="3.500" fill="#07333b" opacity=".3"/><path d="M5 14h30l-2 20H7z" fill="#e8935a"/><path d="M22 14h13l-2 20H22z" fill="#a34c3c" opacity=".45"/><path d="M3 9h34v7H3z" fill="#ffc79c"/><path d="M17 9h6v25h-6z" fill="#fff3dc"/><path d="M20 9C12 8 9 5 11 2.500s7 0 9 6.500c2-6.500 7-9 9-6.500S28 8 20 9z" fill="#ff7161" stroke="#8a1f3a" stroke-width="1.200"/></svg>';
// ---------- состояние ----------
// S.ct: cr сливки, o отданные заказы до следующих, n сколько раз наливали, ty игрушки битами, at что стоит на трёх местах (0 пусто, 1..4 игрушка)
// b миска {s семя, a секунда, когда смотрели, p сколько секунд прошло, q кошка и место каждого визита, k закончившиеся визиты битами}
// vi визиты каждой кошки, z с кем знакомы, h чью вещицу показали, f взятые награды, g подарки [монеты, чай, наклейки, ножницы, сколько всего], w кто их оставил
const sec=()=>Math.floor(Date.now()/1e3);
// Расписание миски зависит только от семени: 4..8 визитов по 20..90 минут, до трёх гостей сразу, первая приходит почти сразу
let tb={};const times=s=>{if(tb.s===s)return tb.a;const r=T.seed(s),n=4+(r()*5|0),a=[];let t=12+(r()*25|0);
 for(let i=0;i<n;i++){const on=a.filter(x=>x[1]>t).map(x=>x[1]).sort((x,y)=>x-y);if(on.length>2)t=on[0]+90;a.push([t,t+60*(20+(r()*71|0))]);t+=60*(18+(r()*43|0))}
 tb={s,a};return a};
const roll=(r,n,w)=>{const a=[...Array(n).keys()].map(w);let v=r()*a.reduce((x,y)=>x+y,0),i=0;for(;i<n-1;i++){if(a[i]&&v<a[i])break;v-=a[i]}while(!a[i]&&i)i--;return i};
// Кто и куда придёт. Визиты до from уже начались и не меняются, остальные выбираются по игрушкам во дворе
const cast=(b,t,from=0)=>{const a=times(b.s),q=[];for(let i=0;i<from;i++)q.push([+b.q[2*i],+b.q[2*i+1]]);
 for(let i=from;i<a.length;i++){const r=T.seed(T.hash(b.s+'c'+i)),on=q.filter((_,j)=>a[j][1]>a[i][0]);
  // средний коврик прямо за миской, поэтому вместе они не заняты
  const pl=roll(r,4,p=>on.some(x=>x[1]==p||x[1]+p==4&&x[1]!=p)?0:p==3?1.2:t.at[p]?3:.5);
  q.push([roll(r,NC,c=>{const f=pl<3&&FAV[c]==t.at[pl]-1;return on.some(x=>x[0]==c)?0:OFTEN[c]*(f?4:OFTEN[c]<4?.15:1)*(t.vi[c]<OWN?1:.6)*(q.some(x=>x[0]==c)?.3:1)}),pl])}
 b.q=q.map(x=>x.join('')).join('')};
const norm=o=>{const x=obj(o)||{},ls=(a,n,m)=>Array.from({length:n},(_,i)=>num(Array.isArray(a)?a[i]:0,0,0,m)),M=2**NC-1;
 const t={cr:num(x.cr,2,0,CREAM),o:num(x.o,0,0,ORD-1),n:num(x.n),ty:num(x.ty,1,0,15)|1,at:[0,0,0],b:null,vi:ls(x.vi,NC,9999),z:num(x.z,0,0,M),h:num(x.h,0,0,M),f:num(x.f,0,0,7),g:ls(x.g,5,9999),w:num(x.w,0,0,M)};
 (Array.isArray(x.at)?x.at:[1]).slice(0,3).forEach((k,i)=>{if(Number.isInteger(k)&&k>0&&k<=TOYS.length&&t.ty>>k-1&1&&!t.at.includes(k))t.at[i]=k});
 for(let i=1;i<4;i++)t.g[i]=Math.min(t.g[i],99);if(!t.g[4]&&t.g.some(Boolean))t.g[4]=1;
 const b=obj(x.b);if(b&&Number.isFinite(b.s)){const s=num(b.s,1,0,2**32-1),a=times(s);t.b={s,a:num(b.a,sec(),0,1e11),p:num(b.p,0,0,1e6),q:'',k:num(b.k,0,0,2**a.length-1)};
  if(typeof b.q=='string'&&b.q.length==2*a.length&&/^([0-9][0-3])+$/.test(b.q))t.b.q=b.q;else cast(t.b,t)}
 else if(x.b!=null)t.cr=Math.min(CREAM,t.cr+1); // миска не читается, сливки возвращаем
 return t};
let last;const St=()=>{const s=api.S;if(!last||s.ct!==last)last=s.ct=norm(s.ct);return last};
const open=()=>api.lvl>=LVL,own=t=>t.vi.filter(n=>n>=OWN).length,goal=t=>GOAL.findIndex(([n],i)=>!(t.f>>i&1)&&own(t)>=n);
// Подарок за визит: у любимой игрушки кошка щедрее
const leave1=(t,b,i)=>{const c=+b.q[2*i],p=+b.q[2*i+1],r=T.seed(T.hash(b.s+'g'+i)),v=r(),g=t.g;if(v<.09)g[1]++;else if(v<.102)g[2]++;else if(v<.112)g[3]++;else g[0]+=(r()<.65?1:2)+(p<3&&FAV[c]==t.at[p]-1?1:0);
 g[4]++;t.vi[c]=Math.min(9999,t.vi[c]+1);t.w|=1<<c};
// Время копится шагами вперёд. Часы перевели назад: миска просто ждёт. Каждый визит закрывается своим битом, поэтому подарок не удваивается
const run=()=>{const t=St(),b=t.b;if(!b)return false;const n=sec(),a=times(b.s);if(n>b.a)b.p=Math.min(1e6,b.p+n-b.a);b.a=n;let ch=false;
 a.forEach(([,e],i)=>{if(b.p>=e&&!(b.k>>i&1)){b.k|=1<<i;leave1(t,b,i);ch=true}});if(b.k==2**a.length-1){t.b=null;ch=true}if(ch)api.save();return ch};
const guests=t=>{const b=t.b;return b?times(b.s).map(([s,e],i)=>({i,s,e,c:+b.q[2*i],p:+b.q[2*i+1],key:b.s+':'+i})).filter(g=>g.s<=b.p&&g.e>b.p):[]};
const started=b=>times(b.s).filter(x=>x[0]<=b.p).length;
const span=s=>s>=5400?`${Math.round(s/3600)} ч`:s>=60?`${Math.ceil(s/60)} мин`:'минуту';
const pileR=t=>{const[c,e,s,u]=t.g,r={};let n=e;const g=[];for(;n>4;n-=5)g.push('tea3');for(;n>1;n-=2)g.push('tea2');if(n)g.push('tea1');for(let i=0;i<u;i++)g.push('cut');if(c)r.c=c;if(s)r.st=s;if(g.length)r.g=g;return r};
// ---------- экран ----------
let host=null,nodes={},tms=new Set,note='',noteTill=0,pick=-1,sig='',first=1,actAt=0,actK='',purr=0,tip=0;
const $=q=>host?.querySelector(q),later=(f,ms)=>{const i=setTimeout(()=>{tms.delete(i);f()},ms);tms.add(i)};
const say=x=>{note=x;noteTill=Date.now()+9e3},of=(a,n)=>a[(n%a.length+a.length)%a.length];
const vis=()=>!!host?.isConnected&&host.offsetParent!==null;
// Места на картинке двора 640x420: три для игрушек, рядом три для кошек, внизу миска. Точка стоит на земле
const SPOTS={toy:[[54,346],[246,344],[446,346]],cat:[[148,306],[344,300],[546,306]],bowl:[330,410]};
const SPOT=()=>{const s=typeof PETS=='object'&&obj(PETS.spots)||{},ok=a=>Array.isArray(a)&&Number.isFinite(a[0])&&Number.isFinite(a[1]);return{toy:SPOTS.toy.map((d,i)=>ok(s.toy?.[i])?s.toy[i]:d),cat:SPOTS.cat.map((d,i)=>ok(s.cat?.[i])?s.cat[i]:d),bowl:ok(s.bowl)?s.bowl:SPOTS.bowl}};
// Игрушка k на месте p и кошка при ней: x, y, ширина. В коробке и на подушке кошка сидит посередине и выше
const PLACE=(S,p,k)=>{if(p==3)return{cat:[S.bowl[0]+64,S.bowl[1]-7,150]};const[tx,ty]=S.toy[p],[cx,cy]=S.cat[p],m=(tx+cx)/2;
 return[{cat:[cx,cy,170]},{toy:[tx+4,ty,84],cat:[cx+4,cy,170]},{toy:[m,ty-4,156],cat:[m,ty-54,160]},{toy:[m,ty-2,186],cat:[m,ty-38,166]},{toy:[tx+10,ty,134],cat:[Math.min(cx+26,560),cy+2,166]}][k]};
const POSE=(g,t)=>g.p==3?0:[g.i%3?0:1,2,0,1,2][t.at[g.p]];
const DOES=(g,t)=>g.p==3?'пьёт сливки':['отдыхает на травке','играет с клубком','сидит в коробке','спит на подушке','ловит рыбку'][t.at[g.p]];
const css=(x,y,w,z)=>`left:${(x/6.4).toFixed(2)}%;bottom:${((420-y)/4.2).toFixed(2)}%;width:${(w/6.4).toFixed(2)}%;z-index:${z|0}`;
const pips=(n,now)=>`<span class="ct-pp${n>=BEST?' ct-gold':''}" role="img" aria-label="${n>=BEST?'Большая дружба':n>=OWN?'Своя кошка':`Визитов ${n} из ${OWN}`}">${[...Array(OWN).keys()].map(i=>`<i class="${i<n?'on':i==n&&now?'now':''}">${PAW}</i>`).join('')}</span>`;
const line=(t,gs)=>{const b=t.b,n=t.n;if(Date.now()<noteTill)return note;if(!b)return t.cr?of(EMPTY,n):`Сливки кончились. Отдай ещё ${ORD-t.o} ${api.plural(ORD-t.o,'заказ','заказа','заказов')}, и будет кувшинчик.`;
 if(gs.length)return of(gs.length>1?MANY:ONE,b.s+gs[0].i);const nx=times(b.s).find(x=>x[0]>b.p);return nx?nx[0]-b.p<420?of(SOON,b.s+nx[1]):of(WAIT,b.s+nx[1]):'Сливки допиты, миска блестит.'};
const paint=()=>{const t=St(),gs=guests(t),h=new Date().getHours(),n=t.g[4],b=t.b,SP=SPOT(),busy=new Set(gs.map(g=>g.p));
 const L=b?times(b.s).at(-1)[1]-b.p:0,s=[JSON.stringify({...t,b:b&&[b.s,b.k,b.q]}),gs.map(g=>g.key),span(L),line(t,gs),pick,api.S.coins,h].join('|');if(s==sig)return;sig=s;
 const A=document.activeElement,f=host.contains(A)&&A.dataset.cats;
 host.querySelector('.ct-y').className='ct-y'+(h>20||h<6?' ct-night':h>17?' ct-eve':'')+(pick>=0?' ct-pick':'');
 api.put($('.ct-bowl'),pet('toy',b?1:0));$('.ct-bowl').style.cssText=css(SP.bowl[0],SP.bowl[1]+8,98,SP.bowl[1]+1);
 for(let p=0;p<3;p++){const k=t.at[p],{toy:o}=PLACE(SP,p,k),e=$('.ct-toy'+p),fr=$('.ct-box'+p),q=$('.ct-spot'+p),[tx,ty]=SP.toy[p];api.put(e,k?pet('toy',k+1):'');if(o)e.style.cssText=css(o[0],o[1]+o[2]/12,o[2],o[1]);e.classList.toggle('ct-play',busy.has(p)&&(k==1||k==4));
  // передняя стенка коробки рисуется второй раз, поверх кошки
  fr.hidden=k!=2||!busy.has(p);if(!fr.hidden){api.put(fr,pet('toy',3));fr.style.cssText=css(o[0],o[1]+o[2]/12,o[2],o[1]+2)}
  q.style.cssText=css((tx+SP.cat[p][0])/2,ty+6,168,900);q.hidden=pick<0;q.disabled=busy.has(p);q.setAttribute('aria-label',busy.has(p)?`Место ${p+1} занято гостьей`:`Поставить на место ${p+1}${k?`, вместо: ${TOYS[k-1][0].toLowerCase()}`:''}`);api.put(q,`<b>${busy.has(p)?'занято':k?'вместо':'сюда'}</b>`)}
 // Кошки: узел живёт столько же, сколько визит
 for(const k in nodes)if(!gs.some(g=>g.key==k)){const e=nodes[k];delete nodes[k];if(T.calm())e.remove();else{e.classList.add('ct-out');later(()=>e.remove(),700)}}
 for(const g of gs){let e=nodes[g.key];const k=g.p<3?t.at[g.p]:0,[x,y,w]=PLACE(SP,g.p,k).cat,po=POSE(g,t);
  if(!e){e=nodes[g.key]=document.createElement('button');e.className=`ct-cat ct-k${po}${k==2?' ct-inb':''}${first?'':' ct-in'}`;e.dataset.cats='cat:'+g.i;e.style.cssText=css(x,y+w/20,w,k==2||k==3?SP.toy[g.p][1]:y)+`;--d:-${g.i*.7%3}s`;
   e.innerHTML=`<span class="ct-bd">${pet('cat',g.c,po)}</span><i class="ct-new" aria-hidden="true">?</i>`;$('.ct-y').append(e)}
  const nw=!(t.z>>g.c&1);e.classList.toggle('ct-un',nw);e.setAttribute('aria-label',nw?'Незнакомая кошка. Познакомиться':`${cname(g.c)} ${DOES(g,t)}. Погладить`)}
 const pk=$('.ct-pile');pk.hidden=!n;api.put(pk,PACK.repeat(Math.min(n,5))+`<b>${n}</b>`);pk.setAttribute('aria-label',`Подарков: ${n}. Забрать`);
 api.put($('.ct-s'),`<button class="ct-host" data-cats="host" aria-label="Спросить Пуговицу">${api.MORE.cat}</button><p role="status">${line(t,gs)}</p>`);
 api.put($('.ct-a'),`<div class="ct-bx"><b>${b?'Сливки налиты':`Сливки: ${t.cr} из ${CREAM}`}</b>${b?`<span class="bar"><i style="width:${100*started(b)/times(b.s).length}%"></i></span><small>Гостей было ${started(b)} из ${times(b.s).length}. Хватит ещё на ${span(L)}. В запасе ${t.cr} из ${CREAM}.</small>`:`<span class="ct-jg" aria-hidden="true">${[...Array(CREAM).keys()].map(i=>`<i class="${i<t.cr?'':'no'}">${JUG}</i>`).join('')}</span><small>${t.cr<CREAM?`Кувшинчик за каждые ${ORD} заказа${t.o?', один уже отдан':''}`:'Полная полка, больше не влезет'}</small><button class="btn" data-cats="pour" ${t.cr?'':'disabled'}>Налить</button>`}</div>
  <div class="ct-bx${n?' ct-hot':''}"><b>${n?`Подарков: ${n}`:'Подарки'}</b>${n?T.rIcons(pileR(t)):`<small>${b?'Уходя, гости что-нибудь оставляют. Здесь ничего не пропадёт.':'Кошки оставляют подарки, если их угостить.'}</small>`}${n?'<button class="btn" data-cats="take">Забрать</button>':''}</div>`);
 api.put($('.ct-t'),`<h3>Игрушки</h3><p>${pick>=0?`Куда поставить ${TOYS[pick][2]}? Выбери место во дворе.`:'К любимой игрушке кошка приходит чаще и дарит больше. Во дворе три места.'}</p><div class="ct-tg">${TOYS.map(([nm,c],k)=>{const has=t.ty>>k&1,p=t.at.indexOf(k+1),q=busy.has(p)&&p>=0,l=FAV.filter(x=>x==k).length;
  return`<button class="ct-tc${p>=0?' on':''}${has?'':' ct-no'}${pick==k?' ct-sel':''}" data-cats="toy:${k}"><span>${pet('toy',k+2)}</span><b>${nm}</b><small>${q?`Занято: ${gs.filter(g=>g.p==p).map(g=>t.z>>g.c&1?cname(g.c):'гостья')[0]}`:`Любят ${l} ${api.plural(l,'кошка','кошки','кошек')}`}</small><em>${pick==k?'Отмена':has?p>=0?'Убрать':'Поставить':api.coins(c)}</em></button>`}).join('')}</div>`);
 const ow=own(t),gi=GOAL.findIndex((_,i)=>!(t.f>>i&1)),go=GOAL[gi];
 api.put($('.ct-b'),`<h3>Альбом гостей</h3><p>Пять визитов, и кошка своя. Она оставит вещицу на память.</p>${go?`<div class="row">${T.rIcons(go[1])}<span><b>Своих кошек: ${ow} из ${go[0]}</b><span class="bar"><i style="width:${Math.min(100,100*ow/go[0])}%"></i></span></span>${ow>=go[0]?'<button class="btn" data-cats="goal">Забрать</button>':''}</div>`:'<div class="row"><span>Все десять кошек свои. Двор официально самый мурчащий в городе.</span></div>'}
  <div class="ct-al">${t.vi.map((v,c)=>{const met=v||t.z>>c&1,here=gs.some(g=>g.c==c),fresh=v&&!(t.z>>c&1)||v>=OWN&&!(t.h>>c&1);
  return`<button class="ct-c${met?'':' ct-hid'}${v>=OWN?' ct-own':''}${v>=BEST?' ct-best':''}" data-cats="see:${c}" aria-label="${met?`${cname(c)}, визитов: ${v}${here?', сейчас во дворе':''}`:'Незнакомая кошка'}"><span class="ct-f">${met?pet('catFace',c):pet('cat',c,0)}${v>=OWN?`<u>${pet('gift',c)}</u>`:''}</span><b>${met?cname(c):'???'}</b>${met?pips(v,here):`<small>${TOYS[FAV[c]][0]}</small>`}${fresh?'<em>новое</em>':here?'<em class="ct-here">тут</em>':''}</button>`}).join('')}</div>
  <details class="ct-how"><summary>Как устроен двор</summary><ul><li>За каждые ${ORD} отданных заказа приходит кувшинчик сливок. На полке помещается ${CREAM}.</li><li>Одной миски хватает на несколько часов и на 4, а то и на 8 гостей. Они приходят, даже когда игра закрыта.</li><li>Каждый визит оставляет подарок: монеты, чашку чая, иногда наклейку или ножницы.</li><li>Подарки ждут сколько угодно.</li></ul></details>`);
 if(f&&!host.contains(document.activeElement))(host.querySelector(`[data-cats="${f}"]:not(:disabled)`)||(f=='take'||f=='pour'?$('.ct-s'):null))?.focus({preventScroll:true});first=0};
// Что изменилось, пока экран открыт: пришли или ушли
const tale=(a,c,n)=>{const k=St().z>>c&1;return`${k?cname(c):'Новая гостья'} ${sex(of(a,n),k?c:-1)}`};
let seen=null;const draw=()=>{if(!host)return;const t=St(),ks=guests(t);if(seen){const nw=ks.filter(g=>!seen.some(x=>x.key==g.key)),go=seen.filter(x=>!ks.some(g=>g.key==x.key));
  if(nw.length){const c=nw[0].c;say(tale(COME,c,nw[0].i+c));api.beep(720);setTimeout(()=>api.beep(560),110)}else if(go.length){const c=go[0].c;say(tale(GONE,c,go[0].i));api.beep(440)}}
 seen=ks;paint()};
const mount=el=>{if(host!==el||!el._ct){leave();host=el;el._ct=1;nodes={};sig='';first=1;seen=null;
  el.innerHTML=`<div class="ct"><div class="ct-y"><div class="ct-bg">${pet('yard')}</div><i class="ct-sky" aria-hidden="true"></i><i class="ct-fly" aria-hidden="true"></i><i class="ct-fly ct-f2" aria-hidden="true"></i><span class="ct-bowl"></span>${[0,1,2].map(p=>`<span class="ct-toy ct-toy${p}"></span><span class="ct-toy ct-front ct-box${p}" hidden></span><button class="ct-spot ct-spot${p}" data-cats="spot:${p}" hidden></button>`).join('')}<button class="ct-pile" data-cats="take" hidden></button></div><div class="ct-s" tabindex="-1"></div><div class="ct-a"></div><div class="ct-t"></div><div class="ct-b"></div></div>`;
  el.addEventListener('click',click)}
 run();draw()};
const leave=()=>{for(const i of tms)clearTimeout(i);tms.clear();host=null;nodes={};pick=-1;note='';noteTill=0;seen=null;sig=''};
// ---------- действия ----------
const shut=n=>api.dlg(T.hold(()=>{n?.();api.close();sig='';draw()}));
const card=(c,extra='')=>{const t=St(),v=t.vi[c],met=v||t.z>>c&1,o=v>=OWN,k=TOYS[FAV[c]];
 api.plain(met?`<div class="ct-card"><div class="ct-big">${pet('cat',c,0)}</div><h2>${cname(c)}</h2><p>${ctext(c)}</p>${extra||`<div class="ct-lv"><span>${pet('toy',FAV[c]+2)}</span><small>Любит ${k[2]}</small></div>${pips(v,0)}<p class="ct-sm">${o?`Визитов: ${v}. ${sex('{Своя кошка|Свой кот}',c)}${v>=BEST?', и это большая дружба':`, до большой дружбы ещё ${BEST-v}`}.`:v?`Визитов: ${v}. Ещё ${OWN-v}, и ${sex('{она станет своей|он станет своим}',c)}.`:'Это первый визит. Впереди ещё много сливок.'}</p>`}${o?`<div class="row ct-kp"><span class="ic">${pet('gift',c)}</span><span>${keep(c)}</span></div>`:''}</div><button class="btn mid" data-a="0">${extra?'Спасибо':'Хорошо'}</button>`
  :`<div class="ct-card ct-shade"><div class="ct-big">${pet('cat',c,0)}</div><h2>Кто это?</h2><p>Пока не знакомы. Говорят, эта кошка любит ${k[2]}.</p></div><button class="btn mid" data-a="0">Хорошо</button>`)};
const keep=c=>{const g=typeof PETS=='object'&&PETS.gifts?.[c];return Array.isArray(g)?`<b>${g[0]}</b><br>${g[1]||''}`:'<b>Вещица на память</b>'};
// Новые свои кошки: карточки по одной, отметка ставится, когда карточку закрыли
const friends=()=>{const t=St(),c=t.vi.findIndex((v,i)=>v>=OWN&&!(t.h>>i&1));if(c<0){sig='';draw();if(host&&!host.contains(document.activeElement))$('.ct-s')?.focus({preventScroll:true});return}card(c,sex('<p class="ct-sm">Пятый визит. Теперь это {своя кошка, и она принесла|свой кот, и он принёс} тебе вещицу на память.</p>',c));api.chord([523,659,784,988]);api.dlg(T.hold(()=>{const t=St();t.h|=1<<c;t.z|=1<<c;api.save();api.close();friends()}))};
// Второе касание той же кнопки сразу после первого не считается
const twice=k=>{const n=Date.now(),d=n-actAt;if(k==actK&&d>=0&&d<420)return true;actAt=n;actK=k;return false};
// Игрушки поменялись: гости, которые ещё не пришли, выбирают заново
const recast=t=>{if(t.b)cast(t.b,t,started(t.b))};
const ACT={
 pour:()=>{run();const t=St();if(t.b||!t.cr)return;t.cr--;t.n=Math.min(1e6,t.n+1);const s=T.hash(`${api.S.net?.id}.${t.n}.${Date.now()}`)||1;t.b={s,a:sec(),p:0,q:'',k:0};cast(t.b,t);api.save();say('Налито до краёв. Теперь делаем вид, что нам всё равно.');api.chord([392,494,587]);draw();const e=$('.ct-bowl');e?.classList.add('ct-pop');later(()=>e?.classList.remove('ct-pop'),600)},
 take:()=>{run();const t=St(),n=t.g[4];if(!n)return;const r=pileR(t);t.g=[0,0,0,0,0];t.w=0;const x=T.pay(r);for(let i=0;i<Math.min(n,99);i++)api.tell('cat');say('Кошки щедрые, когда сытые.');burst($('.ct-pile'),PACK,Math.min(n,6));T.got(x);friends()},
 cat:i=>{const t=St(),g=guests(t).find(g=>g.i==i);if(!g)return;if(!(t.z>>g.c&1)){t.z|=1<<g.c;api.save();card(g.c);api.chord([523,659]);shut();return}
  const e=nodes[g.key];if(!e)return;api.beep(150+purr%3*18);burst(e,'',5);e.querySelector('.ct-say')?.remove();const b=document.createElement('i');b.className='ct-say'+(g.p==0?' ct-l':g.p==2?' ct-r':'');b.textContent=of(POSE(g,t)==1?NAP:PURR,purr+++g.c);e.append(b);e.classList.remove('ct-hug');void e.offsetWidth;e.classList.add('ct-hug');later(()=>b.remove(),2300)},
 host:()=>{say(of(TIPS,tip++));api.beep(330);draw();$('.ct-host').classList.add('ct-pop')},
 see:c=>{c=num(+c,0,0,NC-1);const t=St();card(c);const v=t.vi[c];if(v&&!(t.z>>c&1)||v>=OWN&&!(t.h>>c&1)){t.z|=1<<c;if(v>=OWN)t.h|=1<<c;api.save()}shut()},
 goal:()=>{const t=St(),i=goal(t);if(i<0)return;t.f|=1<<i;T.got(T.pay(GOAL[i][1]));sig='';draw()},
 toy:k=>{k=num(+k,0,0,TOYS.length-1);run();const t=St();if(pick>=0){const was=pick;pick=-1;if(was==k){draw();return}}
  const p=t.at.indexOf(k+1),used=guests(t).map(g=>g.p);
  if(!(t.ty>>k&1)){const c=TOYS[k][1];if(!(api.S.coins>=c)){api.toast('Не хватает: '+api.coins(c-(api.S.coins||0)));api.beep(150);return}api.S.coins-=c;t.ty|=1<<k;const f=t.at.findIndex((x,i)=>!x&&!used.includes(i));if(f>=0){t.at[f]=k+1;recast(t)}say(f>=0?`${TOYS[k][0]} во дворе. Я уже проверила, хорошая вещь.`:`${TOYS[k][0]} куплена и ждёт места.`);api.chord([523,659,784]);api.done();sig='';draw();return}
  if(p>=0){if(used.includes(p)){api.toast('Там гостья. Подожди, пока уйдёт');api.beep(200);return}t.at[p]=0;recast(t);api.beep(330);api.save();draw();return}
  const f=t.at.findIndex((x,i)=>!x&&!used.includes(i));if(f>=0){t.at[f]=k+1;recast(t);api.beep(620);api.save();draw();return}
  if(used.length>2&&![0,1,2].some(i=>!used.includes(i))){api.toast('Все места заняты гостями. Загляни позже');return}
  pick=k;draw();$('.ct-y')?.scrollIntoView({block:'nearest',behavior:T.calm()?'auto':'smooth'});$('.ct-spot:not([hidden]):not(:disabled)')?.focus({preventScroll:true})},
 spot:p=>{p=num(+p,0,0,2);run();const t=St(),k=pick;if(k<0||!(t.ty>>k&1)||t.at.includes(k+1)||guests(t).some(g=>g.p==p)){pick=-1;draw();return}pick=-1;t.at[p]=k+1;recast(t);api.beep(620);api.save();draw();$(`[data-cats="toy:${k}"]`)?.focus({preventScroll:true})}};
// Сердечки или пакетики разлетаются от узла
const burst=(e,s,n)=>{if(!e||T.calm())return;const y=$('.ct-y'),a=y.getBoundingClientRect(),b=e.getBoundingClientRect();for(let i=0;i<n;i++){const h=document.createElement('i');h.className='ct-ht'+(s?' ct-pk':'');h.innerHTML=s||'<svg viewBox="0 0 24 24"><path d="M12 20C5 15 3 11 3 8a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3-2 7-9 12z" fill="#ff7161" stroke="#fff" stroke-width="1.500"/></svg>';
 h.style.cssText=`left:${b.left-a.left+b.width/2}px;top:${b.top-a.top+b.height*.3}px;--x:${(i-(n-1)/2)*17}px;--y:${-46-i%2*22}px;animation-delay:${i*55}ms`;y.append(h);later(()=>h.remove(),1500)}};
const click=e=>{const b=e.target.closest?.('[data-cats]');if(!b||b.disabled||!host?.contains(b))return;const[a,x]=b.dataset.cats.split(':');if(!['cat','see','host'].includes(a)&&twice(b.dataset.cats))return;ACT[a]?.(x)};
return{id:'cats',name:'Кошкин двор',lvl:LVL,sec:'col',mount,leave,
 on(ev){if(ev!='give'||!open())return;const t=St();if(t.cr>=CREAM)return;if(++t.o>=ORD){t.o=0;t.cr++}},
 tick(){if(!open())return;run();if(vis())draw()},
 st(){if(!open())return'';const t=St(),n=guests(t).length;return goal(t)>=0?'Награда за своих кошек':n?`Во дворе ${n} ${api.plural(n,'кошка','кошки','кошек')}`+(t.g[4]?`, подарков ${t.g[4]}`:''):t.g[4]?`Подарков: ${t.g[4]}`:t.b?'Сливки налиты, ждём гостей':t.cr?'Миска пустая':'Сливки дают за заказы'},
 // Точка: можно налить, миска допита и подарки ждут, или подарков набралось хотя бы три
 dot(){if(!open())return false;const t=St();return t.g[4]>0||goal(t)>=0},
 can(){if(!open())return false;const t=St();return!t.b&&(t.cr>0||t.g[4]>0)||t.g[4]>2||goal(t)>=0}}};
// Найди пару: три партии в день, поле растёт. Награда зависит от числа ходов, времени никто не считает
const PAIRS=api=>{
const T=api.T,{num,obj}=T,LVL=9,FULL=5;
// Партия: столбцы, строки, ходов на три звезды, ходов на две, награды за одну, две и три звезды
const G=[[4,3,10,14,[{c:4},{c:5,e:1},{c:6,e:2}]],[4,4,15,21,[{c:5,e:1},{c:6,e:2},{c:8,e:3}]],[5,4,20,28,[{c:7,e:2},{c:9,e:3},{c:11,e:5}]]],BONUS={g:['chest']};
const n2=k=>G[k][0]*G[k][1]/2,gname=k=>`${G[k][0]} на ${G[k][1]}`,rate=(k,m)=>m<=G[k][2]?3:m<=G[k][3]?2:1;
const POOL=['f','j','h','s','l'].flatMap(c=>api.ITEMS[c].map((x,i)=>[c,i+1,x[0]]));
const PRAISE=[0,['Все пары дома. Торопиться всё равно было некуда.','Готово. Карты сопротивлялись, но недолго.'],['Хорошая память, почти кошачья.','Ловко. Пуговица кивнула.'],['Блестяще. Ты точно не подглядывала?','Память как у смотрителя маяка.','Карты сдались без боя.']];
const NOPE=['Не пара, но ты их запомнила.','Почти знакомы, но нет.','Разные. Бывает.','Запоминай, где лежат.'];
// S.pr: d день партий, hi день, из которого часы вернули назад, r сколько партий сыграно за день, a звёзды за них
// s семя начатой партии (0 нет), k её размер, q найденные пары битами, m ходы, o открытая карта или -1
// b лучшие результаты, f полные дни до сундучка, x итог последней партии [размер, ходы, звёзды, был ли сундучок]
const norm=o=>{const x=obj(o)||{},ls=(a,m)=>[0,1,2].map(i=>num(Array.isArray(a)?a[i]:0,0,0,m)),t={d:num(x.d,-1,-1),hi:num(x.hi,-1,-1),r:num(x.r,0,0,3),a:ls(x.a,3),s:num(x.s,0,0,2**32-1),k:num(x.k,0,0,2),q:0,m:num(x.m,0,0,999),o:-1,b:ls(x.b,999),f:num(x.f,0,0,FULL-1),x:null};
 if(t.s){t.q=num(x.q,0,0,2**n2(t.k)-1);if(t.q==2**n2(t.k)-1)t.q=0;const o=num(x.o,-1,-1,2*n2(t.k)-1);if(o>=0&&!(t.q>>deck(t.s,t.k).c[o]&1))t.o=o}
 if(Array.isArray(x.x)&&Number.isInteger(x.x[0])&&x.x[0]>=0&&x.x[0]<3)t.x=[x.x[0],num(x.x[1],n2(x.x[0]),n2(x.x[0]),999),num(x.x[2],1,1,3),x.x[3]?1:0];return t};
let dk={};const deck=(s,k)=>{if(dk.s!==s||dk.k!==k){const r=T.seed(s),n=n2(k),p=T.mix(POOL,r).slice(0,n),i=[...Array(n).keys()];dk={s,k,p,c:T.mix([...i,...i],r)}}return dk};
let last;const raw=()=>{const s=api.S;if(!last||s.pr!==last)last=s.pr=norm(s.pr);return last};
// Новый день ждёт конца начатой партии. Если часы ушли назад больше чем на день, сегодняшние партии считаем сыгранными
const St=()=>{const t=raw(),n=T.L();if(t.d<0)t.d=n;else if(t.d-n>1){t.hi=Math.max(t.hi,t.d);t.d=n;t.r=3}else if(n>t.d&&!t.s){t.d=n;t.r=n==t.hi?3:0;t.a=[0,0,0]}return t};
const open=()=>api.lvl>=LVL,old=t=>t.s&&T.L()>t.d;
// ---------- экран ----------
const STAR=(on,c='')=>`<svg class="${on?'on':''}${c}" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4l9 18 19 3-14 14 3 20-17-9-17 9 3-20L4 25l19-3z"/></svg>`,stars=n=>`<span class="pr-st" role="img" aria-label="${n} из 3 звёзд">${[1,2,3].map(i=>STAR(i<=n)).join('')}</span>`;
const BACK=()=>api.MORE.svg('secrets',3);
let host=null,ro=null,tms=new Set,show=[],showAt=0,combo=0,fin=null,note='',key='',fresh=0;
const $=q=>host?.querySelector(q),later=(f,ms)=>{const i=setTimeout(()=>{tms.delete(i);f()},ms);tms.add(i);return i};
// Клетка подбирается под свободное место, поле лежит той стороной, которой крупнее
const fit=()=>{const g=$('.pr-g');if(!g||g.hidden)return;const k=+g.dataset.k,b=host.parentElement,w=host.clientWidth,cs=getComputedStyle(b),wide=b.clientWidth>b.clientHeight*1.25&&b.clientHeight<460,W=wide?w-148:w;host.firstElementChild.classList.toggle('pr-wide',wide);
 const h=b.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-(wide?0:$('.pr-h').offsetHeight+$('.pr-n').offsetHeight+16),best=[[G[k][0],G[k][1]],[G[k][1],G[k][0]]].map(([c,r])=>[Math.min((W-6*(c-1))/c,(h-6*(r-1))/r,116),c]).sort((x,y)=>y[0]-x[0])[0];
 g.style.setProperty('--c',Math.max(44,Math.floor(best[0]))+'px');g.style.setProperty('--n',best[1]);g.dataset.n=best[1]};
const board=()=>{const t=St(),k=fin?fin.k:t.k,d=fin?fin.d:deck(t.s,t.k),q=fin?2**n2(k)-1:t.q,m=fin?fin.m:t.m,g=$('.pr-g'),n=n2(k),got=q.toString(2).split('1').length-1,id=d.s+':'+k;
 if(key!=id){key=id;g.dataset.k=k;g.setAttribute('aria-label',`Карты, ${gname(k)}`);g.innerHTML=d.c.map((p,i)=>`<button class="pr-c" data-pairs="tap:${i}" style="--i:${i}"><span class="pr-i"><span class="pr-b">${BACK()}</span><span class="pr-f">${api.item(d.p[p][0],d.p[p][1])}</span></span></button>`).join('')}
 [...g.children].forEach((e,i)=>{const p=d.c[i],ok=!!(q>>p&1),up=ok||t.o==i&&!fin||show.includes(i);e.className='pr-c'+(up?' up':'')+(ok?' ok':'')+(show.includes(i)?' no':'')+(fin?' fin':'');e.setAttribute('aria-label',`Карта ${i+1}: ${ok?d.p[p][2]+', найдена':up?d.p[p][2]:'закрыта'}`)});
 const r=rate(k,m),lim=r>1?G[k][r==3?2:3]:0;
 api.put($('.pr-h'),`<span class="pr-m"><b>${got}</b> из ${n}<small>пар</small></span><span class="pr-mid">${stars(r)}<small>${r==3?`три звезды до ${lim} ходов`:r==2?`две звезды до ${lim} ${api.plural(lim,'хода','ходов','ходов')}`:'одна звезда уже твоя'}</small></span><span class="pr-m"><b>${m}</b><small>${api.plural(m,'ход','хода','ходов')}</small></span>`);
 api.put($('.pr-n'),note||(got?'Открой две карты.':old(t)?'Это вчерашняя партия. Доиграй спокойно, новые три подождут.':'Открой две карты и найди одинаковые.'))};
const lobby=()=>{const t=St(),x=t.x,res=x&&(fresh||t.r>0),k=t.r,done=k>2,nm=x&&n2(x[0]);
 const art=res?`<div class="pr-res${fresh?' pr-new':''}">${stars(x[2])}</div><h3>${T.mix(PRAISE[x[2]],T.seed(x[1]*7+x[0]))[0]}</h3><p>Поле ${gname(x[0])}: ${x[1]} ${api.plural(x[1],'ход','хода','ходов')}${t.b[x[0]]==x[1]?', это твой рекорд':''}.${x[3]?' И сундучок за пять полных дней!':''}</p>`
  :`<div class="pr-fan" aria-hidden="true"><i>${api.item('h',3)}</i><i class="b">${BACK()}</i><i>${api.item('h',3)}</i></div><h3>${done?'На сегодня карты убраны':'Пуговица перемешала карты'}</h3><p>${done?'Новые три партии будут завтра.':'Переворачивай по две и ищи одинаковые вещи. Времени никто не считает.'}</p>`;
 api.put($('.pr-l'),`<div class="pr-top">${art}${done?res?'<p><b>Все партии на сегодня сыграны. Новые завтра.</b></p>':'':`<button class="btn" data-pairs="go">${k?'Дальше: поле':'Играть: поле'} ${gname(k)}</button>`}</div>
  <div class="pr-3">${G.map((g,i)=>{const on=i<k,r=g[4][on&&t.a[i]?t.a[i]-1:2];return`<div class="${on?'was':i==k?'now':''}"><span class="pr-mini" style="--n:${g[0]}" aria-hidden="true">${'<i></i>'.repeat(g[0]*g[1])}</span><b>${gname(i)}</b>${on&&t.a[i]?stars(t.a[i]):on?'<small>сыграно</small>':T.rIcons(r)}<small>${on?t.b[i]?`рекорд ${t.b[i]}`:'готово':`до ${g[2]} ходов`}</small></div>`}).join('')}</div>
  <div class="row">${T.rIcons(BONUS)}<span><b>Полные дни: ${t.f} из ${FULL}</b><br>Сыграй все три партии за день. Дни не обязаны идти подряд.<span class="bar"><i style="width:${100*t.f/FULL}%"></i></span></span></div>
  <p class="pr-sm">Награда есть за любой результат. Чем меньше ходов, тем она больше. Партию можно бросить на середине и доиграть потом.</p>`)};
const draw=()=>{if(!host)return;const t=St(),on=!!(t.s||fin),A=document.activeElement,f=host.contains(A)&&A!==host;$('.pr-l').hidden=on;for(const c of['.pr-h','.pr-g','.pr-n'])$(c).hidden=!on;host.firstElementChild.classList.toggle('pr-on',on);
 if(on){board();fit()}else{key='';$('.pr-g').innerHTML='';host.firstElementChild.classList.remove('pr-wide');lobby()}
 if(f&&!host.contains(document.activeElement)||f&&document.activeElement.closest('[hidden]'))($(on?'.pr-c':'[data-pairs=go]')||document.querySelector('#vt .tw-back'))?.focus({preventScroll:true})};
const mount=el=>{if(host!==el||!el._pr){leave();host=el;el._pr=1;el.innerHTML='<div class="pr"><div class="pr-l"></div><div class="pr-h" hidden></div><div class="pr-g" role="group" hidden></div><p class="pr-n" role="status" hidden></p></div>';el.addEventListener('click',click);el.addEventListener('keydown',keys);if(typeof ResizeObserver=='function'){ro=new ResizeObserver(()=>fit());ro.observe(el.parentElement)}}draw()};
const leave=()=>{for(const i of tms)clearTimeout(i);tms.clear();ro?.disconnect();ro=null;host=null;show=[];combo=0;fin=null;note='';key='';fresh=0};
// ---------- ход ----------
const go=()=>{const t=St();if(t.s||fin||t.r>2)return;t.s=T.hash(`${api.S.net?.id}.${t.d}.${t.r}.${Date.now()}`)||1;t.k=t.r;t.q=t.m=0;t.o=-1;fresh=0;note='';show=[];combo=0;api.save();api.chord([392,494]);draw();if(host)host.parentElement.scrollTop=0;$('.pr-c')?.focus({preventScroll:true})};
const tap=i=>{if(fin){skip();return}const t=St();if(!t.s)return;const d=deck(t.s,t.k),p=d.c[i];if(p==null||t.q>>p&1||i==t.o)return;if(show.includes(i)){const w=Date.now()-showAt;if(w>=0&&w<400)return}
 show=[];if(t.o<0){t.o=i;note='';api.beep(500);api.save();draw();return}
 const j=t.o;t.o=-1;t.m=Math.min(999,t.m+1);if(d.c[j]!=p){combo=0;show=[j,i];showAt=Date.now();note=`${d.p[d.c[j]][2]} и ${d.p[p][2].toLowerCase()}. ${NOPE[t.m%4]}`;api.beep(260);api.save();draw();const at=showAt;later(()=>{if(show.length&&showAt==at){show=[];draw()}},1050);return}
 t.q|=1<<p;combo++;note=`${d.p[p][2]}: пара есть.${combo>1?` Подряд уже ${combo}!`:''}`;
 if(t.q!=2**n2(t.k)-1){api.save();api.chord([523+combo*40,659+combo*50]);draw();spark([j,i]);return}
 // Последняя пара: итог и награда записываются сразу, праздник идёт уже после
 const k=t.k,m=t.m,st=rate(k,m),r=[G[k][4][st-1]];fin={k,m,d};t.s=t.q=t.m=0;let box=0;if(k==t.r){t.a[k]=st;t.r=k+1;if(t.r>2){if(++t.f>=FULL){t.f=0;box=1;r.push(BONUS)}}}t.x=[k,m,st,box];if(!t.b[k]||m<t.b[k])t.b[k]=m;
 api.tell('pairs',{k,m,st});T.got(T.pay(T.sum(r)));fresh=1;draw();spark([j,i]);later(skip,T.calm()?700:1500)};
const skip=()=>{if(!fin)return;fin=null;note='';show=[];draw();if(host)host.parentElement.scrollTop=0};
const spark=a=>{if(T.calm())return;for(const i of a){const e=$('.pr-g')?.children[i];if(!e)continue;const s=document.createElement('span');s.className='pr-sp';s.innerHTML='<i></i>'.repeat(7);e.append(s);later(()=>s.remove(),800)}};
const click=e=>{const b=e.target.closest?.('[data-pairs]');if(!b||!host?.contains(b)||b.disabled)return;const[a,x]=b.dataset.pairs.split(':');if(a=='go')go();else if(a=='tap')tap(+x)};
const keys=e=>{const c=e.target.closest?.('.pr-c');if(!c)return;const g=c.parentElement,n=+g.dataset.n||4,i=[...g.children].indexOf(c),d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-n,ArrowDown:n}[e.key];if(!d)return;e.preventDefault();g.children[i+d]?.focus({preventScroll:true})};
let day=-1;
return{id:'pairs',name:'Найди пару',lvl:LVL,sec:'day',mount,leave,on(){},
 // Наступил новый день, а экран открыт: показать новые партии
 tick(){if(!open()||!host?.isConnected||host.offsetParent===null)return;const t=St(),v=t.d+':'+t.r;if(day!=v){day=v;if(!fin)draw()}},
 st(){if(!open())return'';const t=St();return t.s?'Партия ждёт продолжения':t.r>2?'Новые карты завтра':`Партий на сегодня: ${3-t.r}`},
 dot:()=>false,can(){if(!open())return false;const t=St();return!!t.s||t.r<1}}};
