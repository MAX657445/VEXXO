// Порт: корабль с шестью ящиками (SHIP, поле sh2) и срочные просьбы соседей (RUSH, поле ru)
const {SHIP,RUSH}=(()=>{
const HOUR=36e5,MIN=6e4;
// Цена вещи в порту: выгоднее продажи, скромнее заказа. Уровни 2..6: 6, 9, 16, 31, 60 монет
const price=q=>q.reduce((a,[,l])=>a+2+Math.round(.6*2**l),0),xpOf=q=>1+q.reduce((a,[,l])=>a+l,0);
const parse=s=>typeof s=='string'&&/^([fjhsl][1-9]){1,2}$/.test(s)?s.match(/../g).map(x=>[x[0],+x[1]]):null,code=q=>q.map(x=>x.join('')).join('');
const low=t=>t[0].toLowerCase()+t.slice(1),cap=t=>t[0].toUpperCase()+t.slice(1);
const left=ms=>{const m=Math.max(1,Math.ceil(ms/MIN));return m<60?`${m} мин`:`${m/60|0} ч${m%60?` ${m%60} мин`:''}`};
// Порядок в разметке: сначала то, что нажимают; на экране сцена выше (order в port.css)
// Общее для двух экранов: api и помощники
const kit=(api,host)=>{
 const T=api.T,C=(c,l)=>api.ITEMS[c][l-1][0];
 const pic=(n,i)=>{try{const s=typeof PARK=='object'&&PARK.svg(n,i);return typeof s=='string'&&s.includes('<svg')?s:''}catch{return''}};
 const cells=()=>T.arr(api.S.b),free=(c,l)=>cells().filter(x=>x&&x.c==c&&x.l==l&&!x.k&&!x.u).length;
 // Просим только то, для чего на столе есть инструмент, и не самый верхний уровень
 const can=(s,n)=>{const q=parse(s);return!!q&&(!n||q.length==n)&&q.every(([c,l])=>l<api.ITEMS[c].length&&cells().some(x=>x&&x.g==c))};
 // Кто ещё ждёт эту вещь за столом, если она там одна
 const also=q=>{const a=[...T.arr(api.S.ords),...(api.S.gs?[api.S.gs]:[])];for(const[c,l]of q)if(free(c,l)<=q.filter(x=>x[0]==c&&x[1]==l).length){const o=a.find(o=>T.arr(o?.need).some(n=>n[0]==c&&n[1]==l));if(o)return[C(c,l),o.w=='cat'?'Пуговица':String(api.CAST?.[o.w]?.n||'').split(',')[0]]}return null};
 const rows=q=>{const h=api.have(q);return q.map(([c,l],i)=>`<div class="pt-row${h[i]?' ok':''}"><span class="pt-im">${api.item(c,l)}</span><div><b>${C(c,l)}</b><small>${h[i]?'Есть на столе':`Пока нет. Нужен уровень ${l}, источник: ${low(GEN[c][0])}`}</small>${h[i]?'':`<span class="pt-way" aria-hidden="true">${api.ITEMS[c].slice(0,l).map((_,k)=>`<i class="${free(c,k+1)?'ok':''}">${api.item(c,k+1)}</i>`).join('')}</span>`}</div></div>`).join('')};
 const note=q=>{const a=api.have(q).every(Boolean)&&also(q);return a?`<p class="pt-nb">${a[0]}: эта вещь на столе одна, её ждёт и заказ${a[1]?' ('+api.esc(a[1])+')':''}.</p>`:''};
 // Двойное касание не должно нажимать то, что появилось на месте кнопки
 let at=0;const gate=()=>{const n=Date.now(),d=n-at;if(d>=0&&d<550)return true;at=n;return false};
 const seen=r=>!!r&&r.isConnected&&r.offsetParent!==null,no=t=>{api.toast(t);api.beep(150)};
 const rect=e=>{const r=e?.getBoundingClientRect();return r?.width?{left:r.left,top:r.top,width:r.width,height:r.height}:null};
 // Вещь перелетает по дуге из одного места в другое
 const fly=(html,a,b,ms,h=60)=>{if(!a||!b||!host()||T.calm()||!Element.prototype.animate)return;const e=document.createElement('i'),w=Math.min(54,a.width);e.className='pt-fly';e.setAttribute('aria-hidden','true');e.innerHTML=html;e.style.width=e.style.height=w+'px';host().append(e);
  const p=(r,k)=>[r.left+r.width/2-w/2,r.top+r.height/2-w/2,k],[x,y]=p(a),[X,Y]=p(b),f=(x,y,k)=>({transform:`translate(${x}px,${y}px) scale(${k})`});
  const an=e.animate([f(x,y,1),{...f((x+X)/2,Math.min(y,Y)-h,1.15),offset:.5},f(X,Y,.6)],{duration:ms,easing:'ease-in-out',fill:'both'}),end=()=>e.remove();an.onfinish=an.oncancel=end;setTimeout(end,ms+300)};
 const burst=(r,n=9)=>{if(!r||!host()||T.calm())return;for(let k=0;k<n;k++){const s=document.createElement('i'),a=k*6.283/n;s.className='sp';s.style.cssText=`left:${r.left+r.width/2-4}px;top:${r.top+r.height/2-4}px;--x:${Math.cos(a)*70}px;--y:${Math.sin(a)*56}px`;if(k%2)s.style.background='#ff7161';host().append(s);setTimeout(()=>s.remove(),520)}};
 // Перерисовка с сохранением фокуса: кнопка пропала, значит фокус переходит на запасную
 const keep=(root,key,draw,spare)=>{const A=document.activeElement,f=root.contains(A)&&A.dataset[key];draw();if(f&&!root.contains(document.activeElement))(root.querySelector(`[data-${key}="${f}"]:not(:disabled)`)||root.querySelector(spare))?.focus({preventScroll:true})};
 return{T,C,pic,can,also,rows,note,gate,seen,no,rect,fly,burst,keep}};

// ---------- корабль ----------
const SHIP=api=>{
let root=null;const K=kit(api,()=>root),{T,pic}=K,LVL=13,WAIT=3*HOUR,ALL=63,NEED=5;
// Имя, порт, куда идёт, капитан, записка перед отплытием
const FLEET=[
['Ласточка','Соляная бухта','в Соляную бухту','Тихон','Соль там такая крупная, что её колют, как дрова. Привезу кусочек на память.'],
['Рыжий парус','Абрикосовый берег','на Абрикосовый берег','Марта','За хороший груз там платят абрикосами. Если вернёмся липкие, не удивляйся.'],
['Тётя Глаша','Тихие Ключи','в Тихие Ключи','Глафира','Корабль назвали не в мою честь, но я не спорю. Ящики стоят ровно, спасибо тебе.'],
['Северный чай','Ледяная гавань','в Ледяную гавань','Осип','Там так холодно, что новости замерзают на лету. Твоих вещей очень ждут.'],
['Мечта боцмана','Кошачий остров','на Кошачий остров','Лука','На острове в каждый ящик сразу кто-нибудь ложится. Выгружать будем осторожно.'],
['Быстрая улитка','порт Неспешный','в порт Неспешный','Аглая','Приходить раньше срока там невежливо. Поэтому сначала сделаем круг и попьём чаю.'],
['Лунная дорожка','Жемчужный мыс','на Жемчужный мыс','Роман','Пойдём ночью по звёздам. В прошлый раз одна оказалась фонарём, но фонарь был хороший.'],
['Белый медведь','Мятный фьорд','в Мятный фьорд','Инга','Медведя на борту нет, проверено дважды. Зато есть твои ящики и запас варенья.'],
['Три компаса','остров Потеряшек','на остров Потеряшек','Фома','Все три компаса показывают в разные стороны. Выберем средний, он ни разу не подвёл.'],
['Добрый вечер','Дальний маяк','к Дальнему маяку','Серафима','Тамошний маяк перемигивается с вашим уже сто лет. Передам ему привет лично.']];
// Что капитан говорит, когда на борту 0..6 ящиков
const SAY=['Доброго дня! Шесть ящиков, и можно в путь.','Первый на борту. Хорошее начало!','Два есть. Чайки уже пересчитали.','Половина! Кок поставил чайник.','Осталось два. Боцман натирает колокол.','Последний ящик, и поднимаем якорь.','Полный порядок, всё на борту. Командуй!'];
// Сколько вещей в ящике и насколько он трудный; первый рейс легче
const PLAN=[[1,0],[2,0],[1,1],[1,1],[2,0],[1,2]],FIRST=[[1,0],[1,0],[1,0],[2,0],[1,0],[1,1]];
const MOOD=['morn','dusk','noon'],E6=()=>['','','','','',''];
// Места ящиков, если рисунок корабля их не сообщил
const DECK={s:30,at:[[88,118],[121,118],[154,118],[187,118],[104,89],[137,89]]};
// ---------- состояние ----------
// n отправлено кораблей; k ящики кодом «f3j2»; d погруженные битами; r замена истрачена; t когда придёт следующий (0: корабль у причала)
// m марки порта; u корабль ещё не видели
const norm=o=>{const t=T.obj(o)||{},k=T.arr(t.k),d=T.num(t.d,0,0,ALL);return{n:T.num(t.n),k:E6().map((_,i)=>!(d>>i&1)&&parse(k[i])?k[i]:''),d,r:t.r?1:0,t:T.num(t.t,0,0,9e13),m:T.num(t.m,0,0,99),u:t.u===0?0:1}};
let last;const Z=()=>{const s=api.S;if(!last||s.sh2!==last)last=s.sh2=norm(s.sh2);return last};
const plan=(s,i)=>(s.n?PLAN:FIRST)[i];
// Новый ящик: не повторяет соседние, а при замене легче и без прежних вещей
const make=(s,i,old='')=>{const[n,d]=plan(s,i),was=old.match(/../g)||[];let b='';for(let k=0;k<14;k++){const q=code(api.want(n,old?Math.max(0,d-1):d));if(!q)return'';b=q;if(!s.k.includes(q)&&!was.some(x=>q.includes(x)))break}return b};
// Часы назад: ждать не дольше трёх часов. Ящик, который нельзя собрать, меняется сам
const sync=()=>{const s=Z(),n=Date.now();let c=0;
 if(s.t){if(s.t-n>WAIT){s.t=n+WAIT;c=1}if(n>=s.t){Object.assign(s,{t:0,k:E6(),d:0,r:0,u:1});c=1}}
 if(!s.t)for(let i=0;i<6;i++)if(!(s.d>>i&1)&&!K.can(s.k[i])){const q=make(s,i);if(q!=s.k[i]){s.k[i]=q;c=1}}
 if(c)api.save();return s};
const boat=n=>FLEET[(n+10)%10],name=n=>`«${boat(n)[0]}»`,on=s=>[...Array(6).keys()].filter(i=>s.d>>i&1).length;
const ready=s=>{let m=0;if(!s.t)s.k.forEach((k,i)=>{const q=!(s.d>>i&1)&&parse(k);if(q&&api.have(q).every(Boolean))m|=1<<i});return m};
// ---------- вид ----------
let sel=-1,anim='',timer=0,cls='',sig='',look=0,fresh=-1;
const SKEL=`<div class="pt-r"><div class="pt-gr" role="group" aria-label="Ящики корабля"></div><div class="pt-pn"></div></div><div class="pt-l"><div class="pt-sc"><div class="pt-sky"></div><div class="pt-far" hidden></div><div class="pt-sh"><div class="pt-bob"><div class="pt-hull"></div>${'<i class="pt-cr"></i>'.repeat(6)}</div></div><div class="pt-wv"></div><div class="pt-wv b"></div><div class="pt-dock"></div></div><div class="pt-hd"></div><div class="pt-st"></div><div class="pt-ft"></div></div>`;
const SKY=`<svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="pt-sun"><circle cx="292" cy="92" r="44" fill="#fff6d8" opacity=".35"/><circle cx="292" cy="92" r="24" fill="#fff1c0"/></g><g fill="#fffaf0" opacity=".8"><path d="M52 44c-9 0-11-10-3-12 0-10 14-13 19-6 6-9 23-7 24 4 11-2 16 7 10 12 2 1 1 2-1 2z"/><path d="M330 34c-7 0-9-8-2-10 0-8 11-10 15-4 5-7 18-5 19 3 9-1 13 6 8 9 1 1 0 2-1 2z"/></g><path d="M0 130v-14c26-14 50-12 74-3 22-16 52-15 76 5 14 6 20 9 26 12zM400 130v-12c-26-12-52-8-70 0-16-6-34-4-52 12z" fill="#4f8f97" opacity=".6"/><g transform="translate(108 122)"><path d="M-20 8c4-9 12-12 20-12s17 3 21 12z" fill="#51707a"/><path d="M-7-2L-5-44H5L7-2z" fill="#fff3e0"/><path d="M-6.400-12L-5.900-22H5.900L6.400-12zM-5.500-32L-5.100-41H5.100L5.500-32z" fill="#dc4b4e"/><path d="M1-2V-44H5L7-2z" fill="#0b3a4a" opacity=".18"/><path d="M-7-47H7v3H-7z" fill="#17545d"/><path d="M-4-55h8v8h-8z" fill="#ffe08a"/><path d="M-6-55H6L0-62z" fill="#c23a4b"/></g><path d="M196 40q5-5 10 0 5-5 10 0M222 54q4-4 8 0 4-4 8 0" fill="none" stroke="#fffaf0" stroke-width="2" stroke-linecap="round"/></svg>`;
const wait=s=>Math.min(WAIT,Math.max(0,s.t-Date.now()));
const card=(s,i,rd)=>{const q=parse(s.k[i]);if(s.d>>i&1)return`<div class="pt-k done" role="img" aria-label="Ящик ${i+1}: на борту"><span class="pt-in">${pic('crate',0)}</span><b>На борту</b></div>`;
 if(!q)return`<div class="pt-k off"><span class="pt-in">?</span><b>Ждёт</b></div>`;const h=api.have(q),k=h.filter(Boolean).length;
 return`<button class="pt-k${rd?' rdy':''}${i==sel?' on':''}${i==fresh?' new':''}" data-ship="k:${i}" aria-pressed="${i==sel}" aria-label="Ящик ${i+1}: ${q.map(x=>K.C(...x)).join(' и ')}. ${rd?'Всё есть, можно грузить':k?'Есть одна вещь из двух':'Пока не хватает'}. ${api.coins(price(q))}"><span class="pt-in">${q.map((x,j)=>`<i class="${h[j]?'ok':''}">${api.item(...x)}</i>`).join('')}</span><b>${rd?'Можно!':api.ICON.c+price(q)}</b></button>`};
const panel=(s,m)=>{const b=boat(s.n),c=on(s);
 if(s.t){const a=boat(s.n-1);return anim?`<div class="pt-say"><p>Курс: <b>${a[1]}</b>. Счастливого пути!</p></div>`:`<div class="pt-let"><p>«${a[4]}»</p><small>Капитан ${a[3]}, «${a[0]}». Курс: ${a[1]}</small></div>`}
 if(c==6)return`<div class="pt-say"><p><b>Капитан ${b[3]}:</b> «${SAY[6]}»</p></div><button class="btn pt-go" data-ship="go">Поднять якорь!<span class="pt-gi">${T.rIcons({g:['chest']})}<span class="tw-ri" aria-hidden="true">${pic('stamp',s.n%5)}</span></span></button><p class="pt-c">За полный корабль: сундучок и марка порта</p>`;
 const q=sel>=0&&!(s.d>>sel&1)&&parse(s.k[sel]);
 if(!q){const r=on({d:m});return`<div class="pt-say"><p><b>Капитан ${b[3]}:</b> «${SAY[c]}»</p><small>${s.k.some((k,i)=>!k&&!(s.d>>i&1))?'Для ящиков нужен хотя бы один инструмент на столе.':r?`Уже можно погрузить: ${r}. Нажми на ящик.`:'Нажми на ящик, и увидишь, что в него положить.'}</small></div>`}
 const rd=m>>sel&1;
 return`<h3>Ящик ${sel+1} <small>${api.coins(price(q))} и ${xpOf(q)} опыта</small></h3>${K.rows(q)}${K.note(q)}<div class="pt-bs">${rd?`<button class="btn" data-ship="load:${sel}">Погрузить</button>`:'<button class="btn" data-ship="table">К столу</button>'}${s.r?'':`<button class="btn alt" data-ship="swap:${sel}">Заменить</button>`}</div>`};
const stamps=s=>{const a=Math.min(NEED,s.m),ok=s.m>=NEED;return`<div class="pt-card${ok?' full':''}"><div class="pt-ss" role="img" aria-label="Марки порта: ${s.m}, для жетона нужно ${NEED}">${[...Array(NEED).keys()].map(i=>`<i class="${i<a?'on':''}${anim&&i==a-1?' hit':''}">${i<a?pic('stamp',i):i+1}</i>`).join('')}</div><p>${ok?`Марок хватает на золотой жетон${s.m>NEED?`, и ещё останется: ${s.m-NEED}`:''}.`:`Марки порта: ${s.m} из ${NEED}. Их меняют на золотой жетон.`}</p>${ok?'<button class="btn" data-ship="gold">Обменять на жетон</button>':''}</div>`};
const paint=()=>{const s=sync(),$=q=>root.querySelector(q),put=api.put,m=ready(s),b=boat(s.n),c=on(s),go=!!s.t&&!!anim;
 // Город перерисовывает экран и тогда, когда он скрыт: «увидели» считаем только на самом деле
 if(!s.t&&s.u&&K.seen(root)){s.u=0;cls='in';api.save()}else if(go)cls='go';else if(s.t)cls='';
 const now=go?s.n-1:s.n;$('.pt-sc').className='pt-sc '+MOOD[now%3];put($('.pt-sky'),SKY);
 const sh=$('.pt-sh');sh.hidden=!!s.t&&!go;put($('.pt-hull'),pic('ship',now%3));if(sh.dataset.c!=cls){sh.dataset.c=cls;sh.className='pt-sh '+cls}
 const D=typeof PARK=='object'&&PARK.deck?.[now%3]||DECK;$('.pt-bob').querySelectorAll('.pt-cr').forEach((e,i)=>{const p=D.at[i],x=go||s.d>>i&1;Object.assign(e.style,{left:(p[0]-D.s/2)/3.2+'%',top:(p[1]-D.s)/1.8+'%',width:D.s/3.2+'%'});put(e,x?pic('crate',0):'');e.classList.toggle('dr',i==look-1&&!go)});
 // Следующий корабль виден на горизонте и растёт, пока подходит
 const far=$('.pt-far');far.hidden=!s.t||go;if(s.t&&!go){const k=1-wait(s)/WAIT;put(far,pic('ship',s.n%3));far.style.cssText=`left:${(80-46*k).toFixed(1)}%;width:${(9+19*k).toFixed(1)}%`}
 put($('.pt-hd'),s.t?go?`<div><h3>${name(s.n-1)} уходит ${boat(s.n-1)[2]}</h3></div>`:`<div><h3>Причал свободен</h3><p>${name(s.n)} придёт через ${left(wait(s))}. Спешить некуда.</p></div>`
  :`<div><h3>${name(s.n)}</h3><p>Идёт ${b[2]}</p></div><span class="pt-n"><b>${c}</b> из 6</span>`);
 $('.pt-gr').hidden=!!s.t;put($('.pt-gr'),s.t?'':s.k.map((_,i)=>card(s,i,m>>i&1)).join(''));
 put($('.pt-pn'),panel(s,m));put($('.pt-st'),stamps(s));
 put($('.pt-ft'),`<button class="lk" data-ship="book">Судовой журнал: ${Math.min(10,s.n)} из 10 портов</button><p>Ящик оплачивают сразу. Пришедший корабль ждёт, сколько нужно, и один ящик за рейс можно бесплатно заменить.</p>`);
 if(K.seen(root))seen=m;sig=sign(s,m)};
let seen=0;const sign=(s,m)=>[s.n,s.d,s.m,m,s.k.join(),s.t?Math.ceil(wait(s)/MIN):0,anim].join('|');
const render=()=>{if(root?.isConnected)K.keep(root,'ship',paint,'.pt-pn .btn, .pt-gr button, .lk')};
const show=()=>root.querySelector('.pt-pn').scrollIntoView({block:'nearest',behavior:T.calm()?'auto':'smooth'});
// ---------- действия ----------
const A={
 k:i=>{const s=sync();if(s.t||s.d>>i&1)return;sel=sel==i?-1:+i;look=0;fresh=-1;api.beep(sel<0?380:480,.08);render();if(sel>=0)show()},
 load:i=>{i=+i;const s=sync(),q=parse(s.k[i]);if(s.t||s.d>>i&1||!q||K.gate())return;
  if(!api.have(q).every(Boolean)){K.no('Пока не хватает вещей для этого ящика');render();return}
  // Сначала отметка, потом вещи со стола, потом оплата
  const was=s.k[i],from=K.rect(root.querySelector(`[data-ship="k:${i}"]`));s.d|=1<<i;s.k[i]='';if(!api.take(q)){s.d&=~(1<<i);s.k[i]=was;render();return}
  const x=xpOf(q),t=T.pay({c:price(q),x});sel=-1;look=i+1;T.got(`${t} и ${x} опыта`);render();
  if(!root)return;if(T.calm()){if(s.d==ALL)show();return}
  // Палуба выше экрана: сначала прокрутить к ней, потом бросать
  const sc=root.querySelector('.pt-sc'),to=root.querySelectorAll('.pt-cr')[i],y=root.parentNode,up=sc.getBoundingClientRect().top<y.getBoundingClientRect().top-4,w=up?320:0,html=q.map(x=>api.item(...x)).join('');
  to.style.setProperty('--w',w+'ms');if(up)y.scrollTo({top:0,behavior:'smooth'});
  setTimeout(()=>{if(K.seen(root))K.fly(html,from&&up?{...from,top:from.top+60}:from,K.rect(to),430)},w);
  setTimeout(()=>{api.beep(170,.14,'triangle');if(K.seen(root))K.burst(K.rect(to),7)},w+470);
  // Всё погружено: показать кнопку отплытия, если она ниже экрана
  if(s.d==ALL)setTimeout(()=>{if(K.seen(root)&&!anim)show()},w+1100)},
 swap:i=>{i=+i;const s=sync();if(s.t||s.r||s.d>>i&1||!parse(s.k[i])||K.gate())return;const q=make(s,i,s.k[i]);
  if(!q||q==s.k[i]){K.no('Капитан поискал в трюме, но другого ящика нет.');return}
  s.k[i]=q;s.r=1;fresh=i;look=0;api.save();api.chord([440,587]);api.toast('Капитан поменял ящик');render()},
 go:()=>{const s=sync();if(s.t||s.d!=ALL||K.gate())return;const n=s.n;Object.assign(s,{n:n+1,m:Math.min(99,s.m+1),t:Date.now()+WAIT,d:0,r:0,k:E6(),u:0});
  const t=T.pay({g:['chest']});sel=-1;look=0;fresh=-1;if(!T.calm()){anim='go';clearTimeout(timer);timer=setTimeout(()=>{anim='';render()},3600)}
  api.tell('ship',{n:n+1});T.got(`${t} и марка порта`);api.beep(147,1,'triangle');render();root?.querySelector('.pt-sc').scrollIntoView({block:'nearest'})},
 gold:()=>{const s=sync();if(s.m<NEED||K.gate())return;s.m-=NEED;const r=K.rect(root.querySelector('.pt-ss'));T.got(T.pay({k:1}));K.burst(r,12);render()},
 table:()=>{if(K.gate())return;api.beep(420,.08);api.go?.('vb')},
 book:()=>{const s=sync();api.plain(`<h2>Судовой журнал</h2><p>${s.n?`Отправлено кораблей: ${s.n}. Портов на карте: ${Math.min(10,s.n)} из 10.`:'Пока пусто. Отправь первый корабль, и здесь появится запись.'}</p>${FLEET.map((f,i)=>i<s.n?`<div class="row pt-jr"><span class="ic">${pic('stamp',i%5)}</span><span><b>${cap(f[1])}</b><small>«${f[0]}», капитан ${f[3]}</small>«${f[4]}»</span></div>`:`<div class="row pt-jr no"><span class="ic">?</span><span>Сюда ещё не ходили</span></div>`).join('')}<button class="btn mid" data-a="0">Закрыть</button>`);api.dlg(()=>api.close())}};
const click=e=>{const b=e.target.closest?.('[data-ship]');if(!b||!root?.contains(b)||b.disabled)return;const[a,x]=b.dataset.ship.split(':');A[a]?.(x)};
return{id:'ship',name:'Корабль в порту',lvl:LVL,sec:'play',on(){},
 tick(){if(api.lvl<LVL)return;const s=sync();if(K.seen(root)&&sign(s,ready(s))!=sig)render()},
 st(){if(api.lvl<LVL)return'';const s=sync(),c=on(s);return s.m>=NEED?'Пять марок: забери жетон':s.t?`${name(s.n)} через ${left(wait(s))}`:c==6?'Можно поднимать якорь':`На борту ящиков: ${c} из 6`},
 // Точка гаснет, если игрок уже видел готовые ящики и решил подождать
 dot(){return api.lvl>=LVL&&sync().m>=NEED},
 can(){if(api.lvl<LVL)return false;const s=sync(),m=ready(s);seen&=m;return s.m>=NEED||!s.t&&(!!s.u||s.d==ALL||s.k.some((k,i)=>m>>i&1&&!(seen>>i&1)&&!K.also(parse(k))))},
 mount(el){if(!el._pt){el._pt=1;el.classList.add('pt');el.innerHTML=SKEL;el.addEventListener('click',click);cls=anim='';look=0;fresh=sel=-1}root=el;render()},
 leave(){clearTimeout(timer);anim=cls='';look=0;fresh=sel=-1;root=null}}};

// ---------- срочные просьбы ----------
const RUSH=api=>{
let root=null;const K=kit(api,()=>root),{T}=K,LVL=16,TIME=20*MIN,DAYS=3;
// Кто просит: ключ портрета, имя, три просьбы с ответами, строка, если не дождался
const ASK=[
['efim','Ефим',[['Чайка унесла обновку прямо с верёвки. До вечернего огня надо успеть.','Чайка завидует. Маяк тебе сегодня подмигнёт дважды.'],['Сестра едет в гости, её паром уже видно. Выручай!','Вот это скорость. Паром ещё даже не причалил.'],['Обещал подарок, а вспомнил только сейчас. Память как туман: то есть, то нет.','Подарок вручён вовремя. Теперь бы вспомнить, по какому поводу.']],'Ефим ушёл зажигать маяк. Он совсем не в обиде.'],
['zhanna','Жанна',[['В кофейне скоро праздник, а нарядного на прилавке ничего!','Теперь прилавок нарядный, и гости тоже. С меня пирог.'],['Гостья пролила какао на самое любимое. Бегу к тебе мысленно, ногами не могу: пироги.','Гостья сияет, какао забыто. И пироги не подгорели!'],['Я поспорила с булочником, что ты успеешь. На кону рецепт ватрушек.','Рецепт ватрушек наш! Первая партия твоя.']],'Жанна вернулась к пирогам. Просила передать: ничего страшного.'],
['ruta','Рута',[['В порту проверка, а для описи не хватает одной вещи. Нужно в срок.','Принято, печать стоит. Ровно, как всегда.'],['Коллега уходит в отпуск. Подарок положен по правилам, правила писала я.','Подарок вручён. В графе «радость» стоит галочка.'],['Прошу выдать срочно. Причину указать стесняюсь: просто очень хочется.','Получено. Причина признана уважительной.']],'Рута закрыла журнал и пошла пить чай. Без замечаний.'],
['lev','Лев',[['Скоро выхожу играть на площадь, а в футляре одна канифоль.','Концерт удался! Последнюю мелодию я посвятил твоей скорости.'],['Скрипке сегодня сто лет. Она всё помнит и ждёт подарка.','Скрипка растрогалась. Не фальшивила ни разу.'],['Обещал сюрприз бабушке из первого ряда. Пока он только у меня в голове.','Бабушка хлопала громче всех. Сюрприз удался.']],'Лев ушёл на репетицию. Насвистывает, значит, всё хорошо.'],
['olha','Ольха',[['На этот раз срочно мне самой. Сумка полная, а подарить нечего.','Успела! Письмо без подарка было бы просто бумагой.'],['Посылка промокла, надо собрать новую. Дождь я уже отругала.','Посылка собрана заново, даже лучше прежней. Дождь извинился.'],['Обещала доставить вчера. Сделаем вид, что вчера ещё идёт?','Доставлено вчера. Ну, почти. Никто не заметил.']],'Ольха убежала разносить письма. Передаёт привет.'],
['cat','Пуговица',[['Сидит у двери и смотрит. Потом на полку. Потом опять на тебя.','Унесла добычу под диван. Мурлычет оттуда.'],['Мяу. Мяу. Очень срочное мяу.','Мур. Это самая высокая оценка.'],['Принесла в зубах монетку. Остальное обещает после.','Расплатилась честно. Монетку, правда, утащила обратно.']],'Пуговица передумала и уснула в корзине. Так тоже бывает.']];
// Серия: сколько просьб выполнить и что за это
const SER=[[3,{g:['tea2']}],[7,{c:60,g:['cut']}],[15,{g:['chest'],k:1}]],END=15,EN=3;
// ---------- состояние ----------
// d день, c сколько просьб пришло за день, o заказы до следующей; q вещь, w кто, v какая просьба, t когда взялись (0: ещё нет)
// s выполнено в этом круге, g взятые награды битами, z пройдено кругов; x чем кончилась прошлая: 1 отдали, 2 время вышло, 3 отпустили; u просьбу ещё не видели
const norm=o=>{const t=T.obj(o)||{},q=parse(t.q),r={d:T.num(t.d),c:T.num(t.c,0,0,DAYS),o:T.num(t.o,0,0,9),q:q&&q.length==1?t.q:'',w:T.num(t.w,0,0,5),v:T.num(t.v,0,0,2),t:T.num(t.t,0,0,9e13),s:T.num(t.s,0,0,END),g:T.num(t.g,0,0,7),z:T.num(t.z,0,0,9999),x:T.num(t.x,0,0,3),u:t.u?1:0};
 if(!r.q)r.t=r.u=0;SER.forEach(([n],i)=>{if(r.s<n)r.g&=~(1<<i)});return r};
let last;const Z=()=>{const s=api.S;if(!last||s.ru!==last)last=s.ru=norm(s.ru);return last};
const lap=s=>{if(s.s>=END&&s.g==7){s.s=s.g=0;s.z=Math.min(9999,s.z+1)}};
const sync=()=>{const s=Z(),n=Date.now(),d=T.D();let c=0;
 if(d>s.d){s.d=d;s.c=s.q?1:0;s.o=0;c=1}else if(d<s.d){s.d=d;c=1}
 if(s.q&&!K.can(s.q,1)){const q=code(api.want(1,0));if(q!=s.q){s.q=q;if(!q){s.t=s.u=0;s.c=Math.max(0,s.c-1)}c=1}}
 // Часы ушли назад: даём полные двадцать минут снова
 if(s.t>n){s.t=n;c=1}if(s.q&&s.t&&n-s.t>=TIME){s.q='';s.t=s.u=0;s.x=2;c=1}
 if(s.s>=END&&s.g==7){lap(s);c=1}
 if(c)api.save();return s};
const gap=s=>s.c?2:1,togo=s=>Math.max(1,gap(s)-s.o),rest=s=>Math.max(0,TIME-(Date.now()-s.t)),item=s=>parse(s.q),has=s=>!!s.q&&api.have(item(s))[0],due=s=>SER.map(([n],i)=>s.s>=n&&!(s.g>>i&1)?i:-1).filter(i=>i>=0);
const mmss=ms=>{const s=Math.ceil(ms/1e3);return`${s/60|0}:${String(s%60).padStart(2,'0')}`},zak=n=>`${n} ${api.plural(n,'заказ','заказа','заказов')}`;
const bring=()=>{const s=sync();if(s.q||s.c>=DAYS||++s.o<gap(s))return;const q=code(api.want(1,s.c?1:0));if(!q)return;const W=[0,1,2,3,4,5].filter(i=>i!=s.w&&!api.away?.(ASK[i][0])),w=W[Math.random()*W.length|0];
 Object.assign(s,{q,w,v:Math.random()*3|0,t:0,x:0,u:1,o:0,c:s.c+1});api.save();setTimeout(()=>{if(!T.busy()&&api.S.ru?.u&&!K.seen(root))api.toast(`Срочная просьба: ${ASK[s.w][1]}. Загляни в Город к «Курьеру»`)},2700)};
// ---------- вид ----------
const R=46,LEN=2*Math.PI*R;let sig='',told='',run=0,timer=0;
const SKEL=`<div class="pt-r"><div class="pt-pn"></div></div><div class="pt-l"><div class="pt-sc pt-rs"><div class="pt-bk"></div><div class="pt-me"></div><div class="pt-fc"><svg viewBox="0 0 108 108" aria-hidden="true"><circle cx="54" cy="54" r="${R}" fill="#fff7e2"/><circle class="pt-r0" cx="54" cy="54" r="${R}"/><circle class="pt-r1" cx="54" cy="54" r="${R}" transform="rotate(-90 54 54)" stroke-dasharray="${LEN.toFixed(1)}"/></svg><span class="p"></span></div><b class="pt-tm" role="timer"></b></div><div class="pt-hd"></div></div><div class="pt-w"><h3 class="pt-h"></h3><div class="pt-se"></div><div class="pt-ft"><p>В день до трёх просьб, они приходят после заказов. Время идёт, только если нажать «Берусь». Не вышло, ничего страшного: серия не сгорает.</p></div></div>`;
const say=(p,t)=>p[0]=='cat'?t:`«${t}»`;
const panel=s=>{const p=ASK[s.w];
 if(!s.q){const a=s.x==1?p:null,b=s.c>=DAYS?'На сегодня срочные просьбы кончились. Завтра будут новые.':`Новая просьба придёт, когда сдашь ещё ${zak(togo(s))}.`;
  return`<div class="pt-say">${a?`<p><b>${a[1]}:</b> ${say(a,a[2][s.v][1])}</p>`:s.x==2?`<p>${p[3]}</p>`:s.x==3?`<p>${p[1]} не в обиде: справится без спешки.</p>`:`<p><b>Ольха:</b> «Пока все спокойны. Даже подозрительно.»</p>`}<small>${b}</small></div>${s.c>=DAYS?'':'<div class="pt-bs"><button class="btn alt" data-rush="table">К столу</button></div>'}`}
 const q=item(s),n=price(q),ok=has(s);
 return`<div class="pt-say"><p>${say(p,p[2][s.v][0])}</p></div>${K.rows(q)}${s.t||ok?K.note(q):''}<div class="pt-pay">${T.rIcons({c:2*n,e:EN})}<span>Порт дал бы ${n}, а здесь платят вдвое: ${api.coins(2*n)}</span></div><div class="pt-bs">${!s.t?'<button class="btn" data-rush="yes">Берусь!</button><button class="btn alt" data-rush="no">Отпустить</button>':ok?'<button class="btn" data-rush="give">Отнести</button>':'<button class="btn" data-rush="table">К столу</button>'}</div>${s.t?'':'<p class="pt-c">После «Берусь» будет 20 минут. До этого думай сколько хочешь.</p>'}`};
const clock=s=>{const on=!!s.t&&!!s.q,k=on?rest(s)/TIME:0,r=root.querySelector('.pt-r1'),b=root.querySelector('.pt-tm');r.style.strokeDashoffset=(LEN*(1-(on?k:s.q?1:0))).toFixed(1);b.hidden=!on;if(on){const t=mmss(rest(s));if(b.textContent!=t){b.textContent=t;b.setAttribute('aria-label',`Осталось ${left(rest(s))}`)}}};
const paint=()=>{const s=sync(),$=q=>root.querySelector(q),put=api.put,p=ASK[s.w],who=s.q||s.x==1?p:ASK[4];if(s.u&&K.seen(root)){s.u=0;api.save()}
 put($('.pt-bk'),api.back('quay'));put($('.pt-me'),api.doll(T.mine()));put($('.pt-fc .p'),api.face(who[0],s.x==1&&!s.q||s.t&&has(s)?'happy':'calm','face'));
 put($('.pt-hd'),`<div><h3>${s.q?p[1]:s.x==1?'Доставлено!':'Пока тихо'}</h3><p>${s.q?s.t?has(s)?'Вещь готова, можно нести':'Ждёт у окошка':'Срочная просьба':s.x==1?'Быстро и аккуратно':s.c>=DAYS?'Можно отдохнуть':'Ольха дежурит у почты'}</p></div><span class="pt-n pt-dy" role="img" aria-label="Просьбы за день: ${s.c} из ${DAYS}">${[0,1,2].map(i=>`<i class="${i<s.c-(s.q?1:0)?'on':i<s.c?'now':''}"></i>`).join('')}<small>за день</small></span>`);
 put($('.pt-pn'),panel(s));
 put($('.pt-h'),`Серия доставок: ${s.s} <small>из ${END}${s.z?`, пройдено кругов: ${s.z}`:''}</small>`);
 put($('.pt-se'),`<span class="bar"><i style="width:${100*s.s/END}%"></i></span><div class="pt-mi">${SER.map(([n,r],i)=>{const got=s.g>>i&1,ok=s.s>=n&&!got;return`<div class="${got?'got':ok?'ok':''}"><b>${n}</b>${T.rIcons(r)}<small>${T.rText(r)}</small>${ok?`<button class="btn" data-rush="ser:${i}">Забрать</button>`:`<em>${got?'Получено':`ещё ${n-s.s}`}</em>`}</div>`}).join('')}</div>`);
 clock(s);sig=sign(s)};
const sign=s=>[s.q,s.t?1:0,s.c,s.o,s.s,s.g,s.x,has(s)].join('|');
const render=()=>{if(root?.isConnected&&!run)K.keep(root,'rush',paint,'.pt-pn .btn, .pt-se .btn')};
// ---------- действия ----------
// Какуся вприпрыжку бежит к соседу, потом экран обновляется
const dash=(q,me,fc)=>{if(T.calm()||!me?.animate||!K.rect(fc))return false;const a=K.rect(me),b=K.rect(fc),d=Math.max(20,b.left-a.left-a.width+20);run=1;const N=6,fr=[];for(let i=0;i<=2*N;i++)fr.push({transform:`translate(${(d*i/(2*N)).toFixed(1)}px,${i%2?-13:0}px) rotate(${i%2?3:-2}deg)`});
 me.animate(fr,{duration:900,easing:'linear',fill:'forwards'});for(let i=0;i<N;i++)setTimeout(()=>run&&api.beep(300+i*40,.05),i*150);
 clearTimeout(timer);timer=setTimeout(()=>{if(!root)return;K.fly(api.item(...q[0]),K.rect(me),K.rect(fc),380,30);timer=setTimeout(()=>{run=0;if(!root)return;me.getAnimations?.().forEach(x=>x.cancel());K.burst(K.rect(fc),12);render();const p=root.querySelector('.pt-fc');p.classList.remove('hop');void p.offsetWidth;p.classList.add('hop')},400)},880);return true};
const A={
 yes:()=>{const s=sync();if(!s.q||s.t||K.gate())return;s.t=Date.now();api.save();api.chord([523,659]);api.toast(has(s)?'Вещь уже есть, осталось отнести':'Двадцать минут пошли');render()},
 no:()=>{const s=sync();if(!s.q||s.t||K.gate())return;s.q='';s.t=s.u=0;s.x=3;api.save();api.beep(380);render()},
 give:()=>{const s=sync(),q=s.q&&item(s);if(!q||!s.t||K.gate())return;if(!has(s)){K.no('Этой вещи пока нет на столе');render();return}
  const was={...s},me=root.querySelector('.pt-me'),fc=root.querySelector('.pt-fc'),x=xpOf(q);let more=[];
  // Круг пройден, а награды не взяты: выдаём их вместе с этой доставкой
  if(s.s>=END){more=due(s).map(i=>SER[i][1]);s.g=7;lap(s)}
  s.q='';s.t=0;s.x=1;s.s++;if(!api.take(q)){Object.assign(s,was);render();return}
  const t=T.pay(T.sum([{c:2*price(q),e:EN,x},...more]));dash(q,me,fc);T.got(t);render()},
 ser:i=>{i=+i;const s=sync();if(!due(s).includes(i)||K.gate())return;s.g|=1<<i;const r=K.rect(root.querySelectorAll('.pt-mi>div')[i]);lap(s);T.got(T.pay(SER[i][1]));K.burst(r,12);render()},
 table:()=>{if(K.gate())return;api.beep(420,.08);api.go?.('vb')}};
const click=e=>{const b=e.target.closest?.('[data-rush]');if(!b||!root?.contains(b)||b.disabled||run)return;const[a,x]=b.dataset.rush.split(':');A[a]?.(x)};
return{id:'rush',name:'Курьер',lvl:LVL,sec:'play',
 on(ev){if(ev=='give'&&api.lvl>=LVL)bring()},
 tick(){if(api.lvl<LVL)return;const s=sync();if(K.seen(root)){if(run)return;if(sign(s)!=sig)render();else clock(s)}
  // Вещь для просьбы появилась на столе: подсказать один раз
  else if(s.t&&told!=s.t&&has(s)&&!T.busy()){told=s.t;api.toast(`${ASK[s.w][1]} ждёт, и вещь уже есть. Загляни в Город`)}},
 st(){if(api.lvl<LVL)return'';const s=sync();return due(s).length?'Награда за серию ждёт':s.q?s.t?has(s)?`Можно нести, ещё ${left(rest(s))}`:`Осталось ${left(rest(s))}`:`Срочная просьба: ${ASK[s.w][1]}`:s.c>=DAYS?'Завтра будут новые просьбы':`Новая просьба: через ${zak(togo(s))}`},
 dot(){return api.lvl>=LVL&&due(sync()).length>0},
 near(){if(api.lvl<LVL)return'';const s=sync();return s.q&&s.t&&has(s)?'Курьер: вещи собраны, можно отдать':''},
 can(){if(api.lvl<LVL)return false;const s=sync();return due(s).length>0||!!s.q&&(s.t?has(s):!!s.u)},
 mount(el){if(!el._pt){el._pt=1;el.classList.add('pt');el.innerHTML=SKEL;el.addEventListener('click',click);run=0}root=el;render()},
 leave(){clearTimeout(timer);run=0;root=null}}};
return{SHIP,RUSH}})();
