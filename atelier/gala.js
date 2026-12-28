// Гранд-показ: раз в месяц три выхода на одной сцене, вещи набора в подарок, голосование и полка с кубками
const GALA=api=>{
const{faced,guest,send1,bare,D,seed,hash,mix,num,obj,arr,pay,got,rText,rIcons,pts,date,FOLK,SLOTK,enc,dec,safe,wire,mine,sew,known,piece,inTheme,wearPic,shop,dress,rpc,utc,iso,calm,busy,hold}=api.T;
const DAY=864e5,LVL=11,M0=2020*12,PAIRS=5,VMAX=10,GIFT=['shoe','neck','hat'];
const MN=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
const SHORT={dress:'Платье',hair:'Волосы',hat:'Шляпа',neck:'Шея',shoe:'Обувь'};
// Набор месяца: номер месяца (1..12) % 3. Третий выход всегда в теме набора: первые подарки сразу идут в дело
const SET=['Северное сияние','Морская опера','Сад при луне'];
const M=[
['Зимний маскарад','Маски на ленточках, а смех настоящий.',[['У камина','Бархат, искры и горячие щёки.','fire'],['Ледяной вальс','Кружись, пока не зазвенит.','snow'],['Опера для чаек','Певцы на сцене, чайки на балконе.','sea']]],
['Бал открыток','Каждому гостю достанется пара добрых слов.',[['Письмо с мороза','Конверт холодный, слова тёплые.','snow'],['Красная лента','Чем пышнее бант, тем смелее походка.','fire'],['Сад под стеклом','В оранжерее уже пахнет летом.','forest']]],
['Парад капели','С крыш капает в такт, только успевай шагать.',[['Лёд ушёл','Лодки снова качаются сами.','sea'],['Первая почка','Зелени пока мало, зато какая.','forest'],['Последний снег','Провожаем зиму с оркестром.','snow']]],
['Показ под зонтами','Дождь обещал вести себя вежливо.',[['Дождь в роще','Листья аплодируют первыми.','forest'],['Солнце в луже','Наступать можно, оно не обидится.','fire'],['Большая волна','Подол шумит громче прибоя.','sea']]],
['Сиреневый вечер','Сиренью пахнет весь город, даже рыбный ряд.',[['Белый парус','Ветер сам поправит складки.','sea'],['Танцы во дворе','Музыка из окна, соседи не против.','fire'],['Сирень у калитки','Калитка скрипит, но пускает всех.','forest']]],
['Белые ночи','Темнеть никто не собирается.',[['По росе','Трава мокрая, настроение отличное.','forest'],['Лунная дорожка','Пройти по воде и не замочить подол.','sea'],['Ночное мороженое','Тает быстрее, чем кончаются танцы.','snow']]],
['Большая регата','Паруса подняты, шляпы держим руками.',[['Полдень на палубе','Доски горячие, взгляд прохладный.','fire'],['Остров с соснами','Высадились за шишками, остались на чай.','forest'],['Флаг капитана','Виден с любого берега.','sea']]],
['Звёздная ночь','Желание загадывай быстро, платье выбирай не спеша.',[['Звезда в воде','Упала и ничуть не расстроилась.','sea'],['Костёр на берегу','Картошка в углях, искры до неба.','fire'],['Тихая поляна','Даже сверчки сделали паузу.','forest']]],
['Бархатный сезон','Гости уехали, море осталось нам.',[['Тёплый прибой','Волны никуда не торопятся.','sea'],['Жёлтый лист','Первый и очень этим гордый.','forest'],['Иней на астрах','Утром блестит, к обеду делает вид, что его не было.','snow']]],
['Праздник урожая','Самая большая тыква уже заняла место в первом ряду.',[['Рыжий октябрь','Согревает не хуже печки.','fire'],['Грибная королева','Корзинка обязательна, корона по желанию.','forest'],['Осенний шторм','Маяк мигает в такт музыке.','sea']]],
['Театр теней','Свет приглушён, силуэты говорят сами.',[['Первые снежинки','Каждая считает себя главной.','snow'],['Свеча на окне','Её видно даже с моря.','fire'],['Лес в тумане','Сосны выходят на поклон по одной.','forest']]],
['Новогодняя премьера','Под самый праздник весь город садится в первый ряд.',[['Огни на ёлке','Горят все сразу и ни разу не моргнули.','fire'],['Хвоя и мандарины','Пахнет так, что гости пришли раньше.','forest'],['Полярная ночь','Небо уже нарядилось, теперь твоя очередь.','snow']]]];
const PLACE=p=>p==1?{c:300,e:60,k:1}:p==2?{c:200,e:50,k:1}:p==3?{c:150,e:40,k:1}:{c:100,e:30};
const SAID=['Зал встал и не садится. Золотой кубок твой!','Серебряный кубок! Оркестр засмотрелся и пропустил такт.','Бронзовый кубок! Балкон хлопал громче партера.','Крепкая середина. Две соседки уже просят выкройку.','Публика хлопала от души. В новом месяце сцена снова твоя.'];

// ---------- состояние ----------
// S.gp: m месяц (год*12+месяц, UTC), e три выхода строками, d черновики, g подарки за выходы битами, s отправлено ли на сервер
// r итоги прошлого показа {m,e,s очки выходов,a аплодисменты,v голоса,p место,g забрано (2: платье уже было, дали монеты)}; c кубки по три знака: месяц и место; v [день, пары]; o день, когда заходили
const LK=/^[a-z0-9]{1,8}(\.[a-z0-9]{1,8}){4}(:[0-9a-k]{1,6})?$/,lk=x=>typeof x=='string'&&LK.test(x)?x:'',three=(a,f)=>[0,1,2].map(i=>f(arr(a)[i]));
const norm=o=>{const t=obj(o)||{},r=obj(t.r),re=three(r?.e,lk),v=arr(t.v);
 return{m:num(t.m,0,0,99999),e:three(t.e,lk),d:three(t.d,lk),g:num(t.g,0,0,7),s:t.s?1:0,
  r:r&&num(r.m)&&re.some(Boolean)?{m:num(r.m,0,0,99999),e:re,s:three(r.s,x=>num(x,0,0,999)),a:num(r.a,0,0,99),v:num(r.v,0,0,999),p:num(r.p,12,1,12),g:num(r.g,0,0,2),...(r.q?{q:1}:{})}:null,
  c:typeof t.c=='string'&&/^([0-9a-z]{2}[1-9a-c])*$/.test(t.c)?t.c.slice(-72):'',v:[num(v[0]),num(v[1],0,0,PAIRS)],o:num(t.o)}};
let last;const T=()=>{const s=api.S;if(!last||s.gp!==last)last=s.gp=norm(s.gp);return last};
const monOf=d=>{const x=new Date(d*DAY);return x.getUTCFullYear()*12+x.getUTCMonth()},day1=m=>Date.UTC(m/12|0,m%12)/DAY,now=()=>monOf(D());
const th=(m,i)=>{const[n,x,k]=M[m%12][2][i];return{n,x,k}},setN=m=>(m%12+1)%3,setId=m=>'gala'+setN(m);
const cups=()=>(T().c.match(/.../g)||[]).map(x=>[M0+parseInt(x.slice(0,2),36),parseInt(x[2],36)]),cupKey=m=>num(m-M0,0,0,1295).toString(36).padStart(2,'0');
const any=t=>t.e.some(Boolean),placed=t=>t.e.filter(Boolean).length,over=m=>{const t=T();return t.r?.m==m||(t.c.match(/.../g)||[]).some(x=>x.startsWith(cupKey(m)))};
// Новый месяц. Если часы вернулись назад, выходы не пропадают: переходят на нынешний месяц или ждут следующего, когда этот уже сыгран
const sync=()=>{const t=T(),d=D(),n=monOf(d);if(t.v[0]>d)t.v[0]=d;if(t.o>d)t.o=d;
 if(t.m!=n&&(t.m<n?!any(t):!over(n))){if(t.m<n){t.d=['','',''];t.g=0}t.m=n;t.s=0}return t};
const shut=()=>over(now()),due=t=>t.m<now()&&any(t),ready=()=>{const t=sync();return!!t.r&&!t.r.g};

// ---------- образы и очки ----------
// Прокат месяца: на каждый выход по вещи на место, у всех одинаково; три из них точно в тему
const lo={},loan=(m,i)=>lo[m+'.'+i]??=(()=>{const r=seed(m*71+i*131+5),k0=th(m,i).k,on=mix(['dress','hat','neck','shoe'],r).slice(0,3),o={};for(const k of SLOTK){const a=shop(k,day1(m)),b=a.filter(w=>w[3]==k0),p=on.includes(k)&&b.length?b:a;if(p.length)o[k]=p[r()*p.length|0][0]}return o})();
const canWear=(i,k,x)=>known(k,x)&&(!piece(k,x)[2]||api.own(k,x)||loan(T().m,i)[k]==x);
const tidy=(i,w)=>{for(const k of SLOTK)if(!canWear(i,k,w[k]))w[k]=api.WEAR[k][0][0];return sew(w)};
const draft=i=>{const t=sync();return tidy(i,dec(t.d[i]||t.e[i]||enc(mine())))};
const val=(m,i,k,x)=>{const p=piece(k,x);return 2*p[4]*(inTheme(p,th(m,i).k)?2:1)};
// Повтор: полные очки там, где вещь дороже, в остальных выходах половина
const calc=(m,ws)=>{const g={},p=[0,0,0],cut=[0,0,0];ws.forEach((w,i)=>w&&SLOTK.forEach(k=>{const v=w[k]?val(m,i,k,w[k]):0;if(v)(g[k+w[k]]??=[]).push([v,i])}));
 for(const a of Object.values(g))a.sort((x,y)=>y[0]-x[0]).forEach(([v,i],n)=>{p[i]+=n?v/2:v;if(n)cut[i]+=v/2});return{p,cut,n:p[0]+p[1]+p[2]}};
const looks=(e,i,w)=>e.map((x,j)=>j===i?w:x?dec(x):null);
// Соседи: чем дальше по списку, тем увереннее держат тему. С каждым показом игрока лучшие из них прибавляют, но не больше 18 очков
const folks={},folk=m=>{const q=Math.min(12,cups().filter(c=>c[0]<m).length);return folks[m+'.'+q]??=(()=>{const r=seed(m*97+13);return mix(FOLK,r).slice(0,11).map((n,i)=>{const w=[0,1,2].map(j=>faced(n,dress(r,th(m,j).k,.3+.07*i,day1(m))));return{n,w,s:calc(m,w).n+(r()*10|0)+Math.round(q*.15*i)}}).sort((a,b)=>b.s-a.s)})()};
const placeOf=(m,n)=>1+folk(m).filter(f=>f.s>n).length,clap=m=>seed(m*53+hash(api.S.net?.id))()*10|0,vpt=v=>3*Math.min(VMAX,v),total=r=>r.s[0]+r.s[1]+r.s[2]+r.a+vpt(r.v);
const prizeOf=r=>({...PLACE(r.p),...(r.e.every(Boolean)&&{w:['dress',setId(r.m)]})});

// ---------- сервер ----------
let counting=0,fail=0,tryAt=0,sendAt=0,sendN=0,listD=0,listAt=0,liveAt=0,live={m:0,v:0},real=[],pairs={},pick=0,voteAt=0;
const soon=x=>{const n=Date.now();return n<x&&x-n<=36e5};
const send=()=>{const t=T();if(t.s||!any(t)||t.m!=monOf(utc())||soon(sendAt))return;const e=t.e.join(),my=''+LOOK.now(),q=t.e.map(x=>x?send1(dec(x)):null);sendAt=Date.now()+6e4*2**Math.min(5,sendN++);
 rpc('gm_gala_put',{p_id:api.S.net?.id,p_looks:q}).then(r=>{if(r?.error=='look'&&q.some(x=>x?.lk)){bare.on=1;sendAt=sendN=0;return}if(my==LOOK.now()&&(r?.ok&&(!r.month||r.month==iso(day1(t.m)))||r?.error=='look')&&T()===t&&t.e.join()==e){t.s=1;sendN=0;api.save()}}).catch(()=>{})};
const load=()=>{const d=utc();if(listD==d||soon(listAt))return;listAt=Date.now()+6e4;rpc('gm_gala_list',{p_id:api.S.net?.id}).then(r=>{if(!obj(r)||r.month!==iso(day1(monOf(d))))return;
 const a=[];for(const x of arr(r.looks).slice(0,12)){const w=obj(x)&&Number.isSafeInteger(x.k)&&x.k>0&&[0,1,2].includes(x.i)&&!a.some(y=>y.k==x.k&&y.i==x.i)&&guest(x);if(w)a.push({k:x.k,i:x.i,w})}real=a;if(a.length)listD=d;else listAt=Date.now()+6e5}).catch(()=>{})};
// Сколько голосов уже пришло в этом месяце: только показать, раз в десять минут
const peek=()=>{const t=T(),m=t.m;if(!any(t)||m!=monOf(utc())||soon(liveAt)&&live.m==m)return;liveAt=Date.now()+6e5;rpc('gm_gala_mine',{p_id:api.S.net?.id,p_month:iso(day1(m))}).then(r=>{const v=num(r?.votes,0,0,999);if(live.m==m&&live.v==v)return;live={m,v};draw()}).catch(()=>{})};
// Итоги считаются один раз и сразу записываются. Без связи пробуем несколько раз, а если игрок уже ждёт на экране, считаем без голосов
const votesFor=async m=>{const r=await rpc('gm_gala_mine',{p_id:api.S.net?.id,p_month:iso(day1(m))},4000);if(!Number.isFinite(r?.votes))throw 0;return num(r.votes,0,0,999)};
// Не было связи: место показываем сразу (q), а голоса досчитываем, пока награда не взята
const recount=async()=>{const t=T(),r=t.r;if(counting||!r?.q||r.g||soon(tryAt))return;tryAt=Date.now()+2e4;counting=1;let v=-1;try{v=await votesFor(r.m)}catch{}counting=0;if(v<0||T()!==t||t.r!==r||r.g)return;
 delete r.q;r.v=v;r.p=placeOf(r.m,total(r));if(t.c.slice(-3,-1)==cupKey(r.m))t.c=t.c.slice(0,-1)+r.p.toString(36);api.save();draw()};
const settle=async()=>{const t=sync();if(counting)return;if(!due(t)||ready())return recount();if(!root&&soon(tryAt))return;const m=t.m,e=t.e.join();counting=1;let v=0,bad=0;
 try{v=await votesFor(m)}catch{bad=1}counting=0;
 if(T()!==t||t.m!=m||t.e.join()!=e||!due(t))return;if(bad&&!root&&++fail<4){tryAt=Date.now()+2e4;return}fail=0;if(bad)tryAt=Date.now()+2e4;
 if(!over(m)){const r={m,e:t.e,s:calc(m,looks(t.e)).p,a:clap(m),v,p:12,g:0,...(bad?{q:1}:{})};r.p=placeOf(m,total(r));t.r=r;t.c=(t.c+cupKey(m)+r.p.toString(36)).slice(-72)}
 t.e=['','',''];sync();api.save();if(!root&&!busy())setTimeout(()=>api.toast('Итоги «Гранд-показа» готовы, загляни в Город'),3800);draw()};

// ---------- голосование ----------
const votes=()=>{const t=sync(),d=D();if(t.v[0]!=d)t.v=[d,0];return t.v};
const pair=()=>{const[d,n]=votes(),m=now(),key=d+':'+n;if(!pairs[key]){const x=d==utc()&&listD==d&&real.shift(),j=x?x.i:(d+n)%3,r=seed(d*211+n*17+9),k=th(m,j).k,nm=mix(FOLK,r),a=[0,1].map(i=>({n:nm[i],w:faced(nm[i],dress(r,k,.35+.6*r()))}));
 if(enc(a[0].w)==enc(a[1].w))a[1].w.dress=shop('dress').find(x=>x[0]!=a[0].w.dress)[0];if(x)a[r()*2|0]={n:'Гость ателье',w:x.w,k:x.k};pairs={[key]:{j,a}}}return pairs[key]};
const vote=i=>{const v=votes(),n=Date.now();if(view!='vote'||v[1]>=PAIRS||pick||n-voteAt<500&&n>=voteAt)return;voteAt=n;const p=pair(),a=p.a[i];if(!a)return;if(a.k)rpc('gm_gala_vote',{p_id:api.S.net?.id,p_win:a.k,p_i:p.j}).catch(()=>{});
 v[1]++;const end=v[1]>=PAIRS;let r;if(end){pts(5);r=pay({e:5})}pick=1;root?.querySelector(`[data-gala="vote:${i}"]`)?.classList.add('win');setTimeout(()=>{pick=0;draw()},calm()?0:420);
 if(end){win();api.toast('Спасибо за голоса: +'+r);api.done()}else{api.beep(520);api.save()}};

// ---------- рисунки ----------
const svg=(b,c,x='')=>`<svg class="${c}" viewBox="${b}" ${x} aria-hidden="true">`,park=(k,i)=>{try{return PARK.svg(k,i)}catch{return''}};
const TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',BACK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// Задник: ночное море, город и маяк. Лучи отдельно, их растягивает по ширине сцены
const STARS=(()=>{const r=seed(8);return Array.from({length:34},()=>`<circle cx="${r()*600|0}" cy="${8+r()*130|0}" r="${(.8+r()*1.5).toFixed(1)}"/>`).join('')})();
const SCENE=svg('0 0 600 300','gl-sc','preserveAspectRatio="xMidYMin slice"')+`<path d="M0 0H600V300H0Z" fill="#0d3f55"/><path d="M0 90Q300 40 600 90V190H0Z" fill="#1d6673" opacity=".75"/><path d="M0 132Q300 96 600 132V190H0Z" fill="#e58a63" opacity=".34"/><g fill="#fff3c4">${STARS}</g><circle cx="104" cy="58" r="24" fill="#fff0c0"/><circle cx="95" cy="52" r="22" fill="#13495e" opacity=".5"/>
<path d="M0 176H600V240H0Z" fill="#12525f"/><path d="M40 190h70M150 200h46M400 188h84M500 204h60M230 208h36" stroke="#8fd6cc" stroke-width="3" stroke-linecap="round" opacity=".5"/>
<path d="M0 178V150h22v-14l16-12 16 12v10h24v-20l18-12 18 12v18h26v-10l14-11 14 11v44ZM432 178v-30h22v-20l17-13 17 13v12h26v-24l16-12 16 12v18h22v-12l16-12 16 12v56Z" fill="#0a3444"/><g fill="#ffcf6b"><path d="M34 146h7v9h-7zM62 154h7v9h-7zM92 134h7v9h-7zM134 150h7v9h-7zM467 134h7v9h-7zM497 148h7v9h-7zM526 128h7v9h-7zM578 140h7v9h-7z"/></g>
<path d="M236 200q22-32 64-32t64 32Z" fill="#0a3040"/><path d="M280 172l7-104h26l7 104Z" fill="#f4e6d2"/><path d="M284.500 106h31l1.600 24h-34.200ZM281.700 146h36.600l1.700 24h-40Z" fill="#d95f4c"/><path d="M302 68h11l7 104h-14Z" fill="#07333b" opacity=".2"/><path d="M281 62h38v7h-38z" fill="#0a3040"/><path d="M288 40h24v22h-24z" fill="#ffe9a0"/><path d="M284 41q16-26 32 0Z" fill="#c4473a"/><circle cx="300" cy="51" r="34" fill="#ffe48a" opacity=".32"/></svg>`;
const beams=on=>svg('0 0 600 300','gl-bm','preserveAspectRatio="none"')+'<linearGradient id="gl-ray" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff0b0" stop-opacity=".8"/><stop offset="1" stop-color="#ffe08a" stop-opacity=".22"/></linearGradient>'+[96,300,504].map((x,i)=>`<path class="${on[i]?'on':''}" d="M294 52L${x-86} 292H${x+86}L306 52Z"/>`).join('')+'</svg>';
const DRAPE=svg('0 0 60 300','gl-dr','preserveAspectRatio="none"')+'<path d="M0 0H56Q52 110 20 186Q40 238 34 300H0Z" fill="#8e2a2c"/><path d="M10 0Q14 120 4 186Q12 240 10 300H0V0ZM30 0Q30 110 13 184Q26 240 22 300H16Q18 240 9 184Q22 110 21 0ZM56 0Q52 110 20 186L17 184Q43 110 43 0Z" fill="#c8473d"/><path d="M0 178Q12 192 24 180L22 194Q10 203 0 193Z" fill="#f2c14e"/><path d="M20 186Q40 238 34 300H29Q34 240 17 189Z" fill="#5d1a22"/></svg>';
const VAL=svg('0 0 360 34','gl-va','preserveAspectRatio="none"')+Array.from({length:9},(_,i)=>`<path d="M${i*40} 0h40v14q-20 26-40 0z" fill="${i%2?'#a83632':'#c8473d'}"/><path d="M${i*40} 14q20 26 40 0" fill="none" stroke="#f2c14e" stroke-width="3.500"/>`).join('')+'<path d="M0 0H360V5H0Z" fill="#7a2228"/></svg>';
const ROSE=n=>svg('0 0 96 96','')+`<path d="M34 54l-12 34 16-6 10 10 10-10 16 6-12-34Z" fill="#a83632"/><path d="M40 60l-6 24 14 6 14-6-6-24Z" fill="#c8473d"/>${Array.from({length:12},(_,i)=>`<circle cx="${(48+25*Math.cos(i*Math.PI/6)).toFixed(1)}" cy="${(38+25*Math.sin(i*Math.PI/6)).toFixed(1)}" r="8" fill="${i%2?'#4f9f9c':'#7cc4bb'}"/>`).join('')}<circle cx="48" cy="38" r="23" fill="#fff7e2" stroke="#e3b987" stroke-width="3"/><text x="48" y="48" text-anchor="middle" font-family="Yeseva One,Georgia,serif" font-size="28" fill="#0a2e35">${n}</text></svg>`;
const prizePic=p=>p<4?park('cup',3-p):ROSE(p);
// Пустое место на сцене: силуэт в прокатном наряде
const ghost=(m,i)=>{const w={};for(const k of SLOTK)w[k]=loan(m,i)[k]||api.WEAR[k][0][0];return api.doll(w)};

// ---------- экраны ----------
let took=0,root=null,view='main',ex=0,slot='dress',fresh=-1,mainY=0,sig='',shownV='';
const win=()=>api.chord([523,659,784,1047]),pt=n=>`${n} ${api.plural(n,'очко','очка','очков')}`,days=n=>`${n} ${api.plural(n,'день','дня','дней')}`;
const left=()=>day1(now()+1)-D(),leftTxt=()=>{const n=left();return n>1?`${api.plural(n,'Остался','Осталось','Осталось')} ${days(n)}`:'Сегодня последний день'};
const chip=k=>`<span class="tw-chip k-${k}">${api.THEME[k]}</span>`,wname=(k,x)=>known(k,x)?piece(k,x)[1]:'Вещь набора';
const toMain=`<button class="gl-bk" data-gala="main">${BACK}Сцена</button>`;
// Сцена с тремя фигурами. fig(i): {on,pic,cap,go,lab}
const stage=(m,fig,cls='')=>{const f=[0,1,2].map(fig),n=f.filter(x=>x.on).length;return`<div class="gl-st ${cls}"><div class="gl-bx">${SCENE}${beams(f.map(x=>x.on))}<div class="gl-fl"></div>${DRAPE}${DRAPE.replace('gl-dr','gl-dr r')}</div>
<div class="gl-ex">${f.map((x,i)=>{const h=th(m,i);return`<button class="gl-x k-${h.k}${x.on?' on':''}" data-gala="${x.go}" aria-label="${api.esc(x.lab)}"><span class="gl-fig">${x.pic}</span><span class="gl-pl"><b>${h.n}</b>${chip(h.k)}${x.cap}</span></button>`}).join('')}</div>
<div class="gl-top">${VAL}<i class="gl-cu"></i><i class="gl-cu r"></i></div><div class="gl-lamps" aria-hidden="true">${Array.from({length:15},(_,i)=>`<i${i<n*5?' class="on"':''}></i>`).join('')}</div></div>`};
const V={
main:()=>{const t=sync(),m=now(),[name,line]=M[m%12],off=shut(),n=placed(t),c=calc(m,looks(t.e)),v=votes(),id=setId(m);
 const head=['bill',`<div class="gl-bill"><p class="gl-when">${off?'Этот показ уже прошёл':`До ${date(day1(m+1)-1)}. ${leftTxt()}`}</p><h3>«${name}»</h3><p>${off?`Следующий показ, «${M[(m+1)%12][0]}», откроется ${date(day1(m+1))}.`:`<span class="gl-line">${line}</span>`+(left()<8&&n<3?' <span>Чтобы собрать три выхода, хватит одного вечера.</span>':'')}</p></div>`];
 const tail=[['shelf',shelf()],['how',how()]];
 if(off)return[head,['last',t.r?`<button class="btn" data-gala="res">Посмотреть итоги</button>`:''],voteP(v),...tail];
 // Репетиция: чужие очки на показ уже известны, а аплодисменты и голоса только добавят
 const lv=live.m==m?live.v:0,sum=c.n+vpt(lv),p=placeOf(m,sum),k=p<4?0:p<7?1:2,need=k?folk(m)[k==1?2:5].s-sum:0;
 return[head,['stage',stage(m,i=>{const h=th(m,i),on=t.e[i];return{on,pic:on?api.doll(dec(on)):ghost(m,i),go:'ed:'+i,cap:on?`<strong>${pt(c.p[i])}</strong>`:'<em>Собрать</em>',lab:`Выход ${i+1}, «${h.n}», тема: ${api.THEME[h.k]}. ${on?pt(c.p[i])+'. Поменять образ':'Пока пусто. Собрать образ'}`}})],
  ['sum',n<3?`<p class="gl-c"><b>${n?`Выходов на сцене: ${n} из 3`:'Собери три образа, по одному на каждый выход'}</b><br>${n?'За каждый новый выход ещё одна вещь набора в подарок.':'Наряды бери свои или напрокат. За каждый выход дарим вещь.'}</p>`
   :`<p class="gl-c">На репетиции у тебя <b>${pt(c.n)}</b>${lv?` и <b>+${vpt(lv)}</b> за голоса игроков`:''}</p><div class="gl-tier" role="img" aria-label="${['Сейчас ты в первой тройке','Сейчас ты в первой шестёрке','Сейчас ты во второй шестёрке'][k]}">${['Вторая шестёрка','Первая шестёрка','Первая тройка'].map((x,i)=>`<span class="${2-i==k?'on':''}">${x}</span>`).join('')}</div><p class="gl-c">${p==1?'Лучший показ города. Все образы можно менять до конца месяца.':k?`До ${k==1?'первой тройки':'первой шестёрки'} не хватает ${need} ${api.plural(need,'очка','очков','очков')}. Поменяй вещь в тему или собери голоса.`:'Кубок совсем рядом с твоей полкой. Образы можно менять до конца месяца.'}</p>`],
  ['set',`<h3>Набор «${SET[setN(m)]}»</h3><div class="gl-set">${[...GIFT,'dress'].map((k,i)=>{const got=i<3&&t.g>>i&1;return`<div class="${got?'got':''}"><span>${wearPic(k,id,k=='neck'?{hair:'knot'}:{})}${got?`<i>${TICK}</i>`:''}</span><b>${SHORT[k]}</b><small>${i==3?'с итогами':got?'получено':`за выход ${i+1}`}</small></div>`}).join('')}</div><p>${n<3?'Платье набора получит каждый, кто покажет все три выхода.'+([...GIFT,'dress'].some((k,i)=>!(i<3&&t.g>>i&1)&&api.own(k,id))?' Если вещь у тебя уже есть, вместо неё дадим 100 монет.':''):api.own('dress',id)?`Такое платье у тебя уже есть. Вместо него с итогами, ${date(day1(m+1))}, придут 100 монет.`:`Платье придёт с итогами, ${date(day1(m+1))}. Оно уже твоё, место тут не важно.`}</p>`],
  voteP(v),...tail]},
ed:()=>{const t=sync(),m=t.m,h=th(m,ex),w=draft(ex),on=t.e[ex],same=on&&on==enc(w),ls=looks(t.e,ex,w),c=calc(m,ls),l=loan(m,ex),base=calc(m,looks(t.e,ex,null)).n,gain=x=>calc(m,looks(t.e,ex,{[slot]:x})).n-base;// сколько вещь добавит всему показу
 const ps=api.WEAR[slot].filter(x=>canWear(ex,slot,x[0])).map((x,i)=>({x,i,g:gain(x[0]),in:inTheme(x,h.k)&&x[4],at:t.e.findIndex((e,j)=>e&&j!=ex&&dec(e)[slot]==x[0]&&x[4])})).sort((a,b)=>b.g-a.g||a.i-b.i);
 return[['tabs',toMain+[0,1,2].map(i=>`<button data-gala="ed:${i}" aria-pressed="${i==ex}" aria-label="Выход ${i+1}, «${th(m,i).n}»${t.e[i]?', на сцене':''}">${i+1}${t.e[i]?`<i>${TICK}</i>`:''}</button>`).join('')],
  ['theme',`<div class="gl-th k-${h.k}"><h3>«${h.n}»</h3><p>${h.x}</p><p>${chip(h.k)} <small>За вещи в тему очки вдвойне.</small></p></div>`],
  ['slots',SLOTK.map(k=>`<button data-gala="slot:${k}" aria-pressed="${k==slot}" aria-label="${api.SLOTS[k]}">${SHORT[k]||api.SLOTS[k]}</button>`).join('')],
  ['doll',`<div class="gl-doll k-${h.k}">${api.doll(w)}</div>`],
  ['picks',ps.map(({x:[x,n,,,p],g,in:q,at})=>`<button class="gl-w" data-gala="wear:${x}"><span>${x=='none'?'<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="26" fill="none" stroke="#8fb9b1" stroke-width="6"/><path d="M30 66L66 30" stroke="#8fb9b1" stroke-width="6"/></svg>':wearPic(slot,x)}</span><b>${n}</b><small class="${q?'in k-'+h.k:''}">${!p?'Без очков':(q?'В тему +':'Очки +')+g}</small>${at>=0?`<small class="gl-rp">Уже в выходе ${at+1}</small>`:''}${l[slot]==x&&!api.own(slot,x)?'<em>прокат</em>':''}</button>`).join('')],
  ['foot',`<p>Выход: <b>${c.cut[ex]?c.p[ex]:pt(c.p[ex])}</b>${c.cut[ex]?` <span>(повтор забрал ${c.cut[ex]})</span>`:''}, весь показ: <b>${c.n}</b></p><button class="btn" data-gala="put" ${same?'disabled':''}>${same?'Выход на сцене':on?'Обновить выход':'На сцену!'}</button>`],
  ['note','<p>Прокат бесплатный, вещи для каждого выхода свои на весь месяц. Если надеть одну вещь в двух выходах, во второй раз она приносит половину очков.</p>']]},
vote:()=>{const v=votes(),m=now();if(v[1]>=PAIRS)return[['tabs',toMain],['done',`<div class="gl-doll k-snow">${api.doll(mine())}</div><h3>Голоса отданы</h3><p>Жюри благодарит и наливает чай. Завтра будут новые пары.</p>`]];
 const{j,a}=pair(),h=th(m,j);return[['tabs',toMain+`<span class="tw-pips" role="img" aria-label="Пара ${v[1]+1} из ${PAIRS}">${[0,1,2,3,4].map(i=>`<i${i<v[1]?' class="on"':i==v[1]?' class="now"':''}></i>`).join('')}</span><small>+5 энергии</small>`],
  ['q',`<h3>Кому больше идёт «${h.n}»?</h3><p>${chip(h.k)}</p>`],
  ['pair',a.map((x,i)=>`<button class="tw-v k-${h.k}" data-gala="vote:${i}" aria-label="${x.n}: ${SLOTK.map(k=>piece(k,x.w[k])).filter(p=>p[4]).map(p=>p[1]).join(', ')||'простой образ'}. Выбрать"><span>${api.doll(x.w)}</span><b>${x.n}</b></button>`).join('')]]},
res:()=>{const t=T(),r=t.r;if(!r){view='main';return V.main()}
 const m=r.m,a=board(r),w=prizeOf(r),full=r.e.every(Boolean),n=r.e.filter(Boolean).length,s=SAID[r.p<4?r.p-1:r.p<7?3:4];
 return[['tabs',r.g?toMain+`<h3>Итоги</h3>`:''],['head',`<p class="gl-when">Гранд-показ, ${MN[m%12]} ${m/12|0}</p><h3>«${M[m%12][0]}»</h3>`],
  ['stage',stage(m,i=>{const on=r.e[i],h=th(m,i);return{on,pic:on?api.doll(dec(on)):ghost(m,i),go:'who:'+(r.p-1),cap:`<strong>${on?pt(r.s[i]):'пусто'}</strong>`,lab:`Выход ${i+1}, «${h.n}»: ${on?pt(r.s[i]):'пусто'}`}},r.g?'':'gl-show')],
  ['place',`<div class="gl-place${r.g?'':' gl-late'}">${prizePic(r.p)}<p><b>${r.p}</b> место из 12</p></div><p class="gl-c">${s}${full?'':` На сцене было выходов: ${n} из 3.`}</p>`],
  ['prize',r.g?`<p class="gl-c">Награда уже у тебя: ${rText(PLACE(r.p))}${full?r.g>1?' и ещё 100 монет вместо платья':' и платье набора':''}.</p>${due(t)?'':'<button class="btn" data-gala="main">К новому показу</button>'}`:`<div class="row">${rIcons(w)}<span>${rText(w)}</span></div><button class="btn" data-gala="prize">Забрать награду</button>${r.q?'<p class="gl-c">Сейчас нет связи, голоса игроков ещё не посчитаны. Подожди немного: место может стать выше.</p>':''}`],
  ['parts',`<ul class="gl-sm"><li>Три выхода<b>${r.s[0]+r.s[1]+r.s[2]}</b></li><li>Аплодисменты зала<b>+${r.a}</b></li><li>${r.q?'Голоса игроков<b>нет связи</b>':`Голоса игроков: ${r.v}<b>+${vpt(r.v)}</b>`}</li><li>Всего<b>${total(r)}</b></li></ul>`],
  ['pod',`<h3>Кубки месяца</h3><div class="gl-pod">${[1,0,2].map(i=>`<button class="p${i+1}${a[i].me?' me':''}" data-gala="who:${i}" aria-label="${i+1} место: ${a[i].n}. Посмотреть выходы"><span>${api.doll(a[i].w[[2,0,1][i]]||a[i].w.find(Boolean))}</span><b>${i+1}</b><small>${a[i].n}</small></button>`).join('')}</div>`],
  ['list',`<ol class="gl-ol">${a.map((x,i)=>`<li${x.me?' class="me"':''}><button data-gala="who:${i}" aria-label="${i+1} место: ${x.n}, ${pt(x.s)}. Посмотреть выходы"><i>${i+1}</i><span>${x.n}</span><b>${x.s}</b></button></li>`).join('')}</ol><p class="gl-c">Нажми на имя, чтобы увидеть все три выхода.</p>`]]}};
const waitP=t=>[['wait',`<div class="gl-doll k-sea">${api.doll(dec(t.e.find(Boolean)))}</div><p class="gl-c" role="status">Жюри считает голоса...</p>`]];
const board=r=>{const a=[...folk(r.m)];a.splice(r.p-1,0,{n:'Твой показ',w:r.e.map(x=>x?dec(x):null),s:total(r),me:1});return a};
const voteP=v=>['votes',v[1]>=PAIRS?'<div class="gl-vb done"><p><b>Голоса отданы.</b> Завтра будут новые пары.</p></div>':`<div class="gl-vb"><p><b>Сядь в жюри</b>${PAIRS-v[1]} ${api.plural(PAIRS-v[1],'пара','пары','пар')}, потом +5 энергии</p><button class="btn alt" data-gala="vote">Голосовать</button></div>`];
const shelf=()=>{const a=cups().sort((x,y)=>y[0]-x[0]),m=now();return`<h3>Полка с кубками</h3><div class="gl-sh">${!over(m)&&a.length?`<figure class="no">${park('cup',2)}<figcaption><b>впереди</b>${MN[m%12]}<br>${m/12|0}</figcaption></figure>`:''}${a.length?a.map(([m,p])=>`<figure>${prizePic(p)}<figcaption><b>${p} место</b>${MN[m%12]}<br>${m/12|0}</figcaption></figure>`).join(''):`<p>Здесь появится твоя первая награда. Место уже протёрли от пыли.</p>`}</div>`};
const how=()=>`<h3>Награды</h3><ul class="gl-pr">${[1,2,3,4].map(p=>`<li>${p<4?prizePic(p):ROSE('4+')}<b>${p<4?p+' место':'Все остальные'}</b>${rIcons(PLACE(p))}</li>`).join('')}</ul><p>Выступают 12 участников: ты и соседи, и от показа к показу они шьют всё лучше. Аплодисменты зала добавят до 9 очков. Каждый голос другого игрока даёт ещё 3, но не больше 30. Итоги придут в первый день нового месяца.</p>`;
const draw=()=>{if(!root?.isConnected||pick)return;const t=sync(),wait=due(t)&&!ready();if(ready())view='res';else if(view=='ed'&&(shut()||due(t)))view='main';
 const P=wait?waitP(t):V[view](),v=wait?'wait':view,key=v+'|'+P.map(p=>p[0]),A=document.activeElement,f=root.contains(A)&&A.dataset.gala;
 if(root._v!=key){root._v=key;root.innerHTML=`<div class="gl gl-${v}">${P.map(p=>`<div class="gl-p gl-p-${p[0]}"></div>`).join('')}</div>`}
 const b=root.firstElementChild;P.forEach((p,i)=>api.put(b.children[i],p[1]));
 if(v=='ed'){const w=draft(ex);for(const e of b.querySelectorAll('.gl-w')){const o=e.dataset.gala=='wear:'+w[slot];e.classList.toggle('on',o);e.setAttribute('aria-pressed',o)}}
 if(v=='main'&&fresh>-2){const s=b.querySelector('.gl-st');if(s){s.classList.add('gl-open');if(fresh>=0){s.querySelectorAll('.gl-x')[fresh]?.classList.add('new');if(placed(t)>2)s.insertAdjacentHTML('beforeend','<div class="gl-pe" aria-hidden="true">'+Array.from({length:18},(_,i)=>`<i style="left:${i*5.6+1}%"></i>`).join('')+'</div>')}}fresh=-2}
 sig=[D(),v].join();if(shownV!=v+(v=='ed'?ex:'')){shownV=v+(v=='ed'?ex:'');const s=root.parentElement;if(s)s.scrollTop=v=='main'?mainY:0}
 if(f&&!root.contains(document.activeElement))(root.querySelector(`[data-gala="${f}"]`)||root.querySelector('[data-gala=main],[data-gala]'))?.focus({preventScroll:true})};
const go=(v,f)=>{if(view=='main'&&root)mainY=root.parentElement?.scrollTop||0;view=v;draw();root?.querySelector(f||'.gl-bk')?.focus({preventScroll:true})};

// ---------- действия ----------
const gift=(i,t,txt)=>{const n=placed(t),k=GIFT[i],id=setId(t.m),j=t.e.findIndex(x=>!x);
 api.plain(`<div class="gl-got"><span>${wearPic(k,id,k=='neck'?{hair:'knot'}:{})}</span></div><h2 class="gl-c">${n>2?'Все три выхода на сцене!':'Выход на сцене!'}</h2><p class="gl-c">Подарок: ${api.esc(txt)}. ${n>2?api.own('dress',id)?`Платье набора у тебя уже есть, вместо него с итогами, ${date(day1(t.m+1))}, придут 100 монет.`:`Платье набора принесут вместе с итогами, ${date(day1(t.m+1))}.`:`Набор «${SET[setN(t.m)]}»: ${n} из 4.`}</p>${j>=0?`<button class="btn mid" data-a="1">Собрать выход ${j+1}</button>`:''}<button class="btn mid${j>=0?' alt':''}" data-a="0">Посмотреть на сцену</button>`);
 api.dlg(hold(a=>{api.close();if(a&&j>=0){ex=j;slot='dress';go('ed')}else go('main',`[data-gala="ed:${i}"]`)}))};
const A={
 main:()=>{const n=Date.now()-took;if(n<0||n>500)go('main')},res:()=>go('res'),vote:i=>{if(i==null){load();go('vote')}else vote(+i)},
 ed:i=>{if(shut()||!(+i in[0,1,2]))return;if(view!='ed')slot='dress';ex=+i;go('ed',`[data-gala="ed:${i}"]`)},
 slot:k=>{if(SLOTK.includes(k)){slot=k;draw()}},
 wear:x=>{const t=sync();if(view!='ed'||!canWear(ex,slot,x))return;const w=draft(ex);w[slot]=x;const e=enc(sew(w));t.d[ex]=e==t.e[ex]?'':e;api.beep(520);api.save();draw()},
 // Сначала запись, потом подарок и всё остальное
 put:()=>{const t=sync(),i=ex,w=enc(draft(i)),was=t.e[i];if(view!='ed'||shut()||due(t)||was==w)return;t.e[i]=w;t.d[i]='';t.s=0;sendAt=sendN=0;
  if(was){win();api.toast('Выход обновлён');api.done();send();draw();return}
  let txt='';if(!(t.g>>i&1)){t.g|=1<<i;txt=(api.own(GIFT[i],setId(t.m))?'такая вещь у тебя уже есть, поэтому ':'')+pay({w:[GIFT[i],setId(t.m)]})}pts(20);api.save();api.tell('gala',{i});win();fresh=i;mainY=0;view='main';api.done();send();draw();if(txt)gift(i,t,txt);else api.toast('Выход на сцене')},
 prize:()=>{const r=T().r;if(!r||r.g)return;const w=prizeOf(r);r.g=w.w&&api.own(...w.w)?2:1;view='res';took=Date.now();got(pay(w));draw()},
 who:i=>{const r=T().r,x=r&&board(r)[+i];if(!x)return;api.plain(`<h2>${x.n}</h2><div class="gl-trio">${x.w.map((w,j)=>`<figure class="k-${th(r.m,j).k}"><span>${w?api.doll(w):''}</span><figcaption>${th(r.m,j).n}</figcaption></figure>`).join('')}</div><p class="gl-c">${+i+1} место, ${pt(x.s)}.</p><button class="btn mid" data-a="0">Закрыть</button>`);api.dlg(()=>api.close())}};
const click=e=>{const b=e.target.closest?.('[data-gala]');if(!b||b.disabled||!root?.contains(b))return;const[a,x]=b.dataset.gala.split(':');A[a]?.(x)};
return{id:'gala',name:'Гранд-показ',lvl:LVL,sec:'big',on(ev){if(ev=='lk'&&any(T())){T().s=0;sendAt=sendN=0}},
 tick(){if(api.lvl<LVL)return;sync();settle();send();if(root?.isConnected&&root.offsetParent&&!sig.startsWith(D()+','))draw()},
 st(){const t=sync();if(due(t))return ready()?'Итоги готовы':'Жюри считает голоса';if(ready())return'Итоги готовы';if(shut())return'Новый показ '+date(day1(now()+1));const n=placed(t),l=left(),e=l>1?'ещё '+days(l):'последний день';return n?`Выходы: ${n} из 3, ${e}`:`Собери 3 выхода, ${e}`},
 // Точка: готовы итоги или сегодня ещё не заходили, а дело есть
 dot(){sync();return!!ready()},
 can(){const t=sync();return ready()||t.o!=D()&&(!shut()&&!due(t)&&placed(t)<3||votes()[1]<PAIRS)},
 // Для «Назад» в шапке: true, если вернулись на сцену внутри показа
 back(){if(!root||view=='main'||view=='res'&&ready())return false;go('main');return true},
 mount(el){if(root!==el){root=el;view='main';shownV='';mainY=0;fresh=-1;if(!el._gl){el._gl=1;el.addEventListener('click',click)}const t=sync();if(t.o!=D()){t.o=D();api.save()}load();settle();send();peek()}draw()},
 leave(){root=null;view='main';fresh=-1}};
};
