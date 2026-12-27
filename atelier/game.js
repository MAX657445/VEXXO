{
const $=s=>document.querySelector(s),W=7,H=8,N=W*H,EMAX=80,ESEC=20,KEY='atelier-lighthouse-1';
let S,sel=-1,held=-1,tab='vb',sold=null,ac,dlgQ=null,idle;
const it=(c,l)=>({c,l}),cov=o=>({...o,k:1});
const fresh=()=>{const b=Array(N).fill(null),R=[['f',1],['j',1],['f',2],['j',2],['f',1],['j',1],['f',1]];
 for(let i=0;i<14;i++)b[i]=cov(it(...R[(i*3)%7]));
 b[0]=cov(it('j',3));b[6]=cov(it('f',3));b[14]=cov(it('f',2));b[20]=cov(it('j',2));
 b[24]={g:'f'};b[38]={g:'j'};b[30]=it('f',1);b[31]=it('f',1);b[32]=it('j',1);
 return{v:1,b,e:EMAX,t:Date.now(),coins:20,done:0,next:0,ords:[],own:['work','none','plain'],wear:{dress:'work',hat:'none',neck:'none',shoe:'plain'},sc:0,ch:{},show:0,gift:[],snd:1}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}self.claude?.hot?.snapshot?.(()=>({S}))};
const beep=(f,d=.12,ty='sine')=>{if(!S.snd)return;try{ac??=new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}};
const chord=a=>a.forEach((f,i)=>setTimeout(()=>beep(f,.3,'triangle'),i*90));
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1900)};
const isIt=o=>o&&o.c&&!o.k,same=(a,b)=>isIt(a)&&isIt(b)&&a.c==b.c&&a.l==b.l&&a.l<ITEMS[a.c].length;
const val=o=>Math.max(1,2**(o.l-2)|0);
const tick=()=>{const n=Date.now();if(S.e>=EMAX){S.t=n;return}const k=Math.floor((n-S.t)/1e3/ESEC);if(k>0){S.e=Math.min(EMAX,S.e+k);S.t+=k*ESEC*1e3;save()}};
const hud=()=>{tick();const w=ESEC-Math.floor((Date.now()-S.t)/1e3)%ESEC;$('#en').innerHTML=ICON.e+`<span>${S.e}</span>`+(S.e<EMAX?`<small>+1 через ${w} с</small>`:'');$('#en').setAttribute('aria-label','Энергия '+S.e);$('#co').innerHTML=ICON.c+S.coins;$('#co').setAttribute('aria-label','Монеты '+S.coins);
 $('#snd').innerHTML=svg(P('M10 24h12l14-12v40L22 40H10z','#a9dccf')+(S.snd?L('M44 22c5 6 5 14 0 20M51 14c10 10 10 26 0 36','#a9dccf',5):L('M44 24l14 16M58 24L44 40','#ff7161',5)));$('#snd').setAttribute('aria-pressed',!!S.snd)};
// Какие клетки закроют заказ; null, если чего-то не хватает
const pick=o=>{const u=[];for(const[c,l]of o.need){const i=S.b.findIndex((x,i)=>isIt(x)&&x.c==c&&x.l==l&&!u.includes(i));if(i<0)return null;u.push(i)}return u};
const fill=()=>{while(S.ords.length<3){if(S.next<ORD.length){const[w,need,coins,say]=ORD[S.next];S.ords.push({w,need,coins,say})}
 else if(S.sc<SC.length)break;
 else{const r=n=>Math.random()*n|0,k=1+r(2),need=[];for(let i=0;i<k;i++)need.push(['fjhs'[r(4)],3+r(3)]);S.ords.push({w:['efim','zhanna','olha','lev','cass'][r(5)],need,coins:need.reduce((a,[,l])=>a+[0,0,0,28,42,65][l],0),say:'Слава об ателье дошла до соседнего порта. Есть работа!'})}S.next++}};
const orders=()=>{$('#orders').innerHTML=S.ords.map((o,i)=>{const rd=pick(o);return`<button class="ord${rd?' rdy':''}" data-o="${i}" aria-label="${WHO[o.w].n}: ${o.need.map(([c,l])=>ITEMS[c][l-1][0]).join(', ')}. ${o.coins} монет${rd?'. Готово, отдать':''}"><span class="p">${portrait(o.w)}</span><span class="need">${o.need.map(([c,l])=>`<span class="${S.b.some(x=>isIt(x)&&x.c==c&&x.l==l)?'ok':''}">${item(c,l)}</span>`).join('')}</span><b>${rd?'Отдать ':''}${ICON.c}${o.coins}</b></button>`}).join('')||`<button class="ord rdy" data-show style="grid-column:1/-1"><span class="p">${portrait('taya')}</span><span>Все заказы готовы. Пора на набережную!</span><b>Начать показ</b></button>`};
const label=o=>!o?'пусто':o.k?'под чехлом':o.g?GEN[o.g][0]:`${ITEMS[o.c][o.l-1][0]}, уровень ${o.l}`;
const cell=i=>{const e=$('#board').children[i],o=S.b[i];e.innerHTML=!o?'':o.k?COVER:o.g?gen(o.g):item(o.c,o.l);e.dataset.k=!o?'':o.k?'cover':o.g?'g'+o.g:o.c+o.l;e.setAttribute('aria-label',label(o));
 e.className='c'+(i==sel?' sel':'')+(i==held?' held':'')+(isIt(o)&&S.ords.some(q=>q.need.some(([c,l])=>c==o.c&&l==o.l))?' want':'')};
const pop=i=>{const e=$('#board').children[i];e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')};
const info=()=>{const o=S.b[sel],q=$('#info');let h;
 if(isIt(o)){const n=ITEMS[o.c][o.l];h=`<p>${ITEMS[o.c][o.l-1][0]}, уровень ${o.l}<small>${n?`Две такие дают: ${n[0].toLowerCase()}`:'Высший уровень'}</small></p><button class="btn alt" id="sell">Продать за ${val(o)}</button>`}
 else if(o?.g)h=`<p>${GEN[o.g][0]}<small>Нажми, чтобы достать вещь. Стоит 1 энергию.</small></p>`;
 else if(o?.k)h='<p>Под чехлом что-то есть<small>Соедини две вещи на соседней клетке, и чехол спадёт.</small></p>';
 else if(sold)h=`<p>Продано: ${ITEMS[sold.o.c][sold.o.l-1][0].toLowerCase()}</p><button class="btn alt" id="undo">Вернуть</button>`;
 else h='<p>Перетащи вещь на такую же<small>Новые вещи дают машинка и шкатулка со звёздочкой.</small></p>';
 q.innerHTML=h};
const draw=()=>{for(let i=0;i<N;i++)cell(i);orders();info();hud();tabs()};
const gifts=()=>{while(S.gift.length){const i=S.b.findIndex(x=>!x);if(i<0)return;S.b[i]={g:S.gift.shift()};toast('Новый инструмент: '+GEN[S.b[i].g][0].toLowerCase())}};
const near=i=>{const x=i%W,y=i/W|0;return[...S.b.keys()].filter(j=>!S.b[j]).sort((a,b)=>Math.hypot(a%W-x,(a/W|0)-y)-Math.hypot(b%W-x,(b/W|0)-y))[0]};
const nudge=()=>{clearTimeout(idle);idle=setTimeout(()=>{if(tab!='vb'||!$('#dlg').hidden)return;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(same(S.b[i],S.b[j])){for(const k of[i,j])$('#board').children[k].classList.add('hint');return}},7000)};
const spawn=i=>{tick();const g=S.b[i].g;if(S.e<1){toast('Энергия кончилась. Сдай заказ или подожди чуть-чуть.');beep(150);return}
 const j=near(i);if(j==null){toast('Стол занят. Соедини или продай вещи.');beep(150);return}
 if(S.e==EMAX)S.t=Date.now();S.e--;S.b[j]=it(g,Math.random()<.2?2:1);sold=null;beep(420,.08);done();pop(j)};
const move=(a,b)=>{if(a==b)return;const A=S.b[a],B=S.b[b];if(!A||A.k||B?.k){beep(150);return}
 sold=null;if(same(A,B)){S.b[a]=null;S.b[b]=it(A.c,A.l+1);sel=b;beep(380+A.l*90,.2,'triangle');
  const x=b%W,y=b/W|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,j=Y*W+X;if(X>=0&&X<W&&Y>=0&&Y<H&&S.b[j]?.k)delete S.b[j].k}
  done();pop(b)}else{S.b[a]=B;S.b[b]=A;sel=b;done()}};
const done=()=>{gifts();save();draw();nudge()};
const give=i=>{const o=S.ords[i],u=pick(o);if(!u){say(o.w,o.say,'Берусь');return}
 u.forEach(j=>S.b[j]=null);S.coins+=o.coins;S.e=Math.min(EMAX,S.e+6);S.done++;S.ords.splice(i,1);sel=-1;sold=null;chord([523,659,784]);toast(`+${o.coins} монет, +6 энергии`);fill();done();story()};
// Диалоги
const open=h=>{$('#box').innerHTML=h;$('#dlg').hidden=false;$('#box').scrollTop=0;$('#box .btn')?.focus({preventScroll:true})};
const close=()=>{$('#dlg').hidden=true;dlgQ=null};
const card=(w,t,b)=>open(`<div class="hd"><div class="p">${portrait(w)}</div></div><h2>${WHO[w].n}</h2><p>${t}</p>${b}`);
const say=(w,t,b)=>{card(w,t,`<button class="btn mid" data-a="0">${b}</button>`);dlgQ=close};
const run=(l,end)=>{let i=0;const f=()=>{if(i>=l.length){close();end();return}const[w,t]=l[i++];card(w,t,'<button class="btn mid" data-a="0">Дальше</button>');dlgQ=f};f()};
const ask=(w,t,q,end)=>{card(w,t,q.map((o,i)=>`<button class="btn${i?' alt':''}" data-a="${i}">${o[0]}</button>`).join(''));dlgQ=i=>{const[,k,v,ww,r]=q[i];S.ch[k]=typeof v=='string'?v:(S.ch[k]||0)+v;run([[ww,r]],end)}};
const story=()=>{if(S.sc>=SC.length||S.done<AT[S.sc])return;const s=SC[S.sc];if(s.show){draw();return}
 const end=()=>{S.sc++;if(S.sc==3)S.gift.push('h');if(S.sc==4)S.gift.push('s');if(S.sc>1){S.e=EMAX;toast('Энергия восстановлена')}fill();done()};
 run(s.l,()=>ask('taya','Что ответит Тая?',s.q,()=>s.q2?ask('taya',s.q2[0],s.q2[1],end):end()))};
const score=()=>Object.entries(S.wear).reduce((a,[k,v])=>{const w=WEAR[k].find(x=>x[0]==v);return a+w[4]*(w[3]&&w[3]==S.ch.theme?2:1)},0),stars=()=>{const p=score();return p>=14?3:p>=8?2:1};
const starRow=n=>`<span style="display:flex;gap:4px;justify-content:center;margin:8px 0" role="img" aria-label="${n} из 3 звёзд">${[1,2,3].map(i=>svg(P('M32 4l9 18 19 3-14 14 3 20-17-9-17 9 3-20L4 25l19-3z',i<=n?'#ffb62e':'#d3dedb'),'0 0 64 64','width="46"')).join('')}</span>`;
const show=()=>{card('taya',`Тема показа: ${TH[S.ch.theme]}. Сейчас образ тянет на ${stars()} из 3 звёзд. Вещи в тему дают двойные очки.`,'<button class="btn" data-a="0">Выйти на набережную</button><button class="btn alt" data-a="1">Сначала в гардероб</button>');
 dlgQ=i=>{if(i==1){close();go('vw');return}const n=stars(),first=S.sc<SC.length;
  run(first?SC[5].l:[['efim','Ещё один выход? Маяк всегда за!']],()=>{open(`<div class="hd" style="padding:14px 0"><div style="height:min(320px,42vh)">${doll(S.wear).replace('<svg','<svg style="height:100%;margin:auto"')}</div></div>${starRow(n)}<p style="text-align:center">Очки образа: ${score()}.${n<3?' Для трёх звёзд нужно 14.':''}</p><button class="btn mid" data-a="0">Дальше</button>`);chord([392,523,659,784,1047]);
   dlgQ=()=>{S.show=Math.max(S.show,n);run(first?finale(S,n):[['efim',n>2?'Опять три звезды. Ступени маяка уже не вмещают зрителей.':'Хорошо! Но я видел в твоём гардеробе вещи поярче.']],()=>{if(first){S.sc=SC.length;S.coins+=100*n;S.e=EMAX;toast(`Глава пройдена! +${100*n} монет`)}fill();done();go('vs')})}})}};
// Вкладки
const tabs=()=>{document.querySelectorAll('#tabs button').forEach(b=>{b.setAttribute('aria-selected',b.dataset.v==tab);const n=b.dataset.v=='vw'&&S.sc==5&&stars()<3;b.innerHTML=b.textContent+(n?'<i></i>':'')});$('#doll1').innerHTML=$('#doll2').innerHTML=doll(S.wear)};
const SL={dress:'Платья',hat:'Шляпы',neck:'Украшения',shoe:'Обувь'};
const id=(k,x)=>['none','work','plain'].includes(x)?x:k+x;
const shop=()=>{$('#shop').innerHTML=`<h2>Гардероб Таи</h2><p>${S.ch.theme?`Тема показа: ${TH[S.ch.theme]}. Очки образа: ${score()}, для трёх звёзд нужно 14.`:'Тему показа Тая выберет ближе к празднику. Копи монеты или наряжайся уже сейчас.'}</p>`+Object.entries(WEAR).map(([k,a])=>`<h3>${SL[k]}</h3>`+a.map(([x,n,c,t,p])=>{const own=S.own.includes(id(k,x)),on=S.wear[k]==x;return`<button class="w${on?' on':''}${!own&&S.coins<c?' no':''}" data-k="${k}" data-x="${x}"><span>${n}<small>${t?`Тема: ${TH[t]}, очки: ${p}`:p?'Очки: '+p:'Без очков'}</small></span><em>${on?'Надето':own?'Надеть':c+' монет'}</em></button>`}).join('')).join('')};
const chapter=()=>{$('#vs>div').innerHTML=`<h2>Глава первая. Ночь огней</h2>`+SC.map((s,i)=>{const seen=i<S.sc,n=AT[i]-S.done;return`<div class="st${seen?'':' off'}"><span class="p">${portrait(s.w)}</span><div><h3>${s.h}</h3><p>${seen?s.sum:n>0?`Осталось заказов до сцены: ${n}`:'Уже можно начинать'}</p>${seen&&s.show?starRow(S.show):''}</div></div>`}).join('')+(S.sc>=5&&S.done>=15?`<button class="btn" data-show style="margin-top:16px;width:100%">${S.sc>5?'Повторить показ':'Начать показ'}</button>`:'')};
const go=v=>{tab=v;for(const x of['vb','vw','vs'])$('#'+x).hidden=x!=v;if(v=='vw')shop();if(v=='vs')chapter();draw();if(v=='vb')fit()};
const fit=()=>{const b=$('#bw');if(!b.clientWidth)return;const c=Math.floor(Math.min((b.clientWidth-20)/W,Math.max((b.clientHeight-26)/H,38),76));$('#board').style.setProperty('--c',c+'px')};
// Ввод
let dr=null;const bd=$('#board');
const at=(x,y)=>{const e=document.elementFromPoint(x,y)?.closest?.('.c');return e?[...bd.children].indexOf(e):-1};
const tap=i=>{const o=S.b[i];if(o?.g){sel=i;spawn(i);return}sel=o?i:-1;draw();nudge()};
const drop=()=>{$('#ghost')?.remove();if(dr)bd.children[dr.i].classList.remove('drag');dr=null};
bd.innerHTML='<button class="c"></button>'.repeat(N);
bd.addEventListener('pointerdown',e=>{if(dr||e.button)return;const i=at(e.clientX,e.clientY);if(i<0)return;dr={i,x:e.clientX,y:e.clientY,p:e.pointerId};bd.setPointerCapture(e.pointerId)});
bd.addEventListener('pointermove',e=>{if(!dr||e.pointerId!=dr.p)return;const o=S.b[dr.i];if(!dr.on){if(!o||o.k||Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<7)return;dr.on=1;const c=bd.children[dr.i],g=document.createElement('div');dr.w=c.offsetWidth*1.15;g.id='ghost';g.style.width=dr.w+'px';g.innerHTML=c.innerHTML;document.body.append(g);c.classList.add('drag')}
 $('#ghost').style.transform=`translate(${e.clientX-dr.w/2}px,${e.clientY-dr.w*.6}px)`});
bd.addEventListener('pointerup',e=>{if(!dr||e.pointerId!=dr.p)return;const{i,on}=dr;drop();const j=at(e.clientX,e.clientY);if(!on)tap(i);else if(j>=0)move(i,j)});
bd.addEventListener('pointercancel',drop);
bd.addEventListener('keydown',e=>{const i=[...bd.children].indexOf(document.activeElement);if(i<0)return;const d={ArrowLeft:i%W?-1:0,ArrowRight:i%W<W-1?1:0,ArrowUp:-W,ArrowDown:W}[e.key];
 if(d!=null){e.preventDefault();bd.children[i+d]?.focus()}
 else if(e.key=='Enter'||e.key==' '){e.preventDefault();if(held>=0){const a=held;held=-1;if(a==i)draw();else{move(a,i);draw()}}else if(S.b[i]?.g)tap(i);else if(isIt(S.b[i])){held=sel=i;draw()}else tap(i)}
 else if(e.key=='Escape'){held=-1;draw()}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('c'))return;
 if(b.dataset.a!=null){dlgQ?.(+b.dataset.a);return}
 if(b.dataset.v)go(b.dataset.v);
 else if(b.dataset.o!=null)give(+b.dataset.o);
 else if('show'in b.dataset)show();
 else if(b.id=='sell'){const o=S.b[sel];if(!isIt(o))return;sold={i:sel,o};S.coins+=val(o);S.b[sel]=null;sel=-1;beep(300);done()}
 else if(b.id=='undo'){const i=S.b[sold.i]?S.b.findIndex(x=>!x):sold.i;if(i>=0&&S.coins>=val(sold.o)){S.coins-=val(sold.o);S.b[i]=sold.o;sold=null;sel=i;done()}else toast('Вернуть уже не получится')}
 else if(b.id=='snd'){S.snd=S.snd?0:1;save();hud();beep(520)}
 else if(b.id=='rst'){card('taya','Начать историю заново? Стол, наряды и монеты обнулятся.','<button class="btn alt" data-a="0">Продолжить игру</button><button class="btn" data-a="1">Начать заново</button>');dlgQ=i=>{close();if(i){S=fresh();sel=held=-1;sold=null;fill();go('vb');save();story()}}}
 else if(b.dataset.x){const{k,x}=b.dataset,w=WEAR[k].find(y=>y[0]==x);if(!S.own.includes(id(k,x))){if(S.coins<w[2]){toast(`Не хватает монет: ${w[2]-S.coins}`);beep(150);return}S.coins-=w[2];S.own.push(id(k,x));chord([523,784])}S.wear[k]=x;save();const y=$('#vw').scrollTop;shop();draw();$('#vw').scrollTop=y;$(`.w[data-k=${k}][data-x=${x}]`).focus({preventScroll:true})}});
const start=d=>{S=d?.S;if(!S)try{S=JSON.parse(localStorage.getItem(KEY))}catch{}if(S?.v!=1||S.b?.length!=N)S=fresh();fill();save();go('vb');story();nudge()};
$('#side').insertAdjacentHTML('afterbegin',HARBOR('a'));$('#top').insertAdjacentHTML('afterbegin',HARBOR('b'));
const ro=new ResizeObserver(fit);ro.observe($('#bw'));
const hot=self.claude?.hot;hot?.ready?hot.ready(start):start(hot?.data);
setInterval(()=>S&&hud(),1000);
}
