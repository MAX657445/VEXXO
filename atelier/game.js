// Движок игры. Графика: art-*.js, тексты: plot1-3.js, extras.js, обучение: tutor.js
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const W=7,H=8,N=W*H,SH=5,KEY='atelier-lighthouse-1';
const CH=[PLOT1,PLOT2,PLOT3].map((p,i)=>({...p,th:['theme','theme2','theme3'][i],inter:p.inter||{}}));
const val_=x=>typeof x=='function'?x(S.ch):x;
// Основные и новые герои и места
const CAST={...WHO,...WHO2},face=(w,m='calm',c='bust')=>(WHO2[w]?portrait2:portrait)(w,m,c);
const BOND=[['lev','lev']];const SUITOR=Object.keys(WHO2)[0];BOND.push([SUITOR,'rival'],['cass','cass'],['ruta','ruta']);
const THEME={sea:'море',fire:'огонь',snow:'снег',forest:'лес'};
$('#defs').innerHTML=`${DEFS_ITEMS+DEFS_PEOPLE+DEFS_PEOPLE2+DEFS_WEAR+DEFS_SCENES+DEFS_SCENES2}`.replace(/<\/?defs>/g,'');
$('#defs').innerHTML=`<defs>${$('#defs').innerHTML}</defs>`;

let S,sel=-1,held=-1,tab='vb',sold=null,undoM=null,trying=null,dlgQ=null,idle;
// ---------- состояние ----------
const it=(c,l)=>({c,l}),cov=o=>({...o,k:1});
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
// Случайный номер игрока: по нему сервер узнаёт этот браузер
const uid=()=>{const a=crypto.getRandomValues(new Uint8Array(16));a[6]=a[6]&15|64;a[8]=a[8]&63|128;const h=[...a].map(x=>x.toString(16).padStart(2,'0')).join('');return[h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-')};
const code=id=>id.slice(0,6).toUpperCase(),esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const fresh=()=>{const b=Array(N+SH).fill(null),R=[['f',1],['j',1],['f',2],['j',2],['f',1],['j',1],['f',1]];
 for(let i=0;i<14;i++)b[i]=cov(it(...R[(i*3)%7]));
 b[0]=cov(it('j',3));b[6]=cov(it('f',3));b[14]=cov(it('f',2));b[20]=cov(it('j',2));
 b[24]={g:'f'};b[38]={g:'j'};b[30]=it('f',1);b[31]=it('f',1);b[32]=it('j',1);
 return upgrade({v:2,b,e:80,t:Date.now(),coins:20,done:0,next:0,ords:[],own:['work','none','plain'],wear:{dress:'work',hat:'none',neck:'none',shoe:'plain'},sc:0,ch:{},gift:[],snd:1,plot:3,cap:0,shows:[0,0,0],tut:0})};
// Старые сохранения: стол, монеты, наряды и мастерская остаются, а новая история начинается с первой сцены
const upgrade=s=>{if(s.v==1){s.v=2;while(s.b.length<N+SH)s.b.push(null)}
 if(s.plot!=3){if(s.sc||s.cap)s.note=1;s.plot=3;s.cap=s.sc=s.done=s.next=0;s.ords=[];s.ch={};s.shows=[0,0,0];s.clues=[];delete s.show}
 s.wear.hair??='curls';s.room??=[];s.xp??=0;s.lvl??=1;s.seen??={};s.mus??=1;s.day??=null;s.gl??={};s.clues??=[];s.tut??=99;s.net??={id:uid()};
 for(const o of s.b)if(o?.c&&!o.k)s.seen[o.c]=Math.max(s.seen[o.c]||0,o.l);return s};
const valid=s=>s&&(s.v==1&&s.b?.length==N||s.v==2&&s.b?.length==N+SH);
let stale=0;const save=()=>{if(stale)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}self.claude?.hot?.snapshot?.(()=>({S}))};
// Секунд на 1 энергию и начальный запас: обычные значения и то, что задано в админ-панели
const BASE={sec:20,cap:80},esec=()=>S.adm?.sec||S.srv?.sec||BASE.sec,emax=()=>(S.adm?.cap||S.srv?.cap||BASE.cap)+5*S.room.length,xpNeed=()=>30+20*S.lvl;
const isIt=o=>o&&o.c&&!o.k,same=(a,b)=>isIt(a)&&isIt(b)&&a.c==b.c&&a.l==b.l&&a.l<ITEMS[a.c].length;
const val=o=>Math.max(1,2**(o.l-2)|0);
const rnd=n=>Math.random()*n|0;
// ---------- звук ----------
let ac,mt,step=0;const calm=matchMedia('(prefers-reduced-motion:reduce)');
const note=(f,d,v,ty,at=0)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.05)};
const wake=()=>{try{ac??=new AudioContext();if(ac.state=='suspended')ac.resume();return true}catch{return false}};
const beep=(f,d=.12,ty='sine')=>{if(S.snd&&wake())note(f,d,.11,ty)};
const chord=a=>{if(S.snd&&wake())a.forEach((f,i)=>note(f,.32,.1,'triangle',i*.09))};
const BARS=[[146.8,220,261.6,329.6],[116.5,174.6,220,293.7],[130.8,196,246.9,293.7],[110,164.8,220,277.2]],MEL=[587.3,659.3,698.5,784,880,1046.5];
const play=()=>{if(!S?.mus||!ac||ac.state!='running'||document.hidden)return;const b=BARS[(step>>3)%4],k=step%8;if(k==0)note(b[0]/2,3.2,.05,'sine');note(b[[0,2,1,3,2,1,3,2][k]],1.1,.022,'triangle');if(k%2==0&&Math.random()<.35)note(MEL[rnd(6)],1.6,.016,'sine');step++};
const music=()=>{clearInterval(mt);if(S.mus)mt=setInterval(play,430)};
document.addEventListener('pointerdown',()=>{if(S&&(S.mus||S.snd))wake()},{passive:true});
// ---------- мелочи интерфейса ----------
const put=(e,h)=>{if(e&&e._h!==h){e._h=h;e.innerHTML=h}};
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2100)};
const plural=(n,a,b,c)=>n%10==1&&n%100!=11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c;
const coins=n=>`${n} ${plural(n,'монета','монеты','монет')}`;
const starRow=n=>`<span class="stars" role="img" aria-label="${n} из 3 звёзд">${[1,2,3].map(i=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4l9 18 19 3-14 14 3 20-17-9-17 9 3-20L4 25l19-3z" fill="${i<=n?'#ffb62e':'#d3dedb'}"/><path d="M32 4l-9 18-19 3 28 10z" fill="#fff" opacity="${i<=n?.35:0}"/></svg>`).join('')}</span>`;
const tick=()=>{const n=Date.now(),m=emax();if(S.e>=m||S.t>n){S.t=n;return}const k=Math.floor((n-S.t)/1e3/esec());if(k>0){S.e=Math.min(m,S.e+k);S.t+=k*esec()*1e3;save()}};
const hud=()=>{tick();const m=emax(),w=esec()-Math.floor((Date.now()-S.t)/1e3)%esec();
 put($('#en'),ICON.e+`<span>${S.e}</span>`+(S.e<m?`<small>+1 через ${w} с</small>`:''));$('#en').setAttribute('aria-label',`Энергия ${S.e} из ${m}`);
 put($('#co'),ICON.c+`<span>${S.coins}</span>`);$('#co').setAttribute('aria-label','Монеты '+S.coins);
 put($('#lv'),ICON.x+`<span>${S.lvl}</span><u style="width:${Math.min(100,100*S.xp/xpNeed())}%"></u>`);$('#lv').setAttribute('aria-label','Уровень '+S.lvl)};
// Награды могут поднять энергию выше запаса (до двойного), чтобы ничего не сгорало
const addE=n=>{S.e=Math.max(S.e,Math.min(2*emax(),S.e+n))};
const refill=()=>{addE(Math.max(emax()-S.e,15));S.t=Date.now()};
const cost=o=>o.need.reduce((a,[,l])=>a+2**(l-1),0)/1.2,bonus=o=>Math.max(5,Math.round(cost(o)*.2));
// Шансы инструмента на вещь уровня 1, 2, 3 и цена следующего улучшения
const ODDS=[[80,20,0],[50,35,15],[30,40,30]],UPC=[150,400],gl=g=>S.gl[g]||0;
// ---------- опыт, дела дня ----------
const xp=n=>{S.xp+=n;while(S.xp>=xpNeed()){S.xp-=xpNeed();S.lvl++;addE(10);S.coins+=15;S.gift.push('box');chord([523,659,784,1047]);setTimeout(()=>toast(`Уровень ${S.lvl}! +10 энергии, +15 монет и посылка`),50)}};
const daily=()=>{if(S.day?.d==today())return;let r=0;for(const t of S.day?.t||[])if(!t.got&&t.n>=DAILY[t.i][1])r+=DAILY[t.i][3];if(r){S.coins+=r;setTimeout(()=>toast('Награда за вчерашние дела: '+coins(r)),600)}const a=[...DAILY.keys()],p=[];while(p.length<3&&a.length){const i=a.splice(rnd(a.length),1)[0];if(!p.some(j=>DAILY[j][0]==DAILY[i][0]))p.push(i)}S.day={d:today(),t:p.map(i=>({i,n:0,got:0}))}};
const act=(ty,n=1)=>{daily();for(const t of S.day.t)if(DAILY[t.i][0]==ty&&!t.got){const was=t.n;t.n=Math.min(DAILY[t.i][1],t.n+n);if(was<t.n&&t.n==DAILY[t.i][1])setTimeout(()=>toast('Дело дня выполнено! Забери награду.'),900)}};
const dayUI=()=>{daily();plain(`<h2>Дела дня</h2><p>Новый список появится завтра. Пропустить день не страшно.</p>${S.day.t.map((t,i)=>{const[,m,x,c]=DAILY[t.i];return`<div class="row"><span>${x}<span class="bar"><i style="width:${100*t.n/m}%"></i></span></span>${t.got?`<span class="ic">${ICON.check}</span>`:`<button class="btn" data-a="${i+1}" ${t.n<m?'disabled':''}>${t.n<m?`${t.n} из ${m}`:'+'+coins(c)}</button>`}</div>`}).join('')}<button class="btn alt mid" data-a="0">Закрыть</button>`);
 dlgQ=i=>{if(!i){close();return}const t=S.day.t[i-1];if(!t.got&&t.n>=DAILY[t.i][1]){t.got=1;S.coins+=DAILY[t.i][3];xp(10);chord([659,784,988]);done()}dayUI()}};
// ---------- заказы ----------
const C0=()=>CH[S.cap];
const pick=o=>{const u=[];for(const[c,l]of o.need){const i=S.b.findIndex((x,i)=>isIt(x)&&x.c==c&&x.l==l&&!u.includes(i));if(i<0)return null;u.push(i)}return u};
const has=(c,l)=>S.b.some(x=>isIt(x)&&x.c==c&&x.l==l);
const fill=()=>{while(S.ords.length<3){const C=C0();if(C){if(S.next>=C.ord.length)break;const[w,need,coins,say]=C.ord[S.next];S.ords.push({w,need,coins,say})}
 else{const k=1+rnd(2),need=[],[w,say]=LATE[rnd(LATE.length)];const cs=[...'fjhsl'];for(let i=0;i<k;i++)need.push([cs.splice(rnd(cs.length),1)[0],3+rnd(3)]);S.ords.push({w,need,coins:20+Math.round(2.4*need.reduce((a,[,l])=>a+2**(l-1),0)),say})}S.next++}};
const orders=()=>put($('#orders'),S.ords.map((o,i)=>{const rd=pick(o);return`<button class="ord${rd?' rdy':''}" data-o="${i}" aria-label="${CAST[o.w].n}: ${o.need.map(([c,l])=>ITEMS[c][l-1][0]).join(', ')}. ${coins(o.coins)}${rd?'. Готово, отдать':''}"><span class="p">${face(o.w,rd?'happy':'calm','face')}</span><span class="need">${o.need.map(([c,l])=>`<span class="${has(c,l)?'ok':''}">${item(c,l)}</span>`).join('')}</span><b>${rd?'Отдать':ICON.c+o.coins}</b></button>`}).join('')||`<button class="ord rdy" data-show="${S.cap}" style="grid-column:1/-1"><span class="p">${face('taya','happy','face')}</span><span>Все заказы готовы. Пора на показ!</span><b>Начать показ</b></button>`);
const orderUI=i=>{const o=S.ords[i];plain(`<div style="display:flex;gap:12px;align-items:center;margin-bottom:10px"><span class="p" style="width:84px;height:84px;flex:none">${face(o.w,'calm','face')}</span><h2>${CAST[o.w].n}</h2></div><p>${o.say}</p>${o.need.map(([c,l])=>`<div class="row">${item(c,l)}<span>${ITEMS[c][l-1][0]}<br>${has(c,l)?'Уже есть':`Нужен уровень ${l}. Источник: ${GEN[c][0].toLowerCase()}`}</span></div>`).join('')}<p style="margin:12px 0 0;font-size:15px">Награда: ${coins(o.coins)} и ${bonus(o)} энергии.</p><button class="btn mid" data-a="0">Понятно</button>`);dlgQ=close};
const give=i=>{const o=S.ords[i],u=pick(o);if(!u){orderUI(i);return}
 u.forEach(j=>S.b[j]=null);S.coins+=o.coins;addE(bonus(o));S.done++;S.ords.splice(i,1);sel=-1;sold=undoM=null;chord([523,659,784]);toast(`+${coins(o.coins)}, +${bonus(o)} энергии`);act('give');xp(5+o.need.reduce((a,[,l])=>a+l,0));ev('give');fill();done();story()};
// ---------- стол ----------
const bd=$('#board');
bd.innerHTML='<button class="c"></button>'.repeat(N)+`<span class="tag" role="img" aria-label="Полка">${ICON.shelf}</span>`+'<button class="c sh"></button>'.repeat(SH)+`<span class="tag" id="bin" role="img" aria-label="Продать: перетащи сюда">${ICON.c}</span>`;
const cells=$$('#board .c');
const boxArt=()=>`<svg viewBox="-4 -4 72 72">${ICON.gift.replace('<svg','<svg width="64" height="64"')}</svg>`;
const label=(o,i)=>(i>=N?'Полка: ':'')+(!o?'пусто':o.k?'под чехлом':o.g=='box'?`посылка, осталось вещей: ${o.n}`:o.g?GEN[o.g][0]:`${ITEMS[o.c][o.l-1][0]}, уровень ${o.l}`);
const cell=i=>{const e=cells[i],o=S.b[i],k=!o?'':o.k?'cover':o.g?'g'+o.g:o.c+o.l;if(e.dataset.k!==k){e.innerHTML=!o?'':o.k?COVER:o.g=='box'?boxArt():o.g?gen(o.g):item(o.c,o.l);e.dataset.k=k}
 const lb=label(o,i);if(e._l!==lb){e._l=lb;e.setAttribute('aria-label',lb)}
 const cn='c'+(i>=N?' sh':'')+(i==sel?' sel':'')+(i==held?' held':'')+(isIt(o)&&S.ords.some(q=>q.need.some(([c,l])=>c==o.c&&l==o.l))?' want':'');if(e.className!==cn)e.className=cn};
const pop=i=>{const e=cells[i];e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')};
const sparks=i=>{if(calm.matches)return;const r=cells[i].getBoundingClientRect();for(let k=0;k<8;k++){const s=document.createElement('i'),a=k*.785;s.className='sp';s.style.cssText=`left:${r.left+r.width/2-4}px;top:${r.top+r.height/2-4}px;--x:${Math.cos(a)*r.width*.8}px;--y:${Math.sin(a)*r.width*.8}px`;if(k%2)s.style.background='#ff7161';document.body.append(s);setTimeout(()=>s.remove(),520)}};
const info=()=>{const o=S.b[sel];let h;
 if(undoM&&isIt(o))h=`<p>Эту вещь ждали в заказе<small>Если соединил случайно, можно вернуть как было.</small></p><button class="btn alt" id="split">Разъединить</button>`;
 else if(isIt(o)){const n=ITEMS[o.c][o.l];h=`<p>${ITEMS[o.c][o.l-1][0]}, уровень ${o.l}<small>${n?`Две такие дают: ${n[0].toLowerCase()}`:'Высший уровень'}</small></p><button class="btn alt" id="cat">Цепочка</button><button class="btn alt" id="sell" aria-label="Продать за ${coins(val(o))}">Продать: ${val(o)}</button>`}
 else if(sold)h=`<p>Продано: ${ITEMS[sold.o.c][sold.o.l-1][0].toLowerCase()}</p><button class="btn alt" id="undo">Вернуть</button>`;
 else if(o?.g=='box')h=`<p>Посылка<small>Нажимай: внутри ещё ${o.n} ${plural(o.n,'вещь','вещи','вещей')}, энергия не тратится.</small></p>`;
 else if(o?.g){const n=gl(o.g),q=ODDS[n],u=ODDS[n+1],f=a=>a.map((v,i)=>v?`ур. ${i+1}: ${v}%`:'').filter(Boolean).join(', ');h=`<p>${GEN[o.g][0]}<small>${f(q)}${u?`<br>После улучшения: ${f(u)}`:''}</small></p>${u?`<button class="btn alt" id="up" ${S.coins<UPC[n]?'disabled':''} aria-label="Улучшить за ${coins(UPC[n])}">Улучшить: ${UPC[n]}</button>`:''}`}
 else if(o?.k)h='<p>Под чехлом что-то есть<small>Соедини две вещи на соседней клетке, и чехол спадёт.</small></p>';
 else h=S.lvl==1?'<p>Соединяй одинаковые вещи<small>Новые: нажми машинку. Готовое отдай наверху.</small></p>':`<p><small style="font-size:14px">${HINTS[(S.done+S.lvl)%HINTS.length]}</small></p>`;
 put($('#info'),h)};
const gifts=()=>{while(S.gift.length){const i=near(24);if(i==null)return;const g=S.gift.shift();S.b[i]=g=='box'?{g,n:4}:{g};if(g!='box')setTimeout(()=>toast('Новый инструмент: '+GEN[g][0].toLowerCase()),50)}};
const near=i=>{const x=i%W,y=i/W|0;let b=null,d=99;for(let j=0;j<N;j++)if(!S.b[j]){const q=Math.hypot(j%W-x,(j/W|0)-y);if(q<d){d=q;b=j}}return b};
const nudge=()=>{clearTimeout(idle);idle=setTimeout(()=>{if(tab!='vb'||!$('#dlg').hidden||dr)return;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(same(S.b[i],S.b[j])){for(const k of[i,j])cells[k].classList.add('hint');return}},7000)};
const saw=o=>S.seen[o.c]=Math.max(S.seen[o.c]||0,o.l);
const spawn=i=>{tick();const G=S.b[i],box=G.g=='box',j=near(i);
 if(!box&&S.e<1){toast(`Энергия кончилась. Следующая через ${esec()-Math.floor((Date.now()-S.t)/1e3)%esec()} с. Заказы дают её сразу.`);beep(150);return}
 if(j==null){toast('Стол занят. Соедини, продай или убери вещи на полку.');beep(150);return}
 let o;if(box){const u='fjhsl'.split('').filter(c=>S.b.some(x=>x?.g==c));o=it(u[rnd(u.length)],2+rnd(2));if(!--G.n)S.b[i]=null}
 else{if(S.e>=emax())S.t=Date.now();S.e--;act('spend');const q=ODDS[gl(G.g)],v=Math.random()*100;o=it(G.g,v<q[0]?1:v<q[0]+q[1]?2:3)}
 S.b[j]=o;saw(o);sold=undoM=null;beep(420,.08);if(!box)ev('spawn');done();pop(j)};
const move=(a,b)=>{if(a==b)return;const A=S.b[a],B=S.b[b];if(!A||A.k||B?.k){beep(150);return}
 if((b>=N&&A.g)||(a>=N&&B?.g)){toast('Инструменты живут на столе, а не на полке.');beep(150);return}
 sold=undoM=null;if(same(A,B)){if(S.ords.some(q=>q.need.some(([c,l])=>c==A.c&&l==A.l))&&S.b.filter(x=>isIt(x)&&x.c==A.c&&x.l==A.l).length==2&&!S.ords.some(q=>q.need.some(([c,l])=>c==A.c&&l>A.l)))undoM={a,b,A,B};S.b[a]=null;const o=S.b[b]=it(A.c,A.l+1);saw(o);sel=b;beep(380+A.l*90,.2,'triangle');
  if(b<N){const x=b%W,y=b/W|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,j=Y*W+X;if(X>=0&&X<W&&Y>=0&&Y<H&&S.b[j]?.k){delete S.b[j].k;saw(S.b[j])}}}
  ev('merge');act('merge');if(o.l>=4)act('make4');xp(o.l);done();pop(b);sparks(b)}
 else{S.b[a]=B;S.b[b]=A;sel=b;done()}};
const sell=i=>{const o=S.b[i];if(!isIt(o)){toast('Это не продаётся.');return}undoM=null;sold={i,o};S.coins+=val(o);S.b[i]=null;sel=-1;beep(300);act('sell');done()};
const done=()=>{if(TT())skipTo();gifts();save();draw();nudge()};
const catUI=()=>{const o=S.b[sel];plain(`<h2>Что из чего получается</h2>${Object.keys(ITEMS).filter(c=>S.seen[c]).sort((a,b)=>(b==o?.c)-(a==o?.c)).map(c=>`<p style="margin:10px 0 0">${GEN[c][0]}</p><div class="cat">${ITEMS[c].map((x,i)=>`<span title="${i<S.seen[c]?x[0]:'Ещё не открыто'}">${i<S.seen[c]?item(c,i+1):'?'}</span>`).join('')}</div>`).join('')}<button class="btn mid" data-a="0">Закрыть</button>`);dlgQ=close};
// ---------- диалоги ----------
const show_=(h,cls)=>{const d=$('#dlg');d.className=cls;put($('#box'),h);$('#box')._h=null;d.hidden=false;$('#app').inert=true;$('#tut').hidden=true;$('#box').scrollTop=0;d.style.setProperty('--bh',(innerHeight-$('#box').getBoundingClientRect().top-14)+'px');($('#box .btn:not(:disabled)'))?.focus({preventScroll:true})};
const plain=h=>{$('#toast').classList.remove('on');show_(h,'plain')};
const close=()=>{$('#dlg').hidden=true;$('#app').inert=false;dlgQ=null;tutor()};
const back=b=>b=='room'?room(S.room):SCENES2[b]||scene(b);
const stage=(bg,who)=>put($('#stage'),back(bg)+who);
let bg='quay';
const card=(w,t,b,m='calm')=>{stage(bg,`<div class="who">${face(w,m,'bust')}</div>`);show_(`<h2>${CAST[w].n}</h2><p>${t}</p>${b}`,'has')};
const run=(l,end,i=0,on)=>{const f=()=>{if(i>=l.length){close();end();return}on?.(i);const[w,t,m]=l[i++];card(w,t,'<button class="btn mid" data-a="0">Дальше</button>',m);dlgQ=f};f()};
const ask=(t,q,end)=>{card('taya',t,q.map((o,i)=>`<button class="btn alt" data-a="${i}">${o[0]}</button>`).join(''),'calm');const t0=Date.now();dlgQ=i=>{if(Date.now()-t0<600)return;const[,k,v,w,r,m]=q[i];S.ch[k]=typeof v=='string'?v:(S.ch[k]||0)+v;run([[w,r,m||'happy']],end)}};
const gain=x=>{if(x.gift&&!S.b.some(o=>o?.g==x.gift)&&!S.gift.includes(x.gift))S.gift.push(x.gift);
 if(x.own&&!S.own.includes(x.own)){S.own.push(x.own);setTimeout(()=>toast('Подарок! Загляни в гардероб.'),2300)}
 if(x.clue&&!S.clues.some(c=>c[0]==x.clue[0])){S.clues.push(x.clue);setTimeout(()=>toast('Новая улика: '+x.clue[1]),250)}};
const story=()=>{const C=C0();if(!C||S.sc>=C.sc.length||!$('#dlg').hidden)return;const s=C.sc[S.sc];
 if(S.done<C.at[S.sc]){const m=C.inter[S.done];if(m&&S.im!=S.cap+':'+S.done){const im=S.cap+':'+S.done;bg=C.sc[Math.max(0,S.sc-1)].bg||'quay';run([val_(m)],()=>{S.im=im;save();draw()})}return}
 if(s.show){if(['p'+S.cap,'f'+S.cap].includes(S.pos?.[0]))show(S.cap);else draw();return}bg=s.bg||'quay';const sk=S.cap+':'+S.sc;if(S.was?.[0]==sk)S.ch={...S.was[1]};else{S.was=[sk,{...S.ch}];save()}
 const end=()=>{const i=S.sc++;gain(s);if(S.cap||i){refill();if(!s.clue)toast('Энергия восстановлена')}fill();done()};
 const q=val_(s.q),q2=s.q2,two=()=>q2?ask(q2[0],q2[1],end):end();
 const L=val_(s.l),z=L[L.length-1],from=S.pos?.[0]==sk?Math.min(S.pos[1],L.length-1):0;run(L,()=>q?ask(z[1].length>120?'Что ответит Тая?':z[0]=='taya'?z[1]:`${CAST[z[0]].n.split(',')[0]}: «${z[1].replace(/[«»]/g,'')}»`,q,two):two(),from,i=>{S.pos=[sk,i];save()})};
// ---------- показ ----------
const parts=()=>Object.entries(S.wear).map(([k,v])=>WEAR[k].find(x=>x[0]==v)||WEAR[k][0]);
const score=t=>parts().reduce((a,w)=>a+w[4]*(w[3]&&w[3]==t?2:1),0),stars=t=>{const p=score(t);return p>=14?3:p>=8?2:1};
const verdict=t=>{const a=parts(),hit=a.filter(w=>w[3]==t).length,off=a.filter(w=>w[3]&&w[3]!=t);return[
 ['Тема',hit>=3?`Тему видно с последнего ряда: «${THEME[t]}» от шляпы до каблука.`:hit?`Намёк на тему есть, вещей в тему: ${hit}.`:'Тему пришлось угадывать всем городом.'],
 ['Цельность',off.length?`${off[0][1]} из другой сказки.`:'Ничего лишнего, образ собран.'],
 ['Смелость',S.wear.hat!='none'&&S.wear.neck!='none'?'Шляпа, украшение и ни капли сомнений.':'Хочется ещё одну деталь: шляпу или украшение.']]};
const show=c=>{const C=CH[c],t=S.ch[C.th]||['sea','snow','fire'][c],first=S.cap==c;bg=C.bg;
 const A='p'+c,P='f'+c,at0=k=>first&&S.pos?.[0]==k,mark=(k,n)=>first?i=>{S.pos=[k,i,n];save()}:null;
 const fin=n=>run(first?C.fin(S,n):[['efim',n>2?'Опять три звезды. Ступени маяка уже не вмещают зрителей.':'Хорошо! Но я видел в твоём гардеробе вещи поярче.',n>2?'surprised':'calm']],()=>{
    if(first){gain(C.sc[C.sc.length-1]);S.cap++;S.sc=S.done=S.next=0;S.ords=[];S.coins+=100*n;refill();toast(`Глава пройдена! +${100*n} монет`);fill();done();go(S.cap<CH.length?'vb':'vs');story()}else{done();go('vs')}},at0(P)?S.pos[1]:0,mark(P,n));
 const out=()=>{const n=stars(t);
  run(first?val_(C.sc[C.sc.length-1].l):[['efim','Ещё один выход? Маяк всегда за!','happy']],()=>{bg=C.bg;stage(bg,`<div class="who dl">${doll(S.wear)}</div>`);
   show_(`${starRow(n)}${verdict(t).map(([a,b])=>`<div class="row"><span><b>${a}.</b> ${b}</span></div>`).join('')}<p style="text-align:center;margin:10px 0 0">Очки образа: ${score(t)}.${n<3?' Для трёх звёзд нужно 14.':''}</p><button class="btn mid" data-a="0">Дальше</button>`,'has');chord([392,523,659,784,1047]);
   dlgQ=()=>{S.shows[c]=Math.max(S.shows[c],n);fin(n)}},at0(A)?S.pos[1]:0,mark(A))};
 // Закрыли посреди показа: продолжаем с той же реплики
 if(at0(P)){fin(S.pos[2]);return}
 if(at0(A)){out();return}
 card('taya',`Тема показа: ${THEME[t]}. Сейчас образ тянет на ${stars(t)} из 3 звёзд. Вещи в тему дают двойные очки.`,'<button class="btn" data-a="0">Выйти к зрителям</button><button class="btn alt" data-a="1">Сначала в гардероб</button>');
 dlgQ=i=>{if(i==1){close();go('vw');return}out()}};
// ---------- вкладки ----------
const curTheme=()=>{const C=C0();return C&&S.ch[C.th]};
const readyShow=()=>{const C=C0();return C&&S.sc==C.sc.length-1};
const tabs=()=>{const cheap=ROOM.find(r=>!S.room.includes(r[0]));for(const b of $$('#tabs button')){const v=b.dataset.v;b.setAttribute('aria-selected',v==tab);b.classList.toggle('dot',v=='vr'?!!cheap&&S.coins>=cheap[2]&&tab!='vr':v=='vw'?!!readyShow()&&stars(curTheme())<3&&tab!='vw':v=='vs'?!!readyShow()&&S.done>=C0().at[S.sc]&&tab!='vs':false)}
 $('#day').classList.toggle('dot',!!S.day?.t.some(t=>!t.got&&t.n>=DAILY[t.i][1]))};
const looks=()=>{const d=doll(trying?{...S.wear,[trying.k]:trying.x}:S.wear);for(const e of $$('#app .dl'))put(e,d);put($('#side .rm'),room(S.room))};
const roomUI=()=>{const n=S.room.length;put($('#vr'),`<div class="pic">${room(S.room)}<div class="dl">${doll(S.wear)}</div></div><div class="ls"><h2>Мастерская Агаты</h2><p>${n<ROOM.length?`Восстановлено: ${n} из ${ROOM.length}. Каждая вещь прибавляет 5 к запасу энергии.`:`Всё восстановлено! Запас энергии: ${emax()}.`}</p>${ROOM.map(([id,t,p,d])=>{const on=S.room.includes(id);return`<button class="w${on?' on':S.coins<p?' no':''}" data-r="${id}" ${on?'aria-disabled="true"':''}><span>${t}<small>${d}</small></span><em>${on?'Готово':coins(p)}</em></button>`}).join('')}</div>`)};
const id=(k,x)=>['none','work','plain','curls'].includes(x)?x:k+x;
const shop=()=>{const t=curTheme();put($('#shop'),`<h2>Гардероб Таи</h2><p>${t?`Тема показа: ${THEME[t]}. Очки образа: ${score(t)}, для трёх звёзд нужно 14.`:C0()?'Тему показа Тая выберет ближе к празднику. Первое нажатие примеряет, второе покупает.':'История пройдена, наряжайся в своё удовольствие.'}</p>`+Object.keys(SLOTS).map(k=>`<h3>${SLOTS[k]}</h3>`+[...WEAR[k]].sort((a,b)=>t?(b[3]==t)-(a[3]==t):0).map(([x,n,c,th,p])=>{const own=!c||S.own.includes(id(k,x)),on=S.wear[k]==x,tr=trying?.k==k&&trying.x==x;return`<button class="w${on||tr?' on':''}${!own&&S.coins<c?' no':''}" data-k="${k}" data-x="${x}"><span>${n}<small>${th?`Тема: ${THEME[th]}, очки: ${p}`:p?'Очки: '+p:'Без очков'}</small></span><em>${tr?(S.coins<c?'Не хватает: '+(c-S.coins):'Купить: '+c):on?'Надето':own?'Надеть':coins(c)}</em></button>`}).join('')).join(''))};
const hearts=n=>`<span class="hr" role="img" aria-label="${n} из 5">${[1,2,3,4,5].map(i=>`<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C2 14 1 9 1 6.500a5.500 5.500 0 0 1 11-1.500 5.500 5.500 0 0 1 11 1.500C23 9 22 14 12 21z" fill="${i<=n?'#e8505b':'#cfdedb'}"/></svg>`).join('')}</span>`;
const met=w=>CH.some((C,c)=>C.sc.some((s,i)=>(c<S.cap||c==S.cap&&i<S.sc)&&(s.w==w||(Array.isArray(s.l)?s.l:val_(s.l)).some(l=>l[0]==w))));
const extra=()=>{const m=BOND.filter(([w])=>met(w));return(m.length?`<h2>Отношения</h2><div class="bd">${m.map(([w,k])=>`<div><span class="p">${face(w,'calm','face')}</span>${CAST[w].n.split(',')[0]}${hearts(Math.max(0,Math.min(5,S.ch[k]||0)))}</div>`).join('')}</div>`:'')+(S.clues.length?`<h2>Доска улик</h2><div class="cl">${S.clues.map(([,n,t])=>`<div><b>${n}</b>${t}</div>`).join('')}</div>`:'')};
const chapters=()=>put($('#vs>div'),extra()+CH.map((C,c)=>{const past=S.cap>c,cur=S.cap==c;return`<h2>${C.title}</h2>`+(S.cap<c?'<p>Откроется после показа в предыдущей главе.</p>':C.sc.map((s,i)=>{const seen=past||i<S.sc,n=C.at[i]-S.done;return`<div class="st${seen?'':' off'}"><span class="p">${face(s.w,'calm','face')}</span><div><h3>${seen||i==S.sc?s.h:'Впереди'}</h3><p>${seen?s.sum:n>0?`Осталось заказов до сцены: ${n}`:i>S.sc?'Сначала предыдущая сцена':'Можно начинать'}</p>${past&&s.show?starRow(S.shows[c]):''}${seen?`<button class="lk" data-re="${c}:${i}">Перечитать</button>`:''}</div></div>`}).join('')+(past||cur&&readyShow()&&S.done>=C.at[S.sc]?`<button class="btn" data-show="${c}" style="margin-top:12px;width:100%">${past?'Повторить показ':'Начать показ'}</button>`:''))}).join(''));
const draw=()=>{for(let i=0;i<N+SH;i++)cell(i);orders();info();hud();tabs();looks();if(tab=='vr')roomUI();if(tab=='vw')shop();if(tab=='vs')chapters();tutor()};
const go=v=>{tab=v;trying=null;enter(v);for(const x of['vb','vr','vw','vs','va'])$('#'+x).hidden=x!=v;draw();if(v=='va')openAdmin();if(v=='vb')fit()};
const fit=()=>{const b=$('#bw');if(!b.clientWidth)return;const c=Math.floor(Math.min((b.clientWidth-22)/W,Math.max((b.clientHeight-38)/(H+1),28),78));bd.style.setProperty('--c',c+'px');if(S)tutor()};
const setUI=()=>{plain(`<h2>Настройки</h2><button class="btn alt" data-a="5">Как играть</button><button class="btn alt" data-a="1" aria-pressed="${!!S.snd}">Звуки: ${S.snd?'включены':'выключены'}</button><button class="btn alt" data-a="2" aria-pressed="${!!S.mus}">Музыка: ${S.mus?'включена':'выключена'}</button><button class="btn alt" data-a="3">Что из чего получается</button><button class="btn alt" data-a="7">Имя: ${esc(S.net.name||'не указано')}</button><button class="btn alt" data-a="4">Начать историю заново</button><p style="margin:14px 0 0;font-size:15px">Игра сохраняется сама после каждого действия. Закрывай когда угодно: продолжишь с того же места в этом же браузере.</p><button class="btn mid" data-a="0">Вернуться в игру</button>`);
 dlgQ=i=>{if(i==1)S.snd=S.snd?0:1;if(i==2){S.mus=S.mus?0:1;if(S.mus)wake();music()}if(i==1||i==2){save();beep(520);setUI();$(`#box [data-a="${i}"]`).focus()}else if(i==3)catUI();else if(i==5)helpUI();else if(i==7)nameUI();else if(i==4){plain('<h2>Начать заново?</h2><p>Стол, наряды, мастерская и монеты обнулятся.</p><button class="btn" data-a="1">Начать заново</button><button class="btn alt" data-a="0">Продолжить игру</button>');$('#box [data-a="0"]').focus();const t0=Date.now();dlgQ=j=>{if(j&&Date.now()-t0<800)return;close();if(j){replay=0;const{adm,srv,net}=S;S=fresh();S.net=net;if(adm)S.adm=adm;if(srv)S.srv=srv;daily();sel=held=-1;sold=null;fill();go('vb');save();music();story()}}}else close()}};
// ---------- обучение ----------
// S.tut номер шага, 99 значит пройдено; replay: повтор из настроек, без ожидания сцен и без подарков
let replay=0,hk='',sk1='';
const TT=()=>TUTOR[S.tut],cheap=()=>ROOM.filter(r=>!S.room.includes(r[0])).sort((a,b)=>a[2]-b[2])[0];
const pair=(c,m=99)=>{for(let i=0;i<N+SH;i++)for(let j=i+1;j<N+SH;j++)if(same(S.b[i],S.b[j])&&(!c||S.b[i].c==c&&S.b[i].l<m))return[i,j]};
const tool=c=>S.b.findIndex(o=>o?.g&&o.g!='box'&&(!c||o.g==c));
const skipTo=()=>{while(TT()&&(TT().once&&(replay||S.done)||TT().id=='cover'&&!S.b.some(o=>o?.k)))S.tut++;if(S.tut>=TUTOR.length&&S.tut!=99){S.tut=99;if(!replay){S.gift.push('box');setTimeout(()=>toast('Обучение пройдено! На столе посылка в подарок'),50)}replay=0}};
const step1=()=>{S.tut++;skipTo();done()};
const ev=k=>{if(TT()?.k==k&&(TT().v==tab||k=='home')&&ready()){S.tut++;skipTo()}};
const skip=()=>{S.tut=99;replay=0;toast('Обучение есть в настройках: «Как играть»');done()};
const ready=()=>replay||S.cap>0||S.sc>=(TT()?.gate||1);
// Первую вещь в мастерской Тая точно может купить: недостающие монеты лежат в вазе Агаты
const enter=v=>{if(!S||!TT()||!ready())return;if(v=='vb')ev('home');if(v=='vr'&&TT()?.id=='room'&&!replay&&!S.tg&&cheap()&&S.coins<cheap()[2]){S.coins=cheap()[2];S.tg=1}save()};
// Что показать на шаге: t подсвеченные элементы, x текст, ok нужна ли кнопка, d жест от первой цели ко второй, h показывать руку
const view=()=>{const T=TT(),g=q=>$(q);if(tab!=T.v)return{t:[g(`#tabs [data-v=${T.v}]`)],x:(T.id=='home'&&replay?'А теперь вернёмся к столу.':T.go)||'Обучение продолжится у стола. Нажми «Стол».',h:1};
 const need=S.ords[0],P=pair();
 switch(T.id){
 case'order':return{t:[g('.ord')],ok:1,x:!replay&&!S.done?'Сверху ждут заказчики. Первый Ефим, ему нужен отрез ткани. Сейчас сделаем!':'Сверху ждут заказчики. Нажми карточку, и увидишь, что нужно и какая будет награда.'};
 case'merge':return P?{t:P.map(i=>cells[i]),d:1,x:'Вот две одинаковые вещи. Перетащи одну на другую!'}:{t:[bd],ok:1,x:'Две одинаковые вещи соединяются в одну, на уровень выше. Перетащи вещь на такую же, когда появится пара.'};
 case'spawn':{const i=tool(replay?0:'f');return S.e<1||near(24)==null?{t:[cells[i]],ok:1,x:'Инструмент достаёт новую вещь за 1 энергию. Для неё нужна свободная клетка.'}:{t:[cells[i]],h:1,x:replay?'Нажми инструмент. Он достанет новую вещь за 1 энергию.':'Получилась вещь получше! Теперь нажми машинку: она достаёт новые вещи за 1 энергию.'}}
 case'give':{const o=S.ords.findIndex(q=>pick(q));if(o>=0)return{t:[g(`[data-o="${o}"]`)],h:1,x:'Готово! Нажми «Отдать» и забери награду.'};const[c,l]=need.need[0],q=pair(c,l),any=pair();
  if(!q&&near(24)==null)return any?{t:any.map(i=>cells[i]),d:1,x:'Стол полон. Соедини эту пару, и место освободится.'}:{t:[g('#bin')],x:'Стол полон. Перетащи лишнюю вещь на монету, чтобы продать.'};
  if(!q&&S.e<1)return{t:[g('#en')],x:'Энергия кончилась, но она копится сама. Подожди немного или загляни позже.'};
  return q?{t:q.map(i=>cells[i]),d:1,x:'Есть пара. Соединяй!'}:{t:[cells[tool(c)]],h:1,x:`Нужен ${ITEMS[c][l-1][0].toLowerCase()}. Нажимай машинку, пока не появится пара.`}}
 case'cover':{const i=S.b.map((o,i)=>o?.k?i:-1).filter(i=>i>=0);return{t:i.map(i=>cells[i]),ok:1,x:'Под чехлами спрятаны вещи. Соедини пару на соседней клетке, и чехол спадёт.'}}
 case'shelf':return{t:[g('#board .tag'),...cells.slice(N),g('#bin')],u:1,ok:1,x:'Это полка: убирай сюда то, что пригодится позже. А лишнее перетащи на монету справа, чтобы продать.'};
 case'energy':return{t:[g('#en')],ok:1,x:`Это энергия. Пока её меньше ${emax()}, она копится сама, даже когда игра закрыта. А заказы дают её сразу.`};
 case'room':{const r=cheap();return r&&S.coins>=r[2]&&!replay?{t:[g(`[data-r=${r[0]}]`)],h:1,x:(S.tg?'В вазе нашлось немного монет. ':'')+'Нажми и почини первую вещь! Каждая прибавит 5 к запасу энергии.'}:{t:[g('#vr .pic')],ok:1,x:'Здесь за монеты оживает мастерская. Каждая вещь прибавляет 5 к запасу энергии.'}}
 case'wear':return{t:[$$('#shop .w[data-k=dress]').find(e=>!S.own.includes(id('dress',e.dataset.x)))||g('#shop .w[data-k=dress]')],ok:1,x:'Первое нажатие примеряет, второе покупает. На показе вещи в тему дают двойные очки.'};
 case'story':return{t:[g('#vs .bd')||g('#vs .st')],ok:1,x:'Тут сердечки героев, улики и сцены. Любую пройденную сцену можно перечитать.'};
 case'day':return{t:[g('#day')],ok:1,x:'Здесь дела дня: за них дают монеты. Вот и всё, ателье твоё!'}}};
const HAND='<svg viewBox="0 0 48 58" aria-hidden="true"><path d="M16 31V9a5.500 5.500 0 0 1 11 0v14l11 3c5 1 7 4 6 9l-2 11c-1 5-4 8-9 8h-9c-4 0-7-2-9-5L5 38c-2-4 3-8 6-5z" fill="#fff" stroke="#07333b" stroke-width="3" stroke-linejoin="round"/><path d="M27 24v8M35 27v6" stroke="#07333b" stroke-width="2.400" stroke-linecap="round"/></svg>';
const tutor=scr=>{const e=$('#tut');if(!TT()||!ready()||!$('#dlg').hidden||tab=='va'){e.hidden=true;return}
 const V=view(),T=TT(),el=V.t.filter(Boolean);if(!el.length){e.hidden=true;return}e.hidden=false;
 const key=S.tut+tab;if(sk1!=key){sk1=key;if(!scr&&tab!='vb'&&tab==T.v&&T.id!='room'||T.id=='room'&&tab=='vr')el[0].scrollIntoView({block:'center'})}
 let R=el.map(x=>{const r=x.getBoundingClientRect();return{x:r.left-4,y:r.top-4,w:r.width+8,h:r.height+8}});
 if(V.u){const x=Math.min(...R.map(r=>r.x)),y=Math.min(...R.map(r=>r.y));R=[{x,y,w:Math.max(...R.map(r=>r.x+r.w))-x,h:Math.max(...R.map(r=>r.y+r.h))-y}]}
 const X=innerWidth,Y=innerHeight,hole=r=>`M${r.x+10} ${r.y}h${r.w-20}q10 0 10 10v${r.h-20}q0 10-10 10h${20-r.w}q-10 0-10-10v${20-r.h}q0-10 10-10z`;
 put($('#tut .sh'),`<path d="M0 0H${X}V${Y}H0z${R.map(hole).join('')}" fill="#07333b" fill-opacity=".6" fill-rule="evenodd"/><path d="${R.map(hole).join('')}" fill="none" stroke="#ffd25e" stroke-width="3"/>`);
 const L=TUTOR.filter(t=>!(t.once&&replay)),c=$('#coach');
 put(c,`<span class="p">${face('taya','happy','face')}</span><div><p>${V.x}</p><small>Шаг ${L.indexOf(T)+1} из ${L.length}</small></div><div class="bs"><button class="lk" data-t="skip">Пропустить</button>${V.ok?`<button class="btn" data-t="ok">${S.tut==TUTOR.length-1?'Начать':'Понятно'}</button>`:''}</div>`);
 // Место карточки: там, где она не закрывает подсвеченное и меньше всего мешает столу
 const bx=q=>{const r=$(q).getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height}},M=bx('#main'),B=bx('#board'),N1=bx('#tabs'),U=bx('#hud'),o1=bx('#orders'),O={x:o1.x,y:U.y,w:o1.w,h:o1.y+o1.h-U.y},land=N1.w<M.w-5,cw=Math.min(430,(land?N1.w:M.w)-12);c.style.width=cw+'px';const ch=c.offsetHeight;
 const ov=(x,y,r)=>Math.max(0,Math.min(x+cw,r.x+r.w)-Math.max(x,r.x))*Math.max(0,Math.min(y+ch,r.y+r.h)-Math.max(y,r.y));
 const mx=(land?N1.x+N1.w/2:M.x+M.w/2)-cw/2,ca=[[mx,Y-ch-6],[mx,N1.y-ch-(V.h&&tab!=T.v?46:6)],[mx,O.y+O.h+6],[mx,6],[mx,(Y-ch)/2]];if(M.x>cw)ca.push([M.x-cw-16,Y-ch-40,9e3]);
 let best,bs=1/0;for(const[x,y,far=0]of ca){const q=far+(y<0||y+ch>Y?1e6:0)+(V.h&&tab!=T.v?[...R,{x:R[0].x,y:R[0].y-38,w:R[0].w,h:38}]:R).reduce((a,r)=>a+ov(x,y,r)*50,0)+(tab=='vb'?ov(x,y,B)*4:0)+ov(x,y,N1)*.3+ov(x,y,O)*.6;if(q<bs){bs=q;best=[x,y]}}
 c.style.transform=`translate(${best[0]|0}px,${best[1]|0}px)`;e.classList.toggle('up',best[1]<64);
 // Рука: тянет первую вещь ко второй или постукивает по цели
 const h=$('#hand'),on=V.d||V.h,fl=R[0].y+R[0].h/2+56>Y,mid=r=>[r.x+r.w/2-22,r.y+r.h/2-(fl?52:4)],hk1=on?JSON.stringify([V.d,R.slice(0,2)]):'';h.hidden=!on;h.classList.toggle('fl',fl);
 if(hk!=hk1){hk=hk1;h.getAnimations?.().forEach(a=>a.cancel());if(on){const a=mid(R[0]),b=V.d?mid(R[1]):[a[0],a[1]+(fl?-9:9)],t=q=>`translate(${q[0]}px,${q[1]}px)`;h.style.transform=t(a);if(!calm.matches)h.animate(V.d?[{transform:t(a),opacity:0},{transform:t(a),opacity:1,offset:.2},{transform:t(b),opacity:1,offset:.75},{transform:t(b),opacity:0}]:[{transform:t(a)},{transform:t(b)},{transform:t(a)}],{duration:V.d?1700:900,iterations:1/0,easing:'ease-in-out'})}}};
const helpUI=()=>{const pic={item:()=>item('f',2),gen:()=>gen('f'),order:()=>`<span class="p">${face('efim','happy','face')}</span>`,cover:()=>COVER,shelf:()=>ICON.shelf,energy:()=>ICON.e,coin:()=>ICON.c,lvl:()=>ICON.x,star:()=>'<svg viewBox="0 0 64 64"><path d="M32 4l9 18 19 3-14 14 3 20-17-9-17 9 3-20L4 25l19-3z" fill="#ffb62e"/></svg>',heart:()=>'<svg viewBox="-3 -4 30 30"><path d="M12 21C2 14 1 9 1 6.500a5.500 5.500 0 0 1 11-1.500 5.500 5.500 0 0 1 11 1.500C23 9 22 14 12 21z" fill="#e8505b"/></svg>'};
 plain(`<h2>Как играть</h2><button class="btn mid" data-a="1" style="margin-bottom:10px">Пройти обучение</button>${HELP.map(([k,a,b])=>`<div class="row"><span class="ic">${pic[k]()}</span><span><b>${a}.</b> ${b}</span></div>`).join('')}<button class="btn alt mid" data-a="0">Закрыть</button>`);$('#box').scrollTop=0;
 dlgQ=i=>{close();if(i){replay=S.rp=replay||S.tut==99?1:0;S.tut=0;skipTo();sk1='';go('vb')}}};
// ---------- админ-панель ----------
// Вкладка «Админ» появляется после захода по ссылке с ?admin и прячется после ?admin=0. Чужие игры меняются только после входа с паролем
let admin=0;try{const q=new URLSearchParams(location.search).get('admin');if(q!=null)q=='0'?localStorage.removeItem(KEY+'-admin'):localStorage.setItem(KEY+'-admin',1);admin=+localStorage.getItem(KEY+'-admin')}catch{admin=/[?&]admin(?!=0)/.test(location.search)?1:0}
$('#tabs [data-v=va]').hidden=!admin;
const nameUI=()=>{plain(`<h2>Имя игрока</h2><p>Его увидит только автор игры, вместе с главой, монетами и энергией. Можно оставить пустым.</p><input id="nm" maxlength="24" autocomplete="nickname" aria-label="Имя игрока" value="${esc(S.net.name||'')}"><p style="margin:12px 0 0">Твой код: <b>${code(S.net.id)}</b></p><button class="btn mid" data-a="1">Сохранить</button><button class="btn alt mid" data-a="0">Отмена</button>`);$('#nm').onkeydown=e=>{if(e.key=='Enter')dlgQ(1)};dlgQ=i=>{if(i){S.net.name=$('#nm').value.trim();save();nx=0;sync()}setUI()}};
// Раз в 20 секунд и при возвращении в игру: сообщаем состояние, получаем настройки и изменения от автора
let nx=0,syncing=0;
const lim=(x,a,b)=>Math.max(a,Math.min(b,x));
const setSrv=(sec,cap)=>{if(!sec||!cap||S.srv?.sec==sec&&S.srv?.cap==cap)return;tick();S.srv={sec,cap};S.t=Date.now()};
const take=o=>{const add=o.m=='add',out=[];tick();if(o.coins!=null){S.coins=lim(add?S.coins+o.coins:o.coins,0,999999);if(add&&o.coins>0)out.push('+'+coins(o.coins))}
 if(o.e!=null){S.e=lim(add?S.e+o.e:o.e,0,9999);S.t=Date.now();if(add&&o.e>0)out.push(`+${o.e} энергии`)}if(o.lvl!=null&&o.lvl!=S.lvl){S.lvl=lim(o.lvl,1,99);S.xp=0}
 return out.length?'Подарок от автора игры: '+out.join(', '):'Автор игры изменил твои ресурсы'};
const sync=async()=>{if(!S||stale||document.hidden||syncing||Date.now()<nx)return;syncing=1;nx=Date.now()+2e4;
 try{tick();const r=await NET.rpc('gm_sync',{p_id:S.net.id,p_name:S.net.name||'',p_state:{coins:S.coins,e:S.e,lvl:S.lvl,max:emax(),ch:S.cap,done:S.done,room:S.room.length},p_cursor:S.net.cur??null});
  if(stale||!r)return;setSrv(r.sec,r.cap);S.net.cur??=r.cursor;let m;for(const c of r.cmds||[])if(!(c.id<=S.net.cur)){m=take(c.op);S.net.cur=c.id}
  save();hud();if(m){toast(m);nx=Date.now()+1500;if(tab!='va')draw()}}
 catch(e){nx=Date.now()+(e.missing?6e5:6e4)}finally{syncing=0}};
setInterval(()=>sync(),2000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&nx-Date.now()<2e4)nx=0});
// Панель: общие настройки и игроки через сервер (нужен пароль), внизу настройки только этого браузера
const TK=KEY+'-gm';let tok='',G=null,gErr='',opened='',sure=0,mine='',admQ;try{tok=localStorage.getItem(TK)||''}catch{}
const RES=[['coins','Монеты',0,999999,100],['e','Энергия',0,9999,20],['lvl','Уровень',1,99,1]],SPD=[['sec','Секунд на +1 энергию',1,3600,5],['cap','Запас энергии',10,2000,10]],GIFT=[['coins','Монеты',-999999,999999,100],['e','Энергия',-9999,9999,20]];
const rows=(p,L,v,ph='')=>L.map(([k,n,a,b,d])=>`<div class="row adm"><label for="${p+k}">${n}</label><button class="btn alt" data-d="st:${p+k}:${-d}" aria-label="${n}: меньше на ${d}">−</button><input id="${p+k}" type="number" inputmode="numeric" min="${a}" max="${b}" value="${v[k]??''}" placeholder="${ph}"><button class="btn alt" data-d="st:${p+k}:${d}" aria-label="${n}: больше на ${d}">+</button></div>`).join('');
const num=q=>{const e=$('#'+q),x=Math.round(+e.value);return e.value.trim()===''||!isFinite(x)?null:lim(x,+e.min,+e.max)};
const dur=t=>{t=Math.round(t);const h=t/3600|0,q=t%3600/60|0;return h||q?`${h?h+' ч ':''}${q} мин`:t+' с'};
const ago=t=>t<60?'сейчас в игре':t<3600?`был ${t/60|0} мин назад`:t<86400?`был ${t/3600|0} ч назад`:`был ${t/86400|0} дн. назад`;
const plr=p=>{const s=p.state,o=opened==p.id;return`<div class="pl${o?' on':''}"><button class="ph" data-d="pl:${p.id}" aria-expanded="${o}"><b>${esc(p.name||'Игрок '+code(p.id))}${p.id==S.net.id?' (это ты)':''}</b><small>${code(p.id)}, ${ago(p.ago)}${p.wait?`, ждёт изменений: ${p.wait}`:''}</small><span>${s.ch>2?'История пройдена':'Глава '+((s.ch||0)+1)+', заказов: '+(s.done||0)}. Монеты: ${s.coins??0}. Энергия: ${s.e??0} из ${s.max??0}. Уровень: ${s.lvl??1}${p.sec||p.cap?'. Своя скорость энергии':''}</span></button>${o?`<div>${rows('p-',RES,s)}<p>Своя скорость энергии. Пусто: как у всех.</p>${rows('p-',SPD,p,'как у всех')}<button class="btn" data-d="psave">Сохранить этому игроку</button></div>`:''}</div>`};
const adminUI=()=>{if(document.activeElement?.closest?.('#va'))document.activeElement.blur();tick();const y=$('#va').scrollTop,me={coins:S.coins,e:S.e,lvl:S.lvl,sec:esec(),cap:emax()-5*S.room.length};
 const srv=gErr=='missing'?'<p>Сервер игры ещё не подключён. Выполни файл <b>atelier/server/game.sql</b> в Supabase, задай пароль и открой панель снова.</p>'
  :!tok?`<p>Войди, чтобы менять игру у всех, кто уже играет.</p><input id="gp" type="password" autocomplete="current-password" placeholder="Пароль админки" aria-label="Пароль админки"><button class="btn" data-d="login">Войти</button>${gErr?`<p role="alert"><b>${gErr}</b></p>`:''}`
  :!G?`<p>${gErr||'Загружаю игроков…'}</p>${gErr?'<button class="btn alt" data-d="load">Повторить</button>':''}`
  :`<h3>Энергия у всех игроков</h3>${rows('g-',SPD,G.config)}<p id="g-t"></p><button class="btn" data-d="cfg">Сохранить для всех</button>
   <h3>Подарок всем игрокам</h3>${rows('a-',GIFT,{coins:0,e:0})}<button class="btn" data-d="gift">${sure?`Точно отправить? Игроков: ${G.total}`:'Отправить всем'}</button>
   <h3>Игроки: ${G.total}, сейчас в игре: ${G.online}</h3><button class="btn alt" data-d="load">Обновить список</button>${G.players.map(plr).join('')||'<p>Пока никого нет.</p>'}${G.total>G.players.length?`<p>Показаны последние ${G.players.length}.</p>`:''}<button class="btn alt" data-d="logout">Выйти из панели</button>`;
 $('#va').innerHTML=`<div><h2>Админ-панель</h2>${srv}<h3>Только этот браузер</h3>${rows('ad-',[...RES,...SPD],me)}<p id="ad-t"></p><button class="btn" data-d="own">Сохранить здесь</button><button class="btn alt" data-d="base">Энергия как у всех</button></div>`;$('#va').scrollTop=y;
 const time=()=>{for(const[p,m]of[['g-',0],['ad-',5*S.room.length]]){const t=$('#'+p+'t');if(t){const c=num(p+'cap')??me.cap,q=num(p+'sec')??me.sec;t.textContent=`Полный запас ${c+m} накопится за ${dur((c+m)*q)}. Обычно ${BASE.sec} секунд и ${BASE.cap}.${m?` Мастерская добавляет ${m}.`:''}`}}};time();
 for(const e of $$('#va input'))e.oninput=()=>{time();if(sure){sure=0;$('[data-d=gift]').textContent='Отправить всем'}};
 for(const e of $$('#va input[type=number]'))e.onkeydown=q=>{const a={ad:'own',g:'cfg',p:'psave'}[e.id.split('-')[0]];if(q.key=='Enter'&&a)admQ(a)};
 if($('#gp'))$('#gp').onkeydown=e=>{if(e.key=='Enter')admQ('login')};
 admQ=async d=>{const[a,b,c]=d.split(':');
  if(a=='st'){const e=$('#'+b);e.value=lim((num(b)??me[b.slice(b.indexOf('-')+1)]??0)+ +c,+e.min,+e.max);e.oninput();return}
  if(a=='own'){tick();const g=k=>num('ad-'+k)??me[k];if(g('lvl')!=me.lvl){S.xp=0;S.lvl=g('lvl')}if(g('coins')!=me.coins)S.coins=g('coins');if(g('e')!=me.e)S.e=g('e');const sec=g('sec'),cap=g('cap');if(sec!=me.sec||cap!=me.cap)S.adm={sec,cap};if(!$('#ad-sec').value&&!$('#ad-cap').value||S.adm&&sec==(S.srv?.sec||BASE.sec)&&cap==(S.srv?.cap||BASE.cap))delete S.adm;S.t=Date.now();toast('Сохранено');nx=0;done();adminUI();return}
  if(a=='base'){delete S.adm;S.t=Date.now();toast('Энергия снова как у всех');done();adminUI();return}
  if(a=='pl'){opened=opened==b?'':b;adminUI();return}
  if(a=='gift'&&!sure){if(!num('a-coins')&&!num('a-e')){toast('Впиши, сколько подарить');return}sure=1;$('[data-d=gift]').textContent=`Точно отправить? Игроков: ${G.total}`;return}
  if(busy)return;busy=1;try{await srvQ(a)}catch(e){fail(e)}finally{busy=0}}};
let busy=0;
const fail=e=>{gErr=e.missing?'missing':'Нет связи с сервером. Проверь интернет и попробуй ещё раз.';if(!G||e.missing)adminUI();else toast('Не получилось: нет связи с сервером')};
const dropTok=m=>{tok='';G=null;gErr=m;try{localStorage.removeItem(TK)}catch{}adminUI()};
const chk=r=>{if(r?.error=='forbidden'){dropTok('Вход устарел, войди снова.');throw{quiet:1}}if(r?.error){toast('Сервер не принял изменение');throw{quiet:1}}return r};
const load=async()=>{const r=chk(await NET.rpc('gm_admin_load',{p_token:tok}));G=r;gErr='';if(tab=='va')adminUI()};
const srvQ=async a=>{try{
 if(a=='login'){const r=await NET.rpc('gm_login',{p_pass:$('#gp').value});if(r.error){gErr={wrong:'Пароль не подошёл.',wait:'Слишком много попыток. Подожди 10 минут.',nopass:'Пароль ещё не задан: выполни select gm_set_password(...) в Supabase.'}[r.error]||'Не получилось войти.';adminUI();return}tok=r.token;gErr='';try{localStorage.setItem(TK,tok)}catch{}adminUI();await load()}
 if(a=='load'){await load();toast('Список обновлён')}
 if(a=='logout'){const t=tok;dropTok('');await NET.rpc('gm_logout',{p_token:t})}
 if(a=='cfg'){const c=G.config;chk(await NET.rpc('gm_admin_config',{p_token:tok,p_sec:num('g-sec')??c.sec,p_cap:num('g-cap')??c.cap}));toast('Сохранено для всех');nx=0;await sync();await load()}
 if(a=='gift'){sure=0;const o={m:'add'};for(const k of['coins','e'])if(num('a-'+k))o[k]=num('a-'+k);chk(await NET.rpc('gm_admin_send',{p_token:tok,p_player:null,p_op:o}));toast('Отправлено всем игрокам');await load()}
 if(a=='psave'){const p=G.players.find(x=>x.id==opened),o={m:'set'};for(const[k]of RES){const v=num('p-'+k);if(v!=null&&v!=p.state[k])o[k]=v}const sec=num('p-sec'),cap=num('p-cap'),spd=sec!=p.sec||cap!=p.cap;
  if(Object.keys(o).length<2&&!spd){toast('Ничего не изменено');return}
  if(spd)chk(await NET.rpc('gm_admin_player',{p_token:tok,p_player:p.id,p_sec:sec,p_cap:cap}));if(Object.keys(o).length>1)chk(await NET.rpc('gm_admin_send',{p_token:tok,p_player:p.id,p_op:o}));
  toast(p.ago<60?'Отправлено, дойдёт за полминуты':'Отправлено, дойдёт при следующем входе');await load()}
}catch(e){if(!e.quiet)throw e}};
const openAdmin=()=>{sure=0;if(gErr=='missing')gErr='';adminUI();if(tok&&!busy){busy=1;load().catch(e=>e.quiet||fail(e)).finally(()=>busy=0)}};
// ---------- ввод ----------
let dr=null;
const at=(x,y)=>{const e=document.elementFromPoint(x,y);if(e?.closest?.('#bin'))return-2;const c=e?.closest?.('.c');return c?cells.indexOf(c):-1};
const tap=i=>{const o=S.b[i];if(o?.g){sel=i;spawn(i);return}sel=o?i:-1;sold=undoM=null;draw();nudge()};
const drop=()=>{$('#ghost')?.remove();$('#tut').classList.remove('dg');$('#bin').classList.remove('hot');for(const e of $$('.c.mate'))e.classList.remove('mate');if(dr)cells[dr.i].classList.remove('drag');dr=null};
bd.addEventListener('pointerdown',e=>{if(dr||e.button)return;const i=at(e.clientX,e.clientY);if(i<0)return;dr={i,x:e.clientX,y:e.clientY,p:e.pointerId};bd.setPointerCapture(e.pointerId)});
bd.addEventListener('pointermove',e=>{if(!dr||e.pointerId!=dr.p)return;const o=S.b[dr.i];
 if(!dr.on){if(!o||o.k||Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<7)return;dr.on=1;$('#tut').classList.add('dg');const c=cells[dr.i],g=document.createElement('div');dr.w=c.offsetWidth*1.2;g.id='ghost';g.style.cssText=`width:${dr.w}px;height:${dr.w}px`;g.innerHTML=c.innerHTML;document.body.append(g);c.classList.add('drag');
  S.b.forEach((x,j)=>{if(j!=dr.i&&same(o,x))cells[j].classList.add('mate')})}
 $('#ghost').style.transform=`translate(${e.clientX-dr.w/2}px,${e.clientY-dr.w*.6}px)`;$('#bin').classList.toggle('hot',at(e.clientX,e.clientY)==-2)});
bd.addEventListener('pointerup',e=>{if(!dr||e.pointerId!=dr.p)return;const{i,on}=dr;drop();const j=at(e.clientX,e.clientY);if(!on)tap(i);else if(j==-2)sell(i);else if(j>=0)move(i,j)});
bd.addEventListener('pointercancel',drop);
// Жест на столе целиком наш: иначе после быстрого броска браузер съедает следующее касание
for(const t of['touchstart','touchmove','touchend'])bd.addEventListener(t,e=>e.cancelable&&e.preventDefault(),{passive:false});
bd.addEventListener('contextmenu',e=>e.preventDefault());
bd.addEventListener('keydown',e=>{const i=cells.indexOf(document.activeElement);if(i<0)return;const r=i<N,d={ArrowLeft:i%W||!r?-1:0,ArrowRight:!r||i%W<W-1?1:0,ArrowUp:r?-W:-W+1,ArrowDown:r&&i>=N-W?N+Math.max(0,Math.min(SH-1,i%W-1))-i:W}[e.key];
 if(d!=null){e.preventDefault();cells[i+d]?.focus()}
 else if(e.key=='Enter'||e.key==' '){e.preventDefault();if(held>=0){const a=held;held=-1;if(a!=i)move(a,i);draw()}else if(S.b[i]?.g)tap(i);else if(isIt(S.b[i])){held=sel=i;draw()}else tap(i)}
 else if(e.key=='Escape'){held=-1;draw()}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&$('#dlg').className=='plain'&&!$('#dlg').hidden)dlgQ?dlgQ(0):close()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('c'))return;const D=b.dataset;
 if(D.a!=null){dlgQ?.(+D.a);return}
 if(D.d){admQ?.(D.d);return}
 if(D.t){D.t=='ok'?step1():skip();return}
 if(D.v)go(D.v);
 else if(D.o!=null)give(+D.o);
 else if(D.show!=null)show(+D.show);
 else if(D.re){const[c,i]=D.re.split(':'),s=CH[c].sc[i];bg=s.bg||'quay';run(val_(s.l),()=>go('vs'))}
 else if(b.id=='day')dayUI();else if(b.id=='set')setUI();else if(b.id=='cat')catUI();
 else if(b.id=='sell')sell(sel);
 else if(b.id=='split'){const u=undoM;undoM=null;if(u&&!S.b[u.a]){S.b[u.a]=u.A;S.b[u.b]=u.B;S.xp=Math.max(0,S.xp-u.A.l-1);for(const t of S.day.t){const[y,m]=DAILY[t.i];if((y=='merge'||y=='make4'&&u.A.l>2)&&!t.got&&t.n&&t.n<m)t.n--}beep(300)}done()}
 else if(b.id=='up'){const g=S.b[sel]?.g,n=gl(g);if(!g||S.coins<UPC[n])return;S.coins-=UPC[n];S.gl[g]=n+1;xp(10);chord([440,554,659,880]);toast(`${GEN[g][0]}: уровень ${n+2}`);done();sparks(sel)}
 else if(b.id=='undo'){const i=S.b[sold.i]?near(24):sold.i;if(i!=null&&S.coins>=val(sold.o)){S.coins-=val(sold.o);S.b[i]=sold.o;sold=null;sel=i;done()}else toast('Вернуть уже не получится')}
 else if(D.r){const r=ROOM.find(x=>x[0]==D.r);if(S.room.includes(r[0]))return;if(S.coins<r[2]){toast('Не хватает: '+coins(r[2]-S.coins));beep(150);return}S.coins-=r[2];S.room.push(r[0]);ev('room');addE(5);xp(15);chord([392,494,587,784]);toast(`${r[1]}: готово! Запас энергии ${emax()}`);const y=$('#vr').scrollTop;done();$('#vr').scrollTop=y;$(`[data-r=${r[0]}]`)?.focus({preventScroll:true})}
 else if(D.x){const{k,x}=D,w=WEAR[k].find(y=>y[0]==x);if(w[2]&&!S.own.includes(id(k,x))&&!(trying?.k==k&&trying.x==x)){trying={k,x};beep(520,.08)}else{trying=null;if(w[2]&&!S.own.includes(id(k,x))){if(S.coins<w[2]){toast('Не хватает: '+coins(w[2]-S.coins));beep(150);return}S.coins-=w[2];S.own.push(id(k,x));chord([523,784])}S.wear[k]=x;save()}const y=$('#vw').scrollTop;draw();$('#vw').scrollTop=y;$(`.w[data-k=${k}][data-x=${x}]`)?.focus({preventScroll:true})}});
// ---------- запуск ----------
const start=d=>{S=d?.S;if(!valid(S))try{S=JSON.parse(localStorage.getItem(KEY))}catch{}S=valid(S)?upgrade(S):fresh();replay=S.rp&&S.tut!=99?1:0;daily();fill();save();go('vb');music();if(S.note){delete S.note;save();plain('<h2>Новая история</h2><p>Сюжет переписан: тайна, улики, любовные линии и три главы. Он начнётся с первой сцены. Стол, монеты, наряды и мастерская остались с тобой.</p><button class="btn mid" data-a="0">Начать</button>');dlgQ=()=>{close();story()}}else story();nudge()};
$('#top').insertAdjacentHTML('afterbegin',HEADER);$('#day').innerHTML=ICON.gift;
$('#hand').innerHTML=HAND;
const ro=new ResizeObserver(fit);ro.observe($('#bw'));addEventListener('resize',()=>S&&tutor());for(const x of['vr','vw','vs'])$('#'+x).addEventListener('scroll',()=>S&&tutor(1),{passive:true});
const hot=self.claude?.hot;hot?.ready?hot.ready(start):start(hot?.data);
setInterval(()=>S&&hud(),1000);
// Закрыли или свернули игру: записываем всё. Если играли в другой вкладке, берём прогресс оттуда
addEventListener('pagehide',()=>S&&save());
// Кнопка «Назад» может вернуть замороженную страницу со старым прогрессом: берём свежий
addEventListener('pageshow',e=>{if(e.persisted){stale=1;location.reload()}});
document.addEventListener('visibilitychange',()=>{if(!S)return;if(document.hidden)save();else if(stale)location.reload()});
addEventListener('storage',e=>{if(e.key==KEY&&!document.hasFocus())stale=1});
addEventListener('focus',()=>stale&&location.reload());
if(navigator.userAgentData)navigator.storage?.persist?.().catch(()=>{});
}
