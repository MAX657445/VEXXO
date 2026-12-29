// Движок игры. Графика: art-*.js, тексты: plot1-3.js, part2.js, part3.js, extras.js, обучение: tutor.js
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const W=7,H=8,N=W*H,SH=5,KEY='atelier-lighthouse-1';
// Файлы новых частей могут не загрузиться: игра идёт дальше без них
// MISS: какой файл глав не пришёл. Без второй части третью не подключаем, иначе съедут номера глав
const opt=f=>{try{return f()}catch{}},PT2=opt(()=>PART2)||[],PT3=opt(()=>PART3)||[],PART=PT2.length?[...PT2,...PT3]:[],MISS=!PT2.length?'part2.js':!PT3.length?'part3.js':'',NOPART=!!MISS,POOL2=opt(()=>LATE2)||[],POOL3=opt(()=>LATE3)||[],W3=opt(()=>WHO3)||{},W4=opt(()=>WHO4)||{},S3={...opt(()=>SCENES3),...opt(()=>SCENES4)};
for(const x of[...opt(()=>SIDE2)||[],...opt(()=>SIDE3)||[]])if(!SIDE.some(y=>y.id==x.id))SIDE.push(x);
const CH=[PLOT1,PLOT2,PLOT3,...PART].map((p,i)=>({...p,th:p.th||['theme','theme2','theme3'][i],inter:p.inter||{}}));
const val_=x=>typeof x=='function'?x(S.ch):x;
// Основные и новые герои и места
const CAST={mika:{n:'Мика'},nora:{n:'Мадам Нора'},...WHO,...WHO2,...W3,...W4};
// Нет рисунка: вместо чужого лица силуэт
const shade=c=>`<svg viewBox="${c=='face'?'71 52 184 184':'0 0 320 320'}" class="pp pp-${c}" aria-hidden="true">${c=='face'?'<path d="M40 0H290V270H40Z" fill="#a9dccf"/>':''}<path d="M163 78c34 0 52 25 52 58s-20 62-52 62-52-29-52-62 18-58 52-58zM50 320c4-70 50-104 113-104s109 34 113 104z" fill="#3b6a72"/></svg>`;
// Люди острова ходят в сером, пока не сшили парус: с шестой сцены 16-й главы они в цвете. hue: цвет при чтении другой сцены
let hue=null;const VIVID=/^(planks|raft|gale|sea|haven0?)$/,vivid=w=>+(!!(hue??(S?.cap>15||S?.cap==15&&S.sc>4))&&(w!='frol'||S.ch.frol>1));
globalThis.LIVE&&(LIVE.old=(w,c)=>W4[w]?portrait4(w,'calm',c,0,1):W4[w.slice(0,-1)]?portrait4(w.slice(0,-1),'calm',c,1,1):W3[w]?portrait3(w,'calm',c,1):WHO2[w]?portrait2(w,'calm',c,1):WHO[w]?portrait(w,'calm',c,undefined,1):typeof LEAGUE_ART!='undefined'&&LEAGUE_ART.has(w)?LEAGUE_ART.face(w,'calm',c,1):'');
const face=(w,m='calm',c='bust')=>W4[w]?portrait4(w,m,c,vivid(w)):W3[w]?portrait3(w,m,c):WHO2[w]?portrait2(w,m,c):WHO[w]?portrait(w,m,c):shade(c);
const BOND=[['lev','lev'],['damir','damir']];const SUITOR=Object.keys(WHO2)[0];BOND.push([SUITOR,'rival'],['cass','cass'],['ruta','ruta'],['pros','pros'],['vera','vera',1],['nora','nora',1],['efim','efim',1],['dina','dina',1],['andrey','andr',1],['frol','frol',1]);
const THEME={sea:'море',fire:'огонь',snow:'снег',forest:'лес'};
$('#defs').innerHTML=`${DEFS_ITEMS+DEFS_PEOPLE+DEFS_PEOPLE2+DEFS_WEAR+(opt(()=>DEFS_WEAR2)||'')+(opt(()=>ISLEMORE.DEFS)||'')+DEFS_SCENES+DEFS_SCENES2+(opt(()=>DEFS_PEOPLE3)||'')+(opt(()=>DEFS_SCENES3)||'')+(opt(()=>DEFS_PEOPLE4)||'')+(opt(()=>DEFS_SCENES4)||'')+DEFS_MORE+(typeof DEFS_PARK=='string'?DEFS_PARK:'')+(typeof DEFS_PETS=='string'?DEFS_PETS:'')+(typeof DEFS_EV=='string'?DEFS_EV:'')+(opt(()=>LEAGUE_ART.DEFS)||'')}`.replace(/<\/?defs>/g,'');
$('#defs').innerHTML=`<defs>${$('#defs').innerHTML}</defs>`;

let S;LOOK.from(()=>S?.lk);let sel=-1,held=-1,tab='vb',sold=null,undoM=null,trying=null,dlgQ=null,idle;
// ---------- состояние ----------
// z: золотая кайма. cr зовёт craft.js, без него всё идёт как раньше
let CR=null;const cr=(f,...a)=>{try{return CR?.[f]?.(...a)}catch(e){console.error(e)}};
const it=(c,l,z)=>z?{c,l,z:1}:({c,l}),cov=o=>({...o,k:1});
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
// Случайный номер игрока: по нему сервер узнаёт этот браузер
const uid=()=>{const a=crypto.getRandomValues(new Uint8Array(16));a[6]=a[6]&15|64;a[8]=a[8]&63|128;const h=[...a].map(x=>x.toString(16).padStart(2,'0')).join('');return[h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-')};
const code=id=>id.slice(0,6).toUpperCase(),esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const fresh=()=>{const b=Array(N+SH).fill(null),R=[['f',1],['j',1],['f',2],['j',2],['f',1],['j',1],['f',1]];
 for(let i=0;i<14;i++)b[i]=cov(it(...R[(i*3)%7]));
 b[0]=cov(it('j',3));b[6]=cov(it('f',3));b[14]=cov(it('f',2));b[20]=cov(it('j',2));
 b[24]={g:'f'};b[38]={g:'j'};b[30]=it('f',1);b[31]=it('f',1);b[32]=it('j',1);
 const s=upgrade({v:2,b,e:80,t:Date.now(),coins:20,done:0,next:0,ords:[],own:['work','none','plain'],wear:{dress:'work',hat:'none',neck:'none',shoe:'plain'},sc:0,ch:{},gift:[],snd:1,plot:3,cap:0,shows:[0,0,0],tut:0});s.net.ep='new';return s};
// Чиним стол, подарки и новые поля: прошлая версия игры могла положить на стол то, чего не знает
const okI=(c,l)=>Number.isInteger(l)&&l>0&&l<=((c=='e'?MORE.tea:ITEMS[c])?.length||0),okG=g=>typeof g=='string'&&(!!GEN[g]||/^(box|chest|bush|cut|thr|tea[1-4])$/.test(g));
const mend=s=>{for(const o of s.b)if(o?.z!=null&&(o.z!==1||!o.c||o.k||'u'in o||o.c=='e'))delete o.z;if('gu'in s)s.gu=typeof s.gu=='string'?[...new Set(s.gu.replace(/[^a-zA-Z0-9]/g,''))].join('').slice(0,62):'';const n=(x,d,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,Math.floor(x))):d;
 s.b=s.b.map(o=>!o||typeof o!='object'?null:o.g?!okG(o.g)?null:GEN[o.g]?{g:o.g}:{...thing(o.g),...(o.g=='bush'?{n:n(o.n,5,0,5),at:n(o.at,Date.now(),0,Date.now())}:o.n!=null&&{n:n(o.n,4,1,4)})}:o.t?TOK[o.t]?{t:o.t}:null:okI(o.c,o.l)?('u'in o&&!Number.isFinite(o.u)?it(o.c,o.l):o):null);
 if(!Array.isArray(s.own))s.own=[];s.gift=Array.isArray(s.gift)?s.gift.filter(okG):[];if(s.gk!=null)s.gk=n(s.gk,0,0,9999);if(s.tb&&!Array.isArray(s.tb))delete s.tb;if(![1,2,4].includes(s.pw))s.pw=1;if(!Number.isFinite(s.un))s.un=1;
 const m=s.mk&&typeof s.mk=='object'?s.mk:{};s.mk={};for(const c of[0,1,2,3,4,5,6])if(Array.isArray(m[c])){const k=m[c].slice(0,6).map((v,i)=>n(v,i==2?c*3:0,0,20)).slice(0,6);if(k.length)s.mk[c]=k}
 const g=s.gs;if(g&&!(g.w=='cat'&&Array.isArray(g.need)&&g.need.length&&g.need.every(q=>q&&okI(q[0],q[1]))&&Number.isFinite(g.coins)&&typeof g.say=='string'))s.gs=null;
 // Битые глава, мастерская и заказы: глава не ниже последнего показа, негодный заказ заменит fill()
 if(!Array.isArray(s.room))s.room=[];if(!Number.isInteger(s.cap)||s.cap<0)s.cap=/^\d{1,2}$/.test(s.cap)?+s.cap:(Array.isArray(s.shows)?s.shows:[]).reduce((a,x,i)=>x>0?i+1:a,0);
 s.ords=(Array.isArray(s.ords)?s.ords:[]).filter(o=>o&&Array.isArray(o.need)&&o.need.length&&o.need.every(q=>q&&okI(q[0],q[1])));for(const o of s.ords){if(!Number.isFinite(o.coins))o.coins=25;if(typeof o.say!='string')o.say=''}
 if(!s.seen||typeof s.seen!='object')s.seen={};if(s.st!=null)s.st=n(s.st,0,0,9999);if(s.sd&&!(Array.isArray(s.sd)&&s.sd.length==3&&s.sd.every(Number.isInteger)))delete s.sd;if(s.lr&&!Array.isArray(s.lr))delete s.lr;
 // Главы 1-3: счёт заказов целый и согласован. od: какие заказы главы уже сданы, битами. Нехватку вернёт fill()
 if(s.plot==3)for(const k of['done','next','sc'])s[k]=n(s[k],0,0,99999);{const C=CH[s.cap];if(s.plot==3&&s.cap<3&&C){s.sc=Math.min(s.sc,C.sc.length-1);if(s.done>C.ord.length)s.done=C.at[s.sc]}}if(s.od!=null)s.od=n(s.od,0,0,2**30-1);
 for(const[k,v]of[['coins',0],['e',80],['xp',0],['lvl',1]])s[k]=n(s[k],v,k=='lvl'?1:0,k=='coins'?1e9:99999);for(const k in s.gl)if(!GEN[k]||!ODDS[s.gl[k]])delete s.gl[k];const lk=LOOK.fix(s.lk);if(lk)s.lk=lk;else delete s.lk};
// Улики: в сохранении только id, тексты берём из глав. Незнакомую старую улику оставляем целиком
const CLUE={};for(const x of[...CH.flatMap(C=>C.sc),...SIDE])if(x.clue)CLUE[x.clue[0]]=x.clue;
const cid=c=>Array.isArray(c)?c[0]:c;
// Старые сохранения: стол, монеты, наряды и мастерская остаются, а новая история начинается с первой сцены
const upgrade=s=>{if(s.v==1){s.v=2;while(s.b.length<N+SH)s.b.push(null)}
 if(s.plot!=3){if(s.sc||s.cap)s.note=1;s.plot=3;s.cap=s.sc=s.done=s.next=0;s.ords=[];s.ch={};s.shows=[0,0,0];s.clues=[];delete s.show}
 if(!s.wear||typeof s.wear!='object')s.wear={dress:'work',hat:'none',neck:'none',shoe:'plain'};s.wear.hair??='curls';s.room??=[];s.xp??=0;s.lvl??=1;s.seen??={};s.mus??=1;s.day??=null;s.gl??={};s.clues??=[];s.tut??=99;s.net??={id:uid()};s.side??={};s.evp??={};s.mk??={};s.pw??=1;s.gs??=null;s.un??=1;delete s.adm;s.clues=(Array.isArray(s.clues)?s.clues:[]).filter(c=>typeof c=='string'||Array.isArray(c)).map(c=>Array.isArray(c)&&CLUE[c[0]]?c[0]:c);mend(s);if(s.mk4&&!s.mk[3])s.mk[3]=s.mk4.slice(0,6);if(s.mk[3])s.mk4=[...s.mk[3]];opt(()=>ISLEMORE.late(s,CH,SIDE));
 for(const o of s.b)if(o?.c&&!o.k)s.seen[o.c]=Math.max(s.seen[o.c]||0,o.l);return s};
const valid=s=>s&&(s.v==1&&s.b?.length==N||s.v==2&&s.b?.length==N+SH);
let stale=0;const save=()=>{if(stale)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}self.claude?.hot?.snapshot?.(()=>({S}))};
// События с сервера: хранятся отдельно от сохранения, в нём только прогресс S.evp[id]={n,got}
let EVS=[];try{EVS=JSON.parse(localStorage.getItem(KEY+'-ev'))||[]}catch{}
const live=()=>EVS.filter(e=>e.until>Date.now()),EV=k=>EVS.some(e=>e.kind==k&&e.until>Date.now());
const oc=o=>o.coins*(EV('coins2')?2:1);
// Секунд на 1 энергию и начальный запас: обычные значения и то, что автор задал на сервере
// Баланс энергии и монет: см. раздел «Баланс» в dev/README.md
const BASE={sec:20,cap:80},wait=()=>{const w=esec()-Math.floor((Date.now()-S.t)/1e3)%esec();return w<60?w+' с':`${w/60|0}:${String(w%60).padStart(2,'0')}`},esec=()=>Math.ceil((S.srv?.sec||BASE.sec)/(EV('energy2')?2:1)),emax=()=>(S.srv?.cap||BASE.cap)+5*S.room.length,xpNeed=()=>30+20*S.lvl;
// u: пузырь с копией вещи, число значит, когда он лопнет сам
const isIt=o=>o&&o.c&&!o.k&&!o.u,same=(a,b)=>isIt(a)&&isIt(b)&&a.c==b.c&&a.l==b.l&&a.l<ITEMS[a.c].length;
const val=o=>Math.ceil(Math.max(1,2**(o.l-2)|0)*(o.z?1.5:1));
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
// Важные сообщения не затирают друг друга: следующее ждёт, пока прочтут прежнее. Повторы не копятся
let tt,tAt=0;const lt=[],lit=()=>!$('#dlg').hidden&&$('#stage .lit'),toast=(m,ms=2100)=>{const t=$('#toast'),on=t.classList.contains('on');if(lit()||on&&t.textContent!=m&&Date.now()-tAt<1300){if(lt.length<5&&!lt.includes(m))lt.push(m);return}tAt=Date.now();t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),ms)};
const plural=(n,a,b,c)=>n%10==1&&n%100!=11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c;
const nums=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0'),coins=n=>`${nums(n)} ${plural(n,'монета','монеты','монет')}`;
const starRow=n=>`<span class="stars" role="img" aria-label="${n} из 3 звёзд">${[1,2,3].map(i=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4l9 18 19 3-14 14 3 20-17-9-17 9 3-20L4 25l19-3z" fill="${i<=n?'#ffb62e':'#d3dedb'}"/><path d="M32 4l-9 18-19 3 28 10z" fill="#fff" opacity="${i<=n?.35:0}"/></svg>`).join('')}</span>`;
const tick=()=>{const n=Date.now(),m=emax();if(S.e>=m||S.t>n){S.t=n;return}const k=Math.floor((n-S.t)/1e3/esec());if(k>0){S.e=Math.min(m,S.e+k);S.t+=k*esec()*1e3;save()}};
const hud=()=>{tick();const m=emax(),w=wait();
 put($('#en'),ICON.e+`<span>${Math.min(S.e,m)}</span>`+(S.e>m?`<em>+${S.e-m}</em>`:S.e<m?`<small>+1 через ${w}</small>`:'')+`<u style="width:${Math.min(100,100*S.e/m)}%"></u>`);$('#en').setAttribute('aria-label',`Энергия ${S.e}, обычный запас ${m}${S.e>m?`, сверх него ${S.e-m}`:`, следующая через ${w}`}. Подробнее`);
 put($('#co'),ICON.c+`<span>${S.coins<1e6?nums(S.coins):String(Math.floor(S.coins/1e5)/10).replace('.',',')+'\u00a0млн'}</span>`);$('#co').setAttribute('aria-label','Монеты: '+nums(S.coins)+(api.purse?.can()?'. Открыть копилку':''));
 put($('#lv'),ICON.x+`<span>${S.lvl}</span><u style="width:${Math.min(100,100*S.xp/xpNeed())}%"></u>`);$('#lv').setAttribute('aria-label','Уровень '+S.lvl)};
// Окно энергии: обычный запас, бонусная сверх него, предел и восстановление
const enUI=()=>{tick();const m=emax(),x=Math.max(0,S.e-m),full=(m-S.e)*esec()-Math.floor((Date.now()-S.t)/1e3),T=t=>t>=3600?`${t/3600|0} ч ${t%3600/60|0} мин`:t>=60?`${t/60|0} мин ${t%60} с`:t+' с',ln=(a,b)=>`<div class="row wy"><span>${a}</span><b>${b}</b></div>`;
 plain(`<h2>Энергия: ${S.e}</h2><span class="enb" aria-hidden="true"><i style="width:${50*Math.min(1,S.e/m)}%"></i><i class="x" style="width:${Math.min(50,50*x/m)}%"></i></span><p class="enl" aria-hidden="true"><span>0</span><span>${m}</span><span>${2*m}</span></p>${ln('Обычный запас',`${Math.min(S.e,m)} из ${m}`)}${ln('Бонусная, сверх запаса',x)}${ln('Предел вместе с бонусной',2*m)}${ln('Восстановление',S.e<m?`+1 каждые ${T(esec())}`:'запас полон')}${S.e<m?ln('Полный запас через',T(Math.max(1,full))):''}<p>${x?'Бонусная энергия пришла с наград. Она не пропадает: трать её сначала, а потом снова начнёт копиться обычная.':'Обычный запас копится сам, даже когда игра закрыта. Награды могут поднять энергию выше него.'}${S.room.length<ROOM.length?' Каждая вещь в мастерской прибавляет к запасу 5.':''}</p><button class="btn mid" data-a="0">Понятно</button>`);dlgQ=close};
// Награды могут поднять энергию выше запаса (до двойного), чтобы ничего не сгорало
// addE возвращает, сколько прибавилось на самом деле, eT говорит это словами
const addE=n=>{const a=S.e;S.e=Math.max(a,Math.min(2*emax(),a+n));return S.e-a},eT=(got,n=got)=>got>=n?`+${n} ${n==1?'энергия':'энергии'}`:got>0?`+${got} энергии из ${n}: запас полон`:'энергия не вошла: запас полон';
const refill=()=>{addE(Math.max(emax()-S.e,15));S.t=Date.now()};
const cost=o=>o.need.reduce((a,[,l])=>a+2**(l-1),0)/1.2,bonus=o=>Math.max(S.cap?1:4,Math.round(cost(o)*.12));
// Шансы инструмента на вещь уровня 1, 2, 3 и цена следующего улучшения
const ODDS=[[80,20,0],[65,28,7],[50,35,15]],UPC=[300,800],gl=g=>S.gl[g]||0;
// ---------- опыт, дела дня ----------
const xp=n=>{S.xp+=n*(EV('xp2')?2:1);while(S.xp>=xpNeed()){S.xp-=xpNeed();S.lvl++;const ge=addE(10);S.coins+=15;const g=S.lvl%3?'box':S.lvl%2?'cut':'thr';S.gift.push(g);chord([523,659,784,1047]);TWN.on('level');if(S.tut!=99)setTimeout(()=>toast(`Уровень ${S.lvl}! ${eT(ge,10)}, +15 монет и ${THING[g]}`),50);else{lvq??={n:0,e:0,g:[]};lvq.n++;lvq.e+=ge;lvq.g.push(g);setTimeout(lvUI,650)}}};
// Окно нового уровня ждёт, пока стол свободен. Награда уже выдана, окно только показывает её
let lvq=null;const lvUI=()=>{if(!lvq||!S||tab!='vb'||dr||gameOn||$('#prz')||!$('#dlg').hidden)return;const q=lvq,nx=NEWS.filter(n=>n[0]>S.lvl).sort((a,b)=>a[0]-b[0])[0];lvq=null;const cnt={};q.g.forEach(g=>cnt[g]=(cnt[g]||0)+1);
 plain(`<div class="lv"><div class="lv-m">${ICON.x}<b>${S.lvl}</b></div><h2>Новый уровень!</h2><p>Город гордится своей портнихой</p></div><div class="pz"><div>${ICON.e}+${q.e}<small>${q.e<10*q.n?'запас полон':'энергии'}</small></div><div>${ICON.c}+${15*q.n}<small>монет</small></div>${Object.entries(cnt).slice(0,2).map(([g,n])=>`<div>${g=='box'?ICON.gift:MORE.svg(g)}${n>1?'×'+n:'+1'}<small>${THING[g]}</small></div>`).join('')}</div>${nx?`<div class="nxt"><span class="ic">${newsPic(nx[1])}</span><span>На уровне ${nx[0]} откроется <b>${nx[2]}</b></span></div>`:''}<button class="btn mid" data-a="0">Здорово</button>`);chord([392,523,659,784,1047]);FX.confetti(90);const t0=Date.now();dlgQ=()=>{if(Date.now()-t0<450)return;close();done();stq=0;story()}};
const daily=()=>{if(S.day?.d==today())return;let r=0,k=0;for(const t of S.day?.t||[])if(!t.got&&t.n>=DAILY[t.i][1]){r+=DAILY[t.i][3];k++}if(r){S.coins+=r;setTimeout(()=>toast('Награда за вчерашние дела: '+coins(r)),600)}const a=[...DAILY.keys()],p=[];while(p.length<3&&a.length){const i=a.splice(rnd(a.length),1)[0];if(!p.some(j=>DAILY[j][0]==DAILY[i][0]))p.push(i)}S.day={d:today(),t:p.map(i=>({i,n:0,got:0}))};while(k-->0)TWN.on('day')};
const act=(ty,n=1)=>{daily();for(const e of live())if(e.kind=='goal'&&e.act==ty){const p=S.evp[e.id]??={n:0,got:0};if(p.got||p.n>=e.n)continue;p.n=Math.min(e.n,p.n+n);if(p.n==e.n)setTimeout(()=>toast('Событие выполнено! Забери награду.'),900)}for(const t of S.day.t)if(DAILY[t.i][0]==ty&&!t.got){const was=t.n;t.n=Math.min(DAILY[t.i][1],t.n+n);if(was<t.n&&t.n==DAILY[t.i][1])setTimeout(()=>toast('Дело дня выполнено! Забери награду.'),900)}};
// Награда события; если срок вышел, а цель выполнена, награда приходит сама
const evGet=e=>{const p=S.evp[e.id];if(!p||p.got||p.n<e.n)return false;p.got=1;S.coins+=e.coins;p.g=e.e?addE(e.e):0;return true};
const evGot=e=>{const g=S.evp[e.id].g|0;delete S.evp[e.id].g;return[e.coins&&'+'+coins(e.coins),e.e&&eT(g,e.e)].filter(Boolean).join(', ')};
const evEnd=()=>{for(const e of EVS)if(e.kind=='goal'&&e.until<=Date.now()&&evGet(e)){toast('Награда за событие: '+evGot(e));save()}};
const setEvs=l=>{if(!Array.isArray(l))return;tick();const was=EVS.map(e=>e.id);evEnd();EVS=l.map(({left,...e})=>({...e,until:Date.now()+left*1e3}));try{localStorage.setItem(KEY+'-ev',JSON.stringify(EVS))}catch{}
 const k=Object.keys(S.evp).sort((a,b)=>b-a);for(const i of k.slice(40))delete S.evp[i];const x=EVS.find(e=>!was.includes(e.id));if(x)setTimeout(()=>toast('Новое событие: '+x.title),1200)};
const EVT={coins2:'Монеты за заказы удвоены.',xp2:'Опыт удвоен.',energy2:'Энергия копится вдвое быстрее.'},EVA={give:'Сдай заказов',merge:'Соедини пар',spend:'Потрать энергии'};
const evLeft=e=>{const h=(e.until-Date.now())/36e5;return h>=48?`ещё ${Math.floor(h/24)} дн.`:h>=1?`ещё ${Math.floor(h)} ч`:'меньше часа'};
const evUI=()=>live().map((e,i)=>{const p=S.evp[e.id]||{n:0,got:0},g=e.kind=='goal';return`<div class="row evr"><span><b>${esc(e.title)}</b><small>${evLeft(e)}</small><br>${e.txt?esc(e.txt)+'<br>':''}${g?`${EVA[e.act]}: ${e.n}. Награда: ${[e.coins&&coins(e.coins),e.e&&e.e+' энергии'].filter(Boolean).join(', ')||'слава'}<span class="bar"><i style="width:${100*p.n/e.n}%"></i></span>`:EVT[e.kind]}</span>${!g?'':p.got?`<span class="ic">${ICON.check}</span>`:`<button class="btn" data-a="${100+i}" ${p.n<e.n?'disabled':''}>${p.n<e.n?`${p.n} из ${e.n}`:'Забрать'}</button>`}</div>`}).join('');
const dayUI=()=>{daily();const evs=live();plain(`${evs.length?`<h2>События</h2>${evUI()}`:''}<h2>Дела дня</h2><p>Новый список появится завтра. Пропустить день не страшно.</p>${S.day.t.map((t,i)=>{const[,m,x,c]=DAILY[t.i];return`<div class="row"><span>${x}<span class="bar"><i style="width:${100*t.n/m}%"></i></span></span>${t.got?`<span class="ic">${ICON.check}</span>`:`<button class="btn" data-a="${i+1}" ${t.n<m?'disabled':''}>${t.n<m?`${t.n} из ${m}`:'+'+coins(c)}</button>`}</div>`}).join('')}<button class="btn alt mid" data-a="0">Закрыть</button>`);
 dlgQ=i=>{if(!i){close();return}if(i>=100){if(evGet(evs[i-100])){toast(evGot(evs[i-100]));chord([523,659,784,1047]);done()}dayUI();return}const t=S.day.t[i-1];if(!t.got&&t.n>=DAILY[t.i][1]){t.got=1;S.coins+=DAILY[t.i][3];xp(10);TWN.on('day');chord([659,784,988]);done()}dayUI()}};
// Новый год: снег и гирлянда. Каждый заказ для цели события зажигает фонарик
const NG=SIDE.find(x=>x.id=='ng27'),fest=()=>{const on=inTime(NG),e=on&&live().find(e=>e.kind=='goal'),p=e&&S.evp[e.id],n=!e?15:Math.floor(15*(p?.n||0)/e.n);
 document.documentElement.classList.toggle('ny',on);$('#gar').hidden=!on;if(on)[...$('#gar').children].forEach((b,i)=>b.classList.toggle('on',i<n))};
// ---------- шаги истории ----------
// С четвёртой главы сцены ждут не заказов, а шагов. S.st: шаги в четвертях, целое число.
// S.sd = [день, сколько заказов ещё дадут по 2 шага, сколько малых]. Первые XH малых дают по половине шага, остальные по четверти. Двойные копятся, если день пропущен
const C0=()=>CH[S.cap],X2=15,X2MAX=45,XH=10,X1=35,KEEP=140,pos=()=>S.cap<3?S.done:S.st>>2;
const dayN=()=>{const[y,m,d]=today().split('-');return Date.UTC(y,m-1,d)/864e5};
const quota=()=>{const n=dayN(),q=S.sd;if(!q)S.sd=[n,X2,X1];else if(q[0]!=n){const k=n-q[0];S.sd=k>0?[n,Math.min(X2MAX,q[1]+X2*k),X1]:[n,q[1],q[2]]}if(S.sd[2]>X1)S.sd[2]=X1;return S.sd},stepQ=q=>q[1]>0?8:q[2]>X1-XH?2:q[2]>0?1:0;
// Впрок можно накопить 35 шагов сверх главы
const lastAt=C=>C?C.at[C.at.length-1]*4:0;
const walk=()=>{if(S.cap<3||S.st==null)return 0;const q=quota(),a=stepQ(q),n=Math.min(a,Math.max(0,KEEP+lastAt(C0())-S.st));if(n){S.st+=n;q[a>2?1:2]--}return n};
// Сколько заказов до сцены: [сегодня, потом в следующие дни]. Считаем по той же квоте, что и walk()
const toScene=need=>{let q=[...quota()],a=0,b=0,d=0;while(need>0&&a+b<400){const g=stepQ(q);if(!g){q=[0,X2,X1];d++;continue}q[g>2?1:2]--;need-=g;d?b++:a++}return[a,b,d]};
const noon=()=>{const d=new Date,h=Math.ceil((new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d)/6e4);return h>59?`${h/60|0} ч ${h%60} мин`:h+' мин'};
// Следующая глава. Лишние шаги и начатые заказы переходят в неё
const nextCh=n=>{const C=C0(),c=S.cap++;if(c>2)S.st=lim((S.st||0)-lastAt(C),0,KEEP);if(c==2){S.st=0;S.sd=[dayN(),X2,X1]}S.sc=S.done=S.next=0;delete S.od;S.coins+=50*n;refill();fill()};
const steps=n=>`${n} ${plural(n,'шаг','шага','шагов')}`,rdy=()=>{const C=C0();return!!C&&pos()>=C.at[S.sc]},ready4=()=>S.cap>2&&rdy(),showOn=()=>!!readyShow()&&rdy();
// Полоска над заказами: сколько осталось до сцены и что даст следующий заказ
const ordN=n=>`${n} ${plural(n,'заказ','заказа','заказов')}`;
const way=()=>{const e=$('#stp'),C=C0(),sm=S.cap<3;e.hidden=sm?!C||!!TT()&&!!ready():S.st==null;if(e.hidden)return;const q=sm?null:quota();let t,x='',w=100;
 if(!C){t=NOPART?'Продолжение не загрузилось':'Новые главы ещё шьются';x=`${NOPART?'проверь интернет, шаги целы':'впрок'}: ${S.st>>2}${NOPART?'':' из '+KEEP/4}`;w=100*S.st/KEEP}
 else if(rdy())t=readyShow()?'Всё готово к показу':'Новая сцена ждёт',x=readyShow()?'':'Читать';
 else if(sm){const b=C.at[S.sc],a=S.sc?C.at[S.sc-1]:0;w=100*Math.max(0,S.done-a)/(b-a);t=`До ${readyShow()?'показа':'сцены'} ${ordN(b-S.done)}`;x=TT()?'потом продолжим обучение':`глава ${S.cap+1}`}
 else{const b=C.at[S.sc]*4,a=S.sc?C.at[S.sc-1]*4:0,g=stepQ(q);w=100*Math.max(0,S.st-a)/(b-a);if(g){t=`До сцены ${steps(Math.ceil((b-S.st)/4))}`;x=g>2?'заказ даёт 2 шага':g>1?'заказ даёт полшага':'4 заказа дают шаг'}else{t='История отдыхает до завтра';x='через '+noon()}}
 put(e,`<b>${t}</b><small>${x}</small><i style="width:${Math.min(100,w).toFixed(1)}%"></i>`);e.classList.toggle('rdy',rdy())};
const wayUI=()=>{const C=C0();if(showOn()){show(S.cap);return}if(rdy()){story();return}const ln=(a,b)=>`<div class="row wy"><span>${a}</span><b>${b}</b></div>`;
 if(S.cap<3){const n=C.at[S.sc]-S.done;plain(`<h2>Как идёт история</h2>${ln(readyShow()?'До показа':'До новой сцены',ordN(n))}${ln('Сдано в этой главе',`${S.done} из ${C.at[C.at.length-1]}`)}<p>Сдавай заказы клиентов, и сцены откроются сами. Особые заказы Пуговицы, порта и ярмарки сюда не идут.</p>${TT()?'<p>Обучение не кончилось: оно продолжится само после новой сцены.</p>':''}<button class="btn mid" data-a="0">Понятно</button>`);dlgQ=close;return}
 const q=quota(),h=Math.max(0,q[2]-(X1-XH)),need=C?C.at[S.sc]*4-S.st:0,[a,b,d]=C?toScene(need):[0,0,0];
 plain(`<h2>${C?'Как идёт история':'Новые главы ещё шьются'}</h2>${C?ln(readyShow()?'До показа':'До новой сцены',steps(Math.ceil(need/4)))+ln('Это примерно',b?`${a?a+' сегодня и ':''}${b} ${d>1?'в следующие дни':'завтра'}`:ordN(a)):`<p>Все готовые главы пройдены. Шаги копятся впрок, до ${KEEP/4}, и пригодятся в следующей.</p>`}<h3 class="wyh">Осталось на сегодня</h3>${ln('Заказы по 2 шага',q[1])}${ln('По половине шага',h)}${ln('По четверти шага',q[2]-h)}${ln('Обновится через',noon())}<p>В день первые ${X2} заказов двигают историю быстро, следующие ${X1} медленнее, потом она отдыхает до завтра. Пропущенные дни не сгорают: быстрых заказов копится до ${X2MAX}.</p><p>Шагов не дают Пуговица, порт, курьер и ярмарка: там свои награды.</p><button class="btn mid" data-a="0">Понятно</button>`);dlgQ=close};
// ---------- заказы ----------
// Заказу первой идёт вещь с каймой (хватает одной), порту и курьеру (q) сначала простая
const pick=(o,q)=>{const u=[];for(const[c,l]of o.need){const f=z=>S.b.findIndex((x,i)=>isIt(x)&&x.c==c&&x.l==l&&!!x.z==z&&!u.includes(i)),z=!q&&!u.some(j=>S.b[j].z);let i=f(z);if(i<0)i=f(!z);if(i<0)return null;u.push(i)}return u},hemmed=u=>!!u&&u.some(j=>S.b[j].z);
const has=(c,l)=>S.b.some(x=>isIt(x)&&x.c==c&&x.l==l);
// Кого сейчас нет в городе: C.away. Реплики бесконечных заказов не повторяются десять раз подряд: S.lr
const away=w=>!!CH[Math.min(S.cap,CH.length-1)].away?.includes(w);
const lateSay=()=>{const a=[...LATE.map((x,i)=>[i,x]),...(S.cap>2?POOL2.map((x,i)=>[100+i,x]):[]),...(S.cap>8?POOL3.map((x,i)=>[200+i,x]):[]),...(api.purse?.late()||[])].filter(([,x])=>!away(x[0])),l=S.lr||[],b=a.filter(([i])=>!l.includes(i)),p=b.length?b:a,[i,x]=p[rnd(p.length)]||[0,LATE[0]];S.lr=[i,...l].slice(0,10);return x};
// Сначала свои заказы главы. С четвёртой главы за ними идут бесконечные
// Заказ главы пропал из повреждённого сохранения, а счётчик ушёл вперёд: возвращаем его на стол.
// Из выданных берём тот, которого нет на столе и который не отмечен сданным, самый поздний из них
const ordI=o=>{const C=C0(),k=C?C.ord.findIndex(q=>q[3]==o.say&&q[0]==o.w):-1;return k>=0?k:C?C.ord.findIndex(q=>q[0]==o.w&&''+q[1]==''+o.need):-1};
const mkOrd=k=>{const[w,need,c,say]=C0().ord[k];return{w,need,coins:S.cap||k>2?Math.round(c*.7):c,say}};
const lostOrd=()=>{const C=C0();if(!C||S.cap>2)return;const L=C.ord.length;S.done=Math.min(S.done,L);S.ords.length=Math.min(S.ords.length,L-S.done);if(S.next>L||S.next<S.done+S.ords.length)S.next=Math.min(L,S.done+S.ords.length);
 for(let n=S.next-S.done-S.ords.length;n>0;n--){const on=S.ords.map(ordI),a=[...Array(S.next).keys()].filter(k=>!on.includes(k)),k=a.filter(k=>!((S.od|0)>>k&1)).pop()??a.pop();if(k==null)break;S.ords.push(mkOrd(k))}};
const fill=()=>{lostOrd();while(S.ords.length<3){const C=C0(),o=C?.ord[S.next];if(o){S.ords.push(mkOrd(S.next++));continue}
 if(C&&S.cap<3)break;if(!C&&!NOPART)S.late=1;const k=1+rnd(2),need=[],[w,say]=lateSay(),cs=[...'fjhsl'];for(let i=0;i<k;i++){const c=cs.splice(rnd(cs.length),1)[0];need.push([c,Math.min((S.lvl>6?4:3)+rnd(S.lvl>19?4:3),ITEMS[c].length)])}S.ords.push({w,need,coins:8+Math.round(need.reduce((a,[,l])=>a+2**(l-1),0)),say})}};
// Вместе с историей иногда приходит кошка Пуговица с особым заказом: S.gs. Он ничего не задерживает, его можно отпустить
const OA=()=>S.gs?[...S.ords,S.gs]:S.ords,who=w=>w=='cat'?'Пуговица, кошка ателье':CAST[w]?.n||'Заказчик',pic=(w,m)=>w=='cat'?MORE.cat:face(w,m,'face');
const guest=()=>{if(S.gs||S.lvl<5||S.tut!=99||!S.ords.length||(S.gc=(S.gc||0)+1)<8)return;S.gc=0;const cs=chains(),need=[];for(let k=S.lvl>7?1+rnd(2):1;k--&&cs.length;)need.push([cs.splice(rnd(cs.length),1)[0],3+rnd(Math.min(3,S.lvl>>2))]);
 S.gs={w:'cat',need,coins:Math.round(1.6*need.reduce((a,[,l])=>a+2**(l-1),0)),say:NOTES[rnd(NOTES.length)]};setTimeout(()=>toast('Пришла Пуговица с запиской! Её заказ последний в ряду.'),2300)};
// Лента: слева карточки событий, дальше клиенты. Над полочкой награда, под ней что заказ даст событиям
const orders=()=>{put($('#evc'),EVN?.cards()||'');put($('#ords'),(S.cap>2&&readyShow()&&ready4()?`<button class="ord rdy" data-show="${S.cap}"><span class="p">${face('taya','happy','bust')}</span><span class="sh">На показ!</span><b class="go">Начать</b></button>`:'')+(S.ords.length?OA():[]).map((o,i)=>{const rd=pick(o),hz=hemmed(rd),pr=oc(o)+(cr('bonus',o,hz)|0);return`<button class="ord${rd?' rdy':''}${hz?' hz':''}${o==S.gs?' gst':''}" data-o="${o==S.gs?'g':i}" aria-label="${who(o.w)}: ${o.need.map(([c,l])=>ITEMS[c][l-1][0]).join(', ')}. ${coins(pr)}${hz?', надбавка за золотую кайму':''}, ${bonus(o)} энергии${(t=>t&&'. '+t)(EVN?.chipsT(o)||'')}${rd?'. Готово, отдать':''}"><span class="p">${api.face(o.w,rd?'happy':'calm','bust')}</span><span class="pay"><i>${ICON.c+pr}</i><i>${ICON.e+bonus(o)}</i><i>${ICON.x+(5+o.need.reduce((a,[,l])=>a+l,0))}</i></span><span class="need">${o.need.map(([c,l])=>`<span class="${has(c,l)?'ok':''}">${item(c,l)}</span>`).join('')}</span>${rd?'<b class="go">Отдать</b>':''}${EVN?.chips(o)||''}${hz?'<i class="cf-pls">+25%</i>':''}</button>`}).join('')||(showOn()?`<button class="ord rdy" data-show="${S.cap}"><span class="p">${face('taya','happy','bust')}</span><span class="sh">Все заказы готовы. Пора на показ!</span><b class="go">Начать</b></button>`:`<button class="ord rdy" data-scene="1"><span class="p">${face('taya','calm','bust')}</span><span class="sh">Заказы сданы. Ждёт новая сцена</span><b class="go">Читать</b></button>`));EVN?.after()};
// Под каждой вещью её путь: из чего она собирается и что уже есть на столе
const orderUI=o=>{const gs=o==S.gs,fg=cr('mist',o)|0,ad=cr('bonus',o,0)|0;plain(`<div style="display:flex;gap:12px;align-items:center;margin-bottom:10px"><span class="p" style="width:84px;height:84px;flex:none">${pic(o.w,'calm')}</span><h2>${who(o.w)}</h2></div><p>${o.say}</p>${o.need.map(([c,l])=>`<div class="row">${item(c,l)}<span>${ITEMS[c][l-1][0]}<br>${has(c,l)?'Уже есть':`Нужен уровень ${l}. Источник: ${GEN[c][0].toLowerCase()}`}</span></div><div class="cat way" aria-hidden="true">${ITEMS[c].slice(0,l).map((x,i)=>`<span class="${has(c,i+1)?'ok':''}">${item(c,i+1)}</span>`).join('')}</div>`).join('')}<p style="margin:12px 0 0;font-size:15px">Награда: ${gs?`${coins(oc(o)+ad)}, ${bonus(o)} энергии${TWN.stk()?', сундучок и наклейка':' и сундучок'}`:`${coins(oc(o)+ad)} и ${bonus(o)} энергии`}.</p><button class="btn mid" data-a="0">Понятно</button>${gs?'<button class="btn alt mid" data-a="1">Отпустить без заказа</button>':''}${fg?`<button class="btn alt mid" data-a="2">Туман: заменить заказ, осталось ${fg}</button>`:''}`);dlgQ=i=>{close();if(i==2){const k=S.ords.indexOf(o);if(k<0||!cr('mist',o))return;S.ords.splice(k,1);fill();cr('fog');toast('Туман унёс заказ и принёс другой');done()}else if(i){S.gs=null;S.gc=0;toast('Пуговица ушла по своим делам. Ещё заглянет.');done()}}};
const give=i=>{if(stq){stq=1;stGo();if(!$('#dlg').hidden)return}const gs=i=='g',o=gs?S.gs:S.ords[i];if(!o)return;const u=pick(o);if(!u){orderUI(o);return}let st=0;const hz=hemmed(u),ad=cr('bonus',o,hz)|0,fly=u.map(j=>[cells[j].innerHTML,FX.rect(cells[j])]),ce=$(`#orders [data-o="${i}"]`),cb=ce&&FX.rect(ce);
 u.forEach(j=>S.b[j]=null);const pay=oc(o)+ad;S.coins+=pay;cr('gave',o);const be=bonus(o),ge=addE(be);if(gs){S.gs=null;S.gc=0;S.gift.push('chest')}else{if(S.cap<3&&C0()){const k=ordI(o);if(k>=0)S.od=S.od|1<<k}S.done++;S.ords.splice(i,1);st=walk()}sel=-1;sold=undoM=null;chord([523,659,784]);act('give');xp(5+o.need.reduce((a,[,l])=>a+l,0));ev('give');fill();if(!gs)guest();TWN.on('give',{cost:cost(o),guest:gs,who:o.w,need:o.need,hem:hz});const tk=FR.on('give',{cost:cost(o),guest:gs});if(gs)FX.prize(rcards({c:pay,e:ge,g:['chest']},'',tk?[[MORE.svg('ticket'),'+'+tk,plural(tk,'билет','билета','билетов')]]:[]),'Пуговица мурчит',MORE.cat);else toast(`+${coins(pay)}${hz?' с золотой каймой':''}, ${eT(ge,be)}${tk?`, +${tk} ${plural(tk,'билет','билета','билетов')}`:''}${st>3?', +2 шага':st>1?', +½ шага':''}`);done();FX.give(fly,cb,ICON.c,$('#co'),pay);stq=Date.now()+(FX.off()?0:gs?2280:880);if(FX.off())stGo();else setTimeout(stGo,gs?2300:900)};
// Сцена после заказа ждёт, пока долетят монеты. Помешало окно, перетаскивание или другая вкладка: придёт сразу после них
let stq=0;const stGo=()=>{if(!stq||Date.now()<stq||!S||stale||tab!='vb'||dr||gameOn||$('#prz')||!$('#dlg').hidden)return;stq=0;story()};
// ---------- стол ----------
const bd=$('#board');
bd.innerHTML='<button class="c"></button>'.repeat(N)+`<button class="tag" id="gf" aria-label="Полка">${ICON.shelf}</button>`+'<button class="c sh"></button>'.repeat(SH)+`<span class="tag" id="bin" role="img" aria-label="Продать: перетащи сюда">${ICON.c}</span>`;
const cells=$$('#board .c');
const boxArt=()=>`<svg viewBox="-4 -4 72 72">${ICON.gift.replace('<svg','<svg width="64" height="64"')}</svg>`;
const label=(o,i)=>(i>=N?'Полка: ':'')+(!o?'пусто':o.k?'под чехлом':o.g=='box'||o.g=='chest'?`${THING[o.g]}, осталось вещей: ${o.n}`:o.g=='bush'?`шелковица, готово: ${o.n}`:o.g?GEN[o.g][0]:o.t?THING[o.t]:o.u?`пузырь, внутри ${ITEMS[o.c][o.l-1][0]}`:`${ITEMS[o.c][o.l-1][0]}, уровень ${o.l}${o.z?', золотая кайма':''}`);
const cell=i=>{const e=cells[i],o=S.b[i],nx=GEN[o?.g]&&cr('badge',o.g)||'',k=!o?'':o.k?'cover':o.g?'g'+o.g+(o.g=='bush'?o.n:'')+nx:o.t?'t'+o.t:(o.u?'u':'')+o.c+o.l+(o.z?'z':'');if(e.dataset.k!==k){e.innerHTML=!o?'':o.k?globalThis.P3?.('cover')||COVER:o.g=='box'?boxArt():o.g=='chest'?MORE.svg('chest'):o.g=='bush'?MORE.svg('bush',o.n):o.g?gen(o.g)+(nx?`<i class="cf-nx">${item(nx[0],+nx[1])}</i>`:''):o.t?MORE.svg(o.t):o.u?item(o.c,o.l)+MORE.svg('bubble'):item(o.c,o.l)+(o.z?CR?.HEM||'':'');e.dataset.k=k}
 const lb=label(o,i);if(e._l!==lb){e._l=lb;e.setAttribute('aria-label',lb)}
 const cn='c'+(i>=N?' sh':'')+(i==sel?' sel':'')+(i==held?' held':'')+(o?.u?' bub':'')+(GEN[o?.g]&&cr('gold',o.g)?' mg':'')+(i==N+SH-1&&cr('sillP')>=0?' sun':'')+(isIt(o)&&OA().some(q=>q.need.some(([c,l])=>c==o.c&&l==o.l))?' want':'')+(GEN[o?.g]?' gen':'')+(isIt(o)&&o.c!='e'&&o.l==ITEMS[o.c].length?' max':'')+(isIt(o)&&api.mark?.(o.c,o.l)?' askd':'');if(e.className!==cn)e.className=cn;if(i==N+SH-1)e.style.setProperty('--sp',(cr('sillP')*100|0)+'%')};
const pop=i=>{const e=cells[i];e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')};
const sparks=i=>{if(calm.matches)return;const r=cells[i].getBoundingClientRect();for(let k=0;k<8;k++){const s=document.createElement('i'),a=k*.785;s.className='sp';s.style.cssText=`left:${r.left+r.width/2-4}px;top:${r.top+r.height/2-4}px;--x:${Math.cos(a)*r.width*.8}px;--y:${Math.sin(a)*r.width*.8}px`;if(k%2)s.style.background='#ff7161';document.body.append(s);setTimeout(()=>s.remove(),520)}};
// Строка под столом говорит, что делать прямо сейчас. now: только то, что уже готово. gl_ помнит клетки для кнопки «Показать»
let gl_=[];
const goal=now=>{if(TT()&&ready())return'';gl_=[];const L=OA(),nm=w=>who(w).split(',')[0],P=(im,t,s,b)=>`<span class="gi" aria-hidden="true">${im}</span><p>${t}<small>${s}</small></p>${b?'<button class="btn" id="gshow">Показать</button>':''}`;
 if(S.cap>2&&readyShow()&&ready4())return P(`<i class="p">${face('taya','happy','face')}</i>`,'Пора на показ!','Нажми карточку «На показ!» наверху.');
 const r=L.find(o=>pick(o));if(r)return P(`<i class="p">${pic(r.w,'happy')}</i>`,`${nm(r.w)}: заказ готов`,'Нажми зелёную кнопку «Отдать» наверху.');
 if(now||!L.length)return'';
 let B=null;for(const o of L)for(const[c,l]of o.need){if(has(c,l))continue;const N_=S.b.map((x,i)=>[x,i]).filter(([x])=>isIt(x)&&x.c==c&&x.l<l&&!x.k);let p=null;for(let k=l-1;k>0&&!p;k--){const a=N_.filter(([x])=>x.l==k);if(a.length>1)p=[k,a[0][1],a[1][1]]}const w=2**l-N_.reduce((a,[x])=>a+2**(x.l-1),0)*2+(p?-50:0)+(o.need.length-1)*2;if(!B||w<B.w)B={w,o,c,l,p}}
 if(!B)return'';const im=item(B.c,B.l),t=`Для заказа: ${ITEMS[B.c][B.l-1][0].toLowerCase()}`;
 if(B.p){gl_=[B.p[1],B.p[2]];return P(im,t,`Соедини две вещи: ${ITEMS[B.c][B.p[0]-1][0].toLowerCase()}.`,1)}
 const g=tool(B.c);if(g<0||g==null)return P(im,t,'Нажми на заказ, и увидишь, как сделать эту вещь.');gl_=[g];
 if(free()<1)return P(im,t,'Стол полон. Соедини пару или убери лишнее на полку.');
 if(S.e<1)return P(ICON.e,'Энергия кончилась','Она копится сама. А пока загляни в Город.');
 // Первое улучшение легко не заметить: подсказываем один раз, пока ничего не улучшено
 if(S.cap>0&&S.coins>=UPC[0]&&!Object.values(S.gl).some(Boolean))return P(im,`Можно улучшить: ${GEN[B.c][0].toLowerCase()}`,'Нажми инструмент, потом «Улучшить». Вещи пойдут сразу выше уровнем.',1);
 return P(im,t,`Нажимай инструмент «${GEN[B.c][0]}».`,1)};
const info=()=>{const o=S.b[sel];let h;
 if(undoM&&isIt(o))h=`<p>Эту вещь ждали в заказе<small>Если соединил случайно, можно вернуть как было.</small></p><button class="btn alt" id="split">Разъединить</button>`;
 else if(isIt(o)){const n=ITEMS[o.c][o.l];h=`<p>${ITEMS[o.c][o.l-1][0]}, уровень ${o.l}<small>${cr('sill',sel)||(o.z?'Золотая кайма: заказ дороже на четверть':n?`Две такие дают: ${n[0].toLowerCase()}`:'Высший уровень')}</small></p>${cr('flipBtn',o)||''}<button class="btn alt" id="cat">Цепочка</button>${o.c=='e'?`<button class="btn" id="tea" aria-label="Выпить, плюс ${TEA[o.l-1]} энергии">Выпить: +${TEA[o.l-1]}</button>`:`<button class="btn alt" id="sell" aria-label="Продать за ${coins(val(o))}">Продать: ${val(o)}</button>`}`}
 else if(sold)h=`<p>Продано: ${ITEMS[sold.o.c][sold.o.l-1][0].toLowerCase()}</p><button class="btn alt" id="undo">Вернуть</button>`;
 else if(o?.u)h=`<p>Пузырь: ${ITEMS[o.c][o.l-1][0].toLowerCase()}, уровень ${o.l}<small>${o.f?'Подарок мастерства':'Копия твоей вещи'}. Улетит через <span id="tm">${mmss(o.u-Date.now())}</span> и оставит монеты.</small></p><button class="btn alt" id="bub" ${S.coins<bubP(o)?'disabled':''} aria-label="Забрать ${o.f?'бесплатно':'за '+coins(bubP(o))}">Забрать${o.f?'':': '+bubP(o)}</button>`;
 else if(o?.t)h=`<p>${TOK[o.t][0]}<small>${TOK[o.t][1]}</small></p>`;
 else if(o?.g=='chest')h=`<p>Сундучок<small>Нажимай: внутри ещё ${o.n} ${plural(o.n,'вещь','вещи','вещей')}. Попадаются чай и редкие инструменты.</small></p>`;
 else if(o?.g=='bush')h=`<p>Шелковица<small>${o.n?`Готово коконов: ${o.n}. Энергия не нужна.`:'Коконы ещё растут.'}${o.n<BUSH?` Новый через ${mmss(o.at+BUSHT-Date.now())}.`:''}</small></p>`;
 else if(o?.g=='box')h=`<p>Посылка<small>Нажимай: внутри ещё ${o.n} ${plural(o.n,'вещь','вещи','вещей')}, энергия не тратится.</small></p>`;
 else if(o?.g){const n=gl(o.g),q=cr('odds',o.g)||ODDS[n],u=ODDS[n+1],w=Math.log2(S.pw),f=a=>a.map((v,i)=>v?`ур. ${i+1+w}: ${v}%`:'').filter(Boolean).join(', ');const fx=cr('facts',o.g)||'';h=`${cr('ring',o.g)||''}<p>${GEN[o.g][0]}<small>${f(q)}${fx||(u&&(S.lvl<PWL[0]||innerHeight>800&&innerWidth>409)?`<br>После улучшения: ${f(u)}`:'')}</small></p>${S.lvl>=PWL[0]?`<button class="btn pw${S.pw>1?'':' alt'}" id="pw" aria-label="Сила инструмента: ${S.pw}. Одно нажатие тратит ${S.pw} энергии">×${S.pw}</button>`:''}${u?`<button class="btn alt" id="up" ${S.coins<UPC[n]?'disabled':''} aria-label="Улучшить за ${coins(UPC[n])}">Улучшить: ${UPC[n]}</button>`:''}`}
 else if(o?.k)h='<p>Под чехлом что-то есть<small>Соедини две вещи на соседней клетке, и чехол спадёт.</small></p>';
 else if(!(TT()&&ready())&&(h=goal(1)));
 else if(mkNext()&&S.coins>=mkNext().p)h=`<p>Хватает на шаг платья<small>Следующий шаг: ${OWN[mkNext().k].t.toLowerCase()}.</small></p><button class="btn" id="mkgo">Выбрать</button>`;
 else if(h=api.purse?.hint());
 else if(h=goal());
 else h=S.lvl==1?'<p>Соединяй одинаковые вещи<small>Новые: нажми машинку. Готовое отдай наверху.</small></p>':`<p><small style="font-size:14px">${HINTS[(S.done+S.lvl)%(HINTS.length-(S.lvl<4?3:S.lvl<6?2:S.lvl<8?1:0))]}</small></p>`;
 put($('#info'),h)};
// Инструменты встают на стол сразу, а посылки и мелочи ждут на полке, пока на столе тесно
const thing=g=>/^tea[1-4]$/.test(g)?it('e',+g[3]):g=='box'||g=='chest'?{g,n:4}:g=='bush'?{g,n:BUSH,at:Date.now()}:TOK[g]?{t:g}:{g};
const lay=k=>{const i=near(24);if(i==null)return-1;const g=S.gift.splice(k,1)[0];S.b[i]=thing(g);if(S.b[i].c)saw(S.b[i]);if(GEN[g])setTimeout(()=>toast('Новый инструмент: '+GEN[g][0].toLowerCase()),50);return i};
const gifts=()=>{while(S.gift.length){let k=S.gift.findIndex(g=>GEN[g]||g=='bush');if(k<0){if(free()<14)return;k=0}if(lay(k)<0)return}};
const giftOut=()=>{if(!S.gift.length)return;const i=lay(0);if(i<0){toast('Стол занят. Освободи клетку, и подарок встанет на неё.');beep(150);return}sel=i;sold=undoM=null;beep(520);done();pop(i);sparks(i)};
const near=i=>{const x=i%W,y=i/W|0;let b=null,d=99;for(let j=0;j<N;j++)if(!S.b[j]){const q=Math.hypot(j%W-x,(j/W|0)-y);if(q<d){d=q;b=j}}return b};
const nudge=()=>{clearTimeout(idle);idle=setTimeout(()=>{if(tab!='vb'||!$('#dlg').hidden||dr)return;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(same(S.b[i],S.b[j])){for(const k of[i,j])cells[k].classList.add('hint');return}},7000)};
const saw=o=>S.seen[o.c]=Math.max(S.seen[o.c]||0,o.l);
const spawn=i=>{tick();const G=S.b[i],g=G.g,T=GEN[g],j=near(i);let p=S.pw;if(g=='bush')grow(G);const X=T&&cr('tap',g);
 if(T&&S.e<1&&X?.e!==0){if(teaUI())return;toast(`Энергия кончилась. Следующая через ${wait()}. Немного дают заказы.`);beep(150);return}
 if(g=='bush'&&!G.n){toast(`Коконы растут. Новый через ${mmss(G.at+BUSHT-Date.now())}.`);beep(150);draw();return}
 if(j==null){toast('Стол занят. Соедини, продай или убери вещи на полку.');beep(150);return}
 let o;const any=(l,m)=>{const u=chains();return it(u[rnd(u.length)],l+rnd(m))};
 cr('off');if(X){if(X.e){if(S.e>=emax())S.t=Date.now();S.e-=X.e;act('spend',X.e);TWN.on('spend',{n:X.e})}o=it(X.c,Math.min(X.l,ITEMS[X.c].length));cr('tapped',g,X)}
 else if(T){while(p>S.e)p/=2;if(S.e>=emax())S.t=Date.now();S.e-=p;act('spend',p);TWN.on('spend',{n:p});const q=ODDS[gl(g)],v=Math.random()*100;o=it(g,(v<q[0]?1:v<q[0]+q[1]?2:3)+Math.log2(p))}
 else if(g=='bush'){if(G.n>=BUSH)G.at=Date.now();G.n--;o=any(2,Math.random()<.3?2:1)}
 else{const v=Math.random();o=g=='chest'?v<.25&&S.e<emax()?it('e',2):v<.25?any(3,2):v<.35?{t:'cut'}:v<.42?{t:'thr'}:any(3,2):v<.12&&S.e<emax()?it('e',1):any(2,2);if(!--G.n)S.b[i]=null}
 S.b[j]=o;if(o.c)saw(o);sold=undoM=null;beep(420,.08);if(T)ev('spawn');done();FX.off()?pop(j):FX.hop(cells[j],cells[i])};
// Разъединили: следующее такое же соединение город и кубки уже посчитали
let owe=[];
const move=(a,b)=>{if(a==b)return;const A=S.b[a],B=S.b[b];if(!A||A.k||A.u||B?.k||B?.u){beep(150);return}
 if(A.t&&isIt(B)){use(a,b);return}
 if((b>=N&&A.g)||(a>=N&&B?.g)){toast('Инструменты живут на столе, а не на полке.');beep(150);return}
 sold=undoM=null;if(same(A,B)){if(OA().some(q=>q.need.some(([c,l])=>c==A.c&&l==A.l))&&S.b.filter(x=>isIt(x)&&x.c==A.c&&x.l==A.l).length==2&&!OA().some(q=>q.need.some(([c,l])=>c==A.c&&l>A.l)))undoM={a,b,A,B,w:cr('pre')};S.b[a]=null;const o=S.b[b]=it(A.c,A.l+1,A.z||B.z);const nw=o.c!='e'&&o.l>(S.seen[o.c]||0),op=[];saw(o);sel=b;beep(380+A.l*90,.2,'triangle');if(nw)chord([784,988,1175]);
  if(b<N){const x=b%W,y=b/W|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,j=Y*W+X;if(X>=0&&X<W&&Y>=0&&Y<H&&S.b[j]?.k){delete S.b[j].k;saw(S.b[j]);op.push(j)}}}
  ev('merge');act('merge');if(o.l>=4&&o.c!='e')act('make4');xp(o.l);const q=owe.indexOf(o.l);if(q<0)TWN.on('merge',{l:o.l,c:o.c});else owe.splice(q,1);cr('merged',o,A,B,b,!!undoM);if(!undoM)luck(b,o);done();FX.merge(cells[b],o.c,o.l,nw,op.map(j=>cells[j]),globalThis.P3?.('cover')||COVER);if(nw&&o.l>2)FX.label(cells[b],'Новая вещь: '+ITEMS[o.c][o.l-1][0].toLowerCase())}
 else{const r=[a,b].map(i=>FX.rect(cells[i]));S.b[a]=B;S.b[b]=A;sel=b;done();if(B)FX.slide(cells[a],r[1])}};
const sell=i=>{const o=S.b[i];if(!isIt(o)||o.c=='e'&&S.e<emax()){toast(o?.c=='e'?'Чай лучше выпить: он прибавит энергии.':'Это не продаётся.');return}undoM=null;sold={i,o};S.coins+=val(o);S.b[i]=null;sel=-1;beep(300);act('sell');done()};
const done=()=>{if(TT())skipTo();gifts();save();draw();nudge()};
const catUI=()=>{const o=S.b[sel];plain(`<h2>Что из чего получается</h2>${Object.keys(ITEMS).filter(c=>S.seen[c]).sort((a,b)=>(b==o?.c)-(a==o?.c)).map(c=>`<p style="margin:10px 0 0">${c=='e'?'Чай. Прибавляет энергию, приходит с подарками':GEN[c][0]}</p><div class="cat">${ITEMS[c].map((x,i)=>`<span title="${i<S.seen[c]?x[0]:'Ещё не открыто'}">${i<S.seen[c]?item(c,i+1):'?'}</span>`).join('')}</div>`).join('')}<button class="btn mid" data-a="0">Закрыть</button>`);dlgQ=close};
// ---------- особые вещи ----------
ITEMS.e=MORE.tea;
const TEA=[5,12,28,64],BUSH=5,BUSHT=48e4,PWL=[9,12],THING={box:'посылка',chest:'сундучок',cut:'ножницы',thr:'золотая нить',bush:'шелковица'};
const TOK={cut:['Ножницы','Перетащи на вещь: получится две, на уровень ниже.'],thr:['Золотая нить','Перетащи на вещь: она станет на уровень выше.']};
const free=()=>{let n=0;for(let i=0;i<N;i++)if(!S.b[i])n++;return n},chains=()=>[...'fjhsl'].filter(c=>S.b.some(x=>x?.g==c));
const mmss=t=>{const s=Math.max(0,Math.ceil(t/1e3));return s<3600?`${s/60|0}:${String(s%60).padStart(2,'0')}`:`${s/3600|0} ч ${(s%3600)/60|0} мин`},bubP=o=>o.f?0:Math.round(2.2*2**(o.l-1));
const grow=o=>{const n=Date.now();if(!(o.at<=n))o.at=n;if(o.n>=BUSH){o.at=n;return}const k=(n-o.at)/BUSHT|0;if(k>0){o.n=Math.min(BUSH,o.n+k);o.at+=k*BUSHT}};
// Ножницы и золотая нить тратятся, когда их кладут на вещь
const use=(a,b)=>{const t=S.b[a].t,B=S.b[b],cut=t=='cut';if(cut?B.l<2:B.l>=ITEMS[B.c].length){toast(cut?'Вещь первого уровня уже не разрезать.':'Это высший уровень, выше некуда.');beep(150);return}
 S.b[a]=cut?it(B.c,B.l-1):null;S.b[b]=it(B.c,B.l+(cut?-1:1),B.z);if(!cut)cr('hem',S.b[b]);saw(S.b[b]);sel=b;sold=undoM=null;chord(cut?[587,440]:[523,659,880]);toast(cut?'Чик! Теперь их две.':'Золотой стежок: вещь стала на уровень выше.');done();pop(b);sparks(b);if(cut)pop(a)};
// Удача при соединении: пузырь с копией или чашка чая
const luck=(b,o)=>{if(S.tut!=99||o.c=='e'||o.l<3||S.lvl<4||free()<4)return;const v=Math.random(),q=.08*(cr('storm')||1),j=near(b<N?b:24);
 if(v<q){if(S.b.filter(x=>x?.u).length>1)return;S.b[j]={c:o.c,l:o.l,u:Date.now()+12e4};setTimeout(()=>{pop(j);if(!S.bu){S.bu=1;toast('Пузырь с копией вещи! Нажми на него, если она нужна.')}},60)}
 else if(v<q+.02&&S.e<emax()){S.b[j]=it('e',1);saw(S.b[j]);setTimeout(()=>pop(j),60)}};
const things=()=>{let f=cr('tick')?1:0;S.b.forEach((o,i)=>{if(o?.u&&(o.u<=Date.now()||o.u>Date.now()+13e4)){S.coins+=val(o);S.b[i]=null;if(sel==i)sel=-1;f=1;if(tab=='vb'&&$('#dlg').hidden)sparks(i)}else if(o?.g=='bush'){const n=o.n;grow(o);if(o.n!=n)f=1}});if(f){save();draw()}else if(tab=='vb'&&S.b[sel]?.u){const t=$('#tm');if(t)t.textContent=mmss(S.b[sel].u-Date.now())}else if(tab=='vb'&&S.b[sel]?.g=='bush')info()};
// ---------- награды для города и ярмарки ----------
const THG=g=>THING[g]||MORE.tea[g[3]-1][0].toLowerCase(),wname=w=>{for(const k in WEAR)for(const x of WEAR[k])if(k+x[0]==w)return x[1];return w};
const rtext=r=>[r.c&&coins(r.c),r.e&&(GOT.has(r)?`${GOT.get(r)} энергии из ${r.e} (запас полон)`:r.e+(r.e==1?' энергия':' энергии')),r.st&&`${r.st} ${plural(r.st,'наклейка','наклейки','наклеек')}`,r.k&&`${r.k} ${plural(r.k,'золотой жетон','золотых жетона','золотых жетонов')}`,...(r.g||[]).map(THG),r.w&&wname(r.w)].filter(Boolean).join(', ');
const ricons=r=>`<span class="ri">${[r.c&&ICON.c+r.c,r.e&&ICON.e+r.e,r.st&&MORE.svg('sticker')+r.st,r.k&&(typeof PARK=='object'?PARK.svg('gold'):ICON.c)+r.k,...(r.g||[]).map(g=>/^tea/.test(g)?item('e',+g[3]):g=='box'?ICON.gift:MORE.svg(g)),r.w&&ICON.gift+wname(r.w)].filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</span>`;
// То же крупными карточками: окна уровня, главы, сезона и лента «Получено». pic: готовая картинка вещи гардероба
const rcards=(r,pic,more=[])=>{const q={};for(const g of r.g||[])q[g]=(q[g]||0)+1;return FX.cards([r.c&&[ICON.c,'+'+r.c,plural(r.c,'монета','монеты','монет')],r.e&&[ICON.e,'+'+(GOT.get(r)??r.e),GOT.has(r)?'энергии, запас полон':r.e==1?'энергия':'энергии'],r.st&&[MORE.svg('sticker'),'+'+r.st,plural(r.st,'наклейка','наклейки','наклеек')],r.k&&[typeof PARK=='object'?PARK.svg('gold'):ICON.c,'+'+r.k,plural(r.k,'жетон','жетона','жетонов')],...Object.entries(q).map(([g,n])=>[/^tea/.test(g)?item('e',+g[3]):g=='box'?ICON.gift:MORE.svg(g),n>1?'×'+n:'',THG(g)]),r.w&&[pic||ICON.gift,'',Array.isArray(r.w)?wname(r.w.join('')):wname(r.w)],...more].filter(Boolean))};
// Энергия сверх двойного запаса не сгорает, а приходит чаем
// GOT: сколько энергии из награды вошло. rtext и rcards сразу после выдачи показывают это число
const GOT=new WeakMap;
const reward=r=>{if(r.c)S.coins+=r.c;if(r.e){const x=S.e+r.e-2*emax(),g=addE(r.e);if(g<r.e){GOT.set(r,g);setTimeout(()=>GOT.delete(r))}if(x>4&&S.gift.filter(g=>/^tea/.test(g)).length+S.b.filter(o=>o?.c=='e').length<4)S.gift.push(x>27?'tea3':x>11?'tea2':'tea1')}if(r.x)xp(r.x);for(const g of r.g||[])S.gift.push(g);if(r.w&&!S.own.includes(r.w))S.own.push(r.w);if(r.k)S.gk=(S.gk|0)+r.k;if(r.st)TWN.sticker(r.st);return rtext(r)};
// ---------- платье главы: шесть шагов, на каждом один вариант из трёх ----------
// S.mk[глава]: выбранные варианты по порядку OWN. Купленный шаг можно менять бесплатно
// Номер в S.mk это номер платья, а не главы: DCH говорит, к какой главе оно относится
const DCH=[0,1,2,8,16],DN=Math.min(DCH.length,OWN[2].o.length/3|0),MKP=[[20,30,40,45,55,70],[40,50,60,70,85,105],[45,60,70,85,100,120],[60,80,90,105,125,150],[75,95,115,130,155,180]],mkT=c=>c<3?`Платье ${['первой','второй','третьей'][c]} главы`:['«Мартовский лёд»','«Серый парус»'][c-3];let mkC=null,mkK=null;
for(let c=0;c<DN;c++)WEAR.dress.push(['own'+(c+1),c<3?mkT(c):mkT(c).slice(1,-1),1,'*',5,1]);
const mkn=c=>(S.mk[c]||[]).filter(x=>x!=null).length,mkOn=()=>S.cap>0||S.sc>1,mkL=()=>[...DCH.keys()].filter(i=>i<DN&&DCH[i]<=S.cap),mkc=()=>{const l=mkL();return mkC??l.find(i=>DCH[i]==S.cap)??l.find(c=>mkn(c)<6)??l[l.length-1]},mkCan=(c,k)=>S.cap>DCH[c]||!!C0()&&S.sc>=Math.min(k+2,C0().at.length),mkNext=()=>{const c=mkc(),k=mkn(c);return mkOn()&&k<6&&mkCan(c,k)?{c,k,p:MKP[c][k]}:null};
// Свой гардероб узнаём по метке MY: она переходит в копии с примеркой, а в сохранение не попадает. dy это краска вещей из purse.js
const MY=Symbol('my'),WD=w=>{if(w&&w===S?.wear)w[MY]=1;const m=/^own([1-7])$/.exec(w?.dress),d=w?.[MY]&&api.purse?.dye(w),o=m?{...w,dress:'own',own:w.own||S.mk[m[1]-1]||[]}:w;return d?{...o,dy:d}:o},dolly=w=>{const q=WD(w),h=doll(q);return q?.dy&&api.purse?api.purse.paint(h,q.dy):h};
const mkUI=()=>{if(!mkOn())return'';const c=mkc(),A=S.mk[c]||[],n=mkn(c),k=mkK??n,x=n<6;
 const opt=k<6&&A[k]==null&&!mkCan(c,k)?`<p class="mkw">Шаг «${OWN[k].t}» откроется после следующей сцены истории. Пока можно менять готовые детали.</p>`:k<6?`<h3>${k+1}. ${OWN[k].t}</h3><div class="mko">${[0,1,2].map(i=>{const v=k==2?c*3+i:i,on=A[k]==v,tr=trying?.mk==k&&trying.v==v,own=[...A];own[k]=v;const p=MKP[c][k];return`<button class="w${on||tr?' on':''}${A[k]==null&&S.coins<p?' no':''}" data-mo="${i}">${doll({dress:'own',own,hat:'none',hair:'curls',neck:'none',shoe:'plain'}).replace('0 0 300 640',k==1||k==5?'56 176 200 170':'40 176 226 400')}<span>${OWN[k].o[v]}</span><em>${on?'Выбрано':A[k]!=null?'Поменять':tr?'Примеряется':coins(p)}</em></button>`}).join('')}</div>`:'';
 return`<section class="mk"><h2>${mkT(c)}</h2><p>${x?n?`Шаг ${n+1} из 6. Готовое платье всегда в тему показа.`:'Шесть шагов, и платье твоё. Нажми, чтобы примерить, а купить можно кнопкой внизу.':'Дошито! Любую деталь можно поменять бесплатно.'}</p>${S.cap?`<div class="mks">${mkL().map(i=>`<button data-mc="${i}" aria-pressed="${i==c}">Глава ${DCH[i]+1}</button>`).join('')}</div>`:''}<div class="mks">${OWN.map((o,i)=>`<button data-mk="${i}" ${i>n||i>5?'disabled':''} class="${A[i]!=null?'ok':''}" aria-pressed="${i==k}">${o.t}</button>`).join('')}</div>${opt}</section>`};
const mkTry=(c,k,v)=>{const own=[...S.mk[c]||[]];if(k!=null)own[k]=v;trying={k:'dress',x:'own'+(c+1),own,mk:k,v}};
const mkPick=i=>{const c=mkc(),n=mkn(c),k=mkK??n;if(k>5||S.mk[c]?.[k]==null&&!mkCan(c,k))return;const v=k==2?c*3+i:i,A=S.mk[c]??=[];
 if(A[k]!=null){A[k]=v;if(c==3)S.mk4=[...A];mkTry(c);trying.mk=k;trying.v=v;beep(520,.08);save();return}
 if(trying?.mk!=k||trying.v!=v){mkTry(c,k,v);beep(520,.08);return}
 const p=MKP[c][k];if(S.coins<p){toast('Не хватает: '+coins(p-S.coins));beep(150);return}
 S.coins-=p;A[k]=v;if(c==3)S.mk4=[...A];mkK=null;xp(8);chord([523,659,784]);
 if(k<5){mkTry(c);toast(mkCan(c,k+1)?`${OWN[k].t}: готово! Дальше ${OWN[k+1].t.toLowerCase()}.`:`${OWN[k].t}: готово! Дальше после новой сцены.`);done();return}
 trying=null;const w='dressown'+(c+1);if(!S.own.includes(w))S.own.push(w);S.wear.dress='own'+(c+1);const r={e:30,g:['chest']};reward(r);TWN.on('dress',{c});done();chord([392,523,659,784,1047]);
 bg=CH[DCH[c]]?.bg||'festival';stage(bg,`<div class="who dl lit">${dolly(S.wear)}</div>`);$('#toast').classList.remove('on');FX.flashes($('#stage'),6);FX.confetti(120);show_(`<h2>${mkT(c)}: готово</h2><p>${MKT[c]}</p>${rcards(r)}<button class="btn mid" data-a="0">Надеть и выйти</button>`,'has');dlgQ=()=>{close();done();story()}};
// ---------- новое по уровням ----------
// S.un: до какого уровня игрок уже видел рассказ о новинках
const NEWS=[[3,'town','Город','Внизу появилась вкладка «Город». Там подарок на каждый день и дорога сезона с наградами.'],
[5,'cat','Пуговица и альбом','Кошка ателье будет приносить записки с особыми заказами, а в городе открылся альбом наклеек.'],
[4,'now','Афиша событий','Карточки слева от клиентов показывают, что сейчас идёт в городе. Первая карточка, афиша, знает планы на неделю вперёд.',1],
[6,'evening','Вечера и колесо огней','Каждый заказ наполняет корзинку вечера и даёт жетоны. На вечере своя доска, подарки и сценки.',1],
[7,'look','Образ дня','Наряди Какусю на тему дня, а потом выбери лучшие чужие образы. За это дают энергию.'],
[6,'bush','Шелковица','Деревце в подарок. Коконы на нём растут сами, энергия не нужна.'],
[8,'fair','Ярмарка','На площади открылся отдельный стол. Билеты на него приносят твои заказы.'],
[9,'x2','Сила ×2','Нажми инструмент, потом кнопку «×1». С силой ×2 вещь выходит на уровень выше и стоит 2 энергии.'],
[12,'x4','Сила ×4','Инструменты стали ещё сильнее: 4 энергии за вещь на два уровня выше.'],
[4,'wheel','Колесо маяка','Поворот в подарок каждый день и второй за пять заказов. Все шансы честно написаны под знаком «?».',1],
[6,'week','Задания недели','Семь заданий до понедельника и три сундука. Одно задание можно заменить.',1],
[7,'cups','Достижения','Полка с кубками. Прошлые успехи уже засчитаны.',1],
[9,'pairs','Найди пару','Открывай карточки и ищи одинаковые. Три партии в день с наградой.',1],
[10,'fish','Рыбалка на пирсе','Закинь удочку и собери альбом из двенадцати морских жителей.',1],
[11,'gala','Гранд-показ','Большой конкурс месяца: собери три образа и поборись за кубок и особое платье.',1],
[12,'cats','Кошкин двор','Налей сливок, расставь игрушки и жди пушистых гостей.',1],
[13,'ship','Корабль в порту','Собери вещи для шести ящиков, и корабль уйдёт в плавание.',1],
[14,'dig','Клад на пляже','Лопатки приходят, пока ты тратишь энергию. Копай и ищи сундук.',1],
[15,'loto','Портовое лото','Билет на неделю. Бочонки приносят заказы.',1],
[16,'rush','Курьер','Соседи прибегают со срочными просьбами. Платят вдвое больше порта.',1]];
// Чаепитие за монеты: до трёх раз в день, каждый следующий вдвое дороже. S.tb = [день, сколько раз]
const TBP=[300,600,1200],TBE=40,tbn=()=>Array.isArray(S.tb)&&S.tb[0]==today()?Math.min(3,Math.max(0,S.tb[1]|0)):0;
const teaUI=()=>{const n=tbn(),p=TBP[n];if(S.tut!=99||!p||S.coins<p||!$('#dlg').hidden)return false;beep(150);
 plain(`<h2>Энергия кончилась</h2><div class="row nw"><span class="ic">${MORE.svg('tea',2)}</span><span>Она копится сама: +1 каждые ${esec()<120?esec()+' с':Math.round(esec()/60)+' мин'}. А можно устроить чаепитие за монеты.</span></div><button class="btn" data-a="1">+${TBE} энергии за ${coins(p)}</button><button class="btn alt" data-a="0">Подожду</button><p class="tbn">Сегодня можно ещё ${3-n} ${plural(3-n,'раз','раза','раз')}.</p>`);
 $('#box [data-a="0"]').focus();let t0=Date.now();dlgQ=i=>{const w=Date.now()-t0;t0=Date.now();if(i&&w>=0&&w<500)return;if(i&&tbn()!=n){close();teaUI();return}if(i&&S.coins>=p){S.coins-=p;S.tb=[today(),n+1];const g=addE(TBE);chord([440,554,659]);toast(`${eT(g,TBE)}. Приятного чаепития!`)}close();done()};return true};
const newsPic=k=>{try{return newsPic1(k)}catch{return ICON.gift}},newsPic1=k=>k=='podium'?LEAGUE_PIC.svg('tiles.podium'):/^cf-/.test(k)?CRAFTPIC[k.slice(3)](api):k=='town'?MORE.svg('town'):k=='cat'?MORE.cat:k=='look'||k=='fair'?MORE.svg('tiles.'+k):k=='bush'?MORE.svg('bush',5):k=='now'?EVART.svg('afisha'):k=='evening'?EVART.svg('kolokol'):k=='cats'?PETS.svg('tiles.cats'):/^x\d$/.test(k)?MORE.svg(k):PARK.svg('tiles.'+k);
const intro=()=>{if(!S||S.tut!=99||S.un>=S.lvl&&S.n2||!$('#dlg').hidden)return;const l=NEWS.filter(n=>n[0]<=S.lvl&&(n[0]>S.un||!S.n2&&n[4])).sort((a,b)=>a[0]-b[0]);const seen=()=>{S.un=Math.max(S.un,S.lvl);S.n2=1};if(l.some(n=>n[1]=='bush')&&!S.b.some(o=>o?.g=='bush')&&!S.gift.includes('bush'))S.gift.push('bush');if(!l.length){seen();save();return}
 plain(`<h2>${l.length>1?'Открылось новое':l[0][2]}</h2>${l.length>4?`<div class="nws nw">${l.map(n=>`<div><span class="ic">${newsPic(n[1])}</span><b>${n[2]}</b></div>`).join('')}</div><p>Почти всё это ждёт в «Городе». Пробуй по одному, спешить некуда.</p>`:l.map(n=>`<div class="row nw"><span class="ic">${newsPic(n[1])}</span><span>${l.length>1?`<b>${n[2]}.</b> `:''}${n[3]}</span></div>`).join('')}<button class="btn mid" data-a="0">Здорово</button>`);chord([523,659,784,1047]);dlgQ=()=>{seen();close();done()}};
// ---------- диалоги ----------
const show_=(h,cls)=>{const d=$('#dlg');d.className=cls;put($('#box'),h);$('#box')._h=null;if(d.hidden)opener=document.activeElement;d.hidden=false;$('#app').inert=true;$('#tut').hidden=true;$('#box').scrollTop=0;d.style.setProperty('--bh',(innerHeight-$('#box').getBoundingClientRect().top-14)+'px');($('#box .btn:not(:disabled)'))?.focus({preventScroll:true})};
const plain=h=>{$('#toast').classList.remove('on');show_(h,'plain')};
let opener;
const close=()=>{$('#dlg').hidden=true;$('#app').inert=false;dlgQ=null;if(opener?.isConnected)opener.focus({preventScroll:true});tutor()};
const roomP=ids=>PLACE.room(ids)||room(ids);
const back=b=>b=='room'?roomP(S.room):PLACE.scene(b)||S3[b]||SCENES2[b]||scene(b=='archive'?'office':b);
const stage=(bg,who)=>FX.stage($('#stage'),back(bg),who);
let bg='quay';
// Новые чувства: лицо берётся самое близкое из нарисованных, остальное делают движение и знак (style: .who[data-m])
const MOOD={sad:'worried',scared:'surprised',suspect:'worried',angry:'worried',shy:'happy',thrill:'surprised'},mface=(w,m)=>MOOD[m]?LIVE?.ok?.(w)&&m=='angry'&&'ines bian marg zoya vikt roza tess dara tata'.includes(w)?'angry':MOOD[m]:m;
const MSIGN={sad:'<path d="M12 3c4 6 6 8 6 12a6 6 0 0 1-12 0c0-4 2-6 6-12z" fill="#7cc4ff" stroke="#fff" stroke-width="1.500"/>',scared:'<path d="M10 3h4l-1 12h-2zM10 18h4v4h-4z" fill="#ffd25e" stroke="#2a1650" stroke-width="1.200"/>',suspect:'<path d="M7 8a5 5 0 1 1 7 5c-1.500.8-2 1.500-2 3" fill="none" stroke="#2a1650" stroke-width="5" stroke-linecap="round"/><path d="M7 8a5 5 0 1 1 7 5c-1.500.8-2 1.500-2 3" fill="none" stroke="#ffd25e" stroke-width="2.600" stroke-linecap="round"/><circle cx="12" cy="20.500" r="2" fill="#ffd25e" stroke="#2a1650"/>',angry:'<path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" fill="none" stroke="#fff" stroke-width="5"/><path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" fill="none" stroke="#ff4f3d" stroke-width="2.600"/>',shy:'<g fill="#ff8fb0" stroke="#fff"><path d="M8 13C3 9 3 6 5 5s3 1 3 2c0-1 1-3 3-2s2 4-3 8zM17 21c-4-3-4-5-2.500-6s2.500 1 2.500 1.500c0-.5 1-2.500 2.500-1.500S21 18 17 21z"/></g>',thrill:'<path d="M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z" fill="#ffd25e" stroke="#fff" stroke-width="1.300"/>'},msign=m=>MSIGN[m]?`<svg class="mo" viewBox="0 0 24 24" aria-hidden="true">${MSIGN[m]}</svg>`:'';
const card=(w,t,b,m='calm')=>{const h=hue;if(VIVID.test(bg))hue=1;stage(bg,`<div class="who" data-w="${w}" data-m="${m}">${face(w,mface(w,m),'bust')}${msign(m)}</div>`);hue=h;heart(w);show_(`<h2>${CAST[w].n}</h2><p>${LOOK.say(t)}</p>${b}`,'has')};
// Четвёртое поле реплики меняет место: оно держится до конца сцены
const run=(l,end,i=0,on)=>{for(const x of l.slice(0,i))if(x[3])bg=x[3];const f=()=>{if(i>=l.length){close();end();return}on?.(i);const[w,t,m,b]=l[i++];if(b)bg=b;card(w,t,'<button class="btn mid" data-a="0">Дальше</button>',m);dlgQ=f};f()};
// Значимый выбор: сердечко над героем. Мелкие (на единицу) и сюжетные выборы ничем не помечаем, чтобы не выдавать развилки
const react=(k,v)=>{hrt=null;const b=BOND.find(q=>q[1]==k);if(!b||typeof v!='number'||Math.abs(v)<2||again_)return;hrt={w:b[0],v}};
let hrt=null,again_=0;const heart=w=>{if(!hrt||hrt.w!=w)return;const e=document.createElement('span');e.className='hrt'+(hrt.v<0?' bad':'');e.setAttribute('role','status');e.setAttribute('aria-label',hrt.v>0?'Отношения стали теплее':'Отношения стали прохладнее');e.innerHTML=`<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C2 14 1 9 1 6.500a5.500 5.500 0 0 1 11-1.500 5.500 5.500 0 0 1 11 1.500C23 9 22 14 12 21z" fill="${hrt.v>0?'#ff5a78':'#8d9bb8'}" stroke="#fff" stroke-width="1.500"/></svg>`;hrt=null;$('#stage .who')?.append(e)};
const ask=(t,q,end)=>{card('taya',t,q.map((o,i)=>`<button class="btn alt" data-a="${i}">${o[0]}</button>`).join(''),'calm');const t0=Date.now();dlgQ=i=>{if(Date.now()-t0<600)return;const[,k,v,w,r,m]=q[i];S.ch[k]=typeof v=='string'?v:(S.ch[k]||0)+v;react(k,v);const n=q[i][6],b=Array.isArray(n)?n:n?.l||[];run([[w,r,m||'happy'],...b],()=>n?.q?ask(n.t,n.q,end):end())}};
// Во время обучения слова об улике ждут, чтобы не закрыть то, на что показывает рука
const cq=[],clueT=m=>$('#tut').hidden?toast(m):cq.push(m);
const gain=x=>{if(x.gift&&!S.b.some(o=>o?.g==x.gift)&&!S.gift.includes(x.gift))S.gift.push(x.gift);
 // Подарок без рисунка не дарим: в гардеробе было бы пусто
 if(x.own&&!S.own.includes(x.own)&&Object.keys(WEAR).some(k=>WEAR[k].some(w=>id(k,w[0])==x.own))){S.own.push(x.own);setTimeout(()=>toast('Подарок! Загляни в гардероб.'),2300)}
 if(x.clue&&!S.clues.some(c=>cid(c)==x.clue[0])){S.cq??=S.clues.length;S.clues.push(x.clue[0]);setTimeout(()=>clueT('Новая улика: '+x.clue[1]),250)}};
// Отступления: открываются между главными сценами и потом доступны всегда
// from и to (год-месяц-день) ограничивают сцену сроком события
const inTime=x=>(!x.from||Date.now()>=new Date(x.from+'T00:00'))&&(!x.to||Date.now()<=new Date(x.to+'T23:59:59'));
const sideOpen=x=>!S.side[x.id]&&inTime(x)&&(!x.need||S.side[x.need])&&(x.fest?S.cap>0||S.sc>0:S.cap>x.c||S.cap==x.c&&S.sc>=x.at);
// Сама игра зовёт только в сцены нынешней главы, прошлые ждут во вкладке
const sideNow=x=>sideOpen(x)&&(x.fest||x.c==S.cap||x.must&&S.cap<3);
const side=(x,again)=>{again_=again?1:0;if(S.was?.[0]==S.cap+':'+S.sc)S.ch={...S.was[1]};delete S.was;S.sw={...S.ch};save();bg=x.bg;hue=x.fest?null:+(x.c>15||x.c==15&&x.at>4);run(val_(x.l),()=>ask(x.t||'Как поступит Какуся?',val_(x.q),()=>{hue=null;
  if(again){again_=0;S.ch=S.sw;delete S.sw;save();go('vs');return}
  delete S.sw;S.side[x.id]=1;const g=addE(15);TWN.on('scene');toast((x.fest?'С праздником! ':'Отступление пройдено! ')+eT(g,15));gain(x);done();story()}))};
// Праздник зовёт только в паузе: новой сцены нет, после прошлой сдан хотя бы один заказ. Кто не дождался, найдёт его во вкладке «История».
// Начатую сцену (S.pos) не перебиваем ничем: после перезагрузки сначала она
let scDone=-1,scAt=0;const pause=()=>!rdy()&&S.done!=scDone&&Date.now()-scAt>2e4;
const offer=()=>{if(!C0()||S.pos?.[0]==S.cap+':'+S.sc)return false;const x=SIDE.find(x=>sideNow(x)&&(x.must||!S.side['-'+x.id])&&(!x.fest||pause()));if(!x)return false;if(x.must){side(x);return true}
 bg=x.bg;card(x.w,`${x.fest?'Праздник':x.love?'Приглашение на свидание':'Отступление'}: «${x.h}». ${x.sum}`,'<button class="btn" data-a="0">Пойти</button><button class="btn alt" data-a="1">Не сейчас</button>');
 const t0=Date.now();dlgQ=i=>{if(Date.now()-t0<600)return;close();if(i){S.side['-'+x.id]=1;save();toast('Сцена ждёт во вкладке «История»'+(x.fest?' до конца праздника':''));story()}else side(x)};return true};
const story=()=>{story1();if($('#dlg').hidden)intro()};
const story1=()=>{if(S.sw&&$('#dlg').hidden){S.ch=S.sw;delete S.sw;save()}const C=C0();if(!C||gameOn||S.sc>=C.sc.length||!$('#dlg').hidden)return;if(!['p'+S.cap,'f'+S.cap].includes(S.pos?.[0])&&offer())return;const s=C.sc[S.sc],n=pos(),at=C.at[S.sc];
 // Реплики между сценами. В новых главах шаги идут по два, поэтому играем все пропущенные по порядку, до своей сцены
 let k=n<at&&C.inter[n]&&S.im!=S.cap+':'+n?n:null;if(S.cap>2){const[c,w]=String(S.im).split(':'),was=c==S.cap?+w:-1;k=Object.keys(C.inter).map(Number).filter(k=>k>was&&k<=n&&k<=at).sort((a,b)=>a-b)[0]}
 if(k!=null){const im=S.cap+':'+k;bg=C.sc[Math.max(0,S.sc-1)].bg||'quay';run([val_(C.inter[k])],()=>{S.im=im;save();draw();if(S.cap>2)story()});return}
 if(n<at)return;
 if(s.show){if(['p'+S.cap,'f'+S.cap].includes(S.pos?.[0]))show(S.cap);else draw();return}bg=s.bg||'quay';const sk=S.cap+':'+S.sc;if(S.was?.[0]==sk)S.ch={...S.was[1]};else{S.was=[sk,{...S.ch}];save()}
 const end=()=>{const i=S.sc++;gain(s);TWN.on('scene');if(S.sc>=C.sc.length){chEnd();return}scDone=S.done;scAt=Date.now();if(S.cap>2){const g=addE(20);if(!s.clue)toast(eT(g,20))}else if(S.cap||i){refill();if(!s.clue)toast('Энергия восстановлена')}fill();done()};
 const q=val_(s.q),q2=s.q2,two=()=>q2?ask(q2[0],q2[1],end):end(),aft=s.play&&val_(s.aft)||[];
 const L=val_(s.l),z=aft[aft.length-1]||L[L.length-1],p=S.pos?.[0]==sk?S.pos:[sk,0],mark=g=>i=>{S.pos=[sk,i,...g];save()};
 const quiz=()=>q?ask(z[1].length>120?'Что ответит Какуся?':z[0]=='taya'?z[1]:`${CAST[z[0]].n.split(',')[0]}: «${z[1].replace(/[«»]/g,'')}»`,q,two):two(),tail=i=>run(aft,quiz,i,mark([1]));
 // Мини-игра сыграна, а страницу закрыли: продолжаем с реплик после неё
 if(s.play&&p[2]){for(const x of L)if(x[3])bg=x[3];tail(Math.max(0,Math.min(p[1],aft.length-1)));return}
 run(L,s.play?()=>mini(s.play,()=>{S.pos=[sk,0,1];save();tail(0)}):quiz,Math.min(p[1],L.length-1),mark([]))};
// Мини-игра внутри сцены: play:[какая, задание]. Нет файла или ошибка: сцена идёт дальше
let gameOn=0;const MINI={};
const mini=([k,x],end)=>{let used=0;const f=()=>{if(used)return;used=1;gameOn=0;end()};if(!MINI[k]){f();return}gameOn=1;try{MINI[k].open(x,f)}catch(e){console.error(e);f()}};
// Глава без показа кончается обычной сценой
const chWin=(P,n,btn,f)=>{const C=C0(),pc=C=>back(C.bg||C.sc[0].bg||'quay');plain(`<div class="lv ch"><div class="lv-m"><i>${pc(P)}</i></div><h2>Глава пройдена!</h2><p>${P.title}</p></div>${rcards({c:50*n},'',[[ICON.e,'','полный запас'],...(P.sc[P.sc.length-1].show?[[ICON.x,n+' из 3',plural(n,'звезда','звезды','звёзд')]]:[])])}${C?`<div class="nxt"><span class="ic">${pc(C)}</span><span>Дальше: <b>${C.title.replace(/^Глава/,'глава')}</b></span></div>`:'<p style="margin:12px 0 0;font-size:15px">Продолжение уже шьётся. Заказы идут дальше, а шаги копятся впрок.</p>'}${btn}`);chord([392,523,659,784,1047,1319]);FX.confetti(130);setTimeout(()=>{if($('#box .ch'))FX.confetti(110)},1700);const t0=Date.now();dlgQ=i=>{if(Date.now()-t0<500)return;close();f(i)}};
const chEnd=(n=1)=>{const P=C0();nextCh(n);done();const C=C0();chWin(P,n,`${C&&ready4()?'<button class="btn" data-a="1">Читать дальше</button><button class="btn alt" data-a="0">Вернуться к столу</button>':'<button class="btn mid" data-a="0">К столу</button>'}`,i=>{if(i)story();else go('vb')})};
// ---------- показ ----------
// Тема «*» у платья главы: оно сшито для показа и подходит к любой теме. own: оно же в записанных образах
const parts=(w=S.wear)=>Object.keys(SLOTS).map(k=>WEAR[k].find(x=>x[0]==(k=='dress'&&w[k]=='own'?'own1':w[k]))||WEAR[k][0]);
const hits=(w,t)=>w[3]&&(w[3]==t||w[3]=='*');
const score=(t,W)=>parts(W).reduce((a,w)=>a+w[4]*(hits(w,t)?2:1),0),stars=t=>{const p=score(t);return p>=14?3:p>=8?2:1};
// C.cond: условие показа, сколько вещей какой темы нужно для трёх звёзд. Платье главы подходит к любой
const lack=C=>C?.cond?Object.entries(C.cond).reduce((a,[t,n])=>a+Math.max(0,n-parts().filter(w=>w[3]==t).length),0)>parts().filter(w=>w[3]=='*').length:false;
const starsC=(t,C)=>Math.min(stars(t),lack(C)?2:3),condT=C=>C?.cond?` ${lack(C)?`Условие трёх звёзд, вещи ${Object.keys(C.cond).length>2?'трёх':'двух'} тем`:'Условие показа выполнено'}: ${Object.entries(C.cond).map(([t,n])=>`«${THEME[t]}» ${Math.min(n,parts().filter(w=>w[3]==t).length)} из ${n}`).join(', ')}.${parts().some(w=>w[3]=='*')?' Платье главы заменяет одну любую.':''}`:'';
const verdict=(t,C)=>{const a=parts(),ok=w=>hits(w,t)||!!w[3]&&!!C?.cond?.[w[3]],hit=a.filter(ok).length,off=a.filter(w=>w[3]&&!ok(w)),nm=C?.cond?Object.keys(C.cond).map(k=>THEME[k]).join(', ').replace(/, ([^,]*)$/,' и $1'):THEME[t];return[
 ['Тема',hit>=3?`Тему видно с последнего ряда: «${nm}» от шляпы до каблука.`:hit?`Намёк на тему есть, вещей в тему: ${hit}.`:'Тему пришлось угадывать всем городом.'],
 ['Цельность',off.length?`${off[0][1]} из другой сказки.`:'Ничего лишнего, образ собран.'],
 ['Смелость',S.wear.hat!='none'&&S.wear.neck!='none'?'Шляпа, украшение и ни капли сомнений.':'Хочется ещё одну деталь: шляпу или украшение.']]};
const show=c=>{if(c>S.cap||c==S.cap&&!showOn()||!CH[c]?.sc[CH[c].sc.length-1].show)return;const C=CH[c],t=S.ch[C.th]||['sea','snow','fire'][c]||'snow',d=DCH.indexOf(c),first=S.cap==c;bg=C.bg;
 const A='p'+c,P='f'+c,at0=k=>first&&S.pos?.[0]==k,mark=(k,n)=>first?i=>{S.pos=[k,i,n];save()}:null;
 const fin=n=>run(first?C.fin(S,n):[['efim',n>2?'Опять три звезды. Ступени маяка уже не вмещают зрителей.':'Хорошо! Но я видел в твоём гардеробе вещи поярче.',n>2?'surprised':'calm']],()=>{
    if(first){gain(C.sc[C.sc.length-1]);if(c==CH.length-1){chEnd(n);return}nextCh(n);done();go(S.cap<CH.length?'vb':'vs');chWin(C,n,'<button class="btn mid" data-a="0">Дальше</button>',()=>story())}else{done();go('vs')}},at0(P)?S.pos[1]:0,mark(P,n));
 const out=()=>{const n=starsC(t,C);
  run(first?val_(C.sc[C.sc.length-1].l):[['efim','Ещё один выход? Маяк всегда за!','happy']],()=>{bg=C.bg;stage(bg,`<div class="who dl lit">${dolly(S.wear)}</div>`);[196,196,262].forEach((f,i)=>setTimeout(()=>beep(f,.25,'triangle'),i*170));FX.curtain(()=>{FX.flashes($('#stage'),n*3);if(n>1)setTimeout(()=>FX.confetti(n>2?130:60),n*350);[523,659,880].slice(0,n).forEach((f,i)=>setTimeout(()=>beep(f,.3,'triangle'),420+i*350));
   $('#toast').classList.remove('on');show_(`${starRow(n).replace('class="stars"','class="stars go n'+n+'"')}${verdict(t,C).map(([a,b])=>`<div class="row"><span><b>${a}.</b> ${b}</span></div>`).join('')}<p style="text-align:center;margin:10px 0 0">Очки образа: ${score(t)}.${n<3?(score(t)<14?' Для трёх звёзд нужно 14.':'')+condT(C):''}</p><button class="btn mid" data-a="0">Дальше</button>`,'has');chord([392,523,659,784,1047]);
   const t0=Date.now();dlgQ=()=>{if(Date.now()-t0<450)return;S.shows[c]=Math.max(S.shows[c]||0,n);if(first)TWN.on('show',{c,n,wear:WD(S.wear)});TWN.look(WD(S.wear),{c,n});fin(n)}})},at0(A)?S.pos[1]:0,mark(A))};
 // Закрыли посреди показа: продолжаем с той же реплики
 if(at0(P)){fin(S.pos[2]);return}
 if(at0(A)){out();return}
 card('taya',`Тема показа: ${THEME[t]}. Сейчас образ тянет на ${starsC(t,C)} из 3 звёзд. Вещи в тему дают двойные очки.${condT(C)}${first&&d>=0&&d<DN&&mkn(d)<6?' Платье главы ещё не дошито.':''}`,'<button class="btn" data-a="0">Выйти к зрителям</button><button class="btn alt" data-a="1">Сначала в гардероб</button>');
 dlgQ=i=>{if(i==1){close();go('vw');return}out()}};
// ---------- вкладки ----------
const curTheme=()=>{const C=C0();return C&&S.ch[C.th]};
const readyShow=()=>{const C=C0();return C&&S.sc==C.sc.length-1&&!!C.sc[S.sc].show};
const tabs=()=>{const cheap=ROOM.find(r=>!S.room.includes(r[0]));for(const b of $$('#tabs button')){const v=b.dataset.v;b.setAttribute('aria-selected',v==tab);b.classList.toggle('dot',v=='vr'?tab!='vr'&&(!!cheap&&S.coins>=cheap[2]||!!opt(()=>SHF.m.dot())):v=='vw'?tab!='vw'&&(!!readyShow()&&starsC(curTheme(),C0())<3||!!mkNext()&&S.coins>=mkNext().p):v=='vt'?tab!='vt'&&(TWN.dot()||S.lvl>=8&&FR.dot()):v=='vs'?tab!='vs'&&(showOn()||SIDE.some(sideNow)||S.clues.length>(S.cq??S.clues.length)):v=='vb'?tab!='vb'&&OA().some(o=>pick(o)):false)}
 $('#day').classList.toggle('dot',!!S.day?.t.some(t=>!t.got&&t.n>=DAILY[t.i][1])||live().some(e=>e.kind=='goal'&&S.evp[e.id]?.n>=e.n&&!S.evp[e.id].got))};
const looks=()=>{const d=dolly(trying?{...S.wear,[trying.k]:trying.x,own:trying.own}:S.wear);for(const e of $$('#app .dl'))put(e,d);put($('#side .rm'),roomP(S.room)+FX.life(S.room))};
const roomUI=()=>{const n=S.room.length;put($('#vr'),`<div class="pic">${roomP(S.room)}${FX.life(S.room)}<div class="dl">${dolly(S.wear)}</div></div><div class="ls"><h2>Мастерская Агаты</h2><p>${n<ROOM.length?`Восстановлено: ${n} из ${ROOM.length}. Каждая вещь прибавляет 5 к запасу энергии.`:`Всё восстановлено! Запас энергии: ${emax()}.`}</p>${ROOM.map(([id,t,p,d])=>{const on=S.room.includes(id);return`<button class="w${on?' on':S.coins<p?' no':''}" data-r="${id}" ${on?'aria-disabled="true"':''}>${FX.spot(id,()=>PLACE.full()||room(ROOM.map(r=>r[0])))}<span>${t}<small>${d}</small></span><em>${on?'Готово':coins(p)}</em></button>`}).join('')}</div>`)};
let SHF=null;const shelf=()=>{if(!SHF)return;let e=$('#mi');if(!e){e=SHF.e??=Object.assign(document.createElement('div'),{id:'mi',className:'mi'});$('#vr .pic')?.after(e)}try{SHF.m.mount(e)}catch(x){console.error(x)}};
const id=(k,x)=>['none','work','plain','curls'].includes(x)?x:k+x;
// Зеркало: внешность Какуси (mirror.js). Новичку предлагаем один раз, пока выбора ещё не было
const mirBtn=()=>MIR?`<button class="mirb" id="mir">${MIR.ICON}<span>Зеркало<small>Глаза, волосы, лицо, очки</small></span>${S.lk?'':'<em>новое</em>'}</button>`:'';
const mirror=(end,first)=>MIR.open(()=>{TWN.on('lk');draw();end?.()},first);
const hello=end=>{if(!MIR||S.lk||S.cap||S.sc||S.done){end();return}const p=l=>`<span>${portrait('taya','happy','face',l)}</span>`;plain(`<h2>Это Какуся</h2><div class="mirf">${p([3,5,0,7,0,1])+p([0])+p([8,2,0,9,2,1])}</div><p>Хозяйка ателье и главная героиня. Выбери ей цвет глаз, волос и кожи. Потом всё можно поменять в гардеробе, у зеркала.</p><button class="btn mid" data-a="1">Подойти к зеркалу</button><button class="btn alt mid" data-a="0">Пропустить</button>`);
 const t0=Date.now();dlgQ=i=>{if(Date.now()-t0<400)return;if(i){mirror(end,1);return}S.lk=[...LOOK.ZERO];save();close();end()}};
// Гардероб: разделы, поиск и плитки в closet.js. Над плитками кнопка «Зеркало»
// Вещи Подиума не лежат в S.own: их выдаёт league.js по своим шагам
let POD=null;const has1=x=>S.own.includes(x)||!!POD?.has(x);
const CLO=CLOSET({get S(){return S},has:has1,pod:(k,x)=>!!POD?.mark(k,x),WEAR,SLOTS,THEME,ICON,id,beep,doll:dolly,draw:()=>shop()});
// Что сейчас примеряют и ещё не куплено: название, цена, как изменятся очки. Покупает только кнопка в полосе внизу
const tryW=()=>{if(!trying)return null;const t=curTheme(),W={...S.wear,[trying.k]:trying.x};if(trying.mk!=null){const c=mkc(),k=trying.mk;if(k>5||trying.v==null||S.mk[c]?.[k]!=null)return null;return{n:OWN[k].o[trying.v],p:MKP[c][k],mk:k,note:`Шаг ${k+1} из 6. Готовое платье подходит к любой теме.`}}
 const w=WEAR[trying.k].find(y=>y[0]==trying.x);if(!w||!w[2]||has1(id(trying.k,w[0])))return null;const a=score(t),b=score(t,W),d=b-a;return{n:w[1],p:w[2],k:trying.k,x:w[0],d,note:t?`Очки образа: ${a} → ${b}. ${w[3]=='*'?'Подходит к любой теме.':w[3]==t?'В тему показа, очки двойные.':w[3]?`Тема «${THEME[w[3]]}», а на показе «${THEME[t]}».`:'Без темы.'}`:`Очки образа: ${a} → ${b}.${w[3]?` Тема: ${w[3]=='*'?'любая':THEME[w[3]]}.`:''}`}};
const buyBar=()=>{let e=$('#buy');if(!e){e=document.createElement('div');e.id='buy';$('#view').append(e)}const q=tab=='vw'?tryW():null;e.hidden=!q;$('#vw').classList.toggle('byt',!!q);if(!q)return;const no=q.p-S.coins;
 put(e,`<span><b>${q.n}</b><small>${q.d?`<i class="${q.d>0?'up':'dn'}">${q.d>0?'+'+q.d:q.d}</i> `:''}${q.note}</small></span><button class="btn alt" id="bno" aria-label="Снять, не покупать">Снять</button><button class="btn" id="byes" ${no>0?'disabled':''} aria-label="${no>0?'Не хватает: '+coins(no):'Купить за '+coins(q.p)}">${no>0?`Ещё ${nums(no)}`:`Купить ${nums(q.p)}`}${ICON.c}</button>`)};
// Разбор образа для показа: очки, условия, чего не хватает. Та же арифметика, что и на самом показе
const lookCard=()=>{const t=curTheme(),C=C0();if(!t)return'';const W=trying&&trying.mk==null?{...S.wear,[trying.k]:trying.x}:S.wear,P=parts(W),sc=score(t,W),li=(ok,a)=>`<li class="${ok?'ok':''}">${ok?'✓':'•'} ${a}</li>`,need=Math.max(0,14-sc),fit=P.filter(w=>hits(w,t)),star=P.find(w=>w[3]=='*');
 const cond=Object.entries(C?.cond||{}).map(([k,n])=>{const h=P.filter(w=>w[3]==k).length;return li(h>=n,`вещи «${THEME[k]}»: ${Math.min(h,n)} из ${n}`)}).join(''),miss=C?.cond?Object.entries(C.cond).reduce((a,[k,n])=>a+Math.max(0,n-P.filter(w=>w[3]==k).length),0):0,st=P.filter(w=>w[3]=='*').length,okc=miss<=st;
 const n=Math.min(sc>=14?3:sc>=8?2:1,okc?3:2);
 return`<div class="lkc"><b>Тема показа: ${THEME[t]}</b>${starRow(n)}<ul>${li(sc>=14,`очки: ${sc} из 14${need?`, не хватает ${need}`:''}`)}${li(fit.length>0,fit.length?`в тему: ${fit.map(w=>w[1].toLowerCase()).join(', ')}. Их очки двойные`:'пока ничего в тему, такие вещи дают двойные очки')}${cond}${star?li(true,`«${star[1].replace(/[«»]/g,'')}» подходит к любой теме${miss&&C?.cond?' и заменяет одну вещь из условия':''}`):''}</ul>${n<3?`<small>${need?'Надень вещь со значком темы: её очки считаются дважды.':'Очков хватает. Осталось условие по темам.'}</small>`:'<small>Образ готов на три звезды!</small>'}</div>`};
const shop=()=>{const t=curTheme(),n=mkNext();buyBar();CLO.draw({trying,head:mirBtn(),theme:t,own:mkOn()&&mkUI,dot:!!n&&S.coins>=n.p,score:score(t,trying&&trying.mk==null?{...S.wear,[trying.k]:trying.x}:S.wear),goal:14,note:t?lookCard():S.own.length<9?'Нажми на вещь, чтобы примерить. Купить её можно кнопкой внизу.':''})};
const hearts=n=>`<span class="hr" role="img" aria-label="${n} из 5">${[1,2,3,4,5].map(i=>`<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C2 14 1 9 1 6.500a5.500 5.500 0 0 1 11-1.500 5.500 5.500 0 0 1 11 1.500C23 9 22 14 12 21z" fill="${i<=n?'#e8505b':'#cfdedb'}"/></svg>`).join('')}</span>`;
const met=w=>SIDE.some(x=>S.side[x.id]&&x.w==w)||CH.some((C,c)=>C.sc.some((s,i)=>(c<S.cap||c==S.cap&&i<S.sc)&&(s.w==w||(Array.isArray(s.l)?s.l:val_(s.l)).some(l=>l[0]==w))));
// Слово под сердечками: только то, что уже сложилось. у романов слова свои
const LOVE=['lev','damir',SUITOR],bondW=(w,n)=>n<=0?'Знакомы':LOVE.includes(w)?['Приглядываетесь','Тянет поговорить','Доверяете друг другу','Очень близки','Дороги друг другу'][n-1]:['Узнаёте друг друга','Привыкаете друг к другу','Доверяете','Близкие люди','Как семья'][n-1];
// Улики на доске: глава и сцена, где нашли. Для отступлений глава та, после которой они открываются
const CLAT={};CH.forEach((C,c)=>C.sc.forEach((s,i)=>{if(s.clue)CLAT[s.clue[0]]={c,re:c+':'+i,h:s.h}}));for(const x of SIDE)if(x.clue)CLAT[x.clue[0]]={c:x.c,sd:x.id,h:x.h};
// S.cq: сколько улик игрок уже рассмотрел. Новые помечены, пока их не открыли
const clues=()=>S.clues.map((c,i)=>Array.isArray(c)?{i,id:c[0],n:c[1],t:c[2]}:CLUE[c]&&{i,id:c,n:CLUE[c][1],t:CLUE[c][2]}).filter(Boolean),clNew=q=>q.i>=(S.cq??S.clues.length);
// Нить тянется только между найденными уликами. Пары лежат в CLINK (extras.js)
const linked=q=>{const l=clues();return opt(()=>CLINK).filter(p=>p.includes(q.id)).map(p=>l.find(y=>y.id==(p[0]==q.id?p[1]:p[0]))).filter(Boolean)};
const clueUI=k=>{const L=clues(),i=L.findIndex(q=>q.id==k);if(i<0)return;const q=L[i],a=CLAT[q.id],ln=linked(q);S.cq=Math.max(S.cq??0,q.i+1);save();plain(`<div class="clb"><i aria-hidden="true"></i><h2>${q.n}</h2><p>${q.t}</p>${a?`<small>${CH[a.c]?.title||'Отступление'}. Сцена «${a.h}»</small>`:''}</div>${ln.length?`<h3 class="wyh">Связано с</h3><div class="cln">${ln.map((y,j)=>`<button class="btn alt" data-a="${10+j}">${y.n}</button>`).join('')}</div>`:''}<div class="cln">${i?'<button class="btn alt" data-a="2">‹ Прежняя</button>':''}${i<L.length-1?'<button class="btn alt" data-a="3">Следующая ›</button>':''}</div>${a?'<button class="btn mid" data-a="1">Перечитать эту сцену</button>':''}<button class="btn alt mid" data-a="0">К доске</button>`);
 dlgQ=j=>{if(j>9){clueUI(ln[j-10].id);return}if(j==2||j==3){clueUI(L[i+(j==2?-1:1)].id);return}close();if(j==1&&a.re){const[c,n]=a.re.split(':');reread(+c,+n)}else if(j==1&&a.sd){const x=SIDE.find(x=>x.id==a.sd);if(x&&S.side[x.id]==1)side(x,1)}else{chapters();tabs()}}};
let clO=null;const extra=()=>{const m=BOND.filter(([w,k,x])=>(!x||S.ch[k]!=null)&&met(w)),L=clues(),g={};for(const q of L)(g[CLAT[q.id]?.c??-1]??=[]).push(q);const ks=Object.keys(g).map(Number).sort((a,b)=>b-a),o=clO??ks[0];
 return(m.length?`<h2>Отношения</h2><div class="bd">${m.map(([w,k])=>{const n=Math.max(0,Math.min(5,S.ch[k]||0));return`<div><span class="p">${face(w,n>2?'happy':'calm','face')}</span>${CAST[w].n.split(',')[0]}${hearts(n)}<small>${bondW(w,n)}</small></div>`}).join('')}</div>`:'')+
  (L.length?`<h2>Доска улик</h2><p class="chs">Найдено: ${L.length}. Нажми на карточку, чтобы рассмотреть.</p><div class="cl">${ks.map(c=>{const nw=g[c].filter(clNew).length;return`<button class="clh" data-cg="${c}" aria-expanded="${c==o}">${CH[c]?.title.split('. ')[0]||'Другое'}<em>${nw?`новых: ${nw}`:g[c].length}</em></button>${c==o?g[c].map(q=>{const n=linked(q).length;return`<button class="clq${clNew(q)?' nw':''}" data-cl1="${q.id}"><b>${q.n}</b>${q.t}${n?`<em>${n} ${plural(n,'нить','нити','нитей')}</em>`:''}</button>`}).join(''):''}`}).join('')}</div>`:'')};
const reread=(c,i)=>{const s=CH[c]?.sc[i];if(!s||!(c<S.cap||c==S.cap&&i<S.sc))return;bg=s.bg||'quay';hue=+(c>15||c==15&&i>4);run([...val_(s.l),...(s.play&&val_(s.aft)||[])],()=>{hue=null;go('vs')})};
const sides=c=>{const l=SIDE.filter(x=>x.c==c&&(S.side[x.id]==1||inTime(x)&&(S.side[x.id]||sideOpen(x)||S.cap>c)));return l.length?(c=='fest'?'<h2>Праздник</h2>':'<h3 class="sh3">Отступления</h3>')+l.map(x=>{const seen=S.side[x.id]==1,on=sideOpen(x);return`<div class="st${seen||on?'':' off'}"><span class="p">${face(x.w,'calm','face')}</span><div><h3>${x.h}</h3><p>${seen||on?x.sum:'Сначала предыдущая сцена с этим героем.'}</p>${seen?`<button class="lk" data-sd="${x.id}">Прожить ещё раз</button>`:on?`<button class="btn" data-sd="${x.id}">Пойти</button>`:''}</div></div>`}).join(''):''};
// Раскрыта одна глава, иначе вкладка со всеми портретами тяжёлая. opn: какую открыл игрок, -1 все свёрнуты
let opn=null;
const chapters=()=>{const o=opn??Math.min(S.cap,CH.length-1);put($('#vs>div'),sides('fest')+extra()+CH.map((C,c)=>{const past=S.cap>c,cur=S.cap==c,sh=!!C.sc[C.sc.length-1].show,k=past?SIDE.filter(x=>x.c==c&&sideOpen(x)).length:0;return`<h2><button class="chb" data-ch="${c}" aria-expanded="${c==o}">${C.title}</button></h2>`+(c!=o?`<p class="chs">${past?`Пройдена.${k?` Ждут отступления: ${k}.`:''}`:cur?'Идёт сейчас.':'Откроется после предыдущей главы.'}</p>`:S.cap<c?'<p>Откроется после предыдущей главы.</p>':C.sc.map((s,i)=>{const seen=past||i<S.sc,n=c<3?C.at[i]-S.done:Math.ceil(C.at[i]-S.st/4);return`<div class="st${seen?'':' off'}"><span class="p">${face(s.w,'calm','face')}</span><div><h3>${seen||i==S.sc?s.h:'Впереди'}</h3><p>${seen?s.sum:n>0?c<3?`Осталось заказов до сцены: ${n}`:`До сцены ${steps(n)}`:i>S.sc?'Сначала предыдущая сцена':'Можно начинать'}</p>${past&&s.show?starRow(S.shows[c]):''}${seen?`<button class="lk" data-re="${c}:${i}">Перечитать</button>`:''}</div></div>`}).join('')+sides(c)+(sh&&(past||cur&&showOn())?`<button class="btn" data-show="${c}" style="margin-top:12px;width:100%">${past?'Повторить показ':'Начать показ'}</button>`:''))}).join(''))};
const draw=()=>{fest();for(let i=0;i<N+SH;i++)cell(i);cr('deco');orders();way();info();hud();tabs();looks();if(tab=='vr'){roomUI();shelf()}if(tab=='vw')shop();else buyBar();if(tab=='vs')chapters();if(tab=='vt')TWN.mount($('#vt'));$('#tabs [data-v=vt]').hidden=S.lvl<3;$('#orders').classList.toggle('q4',$('#orders').childElementCount>3);const q=S.gift.length,f=$('#gf');put(f,q?ICON.gift+`<b>${q}</b>`:ICON.shelf);f.classList.toggle('new',!!q);f.setAttribute('aria-label',q?`Подарки ждут: ${q}. Достать`:'Полка');f.tabIndex=q?0:-1;tutor()};
const go=v=>{tab=v;trying=null;mkC=mkK=null;enter(v);if(v=='vw')CLO.enter(TT()?'dress':mkNext()&&S.coins>=mkNext().p?'own':CLO.sec=='own'?'dress':'');for(const x of['vb','vr','vw','vs','vt'])$('#'+x).hidden=x!=v;if(v=='vt')TWN.on('enter');draw();if(v=='vb')fit()};
const fit=()=>{const b=$('#bw');if(!b.clientWidth)return;const sd=innerWidth<=420&&innerHeight<=680;bd.classList.toggle('side',sd);const c=Math.floor(Math.min((b.clientWidth-(sd?26:22))/(sd?W+1:W),Math.max((b.clientHeight-(sd?20:34))/(sd?H:H+1),28),78));bd.style.setProperty('--c',c+'px');if(S){cr('deco');tutor()}};
const LITE=()=>{try{return localStorage.getItem(KEY+'-lite')}catch{return''}};
const setUI=()=>{plain(`<h2>Настройки</h2><button class="btn alt" data-a="5">Как играть</button>${MIR?'<button class="btn alt" data-a="9">Зеркало: внешность Какуси</button>':''}<button class="btn alt" data-a="1" aria-pressed="${!!S.snd}">Звуки: ${S.snd?'включены':'выключены'}</button><button class="btn alt" data-a="2" aria-pressed="${!!S.mus}">Музыка: ${S.mus?'включена':'выключена'}</button><button class="btn alt" data-a="10">Графика: ${LITE()=='1'?'облегчённая':'полная'}</button><button class="btn alt" data-a="3">Что из чего получается</button><button class="btn alt" data-a="7">Имя: ${esc(S.net.name||'не указано')}</button><button class="btn alt" data-a="8">Перенести игру на другой телефон</button><button class="btn alt" data-a="4">Начать игру заново</button>${nosave?`<p role="alert"><b>${nosave}</b></p>`:''}<p style="margin:14px 0 0;font-size:15px">Игра сохраняется сама после каждого действия. Закрывай когда угодно: продолжишь с того же места, даже через год.</p><button class="btn mid" data-a="0">Вернуться в игру</button>`);
 dlgQ=i=>{if(i==1)S.snd=S.snd?0:1;if(i==2){S.mus=S.mus?0:1;if(S.mus)wake();music()}if(i==1||i==2){save();beep(520);setUI();$(`#box [data-a="${i}"]`).focus()}else if(i==10){try{localStorage.setItem(KEY+'-lite',LITE()=='1'?'0':'1')}catch{toast('Не получилось запомнить: память браузера закрыта');return}save();stale=1;location.reload()}else if(i==3)catUI();else if(i==5)helpUI();else if(i==9)mirror();else if(i==7)nameUI();else if(i==8)linkUI();else if(i==4){plain('<h2>Начать заново?</h2><p>Всё начнётся с первой сцены. Стол, монеты, наряды и мастерская обнулятся, и всё в «Городе» тоже: жетоны, кубки, альбомы, кошки.</p><button class="btn" data-a="1">Начать заново</button><button class="btn alt" data-a="0">Продолжить игру</button>');$('#box [data-a="0"]').focus();const t0=Date.now();dlgQ=j=>{if(j&&Date.now()-t0<800)return;close();if(j){replay=0;const{srv,net,lk}=S;S=fresh();net.n=(net.n||0)+1;S.net=net;if(lk)S.lk=lk;if(srv)S.srv=srv;daily();sel=held=-1;sold=undoM=null;fill();go('vb');save();music();story()}}}else close()}};
// ---------- обучение ----------
// S.tut номер шага, 99 значит пройдено; replay: повтор из настроек, без ожидания сцен и без подарков
let replay=0,hk='',sk1='';
const TT=()=>TUTOR[S.tut],cheap=()=>ROOM.filter(r=>!S.room.includes(r[0])).sort((a,b)=>a[2]-b[2])[0];
const pair=(c,m=99)=>{for(let i=0;i<N+SH;i++)for(let j=i+1;j<N+SH;j++)if(same(S.b[i],S.b[j])&&(!c||S.b[i].c==c&&S.b[i].l<m))return[i,j]};
const tool=c=>S.b.findIndex(o=>GEN[o?.g]&&(!c||o.g==c));
const skipTo=()=>{while(TT()&&(TT().once&&(replay||S.done)||TT().id=='cover'&&!S.b.some(o=>o?.k)))S.tut++;if(S.tut>=TUTOR.length&&S.tut!=99){S.tut=99;if(!replay){S.gift.push('box');setTimeout(()=>toast('Обучение пройдено! На столе посылка в подарок'),50)}replay=0}};
const step1=()=>{S.tut++;skipTo();done()};
const ev=k=>{if(TT()?.k==k&&(TT().v==tab||k=='home')&&ready()){S.tut++;skipTo()}};
const skip=()=>{S.tut=99;replay=0;toast('Обучение есть в настройках: «Как играть»');done()};
const ready=()=>replay||S.cap>0||S.sc>=(TT()?.gate||1);
// Первую вещь в мастерской Какуся точно может купить: недостающие монеты лежат в вазе Агаты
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
const tutor=scr=>{const e=$('#tut');if(!TT()||!ready()||!$('#dlg').hidden){e.hidden=true;return}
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
const helpUI=()=>{const pic={item:()=>item('f',2),now:()=>EVART.svg('afisha'),gen:()=>gen('f'),order:()=>`<span class="p">${face('efim','happy','face')}</span>`,cover:()=>globalThis.P3?.('cover')||COVER,shelf:()=>ICON.shelf,energy:()=>ICON.e,coin:()=>ICON.c,lvl:()=>ICON.x,star:()=>'<svg viewBox="0 0 64 64"><path d="M32 4l9 18 19 3-14 14 3 20-17-9-17 9 3-20L4 25l19-3z" fill="#ffb62e"/></svg>',tea:()=>item('e',2),cut:()=>MORE.svg('cut'),bub:()=>MORE.svg('bubble'),bush:()=>MORE.svg('bush',5),cat:()=>MORE.cat,own:()=>doll({dress:'own',own:[0,0,1,1,1,0]}).replace('0 0 300 640','20 170 260 260'),x2:()=>MORE.svg('x2'),town:()=>MORE.svg('town'),wheel:()=>PARK.svg('tiles.wheel'),week:()=>PARK.svg('tiles.week'),gala:()=>PARK.svg('tiles.gala'),fish:()=>PARK.svg('tiles.fish'),heart:()=>'<svg viewBox="-3 -4 30 30"><path d="M12 21C2 14 1 9 1 6.500a5.500 5.500 0 0 1 11-1.500 5.500 5.500 0 0 1 11 1.500C23 9 22 14 12 21z" fill="#e8505b"/></svg>'};
 plain(`<h2>Как играть</h2><button class="btn mid" data-a="1" style="margin-bottom:10px">${TT()?S.tut&&!ready()?'Начать обучение сначала':'Пройти обучение':'Повторить обучение'}</button>${TT()?`<button class="btn alt mid" data-a="3" style="margin-bottom:10px">Пропустить обучение</button>${ready()?'':`<p>Обучение продолжится само после новой сцены: осталось ${ordN(Math.max(1,(C0()?.at[(TT().gate||1)-1]||0)-S.done))}.</p>`}`:''}${S.tut==99&&S.lvl>=3&&api.GU?'<button class="btn alt mid" data-a="2" style="margin-bottom:10px">Что есть в городе</button>':''}${HELP.map(([k,a,b])=>`<div class="row"><span class="ic">${(()=>{try{return pic[k]()}catch{return ICON.gift}})()}</span><span><b>${a}.</b> ${b}</span></div>`).join('')}<button class="btn alt mid" data-a="0">Закрыть</button>`);$('#box').scrollTop=0;
 dlgQ=i=>{close();if(i==2){go('vt');TWN.open('help')}else if(i==3)skip();else if(i){replay=S.rp=replay||S.tut==99?1:0;S.tut=0;skipTo();sk1='';go('vb')}}};
// ---------- сервер: имя, сохранение, подарки ----------
const nameUI=()=>{plain(`<h2>Имя игрока</h2><p>Его увидит только автор игры, вместе с главой, монетами и энергией. </p><input id="nm" maxlength="24" autocomplete="nickname" aria-label="Имя игрока" value="${esc(S.net.name||'')}"><p style="margin:12px 0 0">Твой код: <b>${code(S.net.id)}</b></p><button class="btn mid" data-a="1">Сохранить</button><button class="btn alt mid" data-a="0">Отмена</button>`);$('#nm').onkeydown=e=>{if(e.key=='Enter')dlgQ(1)};dlgQ=i=>{if(i){const t=$('#nm').value.trim();if(t.length<2){toast('Напиши имя, хотя бы две буквы');return}S.net.name=t;save();nx=0;sync()}setUI()}};
// Раз в 20 секунд и при возвращении в игру: сообщаем состояние, получаем настройки и изменения от автора
let nx=0,syncing=0;
const lim=(x,a,b)=>Math.max(a,Math.min(b,x));
const setSrv=(sec,cap)=>{if(!sec||!cap||S.srv?.sec==sec&&S.srv?.cap==cap)return;tick();S.srv={sec,cap};S.t=Date.now()};
const take=o=>{const add=o.m=='add',out=[];tick();if(o.coins!=null){const a=S.coins;S.coins=lim(add?a+o.coins:o.coins,0,Math.max(a,999999));if(add&&o.coins>0&&S.coins>a)out.push('+'+coins(S.coins-a))}
 if(o.e!=null){const a=S.e;S.e=lim(add?a+o.e:o.e,0,9999);S.t=Date.now();if(add&&S.e>a)out.push(`+${S.e-a} энергии`)}if(o.lvl!=null&&o.lvl!=S.lvl){S.lvl=lim(o.lvl,1,99);S.xp=0;S.pw=Math.min(S.pw,S.lvl<PWL[0]?1:S.lvl<PWL[1]?2:4)}
 return out.length?'Подарок от автора игры: '+out.join(', '):'Автор игры изменил твои ресурсы'};
// Метка устройства: чтобы сервер отличал новое сохранение с другого телефона от своего же
let dev;try{dev=localStorage.getItem(KEY+'-dev')||uid();localStorage.setItem(KEY+'-dev',dev)}catch{dev=uid()}
// ENG: номер движка. Сервер не даёт более старой версии записать своё сохранение поверх нового. Менять вместе с несовместимым выпуском
const ENG=3;let sent='',sentAt=0,nosave='';
const cloud=r=>{if(r.saved){nosave='';return}if(r.saved!==false)return;const was=nosave;nosave=r.old?'На другом устройстве игра новее. Обнови страницу, иначе облако не примет сохранение.':'Облако не приняло сохранение. Прогресс только на этом устройстве.';if(!was)setTimeout(()=>toast(nosave,6e3),2300)};
// Энергия, часы и миска кошек идут сами: из-за них одних сохранение не отправляем. Только что принятое с другого устройства тоже: снимок для сравнения делает start()
const snap=()=>JSON.stringify({...S,t:0,e:0,...(S.ct?.b&&{ct:{...S.ct,b:{...S.ct.b,a:0,p:0}}}),net:{...S.net,rev:0},b:S.b.map(o=>o?.g=='bush'?{...o,at:0}:o)});
const body=f=>{const q=snap(),up=q!=sent&&(f||Date.now()-sentAt>45e3);if(up){sent=q;sentAt=Date.now()}
 return{p_id:S.net.id,p_name:S.net.name||'',p_state:{g:ENG,coins:S.coins,e:S.e,lvl:S.lvl,max:emax(),ch:S.cap,done:S.done,room:S.room.length},p_cursor:S.net.cur??null,p_save:up?S:null,p_rev:S.net.rev||0,p_dev:dev}};
// Чужое сохранение принимаем, только если оно целое и в нём нет разметки: тексты из него попадают на страницу
const clean=(o,k)=>typeof o=='string'?k=='name'||!/[<>"'`]/.test(o):!o||typeof o!='object'||Object.entries(o).every(([q,v])=>!/[<>"'`]/.test(q)&&clean(v,q));
const adopt=(s,rev,id)=>{try{if(!valid(s)||!clean(s))return false;const c=upgrade(JSON.parse(JSON.stringify(s)));if(![c.ords,c.own,c.room].every(Array.isArray)||!c.ch||![c.e,c.coins,c.cap,c.sc].every(Number.isFinite))return false}catch{return false}s.net={...s.net,id,rev};try{localStorage.setItem(KEY,JSON.stringify(s))}catch{return false}try{sessionStorage.setItem(KEY+'-ad',JSON.stringify(s))}catch{}stale=1;location.reload();return true};
// Автор начал игру заново у всех (ep) или удалил этого игрока (gone): новая игра с первой сцены
const wipe=(gone,ep)=>{const{net,snd,mus,srv,lk}=S;S=fresh();Object.assign(S,{snd,mus,note:3});if(lk)S.lk=lk;if(srv)S.srv=srv;if(!gone)S.net={...net,n:(net.n||0)+1,ep};
 try{for(const k of[KEY,KEY+'-b'])localStorage.setItem(k,JSON.stringify(S));localStorage.setItem(KEY+'-id',S.net.id)}catch{return}
 stale=1;if(gone){self.caches?.delete('atelier-id').catch(()=>{});history.replaceState(null,'',location.pathname+location.search)}location.reload()};
// Имя обязательно: по нему автор различает игроков
const begin=()=>{if(S.net.name){hello(story);return}plain('<h2>Как тебя зовут?</h2><p>Напиши имя или прозвище. Его увидит только автор игры.</p><input id="nm" maxlength="24" autocomplete="nickname" aria-label="Имя или прозвище"><button class="btn mid" data-a="1">Начать игру</button>');$('#nm').onkeydown=e=>{if(e.key=='Enter')dlgQ(1)};
 dlgQ=i=>{if(!i)return;const t=$('#nm').value.trim();if(t.length<2){toast('Напиши имя, хотя бы две буквы');$('#nm').focus();return}S.net.name=t;save();nx=0;sync();close();hello(story)}};
let hunt=0;const sync=async()=>{if(!S||stale||hunt||document.hidden||syncing||Date.now()<nx)return;syncing=1;nx=Date.now()+2e4;
 try{tick();const b=body(),r=await NET.rpc('gm_sync',b);
  if(stale||!r)return;if(r.gone){wipe(1);return}
  if(r.epoch!=null){if(S.net.ep=='new')S.net.ep=r.epoch;else if((S.net.ep||0)<r.epoch){wipe(0,r.epoch);return}}
  if(r.newer){const W=s=>(s.net?.n||0)*1e9+s.cap*1e7+s.sc*1e5+s.done;if(valid(r.newer)&&W(S)>W(r.newer)){S.net.rev=r.rev;sent='';sentAt=0;nx=Date.now()+1500;save()}else if(!adopt(r.newer,r.rev,S.net.id))S.net.rev=r.rev;return}
  if(r.rev)S.net.rev=r.rev;if(b.p_save)cloud(r);mark();setSrv(r.sec,r.cap);setEvs(r.events);S.net.cur??=r.cursor;let m;for(const c of r.cmds||[])if(!(c.id<=S.net.cur)){m=take(c.op);S.net.cur=c.id}
  save();hud();if(m){sentAt=0;toast(m);nx=Date.now()+1500;draw()}}
 catch(e){sent='';nx=Date.now()+(e.missing?6e5:6e4)}finally{syncing=0}};
// Свернули или закрыли: успеваем отправить последнее состояние
const bye=()=>{if(!S||stale||hunt||nx-Date.now()>3e4)return;const b=body(1);if(b.p_save)NET.rpc('gm_sync',b,1).catch(()=>{sent=''})};
// Личная ссылка: открывает эту же игру на другом телефоне или после очистки браузера
const linkUI=()=>{const u=location.origin+location.pathname+'#me='+S.net.id;plain(`<h2>Перенести игру</h2><p>Открой эту ссылку на другом телефоне или после очистки браузера, и игра продолжится с этого места. Никому её не показывай: по ней откроется твоя игра.</p><input id="nm" readonly aria-label="Ссылка на твою игру" value="${u}"><button class="btn mid" data-a="1">Скопировать ссылку</button><button class="btn alt mid" data-a="2">Вставить ссылку с другого места</button><button class="btn alt mid" data-a="0">Назад</button>`);
 dlgQ=i=>{if(!i){setUI();return}if(i==2){pasteUI(linkUI);return}nx=0;sentAt=0;sync();const ok=()=>toast('Ссылка скопирована');$('#nm').select();navigator.clipboard?.writeText(u).then(ok,()=>document.execCommand('copy')&&ok())}};
const pasteUI=back=>{plain('<h2>Вставь личную ссылку</h2><p>Там, где ты уже играл, открой настройки, «Перенести игру», и скопируй ссылку. Потом вставь её сюда.</p><input id="nm" autocomplete="off" autocapitalize="off" aria-label="Личная ссылка" placeholder="https://…"><button class="btn mid" data-a="1">Открыть мою игру</button><button class="btn alt mid" data-a="0">Назад</button>');
 $('#nm').onkeydown=e=>{if(e.key=='Enter')dlgQ(1)};dlgQ=i=>{if(!i){back();return}const m=/[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/.exec($('#nm').value);if(!m){toast('Это не личная ссылка');return}if(m[0]==S.net.id){toast('Эта игра уже открыта');return}close();location.hash='me='+m[0]}};
let lost=false;const IDK=KEY+'-id';
// На iPhone у Safari, у браузера внутри Telegram и у значка на экране «Домой» память раздельная: в новом месте игра началась бы с нуля.
// Поэтому номер игрока едет в адресе (#home=), его запоминает значок, и лежит в общем кэше. По нему пустая игра находит свою в облаке
const APP=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches,PHONE=matchMedia('(pointer:coarse)').matches;
const empty=()=>!S.done&&!S.cap&&S.sc<2&&S.own.length<5&&!S.room.length&&!S.net.n;
let marked='';const mark=()=>{if(!S||stale||empty()||!S.net.rev||/#me=/.test(location.hash))return;const id=S.net.id;
 if(PHONE&&!APP&&location.hash!='#home='+id)try{history.replaceState(history.state,'','#home='+id)}catch{}
 if(marked!=id){marked=id;self.caches?.open('atelier-id').then(c=>c.put('player-id',new Response(id))).catch(()=>{})}};
const cached=async()=>{try{const t=await(await(await caches.open('atelier-id')).match('player-id'))?.text();return/^[0-9a-f-]{36}$/.test(t||'')?t:''}catch{return''}};
const find=async()=>{const h=/#home=([0-9a-f-]{36})$/.exec(location.hash)?.[1];if(h==S.net.id||!empty()){mark();return}
 hunt=1;let id=h||await cached(),r;try{if(id&&id!=S.net.id)r=await NET.rpc('gm_load',{p_id:id})}catch{}hunt=0;
 if(stale||!empty())return;
 if(r?.save){if(APP||!h){adopt(r.save,r.rev,id);return}
  const c=r.save.cap|0,d=r.save.done|0;plain(`<h2>Продолжить игру?</h2><p>По этому адресу уже играли: ${c>=CH.length?'история пройдена':`глава ${c+1}`}, заказов сдано ${d}. Если это ты, продолжай с того же места. Если ссылку прислал кто-то другой, начни свою игру.</p><button class="btn" data-a="1">Это моя игра, продолжить</button><button class="btn alt" data-a="0">Начать свою</button>`);
  dlgQ=i=>{close();if(i&&adopt(r.save,r.rev,id))return;history.replaceState(null,'',location.pathname+location.search);begin()};return}
 let asked=1;try{asked=localStorage.getItem(KEY+'-ask')}catch{}
 if(APP&&navigator.standalone&&!S.sc&&!asked){const q=()=>{plain('<h2>Ты уже играл в браузере?</h2><p>У значка на экране своя память. Вставь личную ссылку, и игра продолжится с того же места.</p><button class="btn" data-a="1">Вставить ссылку</button><button class="btn alt" data-a="0">Начать новую игру</button>');
  dlgQ=i=>{if(i){pasteUI(q);return}try{localStorage.setItem(KEY+'-ask',1)}catch{}close();begin()}};q()}};
const rescue=async id=>{try{const r=await NET.rpc('gm_load',{p_id:id});if(r?.save&&!stale&&!S.done&&!S.cap&&S.sc<2)adopt(r.save,r.rev,id)}catch{}};
const byLink=async()=>{let old;try{old=localStorage.getItem(IDK);if(!lost)localStorage.setItem(IDK,S.net.id)}catch{}
 if(lost&&/^[0-9a-f-]{36}$/.test(old||'')&&!/#me=/.test(location.hash)){lost=false;hunt=1;await rescue(old);hunt=0;if(stale)return}
 try{localStorage.setItem(IDK,S.net.id)}catch{}
 const m=/#me=([0-9a-f-]{36})$/.exec(location.hash);if(!m){await find();return}history.replaceState(null,'',location.pathname+location.search);if(m[1]==S.net.id)return;
 const no=t=>{plain(`<h2>Не получилось</h2><p>${t}</p><button class="btn mid" data-a="0">Понятно</button>`);dlgQ=()=>{close();begin()}};
 let r;try{r=await NET.rpc('gm_load',{p_id:m[1]})}catch{no('Нет связи с сервером. Проверь интернет и открой ссылку ещё раз.');return}
 if(!r?.save){no('По этой ссылке нет сохранённой игры.');return}
 const go1=()=>adopt(r.save,r.rev,m[1])||no('Сохранение повреждено.');
 if(!S.done&&!S.cap&&S.own.length<4&&!S.room.length&&S.coins<99){go1();return}
 plain('<h2>Открыть игру по ссылке?</h2><p>Игра, которая сейчас в этом браузере, заменится на ту, что по ссылке.</p><button class="btn" data-a="1">Открыть по ссылке</button><button class="btn alt" data-a="0">Оставить эту</button>');dlgQ=i=>{close();if(i)go1();else begin()}};
setInterval(()=>{if(nx-Date.now()>6e5)nx=sentAt=0;sync()},2000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&nx-Date.now()<2e4)nx=0});
addEventListener('hashchange',()=>{if(S&&!stale)byLink()});
// ---------- ввод ----------
let dr=null;
const at=(x,y)=>{const e=document.elementFromPoint(x,y);if(e?.closest?.('#bin'))return-2;if(e?.closest?.('#gf.new'))return-3;const c=e?.closest?.('.c');return c?cells.indexOf(c):-1};
let ia=0;// когда нажали кнопку в панели: второе касание подряд не должно попасть в новую кнопку
const tap=i=>{const o=S.b[i];ia=0;if(o?.g){sel=i;spawn(i);draw();return}sel=o?i:-1;sold=undoM=null;draw();nudge()};
const drop=()=>{$('#ghost')?.remove();$('#tut').classList.remove('dg');$('#bin').classList.remove('hot');for(const e of $$('.c.mate'))e.classList.remove('mate');if(dr)cells[dr.i].classList.remove('drag');dr=null};
bd.addEventListener('pointerdown',e=>{if(dr||e.button)return;ia=0;const i=at(e.clientX,e.clientY);if(i==-3)giftOut();if(i<0)return;dr={i,x:e.clientX,y:e.clientY,p:e.pointerId};bd.setPointerCapture(e.pointerId)});
bd.addEventListener('pointermove',e=>{if(!dr||e.pointerId!=dr.p)return;const o=S.b[dr.i];
 if(!dr.on){if(!o||o.k||o.u||Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<7)return;dr.on=1;$('#tut').classList.add('dg');const c=cells[dr.i],g=document.createElement('div');dr.w=c.offsetWidth*1.2;g.id='ghost';g.style.cssText=`width:${dr.w}px;height:${dr.w}px`;g.innerHTML=c.innerHTML;document.body.append(g);c.classList.add('drag');
  S.b.forEach((x,j)=>{if(j!=dr.i&&(same(o,x)||o.t&&isIt(x)&&(o.t=='cut'?x.l>1:x.l<ITEMS[x.c].length)))cells[j].classList.add('mate')})}
 $('#ghost').style.transform=`translate(${e.clientX-dr.w/2}px,${e.clientY-dr.w*.6}px)`;$('#bin').classList.toggle('hot',at(e.clientX,e.clientY)==-2)});
bd.addEventListener('pointerup',e=>{if(!dr||e.pointerId!=dr.p)return;const{i,on}=dr;drop();const j=at(e.clientX,e.clientY);if(!on)tap(i);else if(j==-2)sell(i);else if(j>=0)move(i,j)});
bd.addEventListener('pointercancel',drop);
// Жест на столе целиком наш: иначе после быстрого броска браузер съедает следующее касание
for(const t of['touchstart','touchmove','touchend'])bd.addEventListener(t,e=>e.cancelable&&e.preventDefault(),{passive:false});
bd.addEventListener('contextmenu',e=>e.preventDefault());
bd.addEventListener('keydown',e=>{const i=cells.indexOf(document.activeElement);if(i<0)return;const r=i<N,y=i/W|0,d=bd.classList.contains('side')?{ArrowLeft:r?i%W?-1:0:(i-N+2)*W-1-i,ArrowRight:r?i%W<W-1?1:y&&y<=SH?N+y-1-i:0:0,ArrowUp:r?-W:i>N?-1:0,ArrowDown:r?i<N-W?W:0:i<N+SH-1?1:0}[e.key]:{ArrowLeft:i%W||!r?-1:0,ArrowRight:!r||i%W<W-1?1:0,ArrowUp:r?-W:-W+1,ArrowDown:r&&i>=N-W?N+Math.max(0,Math.min(SH-1,i%W-1))-i:W}[e.key];
 if(d!=null){e.preventDefault();cells[i+d]?.focus()}
 else if(e.key=='Enter'||e.key==' '){e.preventDefault();if(held>=0){const a=held;held=-1;if(a!=i)move(a,i);draw()}else if(S.b[i]?.g)tap(i);else if(isIt(S.b[i])||S.b[i]?.t){held=sel=i;sold=undoM=null;draw()}else tap(i)}
 else if(e.key=='Escape'){held=-1;draw()}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&$('#dlg').className=='plain'&&!$('#dlg').hidden)dlgQ?dlgQ(0):close()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('c'))return;const D=b.dataset;
 if(b.closest('#info')&&b.id!='pw'){if(Date.now()-ia<350)return;ia=Date.now()}
 if(D.a!=null){dlgQ?.(+D.a);return}
 if(D.t){D.t=='ok'?step1():skip();return}
 if(D.v)go(D.v);
 else if(D.o!=null)give(D.o=='g'?'g':+D.o);
 else if(D.mk!=null){mkK=+D.mk;mkTry(mkc());shopAt()}
 else if(D.mc!=null){mkC=+D.mc;mkK=null;trying=null;if(mkn(mkC))mkTry(mkC);shopAt()}
 else if(D.mo!=null){const c=mkc(),k=mkK??mkn(c),v=k==2?c*3+ +D.mo:+D.mo;if(S.mk[c]?.[k]==null&&trying?.mk==k&&trying.v==v){bump();return}mkPick(+D.mo);shopAt(`[data-mo="${D.mo}"]`)}
 else if(b.id=='mkgo')go('vw');
 else if(b.id=='gshow'){for(const i of gl_){const e=cells[i];e.classList.remove('hint');void e.offsetWidth;e.classList.add('hint');setTimeout(()=>e.classList.remove('hint'),4200)}}
 else if(b.id=='mir')mirror(()=>$('#mir')?.focus({preventScroll:true}));
 else if(b.id=='gf'){if(!e.detail)giftOut()}
 else if(b.id=='pw'){const m=S.lvl>=PWL[1]?4:2;S.pw=S.pw>=m?1:S.pw*2;beep(420+S.pw*60);save();info();$('#pw')?.focus()}
 else if(b.id=='tea'){const o=S.b[sel],n=TEA[o?.l-1];if(o?.c!='e'||!n)return;tick();if(S.e+n>2*emax()&&S.e>=emax()){toast('Энергии и так много. Оставь чай на потом.');return}S.b[sel]=null;sel=-1;const g=addE(n);chord([440,554,659]);toast(eT(g,n));done()}
 else if(b.id=='bub'){const o=S.b[sel],p=o?.u?bubP(o):-1;if(p<0||S.coins<p)return;S.coins-=p;S.b[sel]=it(o.c,o.l);chord([659,880]);done();pop(sel);sparks(sel)}
 else if(D.show!=null)show(+D.show);
 else if(D.scene)story();
 else if(D.re){const[c,i]=D.re.split(':');reread(+c,+i)}
 else if(D.cl1)clueUI(D.cl1);
 else if(D.cg!=null){const y=$('#vs').scrollTop;clO=clO==D.cg||clO==null&&b.getAttribute('aria-expanded')=='true'?-9:+D.cg;chapters();$('#vs').scrollTop=y;$(`[data-cg="${D.cg}"]`)?.focus({preventScroll:true})}
 else if(D.ch!=null){const c=+D.ch,y=$('#vs').scrollTop;opn=(opn??Math.min(S.cap,CH.length-1))==c?-1:c;chapters();const e=$(`[data-ch="${c}"]`);$('#vs').scrollTop=y;e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'})}
 else if(b.id=='stp')wayUI();
 else if(b.id=='en')enUI();
 else if(D.sd){const x=SIDE.find(x=>x.id==D.sd);if(x&&(S.side[x.id]==1||sideOpen(x)))side(x,S.side[x.id]==1)}
 else if(b.id=='day')dayUI();else if(b.id=='set')setUI();else if(b.id=='cat')catUI();
 else if(b.id=='sell')sell(sel);
 else if(b.id=='split'){const u=undoM;undoM=null;if(u&&!S.b[u.a]){cr('back',u.w);owe.push(u.A.l+1);S.b[u.a]=u.A;S.b[u.b]=u.B;S.xp=Math.max(0,S.xp-(u.A.l+1)*(EV('xp2')?2:1));for(const e of live()){const v=S.evp[e.id];if(e.kind=='goal'&&e.act=='merge'&&v&&!v.got&&v.n>0&&v.n<e.n)v.n--}for(const t of S.day.t){const[y,m]=DAILY[t.i];if((y=='merge'||y=='make4'&&u.A.l>2)&&!t.got&&t.n&&t.n<m)t.n--}beep(300)}done()}
 else if(b.id=='up'){const g=S.b[sel]?.g,n=gl(g);if(!GEN[g]||!(S.coins>=UPC[n]))return;S.coins-=UPC[n];S.gl[g]=n+1;xp(10);chord([440,554,659,880]);toast(`${GEN[g][0]}: уровень ${n+2}`);done();sparks(sel)}
 else if(b.id=='undo'){const i=S.b[sold.i]?near(24):sold.i;if(i!=null&&S.coins>=val(sold.o)){S.coins-=val(sold.o);S.b[i]=sold.o;sold=null;sel=i;for(const t of S.day.t){const[y,m]=DAILY[t.i];if(y=='sell'&&!t.got&&t.n&&t.n<m)t.n--}done()}else toast('Вернуть уже не получится')}
 else if(D.r){const r=ROOM.find(x=>x[0]==D.r);if(S.room.includes(r[0]))return;if(S.coins<r[2]){toast('Не хватает: '+coins(r[2]-S.coins));beep(150);return}const was=roomP(S.room);S.coins-=r[2];S.room.push(r[0]);ev('room');addE(5);xp(15);chord([392,494,587,784]);toast(`${r[1]}: готово! Запас энергии ${emax()}`);const y=$('#vr').scrollTop;done();FX.build($('#vr .pic'),r[0],was,roomP(S.room));$('#vr').scrollTop=y;$(`[data-r=${r[0]}]`)?.focus({preventScroll:true})}
 else if(b.id=='bno'){trying=null;beep(300);shopAt();}
 else if(b.id=='byes')buy1();
 else if(D.x){let buy=0;const{k,x}=D,w=WEAR[k].find(y=>y[0]==x);if(w[2]&&!has1(id(k,x))){if(trying?.k==k&&trying.x==x){bump();return}trying={k,x};beep(520,.08)}else{trying=null;S.wear[k]=x;save()}const y=$('#vw').scrollTop;draw();$('#vw').scrollTop=y;FX.dress($('#doll2'),$(`.w[data-k=${k}][data-x=${x}]`),buy);$(`.w[data-k=${k}][data-x=${x}]`)?.focus({preventScroll:true})}});
// Повторное нажатие на примеренную вещь не покупает, а показывает, где кнопка
const bump=()=>{const e=$('#buy');beep(420,.06);e.classList.remove('bmp');void e.offsetWidth;e.classList.add('bmp')};
let byAt=0;const buy1=()=>{const q=tryW();if(!q||Date.now()-byAt<400)return;byAt=Date.now();if(q.mk!=null){const v=trying.v;mkPick(q.mk==2?v-mkc()*3:v);shopAt();return}
 if(S.coins<q.p){toast('Не хватает: '+coins(q.p-S.coins));beep(150);return}const{k,x}=q;S.coins-=q.p;S.own.push(id(k,x));S.wear[k]=x;trying=null;save();chord([523,784]);const y=$('#vw').scrollTop;draw();$('#vw').scrollTop=y;const e=$(`.w[data-k=${k}][data-x=${x}]`);FX.dress($('#doll2'),e,1);e?.focus({preventScroll:true});toast(`${q.n}: куплено и надето`)};
const shopAt=q=>{if(!$('#dlg').hidden)return;const y=$('#vw').scrollTop;draw();$('#vw').scrollTop=y;if(q)$('#shop '+q)?.focus({preventScroll:true})};
// ---------- город и ярмарка: town.js и fair.js ----------
const api={get S(){return S},get lvl(){return S.lvl},save,done,toast,plain,close,dlg:f=>dlgQ=f,coins,plural,esc,put,chord,beep,today,doll:dolly,wear:()=>WD(S.wear),face:(w,m,c)=>w=='cat'?c=='face'?MORE.cat:MORE.catBust:face(w,m,c),CAST,item,ITEMS,WEAR,SLOTS,THEME,ICON,
 score:(t,w)=>score(t,w),own:(k,x)=>{const w=WEAR[k]?.find(w=>w[0]==x);return!!w&&(!w[2]||has1(id(k,x)))},back,rpc:(n,a)=>NET.rpc(n,a),reward,rtext,ricons,rcards,go,defs:()=>$('#defs').innerHTML,MORE};
// Вещи со стола для порта: пузыри и закрытые не считаются
api.have=q=>{const u=[];return q.map(([c,l])=>{const i=S.b.findIndex((x,i)=>isIt(x)&&x.c==c&&x.l==l&&!u.includes(i));if(i>=0)u.push(i);return i>=0})};
api.take=q=>{const u=pick({need:q},1);if(!u)return false;const hz=u.reduce((a,i)=>a+(S.b[i].z?Math.ceil(.8*2**(S.b[i].l-1)):0),0);if(hz){S.coins+=hz;setTimeout(()=>toast('Золотая кайма: надбавка '+coins(hz)),2300)}u.forEach(i=>S.b[i]=null);sel=-1;sold=undoM=null;save();return true};
api.want=(n=1,d=0)=>{const cs=chains(),out=[];let p=[...cs];while(out.length<n&&cs.length){if(!p.length)p=[...cs];const c=p.splice(rnd(p.length),1)[0];out.push([c,Math.min(ITEMS[c].length-1,2+d+rnd(2)+(S.lvl>7&&d?1:0))])}return out};
// Для craft.js и wheel2.js
Object.assign(api,{chains,gen,free,near,pop,sparks,saw,cellEl:i=>cells[i],odds:g=>ODDS[gl(g)],oc,isLate:o=>[...LATE,...POOL2,...POOL3].some(x=>x[1]==o.say)});Object.defineProperty(api,'sel',{get:()=>sel,set:i=>{sel=i;sold=undoM=null}});
// Для города: сколько сцен главной истории впереди и кого сейчас нет
api.scenes=()=>CH.slice(S.cap).reduce((a,C)=>a+C.sc.length,0)-(C0()?S.sc:0);api.away=away;api.met=met;
const MIR=opt(()=>MIRROR(api));
// Для событий: сила заказа, сколько вещей в среднем даёт единица энергии, события с сервера, реплика на своём фоне
api.cost=cost;api.live=live;api.yields=()=>{const a=chains().map(g=>ODDS[gl(g)].reduce((s,v,i)=>s+v*2**i/100,0));return a.reduce((s,v)=>s+v,0)/a.length||1.2};api.card=(b,w,t,h,m)=>{bg=b;card(w,t,h,m)};
// Рассказ для поручений и набережной: реплики подряд, карточка с кнопками, мини-игра «Читай шов»
api.tale={run:(b,l,end)=>{bg=b;run(l,end)},card:(b,...a)=>{bg=b;card(...a)},mini:(o,end)=>mini(['seam',o],end)};
api.gold=n=>{if((S.gk|0)+n<0)return false;S.gk=(S.gk|0)+n;save();return true};
if(typeof GUIDE=='function')try{api.GU=GUIDE(api)}catch(e){console.error(e)}
const FR=FAIR(api);api.FAIR=FR;const TWN=TOWN(api);api.TOWN=TWN;api.T=TWN.T;api.tell=(ev,x)=>TWN.on(ev,x);
let EVN=null;if(typeof EVENTS=='function')try{EVN=EVENTS(api);TWN.add(EVN.mod);api.winter=EVN.stick}catch(e){console.error(e)}
for(const f of[typeof WEEK=='function'&&WEEK,typeof CUPS=='function'&&CUPS,typeof LOTO=='function'&&LOTO,typeof GALA=='function'&&GALA,typeof LEAGUE=='function'&&LEAGUE,typeof WHEEL=='function'&&WHEEL,typeof DIG=='function'&&DIG,typeof FISH=='function'&&FISH,typeof SHIP=='function'&&SHIP,typeof RUSH=='function'&&RUSH,typeof CATS=='function'&&CATS,typeof PAIRS=='function'&&PAIRS,typeof QUAY=='function'&&QUAY,typeof QUESTS=='function'&&QUESTS])if(f)try{const m=f(api);if(m?.id=='podium'){POD=m;api.frame=m.frame}TWN.add(m)}catch(e){console.error(e)}
if(typeof CRAFTTILES=='function')try{const l=CRAFTTILES(api);CR=api.CR;for(const m of l)TWN.add(m);for(const k in CR.NM)if(CR.inq(k))открыто(CR.NM[k])}catch(e){console.error(e)}
// Новинки по уровням. Если их открывает quests.js по одной в день, рассказывает он
if(!opt(()=>НОВИНКИ.some(n=>n[0]=='подиум')))NEWS.push([4,'podium','Подиум','Конкурсы нарядов: готовь набор, отвечай соперницам и поднимайся в рейтинге города.',1]);
if(CR)NEWS.push(...CRAFTNEWS.filter(n=>!CR.inq(n[1])).map(([l,k,t,x,p])=>[l,p||'cf-'+k,t,x]));
{const f=opt(()=>SEAM),g=opt(()=>SHELF);if(f)try{MINI.seam=f(api)}catch(e){console.error(e)}for(const k of['notes','odd'])try{const m=opt(()=>ISLEMORE[k]);if(m)MINI[k]=m(api)}catch(e){console.error(e)}if(g)try{SHF={m:g(api)}}catch(e){console.error(e)}}
// Копилка: purse.js. scene ведёт сценку на своём фоне, draw рисует куклу с заданной краской
api.GEN=GEN;api.scene=(b,l,end)=>{bg=b;run(l,end)};api.draw=(w,dy)=>{const{[MY]:_,...o}=w,m=/^own([1-7])$/.exec(o.dress);return dolly({...o,...(m?{dress:'own',own:o.own||S.mk[m[1]-1]||[]}:{}),dy})};
if(typeof PURSE=='function')try{TWN.add(api.purse=PURSE(api))}catch(e){console.error(e)}
// ---------- запуск ----------
const start=d=>{let ad=0;try{const a=sessionStorage.getItem(KEY+'-ad');sessionStorage.removeItem(KEY+'-ad');ad=a&&a==localStorage.getItem(KEY)}catch{}try{const x=JSON.parse(localStorage.getItem(KEY));if(x?.v>2){stale=1;plain('<h2>Нужно обновление</h2><p>Твоя игра сохранена в более новой версии. Обнови страницу, и она откроется. Прогресс цел.</p><button class="btn mid" data-a="0">Обновить</button>');dlgQ=()=>location.reload();return}}catch{}
 S=d?.S;for(const k of[KEY,KEY+'-b'])if(!valid(S))try{S=JSON.parse(localStorage.getItem(k))}catch{}lost=!valid(S);S=lost?fresh():upgrade(S);if(S.sw){S.ch=S.sw;delete S.sw}try{localStorage.setItem(KEY+'-b',JSON.stringify(S))}catch{}// Вышли новые главы. Кто прошёл третью до четвёртой, получает 30 шагов сразу. Заказы на руках и счёт сданных остаются
 if(C0()&&(S.late||S.cap>2&&S.st==null)){delete S.late;S.next=0;S.st=S.cap==3?Math.max(S.st||0,120):S.st||0;S.note=2}
 if(S.cap>2&&C0()&&S.sc>=C0().sc.length)nextCh(1);replay=S.rp&&S.tut!=99?1:0;daily();evEnd();fill();save();go('vb');music();if(S.note==2){delete S.note;save();plain(`<h2>Новая глава!</h2><p>${S.cap==3?'Пока тебя ждали, в ателье накопились новости. Шаги на всю четвёртую главу уже есть: по сцене после каждого заказа.':'История продолжается, накопленные шаги уже в деле.'} Стол, монеты, наряды и начатые заказы остались с тобой, а пропущенные отступления открыты.</p><button class="btn mid" data-a="0">Читать дальше</button>`);dlgQ=()=>{close();begin()}}else if(S.note==3){delete S.note;save();plain('<h2>Игра началась заново</h2><p>Автор перезапустил игру. Стол, монеты и история начинаются с первой сцены. Приятной игры!</p><button class="btn mid" data-a="0">Начать</button>');dlgQ=()=>{close();begin()}}else if(S.note){delete S.note;save();plain('<h2>Новая история</h2><p>Сюжет переписан: тайна, улики, любовные линии. Он начнётся с первой сцены. Стол, монеты, наряды и мастерская остались с тобой.</p><button class="btn mid" data-a="0">Начать</button>');dlgQ=()=>{close();begin()}}else begin();nudge();if(ad){try{TWN.tick()}catch{}sent=snap()}byLink()};
$('#top').insertAdjacentHTML('afterbegin',(typeof EVART=='object'?EVART.SKY()+'<div class="fw" aria-hidden="true">'+[['12%','44%','#ffd86b','0s'],['34%','30%','#ff8fc4','3.2s'],['57%','52%','#8fe6ff','6.1s'],['78%','36%','#c9a2ff','1.700s'],['91%','60%','#a8f59a','4.900s']].map(([x,y,c,d])=>`<i style="--x:${x};--y:${y};--c:${c};--d:${d}"></i>`).join('')+'</div>':HEADER)+'<div class="snow"></div>');$('#orders').insertAdjacentHTML('beforebegin','<button id="stp" hidden></button><div id="gar" aria-hidden="true" hidden>'+'<i></i>'.repeat(15)+'</div>');$('#day').innerHTML=ICON.gift;
// Пришли объёмные картинки: перерисовываем, что на экране
// Загрузились места или комната: подменяем рисунок, если он сейчас на экране
addEventListener('place',()=>{if(!S)return;looks();if(tab=='vr')roomUI()});
addEventListener('p3',()=>{$('#day').innerHTML=ICON.gift;for(const e of cells)delete e.dataset.k;if(S&&!dr)draw()});
$('#hand').innerHTML=HAND;
const ro=new ResizeObserver(fit);ro.observe($('#bw'));addEventListener('resize',()=>S&&tutor());for(const x of['vr','vw','vs','vt'])$('#'+x).addEventListener('scroll',()=>S&&tutor(1),{passive:true});
// Вышла новая версия: сохраняемся и перезагружаемся в спокойный момент, не чаще одного раза на версию
let fresh_=0,vAt=0;const VER=document.documentElement.dataset.v;
const look=async()=>{if(document.hidden||Date.now()<vAt||location.protocol=='file:')return;vAt=Date.now()+3e4;try{const v=(await(await fetch('version.json?'+Date.now(),{cache:'no-store'})).json()).v;if(!v||v==VER||sessionStorage.getItem(KEY+'-v')==v)return;
 // Сайт ещё может отдавать старую страницу: перезагружаемся, только когда новая уже на месте
 if((await(await fetch(location.href.split('#')[0],{cache:'reload'})).text()).includes(`data-v="${v}"`))fresh_=v}catch{}};
let calmAt=Date.now();addEventListener('pointerdown',()=>calmAt=Date.now(),{passive:true});addEventListener('keydown',()=>calmAt=Date.now());
setInterval(()=>{look();if(!fresh_||!S||stale||dr||gameOn||!$('#dlg').hidden||document.hidden||Date.now()-calmAt<2e3)return;try{sessionStorage.setItem(KEY+'-v',fresh_)}catch{return}save();stale=1;location.reload()},1e3);
// Новая часть не загрузилась: пробуем ещё, и когда она придёт, перезагружаемся один раз
if(NOPART){let k=0;const t=setInterval(()=>{if(!S||stale||S.cap<(PT2.length?9:3)||document.hidden)return;if(++k>10){clearInterval(t);return}const e=document.createElement('script');e.src=MISS+'?r='+Date.now();e.onload=()=>{clearInterval(t);try{if(sessionStorage.getItem(KEY+MISS))return;sessionStorage.setItem(KEY+MISS,1)}catch{return}fresh_=VER||'p2'};e.onerror=()=>e.remove();document.head.append(e)},6e4)}
const hot=self.claude?.hot;hot?.ready?hot.ready(start):start(hot?.data);
setInterval(()=>{if(!S||stale||document.hidden)return;hud();way();fest();if(!dr)things();stGo();lvUI();if(!lit()){if(lt.length&&(Date.now()-tAt>1600||!$('#toast.on')))toast(lt.shift());else if(cq.length&&$('#tut').hidden&&!$('#toast.on'))toast(cq.shift())}TWN.tick();FR.tick();opt(()=>SHF.m.tick())},1000);
// Закрыли или свернули игру: записываем всё. Если играли в другой вкладке, берём прогресс оттуда
addEventListener('pagehide',()=>S&&save());
// Кнопка «Назад» может вернуть замороженную страницу со старым прогрессом: берём свежий
addEventListener('pageshow',e=>{if(e.persisted){stale=1;location.reload()}});
document.addEventListener('visibilitychange',()=>{if(!S)return;if(document.hidden){save();bye()}else if(stale)location.reload()});
addEventListener('storage',e=>{if(e.key==KEY&&!document.hasFocus())stale=1});
addEventListener('focus',()=>stale&&location.reload());
// Просим браузер не чистить сохранение. Firefox показывает на это вопрос, его не беспокоим
if(!/Firefox/.test(navigator.userAgent))navigator.storage?.persist?.().catch(()=>{});
Object.assign(window,{CH,story});
}
