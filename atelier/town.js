// Город: образ дня с голосованием, альбом наклеек, дорога сезона, подарок дня, мои образы. Ярмарка рисует себя сама (fair.js)
const TOWN=api=>{
const DAY=864e5,D0=Date.UTC(2026,11,28)/DAY,LEN=28,LV={look:7,fair:8,road:3,album:5,gift:1,book:1};
// ---------- тексты и таблицы ----------
// Темы дня: наклон идёт по кругу море, огонь, снег, лес; шаг 5 по списку из 18 не даёт одинаковых подряд
const LEAN=['sea','fire','snow','forest'],THEMES=[
['Тихая гавань','Волны шепчут, спешить некуда.'],
['Вечер у камина','Тепло, треск поленьев и мягкий свет.'],
['Первый иней','Окна в узорах, воздух звенит.'],
['Прогулка в роще','Пахнет хвоей и мокрыми листьями.'],
['Письмо в бутылке','Пришло издалека и немного солёное.'],
['Праздник фонарей','Город светится от крыш до лодок.'],
['Зимний бал','Блеск, тишина и скользкий паркет.'],
['Грибной дождь','Солнце светит, а с веток капает.'],
['Капитанский чай','Крепкий, с лимоном и видом на море.'],
['Искры на площади','Музыка громкая, ноги танцуют сами.'],
['Снежная почта','Открытки приходят с холодными уголками.'],
['Секрет старого дуба','Он помнит всех, кто сидел в его тени.'],
['Русалка на рынке','Выбирает ленты и делает вид, что сухая.'],
['Закат на крыше','Черепица тёплая, небо рыжее.'],
['Лунный каток','Лёд блестит, и никто не падает.'],
['Гостья из чащи','Пришла за нитками, осталась на ужин.'],
['Утренний туман','Маяк видно плохо, зато слышно чаек.'],
['Театральный вечер','Свет гаснет, и все смотрят на сцену.']];
const theme=d=>{const i=((d*5)%18+18)%18;return{t:THEMES[i][0],m:THEMES[i][1],k:LEAN[i%4]}};
const BG={sea:'pier',fire:'festival',snow:'snow',forest:'quay'},SHOWBG=['festival','snow','festival'];
const FOLK=['Тося с причала','Нина из булочной','Лида с почты','Дуня с рынка','Варя из аптеки','Марта с горки','Клава из порта','Рая из чайной','Ида из библиотеки','Соня с лодочной','Майя из оранжереи','Фаина из театра','Люба с пасеки','Инга с пристани','Роза из цветочной','Тамара из столовой','Юля из школы','Ася с мансарды','Глаша с мельницы','Римма из гостиницы','Эмма с трамвая','Кира из типографии','Злата из лавки чая','Полина с маслобойни'];
const PLACE=p=>p==1?{c:120,e:40,g:['chest'],st:2}:p<4?{c:80,e:30,g:['box'],st:1}:p<7?{c:50,e:20,st:1}:{c:30,e:15};
const SHORT={dress:'Платье',hair:'Волосы',hat:'Шляпа',neck:'Шея',shoe:'Обувь'};
// Альбом: 6 наборов по 6, у наклейки название и строчка
const SETS=[
['Соседи',[['efim','Ефим','Знает по имени каждую чайку.'],['zhanna','Жанна','Пирог сначала пробует, потом продаёт.'],['olha','Ольха','Письма приносит раньше, чем их допишут.'],['lev','Лев','Чайки слушают его скрипку бесплатно.'],['ruta','Рута','Печать ставит ровно и только по делу.'],['agata','Агата','Шьёт ровно, советует прямо.']]],
['Места',[['quay','Причал','Отсюда видно, кто вернулся.'],['market','Рынок','Ткани слева, шляпы справа, сплетни везде.'],['pier','Пирс с фонариками','На закате доски ещё тёплые.'],['lamp','Сердце маяка','Большая лампа и тетрадь смотрителя.'],['festival','Ночь огней','Весь город пришёл посмотреть.'],['north','Домик на севере','Небо здесь зелёное, а чай горячий.']]],
['Наряды',[[{dress:'tide',hair:'waves',hat:'gull',neck:'pearl',shoe:'wave'},'«Прилив»','Шуршит, как волна по гальке.'],[{dress:'medusa',hair:'knot',hat:'none',neck:'pearl',shoe:'wave'},'«Медуза»','Почти прозрачное и очень гордое.'],[{dress:'salute',hair:'curls',hat:'lamp',neck:'drop',shoe:'heat'},'«Салют»','В нём трудно стоять на месте.'],[{dress:'aurora',hair:'plait',hat:'icicle',neck:'flake',shoe:'skate'},'«Сияние»','Подкладка цвета северного неба.'],[{dress:'moss',hair:'plait',hat:'none',neck:'acorn',shoe:'leaf'},'«Мох»','Мягкое. Белки одобряют.'],[{dress:'grove',hair:'waves',hat:'fir',neck:'acorn',shoe:'leaf'},'«Лесная чаща»','Каждый лист пришит отдельно.']]],
['Вещи',[[['f',7],'Бальное платье','Семь слоёв и одна бессонная ночь.'],[['j',6],'Диадема','Надевать можно и по вторникам.'],[['h',6],'Парадная шляпа','Занимает два места в трамвае.'],[['s',6],'Бальные туфли','Помнят все танцы, кроме первого.'],[['l',6],'Гирлянда огней','Светит, даже когда в порту темно.'],[['j',5],'Ожерелье','Застёжка тихонько щёлкает.']]],
['Чаепитие',[[['tea',0],'Чашка чая','Без неё утро не начинается.'],[['tea',1],'Чайник','Свистит вторым голосом.'],[['tea',2],'Самовар','Старше маяка и горячее.'],[['tea',3],'Накрытый стол','Садись, места хватит.'],[['cut'],'Ножницы','Режут ровно, если не торопить.'],[['thr'],'Золотая нить','Держит то, что важно.']]],
['Маленькие тайны',[[['secrets',0],'Чайка с напёрстком','Вернула. Почти сама.'],[['secrets',1],'Бутылка с письмом','Чернила расплылись, а подпись видно.'],[['secrets',2],'Луна над маяком','В эту ночь они светили по очереди.'],[['secrets',3],'Старая пуговица','От пальто, которое никто не помнит.'],[['secrets',4],'Обрывок карты','Крестик есть, моря не хватает.'],[['secrets',5],'Бумажный кораблик','Доплыл дальше, чем обещал.']]]];
const SETR=i=>({c:60,e:20,g:[i%2?'thr':'cut']}),ALBR={c:300,g:['chest','thr'],w:['neck','locket']};
const GIFTS=[{c:20},{e:15},{g:['box']},{st:1},{g:['tea2']},{g:['cut']},{c:50,g:['chest']}];
// Дорога сезона: 20 шагов, вместе около 2600 очков, это три недели по 25 минут в день
const SEASON=['Тихий лёд','Письма из снега','Первая капель','Зелёный шум','Белая сирень','Долгий свет','Солёный ветер','Звездопад','Яблочный причал','Рыжий парус','Тёплый туман','Огни в окнах','Синие сумерки'];
const CUM=[];for(let i=0,a=0;i<20;i++)CUM.push(a+=5*Math.round((20+5*i+i*i/2)/5));
const STEP=[{c:30},{e:15},{st:1},{g:['box']},{g:['tea2']},{c:50},{g:['cut']},{e:25},{st:1},{e:20,w:['hat','wreath']},{g:['box']},{c:70},{g:['thr']},{st:2},{g:['tea3']},{e:30},{g:['chest']},{c:100},{st:2},{c:200,g:['chest','thr']}];
const MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];

// ---------- состояние ----------
// S.tw: m день UTC, до которого дошла игра; hi день, из которого часы перевели далеко назад
// lk образ на конкурсе {d,w,s отправлен}; df черновик {d,w}; pv прошлый образ; rs итоги {d,w,p,n,v,g}; vt голоса {d,r,i}
// al 36 знаков 0/1; dp повторки; ds повторки подряд; ag награды альбома битами; oc заказы до наклейки; q наклейки, которые ещё не показаны (+36 повторка)
// sn сезон; sp очки; sc взятые шаги битами; ov [сезон, шаги], выплаченные сами; sh день последних очков за показ
// gn сколько подарков взято; gd местный день последнего; gh то же, что hi; bk образы строками; bs [день, сколько раз за день дали энергию за картинку]
const SLOTK=Object.keys(api.SLOTS),LRE=/^[a-z0-9_]{1,14}(\.[a-z0-9_]{1,14}){1,7}(:[0-9a-z]{0,6})?$/i,BRE=/^[0-9a-z]{1,5}-[sc]-\d{1,2}-\d-[01]-/;
const num=(x,d=0,a=0,b=1e6)=>Number.isFinite(x)?Math.min(b,Math.max(a,Math.floor(x))):d,own1=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),obj=x=>x&&typeof x=='object'&&!Array.isArray(x)?x:null,arr=x=>Array.isArray(x)?x:[];
const isL=x=>typeof x=='string'&&x.length<100&&LRE.test(x);
const norm=o=>{const t=obj(o)||{},l=obj(t.lk),f=obj(t.df),r=obj(t.rs),v=obj(t.vt)||{},al=typeof t.al=='string'&&/^[01]{36}$/.test(t.al)?t.al:'0'.repeat(36);
 return{m:num(t.m),hi:num(t.hi,-1,-1),lk:l&&isL(l.w)&&num(l.d)?{d:num(l.d),w:l.w,s:l.s?1:0}:null,df:f&&isL(f.w)?{d:num(f.d),w:f.w}:null,pv:isL(t.pv)?t.pv:'',
  rs:r&&isL(r.w)?{d:num(r.d),w:r.w,p:num(r.p,12,1,12),n:num(r.n),v:num(r.v,0,0,999),g:r.g?1:0,...(r.q?{q:1}:{})}:null,vt:{d:num(v.d),r:num(v.r,0,0,3),i:num(v.i,0,0,4)},
  al,dp:num(t.dp,0,0,999),ds:num(t.ds,0,0,3),ag:num(t.ag,0,0,127),oc:num(t.oc,0,0,2),q:arr(t.q).filter(x=>Number.isInteger(x)&&x>=0&&x<72).slice(-12),
  sn:t.sn==null?null:num(t.sn),sp:num(t.sp),sc:num(t.sc,0,0,2**20-1),ov:Array.isArray(t.ov)&&t.ov.length==3?[num(t.ov[0]),num(t.ov[1],0,0,2**20-1),t.ov[2]?1:0]:null,sh:num(t.sh),
  od:[num(t.od?.[0]),num(t.od?.[1],0,0,60),num(t.od?.[2],0,0,3)],gn:num(t.gn),gd:num(t.gd),gh:num(t.gh,-1,-1),bk:arr(t.bk).filter(x=>typeof x=='string'&&x.length<120&&BRE.test(x)&&isL(x.replace(BRE,''))).slice(0,24),bs:[num(t.bs?.[0]),num(t.bs?.[1],0,0,2)]}};
let last;const T=()=>{const s=api.S;if(!last||s.tw!==last)last=s.tw=norm(s.tw);return last};
const seaOf=d=>Math.max(0,Math.floor((d-D0)/LEN));
// День не идёт назад: если часы перевели, ждём, пока они догонят. Если отстали больше чем на неделю, значит, раньше они убежали вперёд:
// переносим отметки на сегодня, а день hi считаем уже отыгранным
const D=()=>{const t=T(),n=Math.floor(Date.now()/DAY);if(n>=t.m)t.m=n;else if(t.m-n>7){t.hi=Math.max(t.hi,t.m);t.m=n;for(const o of[t.lk,t.df,t.vt])if(o&&o.d>n)o.d=n;t.sh=Math.min(t.sh,n);t.bs[0]=Math.min(t.bs[0],n);if(t.sn!=null)t.sn=Math.min(t.sn,seaOf(n))}return t.m};
const L=()=>{const t=T(),a=String(api.today()).split('-').map(Number),n=Date.UTC(a[0],a[1]-1,a[2])/DAY||Math.floor(Date.now()/DAY);if(t.gd-n>7){t.gh=Math.max(t.gh,t.gd);t.gd=n}return n};
// Модули второй части: свой файл, свой экран под общей шапкой, свои плитка и точка
const MODS=[],safeRun=(m,f,...a)=>{try{return m[f]?.(...a)}catch(e){console.error(m.id,f,e)}},tell=(ev,x)=>{for(const m of MODS)safeRun(m,'on',ev,x)};
const lvl=()=>api.lvl??api.S.lvl??1,OK={},open=k=>lvl()>=LV[k]&&(!OK[k]||!!OK[k]());
// ---------- наборы вещей ----------
// Платье главы в гардеробе зовётся own1, own2 и дальше, а шаги лежат в S.mk. В образе шаги едут рядом, в own, чтобы наряд не менялся задним числом
const OWN1=/^own[1-9]?$/,known=(k,x)=>typeof x=='string'&&(k=='dress'&&x=='own'||api.WEAR[k].some(w=>w[0]===x)),piece=(k,x)=>api.WEAR[k].find(w=>w[0]===(k=='dress'&&x=='own'?'own1':x))||api.WEAR[k][0];
const sew=w=>{const o={...w};delete o.own;if(OWN1.test(w.dress)){const a=arr(api.S.mk?.[w.dress[3]-1]).map(n=>num(n,0,0,20)).slice(0,6);if(a.length)o.own=a;else if(w.own)o.own=w.own}delete o.dy;const y=api.purse?.dye(o);if(y)o.dy=y;return o};
// Краска вещей из красильни: шесть знаков, цвет и узор платья, шляпы и обуви. Едет в строке образа шестой частью, а на сервер в начале имени вещи: 0, цвет, узор, имя
const DYR=/^[0-9a-z]{6}$/,DYK=['dress','hat','shoe'],undye=o=>{let y='';const w={...o};for(const k of DYK){const m=/^0([0-9a-z]{2})([a-z][a-z0-9]*)$/.exec(w[k]);y+=m?m[1]:'00';if(m)w[k]=m[2]}if(y!='000000')w.dy=y;return w};
const inTheme=(x,k)=>!!x[3]&&(x[3]==k||x[3]=='*');
const enc=w=>SLOTK.map(k=>w[k]).join('.')+(DYR.test(w.dy)&&w.dy!='000000'?'.dy'+w.dy:'')+(w.own?':'+w.own.map(n=>n.toString(36)).join(''):'');
const okOwn=a=>Array.isArray(a)&&a.length<=6&&a.every(n=>Number.isInteger(n)&&n>=0&&n<=20);
const dec=s=>{const[a,o]=String(s).split(':'),p=a.split('.'),w={},y=/^dy([0-9a-z]{6})$/.exec(p[SLOTK.length]);SLOTK.forEach((k,i)=>w[k]=known(k,p[i])?p[i]:api.WEAR[k][0][0]);if(y)w.dy=y[1];if(o&&OWN1.test(w.dress))w.own=[...o].map(c=>Math.min(20,parseInt(c,36)));return w};
// Образ с сервера: только известные места с известными вещами, всё остальное выбрасываем целиком
const safe=q=>{if(!obj(q))return null;const o=undye(q),dy=o.dy;delete o.dy;if(Object.keys(o).some(k=>k!='own'&&!SLOTK.includes(k))||!SLOTK.every(k=>own1(o,k)&&known(k,o[k])))return null;const w={};for(const k of SLOTK)w[k]=o[k];if(dy)w.dy=dy;if(o.own!=null&&!okOwn(o.own))return null;if(OWN1.test(w.dress)){if(w.dress!='own'||!o.own)return null;w.own=[...o.own]}return w};
const mine=()=>{const s=obj(api.S.wear)||{},w={};for(const k of SLOTK)w[k]=known(k,s[k])?s[k]:api.WEAR[k][0][0];return w};
const seed=n=>()=>{n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// d день: новинки (седьмое поле в WEAR) появляются на витрине и у соседей только с дня выпуска, начатый показ не меняется
const shop=(k,d=D())=>api.WEAR[k].filter(w=>w[2]>0&&!w[5]&&!(w[6]>d));
// Витрина дня: по одной вещи напрокат, у всех одинаковые; половина подходит к теме
const loans={},loan=d=>loans[d]??=(()=>{const r=seed(d*31+7),k0=theme(d).k,o={};for(const k of SLOTK){const a=shop(k,d),b=a.filter(w=>w[3]==k0),p=b.length&&r()<.5?b:a;if(p.length)o[k]=p[r()*p.length|0][0]}return o})();
// Образ жителя: q от 0 до 1, насколько он держит тему
// самые дорогие вещи, цель на неделю, соседи не носят
const dress=(r,k0,q,d=D())=>{const w={};for(const k of SLOTK){const a=api.WEAR[k].filter(x=>!x[5]&&!(x[6]>d)&&x[2]<500),b=a.filter(x=>x[3]==k0),p=b.length&&r()<q?b:a;w[k]=p[r()*p.length|0][0]}return w};
const hash=s=>{let h=7;for(const c of String(s))h=Math.imul(h^c.charCodeAt(),16777619);return h>>>0};
const mix=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// Лицо и волосы соседа зависят только от имени: его узнаёшь на каждом показе
const faced=(n,w)=>({...w,lk:LOOK.of(n)});
const folk=d=>{const r=seed(d*97+13),k=theme(d).k;return mix(FOLK,r).slice(0,11).map((n,i)=>{const w=faced(n,dress(r,k,.25+.075*i,d));return{n,w,s:2*api.score(k,w)+(r()*7|0)+(r()*4|0)}}).sort((a,b)=>b.s-a.s)};
const freshN=(w,pv)=>{const p=pv&&dec(pv);return SLOTK.filter(k=>piece(k,w[k])[4]>0&&(!p||p[k]!=w[k])).length};
const points=(d,w,pv,v)=>2*api.score(theme(d).k,w)+(seed(d*53+hash(api.S.net?.id))()*7|0)+freshN(w,pv)+3*v;
// ---------- награды ----------
const has=(k,x)=>arr(api.S.own).includes(k+x)||!!api.own?.(k,x);
const split=r=>{const{w,...q}=r;if(w&&has(...w))q.c=(q.c||0)+100;return[q,w&&!has(...w)?w:null]};
const any=q=>q.c||q.e||q.x||q.st||q.k||q.g?.length;
const crop=(s,b)=>s.replace(/viewBox="[^"]*"/,`viewBox="${b}"`),BOX={dress:'20 160 260 440',hair:'72 40 156 170',hat:'62 6 176 176',neck:'96 150 108 108',shoe:'100 530 120 100'},BOX2={neckamber:'92 104 112 112',neckstars:'88 126 128 128'};// серьги видно только вместе с лицом
const wearPic=(k,x,w={})=>crop(api.doll({...w,[k]:x}),BOX2[k+x]||BOX[k]);
const wname=w=>known(...w)?piece(...w)[1]:w[0]=='hat'?'шляпа':'украшение';
const rText=r=>{const[q,w]=split(r);return[any(q)&&api.rtext(q),w&&wname(w)+' в гардероб'].filter(Boolean).join(', ')};
const rIcons=r=>{const[q,w]=split(r);return`<span class="tw-ri" aria-hidden="true">${any(q)?api.ricons(q):''}${w?`<i class="tw-rw">${wearPic(...w,w[0]=='neck'?{hair:'knot'}:{})}</i>`:''}</span>`};
let paid=null;const pay=r=>{const t=rText(r),[q,w]=split(r);paid={at:Date.now(),q,w};if(w){if(!Array.isArray(api.S.own))api.S.own=[];api.S.own.push(w.join(''))}if(any(q))api.reward(q);return t};
const sum=a=>{const o={};for(const r of a){for(const k of['c','e','x','st','k'])if(r[k])o[k]=(o[k]||0)+r[k];if(r.g)o.g=[...(o.g||[]),...r.g];if(r.w)o.w=r.w}return o};
const win=()=>api.chord([523,659,784,1047]);
const cards=(q,w)=>api.rcards({...q,...(w&&{w})},w&&wearPic(...w,w[0]=='neck'?{hair:'knot'}:{}));
// Две награды и больше или вещь: лента с карточками. Мелочь остаётся строкой
const got=t=>{win();const p=paid;paid=null;if(p&&Date.now()-p.at<200&&(p.w||['c','e','st','k'].filter(k=>p.q[k]).length+(p.q.g?.length||0)>1))FX.prize(cards(p.q,p.w));else api.toast('Получено: '+t);api.done();render()};
// ---------- сезон ----------
const season=()=>{const t=T(),k=seaOf(D());if(t.sn==null)t.sn=k;else if(t.sn<k){let m=0;const a=[];CUM.forEach((n,i)=>{if(t.sp>=n&&!(t.sc>>i&1)){m|=1<<i;a.push(STEP[i])}});
  const r=sum(a),was=r.w&&has(...r.w)?1:0;t.ov=m?[t.sn,m,was]:null;t.sn=k;t.sp=t.sc=0;if(m){pay(r);api.save();pump()}}
 const s0=D0+k*LEN;return{k,n:sname(k),left:s0+LEN-D()}};
// В году 13 сезонов: если середина второго сезона попала в тот же месяц, у него запасное имя
const sMon=k=>new Date((D0+k*LEN+14)*DAY).getUTCMonth(),sname=k=>SEASON[k>0&&sMon(k)==sMon(k-1)?12:sMon(k)];
const steps=()=>CUM.filter(n=>T().sp>=n).length,freeSteps=()=>{const t=T();return CUM.map((n,i)=>t.sp>=n&&!(t.sc>>i&1)?i:-1).filter(i=>i>=0)};
const pts=n=>{if(!open('road'))return;season();const t=T(),a=steps();t.sp=Math.min(1e5,t.sp+n);const b=steps();if(b>a)setTimeout(()=>api.toast(`Дорога сезона: открыт шаг ${b}`),2300)};
// ---------- наклейки ----------
const full=()=>!T().al.includes('0');
const give1=()=>{const t=T(),miss=[];for(let i=0;i<36;i++)if(t.al[i]=='0')miss.push(i);if(!miss.length)return false;
 let i=t.ds>=3?miss[Math.random()*miss.length|0]:Math.random()*36|0;if(t.al[i]=='0'){t.al=t.al.slice(0,i)+'1'+t.al.slice(i+1);t.ds=0;t.q.push(i)}else{t.dp++;t.ds++;t.q.push(i+36)}t.q=t.q.slice(-12);return true};
const sticker=(n=1)=>{let c=0;for(let i=num(n,0,0,20);i--;)if(!give1()&&!api.winter?.())c+=15;if(c){api.reward({c});setTimeout(()=>api.toast(`Альбом собран. Вместо наклейки ${api.coins(c)}`),900)}api.save();pump()};
const setN=i=>[...T().al.slice(i*6,i*6+6)].filter(x=>x=='1').length;
const setOk=i=>setN(i)==6&&!(T().ag>>i&1),albOk=()=>full()&&!(T().ag&64),swapOk=()=>T().dp>=5&&!full();
const modPic=k=>{for(const a of[typeof EVART=='object'&&{svg:n=>n=='tiles.now'?EVART.svg('afisha'):''},typeof PARK=='object'&&PARK,typeof PETS=='object'&&PETS,typeof PURSEART=='object'&&PURSEART,typeof LEAGUE_PIC=='object'&&LEAGUE_PIC])if(a)try{const s=a.svg('tiles.'+k);if(s?.includes?.('<svg'))return s}catch{}return''};
const more=(k,i)=>{try{const s=api.MORE.svg(k,i);if(s.includes('<svg'))return s}catch{}return''};
const art=(s,i)=>{const a=SETS[s][1][i][0];return s==0?api.face(a,'happy','face'):s==1?api.back(a):s==2?api.doll(a):s==3?api.item(...a):more(...a)};
const BACK=()=>more('sticker')||'<svg viewBox="0 0 96 96"><path d="M48 14l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z" fill="#ffd25e"/></svg>';
const stick=(s,i,on=1)=>`<span class="tw-s tw-s${s}${on?'':' no'}">${on?art(s,i):BACK()}</span>`;
// Показ новинок ждёт, пока на экране не останется открытых окон и вещей в руке. Посреди конкурса на Подиуме тоже ждёт
let pt=0,free=0;const busy=()=>{const d=document.getElementById('dlg');return document.hidden||d&&!d.hidden||!!document.querySelector('#ghost,#prz,.ev-fade,#vt:not([hidden]) [data-lg]')};
const pump=()=>{if(pt)return;const f=()=>{pt=0;const t=T();if(!t.q.length&&!t.ov)return;if(busy())free=0;else if(++free>1){free=0;t.ov?over():reveal();return}pt=setTimeout(f,350)};pt=setTimeout(f,350)};
const hold=fn=>{const t0=Date.now();return n=>{const d=Date.now()-t0;if(d>=0&&d<450)return;fn(n)}};
const over=()=>{const t=T(),[k,m,was]=t.ov,r=sum(STEP.filter((_,i)=>m>>i&1));if(r.w&&was){delete r.w;r.c=(r.c||0)+100}
 const w=r.w;delete r.w;api.plain(`<h2>Сезон «${sname(k)}» закончился</h2><p>Всё заработанное на дороге уже у тебя.</p>${cards(r,w)}<p style="margin-top:12px">Впереди новая дорога.</p><button class="btn mid" data-a="0">Хорошо</button>`);
 api.dlg(hold(()=>{t.ov=null;api.save();api.close();pump()}))};
const reveal=()=>{const t=T(),q=t.q[0],n=q<36,i=q%36,s=i/6|0,[,name,txt]=SETS[s][1][i%6],k=t.q.length;
 api.plain(`<div class="tw-rev"><div class="tw-flip"><div class="tw-bk">${stick(s,i%6,0)}</div><div class="tw-fr">${stick(s,i%6)}${n?'<b>новая</b>':''}</div></div></div><h2 class="tw-c">${name}</h2><p class="tw-c">${txt}</p><p class="tw-c tw-sm">${n?`Набор «${SETS[s][0]}»: ${setN(s)} из 6${setOk(s)?'. Набор собран, забери награду в альбоме':''}`:`Такая уже есть. Повторок: ${t.dp}. За 5 выберешь любую недостающую`}.${open('album')?'':` Альбом откроется с ${LV.album} уровня.`}</p><button class="btn mid" data-a="0">${k>1?`Дальше, ещё ${k-1}`:'Хорошо'}</button>`);
 if(n)api.chord([659,784,988]);else api.beep(420);
 api.dlg(hold(()=>{const i=t.q.indexOf(q);if(i>=0)t.q.splice(i,1);api.save();if(t.q.length)reveal();else{api.close();render();pump()}}))};
// ---------- конкурс ----------
let counting=0,sendAt=0,listAt=0,listD=0,real=[],pairs={};
const wait=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(no,ms,Error('time')))]),rpc=(f,a,ms=8000)=>{try{return wait(Promise.resolve(api.rpc(f,a)),ms)}catch(e){return Promise.reject(e)}};
const iso=d=>new Date(d*DAY).toISOString().slice(0,10),utc=()=>Math.floor(Date.now()/DAY);
const wire=q=>{const{dy,...w}=OWN1.test(q.dress)?{...q,dress:'own',own:q.own||[]}:q;if(DYR.test(dy))DYK.forEach((k,i)=>{const c=dy.slice(2*i,2*i+2);if(c!='00'&&w[k].length<10)w[k]='0'+c+w[k]});return w};
// К образу на сервер прикладываем внешность. Старый сервер такой образ не примет: bare запоминает это, и дальше шлём без неё
const bare={on:0},send1=w=>{const l=LOOK.now();return bare.on||LOOK.plain(l)?wire(w):{...wire(w),lk:l}};
// Чужой образ со своей внешностью. Нет её или она незнакомая: рисуем как раньше, без неё
const guest=x=>{const w=safe(x.look);if(w)w.lk=LOOK.fix(x.lk)||0;return w};
const send=()=>{const t=T(),l=t.lk;if(!l||l.s||l.d!=utc()||Date.now()<sendAt||document.hidden)return;sendAt=Date.now()+6e4;const w=l.w,my=''+LOOK.now(),q=send1(dec(w));rpc('gm_look_put',{p_id:api.S.net?.id,p_look:q}).then(r=>{if(r?.error=='look'&&q.lk){bare.on=1;sendAt=0;return}if(r?.ok&&(!r.day||r.day==iso(l.d))&&T().lk===l&&l.w==w&&my==LOOK.now()){l.s=1;api.save()}else sendAt=Date.now()+6e5}).catch(()=>{})};
// Образы других игроков: один раз за день, при ошибке повтор через минуту
const load=()=>{const d=utc();if(listD==d||listAt>Date.now()&&listAt-Date.now()<=6e4)return;listAt=Date.now()+6e4;rpc('gm_look_list',{p_id:api.S.net?.id}).then(r=>{if(!obj(r)||r.day!==iso(d))return;const a=[];for(const x of arr(r.looks).slice(0,12)){const w=obj(x)&&Number.isSafeInteger(x.k)&&x.k>0&&!a.some(y=>y.k==x.k)&&guest(x);if(w)a.push({k:x.k,w})}real=a;if(a.length)listD=d}).catch(()=>{})};
const waiting=()=>{const l=T().lk;return!!l&&l.d<D()},result=()=>waiting()||!!T().rs&&!T().rs.g;
// Итоги считаются один раз и сразу записываются: перезагрузка не меняет место
// Нет связи: итог без голосов показываем сразу (q), а голоса досчитываем позже, пока награда не взята
let againAt=0;const votesFor=async d=>{const r=await rpc('gm_look_mine',{p_id:api.S.net?.id,p_day:iso(d)},4000);if(!Number.isFinite(r?.votes))throw 0;return num(r.votes,0,0,999)};
const recount=async()=>{const t=T(),r=t.rs;if(counting||!r?.q||r.g||Date.now()<againAt)return;againAt=Date.now()+2e4;counting=1;let v=-1;try{v=await votesFor(r.d)}catch{}counting=0;if(v<0||T()!==t||t.rs!==r||r.g)return;delete r.q;r.v=v;r.n+=3*v;r.p=1+folk(r.d).filter(f=>f.s>r.n).length;api.save();render()};
const settle=async()=>{const t=T(),l=t.lk;if(counting)return;if(!waiting()||t.rs&&!t.rs.g)return recount();counting=1;let v=0,q=0;try{v=await votesFor(l.d)}catch{q=1;againAt=Date.now()+2e4}counting=0;
 if(T()!==t||t.lk!==l)return;const w=dec(l.w),n=points(l.d,w,t.pv,v);t.rs={d:l.d,w:l.w,p:1+folk(l.d).filter(f=>f.s>n).length,n,v,g:0,...(q?{q:1}:{})};t.pv=l.w;t.lk=null;api.save();render()};
const votes=()=>{const t=T(),d=D();if(t.vt.d!=d)t.vt={d,r:d==t.hi?3:0,i:0};return t.vt};
const pair=()=>{const v=votes(),n=v.r*5+v.i,key=v.d+':'+n;if(!pairs[key]){const r=seed(v.d*211+n*17+5),k=theme(v.d).k,nm=mix(FOLK,r),a=[0,1].map(i=>({n:nm[i],w:faced(nm[i],dress(r,k,.2+.6*r(),v.d))}));if(enc(a[0].w)==enc(a[1].w))a[1].w.dress=shop('dress').find(x=>x[0]!=a[0].w.dress)[0];
  const x=v.d==utc()&&listD==v.d&&real.shift();if(x)a[Math.random()*2|0]={n:'Гость ателье',w:x.w,k:x.k};pairs={[key]:a}}return pairs[key]};
let voteAt=0;const vote=i=>{const v=votes(),now=Date.now();if(v.r>2||now-voteAt<500&&now>=voteAt)return;voteAt=now;const a=pair()[i];if(a.k)rpc('gm_look_vote',{p_id:api.S.net?.id,p_win:a.k}).catch(()=>{});
 let r;if(++v.i>4){v.i=0;v.r++;pts(5);r=pay({e:6});tell('vote')}else api.beep(520);
 body?.querySelector(`[data-tw="vote:${i}"]`)?.classList.add('win');pickd=1;setTimeout(()=>{pickd=0;render()},calm()?0:420);if(r){win();api.toast(`Спасибо за голоса: +${r.replace(/^\+/,'')}`);api.done()}else api.save()};
let pickd=0;const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const draft=()=>{const t=T(),d=D();return tidy(dec(t.df?.d==d?t.df.w:t.lk?.d==d?t.lk.w:enc(mine())))};
const canWear=(k,x)=>known(k,x)&&(!piece(k,x)[2]||api.own(k,x)||loan(D())[k]==x);
// Вещи прошлой витрины и чужой гардероб в черновик не проходят
const tidy=w=>{for(const k of SLOTK)if(!canWear(k,w[k]))w[k]=api.WEAR[k][0][0];return sew(w)};
const put=()=>{const t=T(),d=D(),w=enc(draft()),first=t.lk?.d!=d;if(waiting()||t.lk?.w==w)return;t.lk={d,w,s:0};t.df=null;if(first){pts(10);tell('put')}win();api.toast(first?'Образ на конкурсе. Итоги завтра':'Образ обновлён');sendAt=0;send();api.done();render()};
// ---------- мои образы ----------
const addLook=(kind,d,w,a,b)=>{const t=T(),x=`${d.toString(36)}-${kind}-${num(a,0,0,99)}-${num(b,0,0,9)}-`,e=enc(w);if(t.bk.some(y=>y.startsWith(x)&&y.endsWith('-'+e)))return;t.bk.unshift(x+'0-'+e);t.bk=t.bk.slice(0,24)};
const look=(wear,{c=0,n=1}={})=>{if(!obj(wear))return;const w={};for(const k of SLOTK)w[k]=known(k,wear?.[k])?wear[k]:api.WEAR[k][0][0];if(okOwn(wear?.own)&&OWN1.test(w.dress))w.own=wear.own;if(DYR.test(wear.dy))w.dy=wear.dy;addLook('s',D(),w,num(c,0,0,98)+1,num(n,1,1,3))};
const parse=e=>{const[d,k,a,b,s,...r]=e.split('-'),n=parseInt(d,36),q={e,d:n,k,a:+a,b:+b,s:+s,w:dec(r.join('-'))};q.t=k=='c'?theme(n).t:`Показ, глава ${q.a}`;q.r=k=='c'?`${q.a} место из 12`:`${q.b} ${api.plural(q.b,'звезда','звезды','звёзд')}`;q.bg=k=='c'?BG[theme(n).k]:SHOWBG[q.a-1]||'festival';return q};
const date=d=>{const x=new Date(d*DAY);return`${x.getUTCDate()}\u00a0${MON[x.getUTCMonth()]}`};
// Картинка: собираем один SVG только с нужными градиентами и рисуем его на холсте, подписи пишем поверх шрифтами игры
const place=(s,x,y,w,h)=>s.replace('<svg',`<svg x="${x}" y="${y}" width="${w}" height="${h}"`);
const STAR='M32 4l9 18 19 3-14 14 3 20-17-9-17 9 3-20L4 25l19-3z';
const picSvg=q=>{const b=document.createElement('div');b.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200" width="900" height="1200"><defs></defs><rect width="900" height="1200" fill="#fff7e2"/>${place(api.back(q.bg),28,28,844,960)}<rect x="28" y="28" width="844" height="960" fill="none" stroke="#e3b987" stroke-width="6"/>${place(api.doll(q.w),225,34,450,960)}${q.k=='s'?[1,2,3].map(i=>`<path transform="translate(${347+(i-1)*70} 1000)" d="${STAR}" fill="${i<=q.b?'#ffb62e':'#d3dedb'}"/>`).join(''):''}</svg>`;
 const box=document.createElement('div'),svg=b.firstChild,df=svg.querySelector('defs'),seen={};box.innerHTML=`<svg>${api.defs()}</svg>`;const all={};for(const e of box.querySelectorAll('[id]'))all[e.id]??=e;
 const scan=h=>{for(const m of h.matchAll(/url\(["']?#([^"')]+)["']?\)|href="#([^"]+)"/g)){const id=m[1]||m[2];if(seen[id]||!all[id])continue;seen[id]=1;df.append(all[id].cloneNode(true));scan(all[id].outerHTML)}};scan(svg.innerHTML.replace(/&quot;/g,'"'));
 return new XMLSerializer().serializeToString(svg)};
const shots={},skey=q=>LOOK.now()+q.e.replace(/-[01]-(?=[^-]*$)/,'-'),shot=q=>{const k=skey(q),a=Object.keys(shots);if(!shots[k]&&a.length>3)delete shots[a[0]];return shots[k]??=draw(q)},draw=q=>(async()=>{const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=()=>no(Error('img'));im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(picSvg(q))});try{await wait(Promise.all([document.fonts.load('54px "Yeseva One"','Тема'),document.fonts.load('800 28px Nunito','Тема')]),2500)}catch{}
 const c=document.createElement('canvas');c.width=900;c.height=1200;const x=c.getContext('2d');x.drawImage(im,0,0,900,1200);x.textAlign='center';x.fillStyle='#0a2e35';
 const line=(t,y,f,z)=>{do x.font=f.replace('#',z);while(x.measureText(t).width>800&&(z-=2)>16);x.fillText(t,450,y)};const s=q.k=='s';
 line(s?q.t:`«${q.t}»`,s?1112:1062,'#px "Yeseva One",Georgia,serif',s?46:52);line(s?date(q.d):`Образ дня, ${q.r}. ${date(q.d)}`,s?1148:1108,'800 #px Nunito,sans-serif',28);x.fillStyle='#8a4f22';line('Ателье у маяка',s?1182:1160,'800 #px Nunito,sans-serif',24);
 return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('blob')),'image/png'))})().catch(e=>{delete shots[skey(q)];throw e});
let saving=0;const savePic=async q=>{if(saving)return;saving=1;let ok=0;try{const b=await shot(q),name=`atelie-${iso(q.d)}.png`,f=typeof File=='function'?new File([b],name,{type:'image/png'}):null;let dl=1;
  if(f&&navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});ok=1;dl=0}catch(e){if(e?.name=='AbortError')dl=0}
  if(dl){const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);ok=1}}
 catch{api.toast('Не получилось сохранить картинку. Попробуй ещё раз')}saving=0;if(!ok)return;
 const t=T(),d=D(),i=t.bk.findIndex(e=>e==q.e);if(t.bs[0]!=d)t.bs=[d,d==t.hi?2:0];if(i>=0&&!q.s&&t.bs[1]<2){t.bs[1]++;t.bk[i]=q.e.replace(/^([^-]*-[^-]*-[^-]*-[^-]*-)0/,'$11');if(cur==q.e)cur=t.bk[i];got(pay({e:10}))}else api.toast('Картинка сохранена')};
// ---------- экраны ----------
let hubY=0,hubT='',modOn=null,root=null,body=null,view='hub',slot='dress',set=0,cur='',shown=6,seenV='',seenK='';
const nav=(v,x)=>{if(view=='hub'&&v!='hub'&&body){hubY=body.scrollTop;hubT=v}view=v;if(v=='book'&&x!=1)shown=6;if(v=='look'||v=='vote'||v=='res'){send();load();settle()}api.GU?.enter(v);if(v=='album'&&x!=1){const i=SETS.findIndex((_,i)=>setOk(i));if(i>=0)set=i}render();(v=='hub'?body?.querySelector(`[data-tw="go:${hubT}"]`)||body?.querySelector('[data-tw]'):root?.querySelector('.tw-back'))?.focus({preventScroll:true})};
const left=()=>{const h=((D()+1)*DAY-Date.now())/36e5;return h>=48?`${Math.floor(h/24)} дн.`:h>=1?`${Math.floor(h)} ч`:'меньше часа'};
// Метка на плитке: зелёная, когда внутри прямо сейчас есть что сделать
const live1=k=>{const m=MODS.find(m=>m.id==k);return m?!!safeRun(m,'can'):k=='look'?!result()&&(T().lk?.d!=D()||votes().r<1):k=='fair'&&!!api.FAIR?.can?.()};
const goT=(k,dot)=>{const g=api.GU?.sec(k)?.g;return dot?(/^(wheel|uzor|pogoda|now)$/.test(k)?g:k=='look'?'Смотреть':'Забрать'):live1(k)?g||'Играть':''},goB=t=>t?`<em class="tw-do">${t}</em>`:'';
const tile=(k,name,st,dot)=>{const off=!open(k),t=off?`Откроется с ${LV[k]} уровня`:st;return`<button class="tw-t${off?' off':''}${dot&&!off?' dot':''}" data-tw="${off?'lock:'+k:'go:'+k}" aria-label="${name}. ${api.esc(t)}${dot&&!off?'. Есть награда':''}"><span class="tw-ti">${artOf(k)}${off?'':goB(goT(k,dot))}</span><b>${name}</b><small>${api.esc(t)}</small></button>`};
const DOT={look:()=>open('look')&&result(),road:()=>open('road')&&freeSteps().length>0,album:()=>open('album')&&(SETS.some((_,i)=>setOk(i))||albOk()||swapOk()),gift:()=>giftOk(),fair:()=>open('fair')&&!!api.FAIR?.dot?.()};
const giftOk=()=>{const t=T(),n=L();return n>t.gd&&n!=t.gh};
const fairSt=()=>{try{const s=api.FAIR?.tile?.();return typeof s=='string'&&s?s.replace(/<[^>]*>/g,''):'Скоро откроется'}catch{return'Скоро откроется'}};
const lookSt=()=>{const t=T(),v=votes();return result()?'Итоги готовы':t.lk?.d!=D()?`Тема: ${theme(D()).t}`:v.r<3?`Голосование, круг ${v.r+1} из 3`:'Образ на конкурсе'};
const chip=(k,t)=>`<span class="tw-chip k-${k}">${t}</span>`;
const board=()=>{const r=T().rs,f=folk(r.d),me={n:'Твой образ',w:dec(r.w),s:r.n,me:1},a=[...f];a.splice(r.p-1,0,me);return a.slice(0,12)};
const OWNT={look:()=>['Образ дня',lookSt(),DOT.look()],fair:()=>['Ярмарка',fairSt(),DOT.fair()],road:()=>['Дорога сезона',`Шаг ${steps()} из 20`,DOT.road()],album:()=>['Альбом наклеек',`${[...T().al].filter(x=>x=='1').length} из 36`,DOT.album()],gift:()=>['Подарок дня',giftOk()?'Подарок ждёт':'Следующий завтра',DOT.gift()],book:()=>{const n=T().bk.length;return['Мои образы',n?`${n} ${api.plural(n,'образ','образа','образов')}`:'Пока пусто',0]}};
const SECS=[['day','Каждый день',['gift','look']],['big','Большие события',['fair','road']],['play','Игры у моря',[]],['col','Коллекции',['album','book']]];
// Сборные плитки: раздел города, имя и участники. Модуль может вступить и сам полем grp. Если открыт только один участник, он стоит обычной плиткой
const GRP={wheels:['day','Покрутить колёса',['wheel','uzor','pogoda']],near:['day','Помочь соседям',['quests','bureau']],beach:['play','Клад и рыбалка',['dig','fish']],port:['play','Порт и море',['ship','rush','karta']],games:['play','Игры на внимание',['pairs','vykroyka']],coll:['col','Мои коллекции',['album','book','cups','keep','vitrina']]};
const inGrp=k=>Object.keys(GRP).find(g=>GRP[g][2].includes(k)),grpOf=g=>GRP[g][2].filter(k=>V[k]&&open(k)),info=k=>OWNT[k]?OWNT[k]():(m=>m?[m.name,safeRun(m,'st')||'',DOT[k]()]:['','',0])(MODS.find(m=>m.id==k));
const artOf=k=>more('tiles.'+k)||modPic(k)||(typeof ZART=='object'?ZART.svg(k):'');
const gTile=g=>{const a=grpOf(g);if(a.length<2)return a.map(k=>tile(k,...info(k))).join('');const x=a.map(k=>[k,...info(k)]),d=x.some(q=>q[3]);
 return`<button class="tw-t tw-gt${d?' dot':''}" data-tw="go:g-${g}" aria-label="${GRP[g][1]}. ${x.map(q=>q[1]).join(', ')}${d?'. Есть награда':''}"><span class="tw-ti">${artOf(a[0])}<span class="tw-gi">${a.slice(1).map(k=>`<i>${artOf(k)}</i>`).join('')}</span>${goB(d?'Есть награда':a.some(live1)?'Можно играть':'')}</span><b>${GRP[g][1]}</b><small>${x.map(q=>q[1].replace(' находок','').replace(' наклеек','').replace(' на память','')).join(', ')}</small></button>`};
const secTiles=(k,ids)=>{const gs=Object.keys(GRP).filter(g=>GRP[g][0]==k).map(g=>gTile(g));return[...ids.filter(i=>!inGrp(i)&&open(i)).map(i=>tile(i,...info(i))),...MODS.filter(m=>m.sec==k&&!inGrp(m.id)&&open(m.id)).map(m=>tile(m.id,...info(m.id))),...gs].join('')};
// «Сегодня»: до трёх строк. Сначала готовые награды, потом то, что можно закончить, потом то, чего сегодня ещё не делал
const todo=()=>{const a=[],add=(p,k,t)=>{if(typeof t=='string'&&t)a.push([p,k,t])},t=T(),R={gift:'Подарок дня: забрать',look:'Образ дня: итоги готовы',road:'Дорога сезона: забрать награду',album:'Альбом: есть что забрать',fair:'Ярмарка: награда готова'};
 for(const k in R)if(DOT[k]())add(0,k,R[k]);if(open('fair')&&!DOT.fair()&&api.FAIR?.can?.())add(2,'fair','Ярмарка: можно играть');if(open('look')&&!result()){if(t.lk?.d!=D())add(2,'look','Образ дня: собрать наряд');else if(votes().r<1)add(2,'look','Образ дня: проголосовать')}
 for(const m of MODS)if(open(m.id)){const n=safeRun(m,'near'),c=safeRun(m,'can');if(DOT[m.id]())add(0,m.id,`${m.name}: ${safeRun(m,'say')||'забрать награду'}`);else if(n)add(1,m.id,typeof n=='string'?n:`${m.name}: можно закончить`);else if(c)add(2,m.id,typeof c=='string'?c:`${m.name}: ${safeRun(m,'st')||'можно заглянуть'}`)}
 return a.sort((x,y)=>x[0]-y[0])};
const strip=()=>{const a=todo(),n=a.length-3;return`<div class="tw-day"><h3>Что делать сейчас</h3>${a.slice(0,3).map(([p,k,t])=>{const n=info(k)[0]||t,s0=t.startsWith(n+': ')?t.slice(n.length+2):t,s=/^забрать/i.test(s0)&&api.GU?.sec(k)?.w||s0;return`<button data-tw="go:${k}" class="d${p}"><span class="tw-dp">${artOf(k)}</span><span><b>${api.esc(n)}</b><small>${api.esc(s[0].toUpperCase()+s.slice(1))}</small></span><em class="tw-do">${p==0?goT(k,1):p==1?'Закончить':goT(k,0)||'Открыть'}</em></button>`}).join('')||'<p>На сегодня в городе всё сделано. Возвращайся к столу, а завтра придёт новый подарок.</p>'}${n>0?'<small>Это главное. Остальное ниже, спешить некуда.</small>':''}<button class="tw-ask" data-tw="help">Что есть в городе и зачем?</button></div>`};
const V={
hub:()=>{season();return{p:[['hero',QY?.open()?`${QY.hero()}<div class="tw-qh"><h2>Город у маяка</h2><button class="btn alt" data-tw="go:quay">Набережная</button></div>`:`<div class="tw-hero">${api.back('market')}</div><h2>Город у маяка</h2><p>Здесь награды, игры и подарки. Зелёная метка значит: можно прямо сейчас.</p>`],
 ['day',strip()],
 ...SECS.map(([k,name,ids])=>{const h=secTiles(k,ids);return['s'+k,h?`<h3>${name}</h3><div class="p-tiles">${h}</div>`:'']}),
 ['soon',(a=>a.length?`<h3>Скоро откроется</h3><ul class="tw-soon">${a.map(([n,l])=>`<li><b>${n}</b><small>с ${l} уровня</small></li>`).join('')}</ul>`:'')([...Object.keys(OWNT).map(k=>[OWNT[k]()[0],LV[k]]),...MODS.map(m=>[m.name,m.lvl])].filter(x=>x[1]>lvl()&&x[1]>3).sort((a,b)=>a[1]-b[1]))]],end:()=>QY?.fit(body)}},
help:()=>{const row=k=>`<button class="tw-hr" data-tw="go:${k}"><span class="tw-dp">${artOf(k)}</span><span><b>${info(k)[0]}</b><small>${api.GU?.sec(k)?.w||''}</small></span></button>`,ks=[...Object.keys(OWNT),...MODS.map(m=>m.id)].filter(k=>open(k)&&api.GU?.sec(k));return{t:'Что есть в городе',p:[['help','<p>Нажми на строку, чтобы попасть туда. В каждом разделе справа вверху есть знак «?», он покажет, как играть.</p>'],...SECS.map(([s,n,ids])=>{const l=ks.filter(k=>(inGrp(k)?GRP[inGrp(k)][0]:ids.includes(k)?s:MODS.find(m=>m.id==k)?.sec||'col')==s);return['h'+s,l.length?`<h3>${n}</h3>${l.map(row).join('')}`:'']})]}},
look:()=>{if(result())return V.res();const t=T(),d=D(),th=theme(d),w=draft(),on=t.lk?.d==d,same=on&&t.lk.w==enc(w),v=votes(),lo=loan(d),fr=freshN(w,t.pv);
 const ps=api.WEAR[slot].filter(x=>canWear(slot,x[0])).map((x,i)=>[x,i]).sort((a,b)=>inTheme(b[0],th.k)-inTheme(a[0],th.k)||(inTheme(a[0],th.k)?b[0][4]-a[0][4]:0)||a[1]-b[1]).map(x=>x[0]);
 return{t:'Образ дня',p:[['theme',`<div class="tw-th k-${th.k}"><h3>«${th.t}»</h3><p>${th.m}</p><p>${chip(th.k,'Тема: '+api.THEME[th.k])} <small>За вещи в тему очки вдвойне. Новая тема через ${left()}.</small></p></div>`],
 ['slots',`<div class="tw-sl" role="group" aria-label="Что меняем">${SLOTK.map(k=>`<button data-tw="slot:${k}" aria-pressed="${k==slot}" aria-label="${api.SLOTS[k]}">${SHORT[k]||api.SLOTS[k]}</button>`).join('')}</div>`],
 ['doll',`<div class="tw-doll k-${th.k}">${api.doll(w)}</div>`],
 ['picks',ps.map(q=>{const[x,n,,,p]=q;const l=lo[slot]==x&&!(api.own(slot,x));return`<button class="tw-w" data-tw="wear:${x}"><span class="tw-wi">${x=='none'?'<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="26" fill="none" stroke="#8fb9b1" stroke-width="6"/><path d="M30 66L66 30" stroke="#8fb9b1" stroke-width="6"/></svg>':wearPic(slot,x)}</span><b>${n}</b><small>${inTheme(q,th.k)&&p?`В тему: ${2*p}`:p?`Очки: ${p}`:'Без очков'}</small>${l?'<em>витрина</em>':''}</button>`}).join('')],
 ['foot',`<p>Очки образа: <b>${api.score(th.k,w)}</b>${fr?`, новинки: <b>+${fr}</b>`:''}</p><button class="btn" data-tw="put" ${same?'disabled':''}>${same?'Образ на конкурсе':on?'Обновить образ':'На конкурс'}</button><button class="btn alt" data-tw="go:vote" ${v.r>2?'disabled':''}>${v.r>2?'Голоса отданы':`Голосовать: ${v.r+1} из 3`}</button>`],
 ['note',`<p>На витрине дня вещи напрокат, их дают всем бесплатно. Менять образ можно, пока не сменится тема. Итоги придут завтра, награда будет за любое место.</p><p>Голосуют жители города и другие игроки.</p>${t.rs?`<button class="lk" data-tw="go:res">Прошлый конкурс: ${t.rs.p} место</button>`:''}`]],
 end:()=>{for(const b of body.querySelectorAll('.tw-w')){const o=b.dataset.tw=='wear:'+w[slot];b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)}}}},
res:()=>{const t=T(),r=t.rs;if(!r||waiting()&&r.g){if(!waiting())return V.look();return{t:'Итоги',c:'res',p:[['wait',`<div class="tw-doll">${api.doll(dec(t.lk.w))}</div><p class="tw-c" role="status">Город считает голоса...</p>`]]}}
 const a=board(),th=theme(r.d),rw=PLACE(r.p);return{t:'Итоги',c:'res',p:[['head',`<h3>«${th.t}», ${date(r.d)}</h3><p class="tw-pl"><b>${r.p}</b> место из 12</p><p>${r.p==1?'Город аплодирует стоя.':r.p<4?'Тебя запомнили. Соседи спрашивают выкройку.':r.p<7?'Крепкая середина, и пара завистливых взглядов.':'Публика в этот раз смотрела в другую сторону. Завтра новая тема.'}${r.v?` Голоса игроков: ${r.v}, это +${3*r.v}.`:''}</p>`],
 ['pod',`<div class="tw-pod">${[1,0,2].map(i=>`<figure class="p${i+1}${a[i].me?' me':''}"><div>${api.doll(a[i].w)}</div><figcaption><b>${i+1}</b>${a[i].n}</figcaption></figure>`).join('')}</div>`],
 ['prize',r.g?`<p class="tw-c">Награда уже у тебя: ${api.esc(rText(rw))}.</p><button class="btn" data-tw="go:look">К новой теме</button>`:`<div class="row">${rIcons(rw)}<span>${rText(rw)}</span></div><button class="btn" data-tw="prize">Забрать награду</button>`],
 ['list',`<ol class="tw-ol">${a.map(x=>`<li${x.me?' class="me"':''}><span>${x.n}</span><b>${x.s}</b></li>`).join('')}</ol><p>Голосуют жители города и другие игроки. Каждый голос игрока даёт 3 очка.</p>`]]}},
vote:()=>{const v=votes(),d=D(),th=theme(d);if(v.r>2)return{t:'Голосование',p:[['done',`<p class="tw-c">На сегодня всё, спасибо. Новая тема через ${left()}.</p><button class="btn" data-tw="go:look">К моему образу</button>`]]};
 const a=pair();return{t:'Голосование',p:[['q',`<h3>Кто лучше держит тему «${th.t}»?</h3><p><span class="tw-pips" role="img" aria-label="Пара ${v.i+1} из 5">${[0,1,2,3,4].map(i=>`<i${i<v.i?' class="on"':i==v.i?' class="now"':''}></i>`).join('')}</span><small>Круг ${v.r+1} из 3, за круг +6 энергии</small></p>`],
 ['pair',a.map((x,i)=>`<button class="tw-v k-${th.k}" data-tw="vote:${i}" aria-label="${x.n}: ${SLOTK.map(k=>piece(k,x.w[k])).filter(p=>p[4]).map(p=>p[1]).join(', ')||'простой образ'}. Выбрать"><span>${api.doll(x.w)}</span><b>${x.n}</b></button>`).join('')]]}},
album:()=>{const t=T(),n=[...t.al].filter(x=>x=='1').length,ok=setOk(set),took=t.ag>>set&1,sw=swapOk();return{t:'Альбом наклеек',p:[
 ['sum',`<p>Собрано <b>${n} из 36</b><span class="bar"><i style="width:${n/.36}%"></i></span></p>${t.ag&64?'<p>Альбом собран целиком. Красота.</p>':`<div class="row">${rIcons(ALBR)}<span>За весь альбом<br><small>${rText(ALBR)}</small></span>${albOk()?'<button class="btn" data-tw="alb">Забрать</button>':''}</div>`}${full()?'':`<p>${sw?`Повторок: ${t.dp}. Выбери любую наклейку, которой нет, и обменяй на неё 5 повторок.`:`Повторок: ${t.dp} из 5. Пять повторок меняются на любую наклейку.`}</p>`}`],
 ['sets',SETS.map(([s],i)=>`<button class="tw-set${setOk(i)?' dot':''}" data-tw="set:${i}" aria-pressed="${i==set}"><b>${s}</b><small>${t.ag>>i&1?'собран':setN(i)+' из 6'}</small></button>`).join('')],
 ['page',`<div class="tw-pg">${SETS[set][1].map(([,nm],i)=>{const on=t.al[set*6+i]=='1',c=`${stick(set,i,on)}<b>${nm}</b>`;return on?`<button class="tw-sb" data-tw="see:${i}">${c}</button>`:sw?`<button class="tw-sb" data-tw="swap:${i}">${c}<em>Обменять</em></button>`:`<div class="tw-sb">${c}<small>пока нет</small></div>`}).join('')}</div>`],
 ['prize',`<div class="row">${rIcons(SETR(set))}<span>${took?'Награда за набор уже у тебя':`За набор «${SETS[set][0]}»<br><small>${rText(SETR(set))}</small>`}</span>${ok?`<button class="btn" data-tw="setr:${set}">Забрать</button>`:''}</div><p>Наклейки дают за каждый третий заказ (одна в день), на дороге сезона, на конкурсе и среди подарков. После трёх повторок подряд точно придёт новая. Альбом бессрочный.</p>`]]}},
road:()=>{const s=season(),t=T(),n=steps(),fr=freeSteps(),a=n?CUM[n-1]:0,b=CUM[Math.min(n,19)],X=i=>Math.round(500+260*Math.sin(i*1.15))/10,
  // дорожка: половина изгиба от прошлого шага и половина к следующему, на стыках строк она сходится
  line=(i,on,c='')=>{const x=X(i),y=X(i+1),z=i?X(i-1):x;return`<path${c} d="M${i?(x+z)/2:x} ${i?-1:50}C${(z+3*x)/4} 12 ${x} 25 ${x} 50${on?`C${x} 75 ${(3*x+y)/4} 88 ${(x+y)/2} 101`:''}"/>`};
 return{t:'Дорога сезона',p:[['head',`<h3>Сезон «${s.n}»</h3><p>${n<20?`До шага ${n+1} осталось очков: ${b-t.sp}`:'Дорога пройдена до конца.'}<span class="bar"><i style="width:${n<20?100*(t.sp-a)/(b-a):100}%"></i></span></p><p><small>Сезон идёт ещё ${s.left} ${api.plural(s.left,'день','дня','дней')}. Если что-то не заберёшь, оно придёт само.</small></p>${fr.length>1?`<button class="btn" data-tw="steps">Забрать всё: ${fr.length}</button>`:''}`],
 ['steps',STEP.map((r,i)=>{const got=t.sc>>i&1,ok=!got&&t.sp>=CUM[i],x=X(i);return`<div class="tw-st${got?' got':ok?' ok':''}${i==n?' next':''}"><svg class="tw-rd" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${line(i,i<19)}${i<n||got||ok?line(i,i<19&&i+1<n,' class="a"'):''}</svg><i class="tw-no" style="--x:${x/100}">${got?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>':i+1}</i><div class="tw-sr">${rIcons(r)}<span><b>Шаг ${i+1}${got?', взято':''}</b>${rText(r)}</span>${ok?`<button class="btn" data-tw="step:${i}">Забрать</button>`:got?'':`<small>${CUM[i]}</small>`}</div></div>`}).join('')],
 ['how','<h3>Откуда очки</h3><ul><li>заказ: от 2, чем дороже, тем больше, до 60 в день</li><li>дело дня: 10</li><li>образ на конкурсе: 10 в день</li><li>круг голосования: 5</li><li>показ: 20, раз в день</li><li>сцена истории: 5</li></ul>']]}},
gift:()=>{const t=T(),k=t.gn%7,ok=giftOk();return{t:'Подарок дня',p:[['head',`<p>${ok?'Сегодняшний подарок уже ждёт.':'На сегодня всё. Следующий подарок будет завтра.'} Подарки идут по порядку: если пропустить день, счёт не собьётся.</p>`],
 ['gifts',GIFTS.map((r,i)=>{const now=ok&&i==k,was=i<k;return`<div class="tw-g${was?' was':now?' now':''}"><b>${i+1}</b>${rIcons(r)}<small>${was?'получен':rText(r)}</small>${now?'<button class="btn" data-tw="gift">Забрать</button>':''}</div>`}).join('')],['foot',`<p>После седьмого подарка круг начнётся сначала.</p>`]]}},
book:()=>{const b=T().bk,fr=api.frame?.()||'';return{t:'Мои образы',p:b.length?[['head','<p>Здесь последние 24 образа с показов и конкурсов. Первая сохранённая картинка образа даёт 10 энергии, до двух раз в день.</p>'],['grid',b.slice(0,shown).map((e,i)=>{const q=parse(e);return`<button class="tw-ph" data-tw="pic:${i}"><span class="k-${q.k=='c'?theme(q.d).k:'fire'}">${api.doll(q.w)}${fr}</span><b>${q.t}</b><small>${q.r}<br>${date(q.d)}</small></button>`}).join('')],...(b.length>shown?[['more',`<button class="btn alt" data-tw="more">Показать ещё ${Math.min(6,b.length-shown)}</button>`]]:[])]
 :[['empty',`<div class="tw-doll">${api.doll(mine())}</div><p class="tw-c">Пока пусто. Сюда попадут образы с показов и из «Образа дня».</p>`]]}},
pic:()=>{const b=T().bk,i=b.indexOf(cur);if(i<0){view='book';return V.book()}const q=parse(cur);return{t:'Мои образы',p:[['big',`<div class="tw-big">${api.back(q.bg)}<div>${api.doll(q.w)}</div></div>`],['cap',`<h3>${q.k=='c'?`«${q.t}»`:q.t}</h3><p>${q.r}, ${date(q.d)}</p>`],
 ['btn',`<button class="btn" data-tw="save">Сохранить картинку</button>${q.s||T().bs[0]==D()&&T().bs[1]>1?'':'<small>За первое сохранение +10 энергии</small>'}<div><button class="btn alt" data-tw="turn:-1" ${i?'':'disabled'}>Новее</button><button class="btn alt" data-tw="turn:1" ${i<b.length-1?'':'disabled'}>Старше</button></div>`]],end:()=>{const e=cur;setTimeout(()=>cur==e&&view=='pic'&&shot(q).catch(()=>{}),60)}}},
// У ярмарки свой заголовок и своё «Назад»
fair:()=>({p:[['fair','']]})};
const back=()=>{const m=V[view]?.().m;if(m&&safeRun(m,'back'))return;nav(view=='vote'||view=='res'&&!result()?'look':view=='pic'?'book':(g=>g&&grpOf(g).length>1?'g-'+g:'hub')(inGrp(view)),1)};
const head=t=>t?`<button class="tw-back" data-tw="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>Назад</button><h2>${t}</h2>${api.GU?.has(view)?'<button class="tw-q" data-tw="rules" aria-label="Как играть">?</button>':''}`:'';
const safeView=()=>LV[view]&&!open(view)||(view=='vote'||view=='res')&&!open('look')?(view='hub'):view;
const render=()=>{if(!root||pickd)return;safeView();let h=root.firstElementChild;if(!h?.classList.contains('tw')||body?.parentNode!==h){root.innerHTML='<div class="tw"><div class="tw-h"></div><div class="tw-b"></div></div>';h=root.firstElementChild;body=h.lastElementChild;seenK=seenV=''}
 const v=V[view](),c=v.c||view,hd=h.firstElementChild,key=c+'|'+v.p.map(p=>p[0]),y=body.scrollTop,A=document.activeElement,f=body.contains(A)&&A.dataset.tw;
 hd.hidden=!v.t;api.put(hd,head(v.t));body.className='tw-b tw-'+c;
 if(seenK!=key){if(seenK.startsWith('fair'))api.FAIR?.unmount?.();if(modOn&&modOn!=v.m){safeRun(modOn,'leave');modOn=null}seenK=key;body.innerHTML=v.p.map(p=>`<div class="tw-p p-${p[0]}"></div>`).join('')}
 if(view=='fair')api.FAIR.mount(body.firstElementChild,back);else if(v.m){modOn=v.m;safeRun(v.m,'mount',body.firstElementChild)}else v.p.forEach((p,i)=>api.put(body.children[i],p[1]));
 v.end?.();if(seenV!=c+cur){seenV=c+cur;body.scrollTop=c=='hub'?hubY:0;const e=c=='road'&&body.querySelector('.ok,.next');if(e){const b=body.getBoundingClientRect(),q=e.getBoundingClientRect();if(q.bottom>b.bottom)body.scrollTop=q.top-b.top-(b.height-q.height)/2}}else body.scrollTop=y;
 if(f&&!body.contains(document.activeElement))body.querySelector(`[data-tw="${f}"]`)?.focus({preventScroll:true})};
// ---------- действия ----------
const A={
 q:i=>{QY?.pick(+i);nav('quay')},go:v=>{if(v=='fair'&&!api.FAIR?.mount){api.toast('Ярмарка скоро откроется');return}nav(v)},back,lock:k=>api.toast(`Откроется с ${LV[k]} уровня`),
 slot:k=>{if(SLOTK.includes(k)){slot=k;render();const p=body.querySelector('.p-picks');if(p)p.scrollTop=0}},
 rules:()=>api.GU?.show(view),help:()=>nav('help'),
 wear:x=>{const t=T();if(!canWear(slot,x)||result())return;const w=draft();w[slot]=x;t.df={d:D(),w:enc(sew(w))};api.beep(520);api.save();render()},
 put,vote:i=>vote(+i),
 prize:()=>{const r=T().rs;if(!r||r.g)return;r.g=1;addLook('c',r.d,dec(r.w),r.p,0);got(pay(PLACE(r.p)))},
 set:i=>{set=num(+i,0,0,5);render()},
 see:i=>{const[,n,x]=SETS[set][1][i];api.plain(`<div class="tw-rev">${stick(set,+i)}</div><h2 class="tw-c">${n}</h2><p class="tw-c">${x}</p><button class="btn mid" data-a="0">Закрыть</button>`);api.dlg(()=>api.close())},
 swap:i=>{const s=set,id=s*6+ +i;if(!swapOk()||T().al[id]=='1')return;const n=SETS[s][1][i][1];api.plain(`<div class="tw-rev">${stick(s,+i,0)}</div><h2 class="tw-c">${n}</h2><p class="tw-c">Обменять 5 повторок на эту наклейку? Останется повторок: ${T().dp-5}.</p><button class="btn mid" data-a="1">Обменять</button><button class="btn alt mid" data-a="0">Не сейчас</button>`);
  api.dlg(k=>{const t=T();if(k&&t.dp>=5&&t.al[id]=='0'){t.dp-=5;t.ds=0;t.al=t.al.slice(0,id)+'1'+t.al.slice(id+1);t.q.unshift(id);t.q=t.q.slice(0,12);api.save()}api.close();render();pump()})},
 setr:i=>{i=+i;if(!setOk(i))return;T().ag|=1<<i;got(pay(SETR(i)))},alb:()=>{if(!albOk())return;T().ag|=64;got(pay(ALBR))},
 step:i=>{i=+i;if(!freeSteps().includes(i))return;T().sc|=1<<i;got(pay(STEP[i]))},
 steps:()=>{const a=freeSteps();if(!a.length)return;for(const i of a)T().sc|=1<<i;got(pay(sum(a.map(i=>STEP[i]))))},
 gift:()=>{if(!giftOk())return;const t=T(),r=GIFTS[t.gn%7];t.gn++;t.gd=L();got(pay(r))},
 more:()=>{shown+=6;render()},pic:i=>{cur=T().bk[i]||'';nav('pic')},turn:n=>{const b=T().bk,e=b[b.indexOf(cur)+ +n];if(e){cur=e;render()}},save:()=>savePic(parse(cur))};
const click=e=>{const b=e.target.closest?.('[data-tw]');if(!b||!root.contains(b)||b.disabled)return;const[a,x]=b.dataset.tw.split(':');A[a]?.(x)};
// ---------- связь с игрой ----------
// Заказы приносят до 60 очков дороги и до трёх наклеек в день: так сезона хватает на месяц
const today=()=>{const t=T(),d=D();if(t.od[0]!=d)t.od=[d,0,0];return t.od},stk=()=>open('album')&&today()[2]<1;
let toldD=0,sig='';
const on=(ev,x)=>{const t=T();if(ev!='enter')tell(ev,x);
 if(ev=='give'){const o=today(),n=Math.min(60-o[1],Math.max(2,Math.round((x?.cost||0)/4)));if(n>0){o[1]+=n;pts(n)}if(stk()&&(x?.guest||++t.oc>2)){if(!x?.guest)t.oc=0;o[2]++;sticker(1)}}
 else if(ev=='lk'){if(t.lk){t.lk.s=0;sendAt=0}}else if(ev=='day')pts(10);else if(ev=='scene')pts(5);
 else if(ev=='show'){const d=D();if(d>t.sh&&d!=t.hi){t.sh=d;pts(20)}if(obj(x?.wear))look(x.wear,x)}
 else if(ev=='enter'&&!['vb','vr','vw','vs','va'].includes(x?.v??x?.tab??x)){view='hub';seenV='';hubY=0;send();render()}};
// Об итогах говорим, когда игрок не в Городе и ничего не открыто. В Городе их видно и так
const tellRes=d=>{if(!result()||toldD==d)return;const away=()=>root?.offsetParent==null,ok=()=>away()&&!busy()&&!document.getElementById('evo');if(!away())toldD=d;else if(ok()){toldD=d;setTimeout(()=>{if(ok())api.toast('Итоги «Образа дня» готовы, загляни в Город');else if(away())toldD=0},1500)}};
const tick=()=>{const t=T();season();for(const m of MODS)safeRun(m,'tick');if(t.rs?.q&&root&&root.offsetParent!==null)recount();if(t.q.length||t.ov)pump();send();const l=t.lk;tellRes(l?.d||t.rs?.d)
 if(root&&root.offsetParent!==null){const s=[t.m,L(),left(),lvl(),/^(hub|g-)/.test(view)&&[todo().join(),fairSt(),...MODS.map(m=>safeRun(m,'st')+'|'+safeRun(m,'dot'))]].join();if(sig!=s){sig=s;if(view=='look'||view=='res')settle();if(view!='fair'&&!V[view]?.().m)render()}}};
// Библиотека для модулей
const lib={faced,guest,send1,bare,D,L,seed,hash,mix,num,obj,arr,pay,got,rText,rIcons,sum,pts,date,MON,FOLK,SLOTK,enc,dec,safe,wire,mine,sew,known,piece,inTheme,wearPic,shop,dress,rpc,utc,iso,calm,busy,hold,OWN1};
let QY=null;const add=m=>{if(Array.isArray(m)){m.forEach(add);return}if(m?.m&&m.hero){QY=m;m=m.m}if(!m?.id||V[m.id])return;MODS.push(m);LV[m.id]=m.lvl;if(m.ok)OK[m.id]=()=>safeRun(m,'ok');if(GRP[m.grp]&&!GRP[m.grp][2].includes(m.id))GRP[m.grp][2].push(m.id);DOT[m.id]=()=>open(m.id)&&!!safeRun(m,'dot');V[m.id]=()=>({t:m.name,c:'mod',m,p:[['mod-'+m.id,'']]})};
for(const g in GRP)V['g-'+g]=()=>{const a=grpOf(g);return{t:GRP[g][1],c:'grp',p:[['tiles p-g',a.map(k=>tile(k,...info(k))).join('')]]}};
return{on,tick,sticker,T:lib,add,stk,at:()=>view,art:k=>artOf(k),name:k=>info(k)[0],look:(w,x)=>{look(w,x);api.save()},
 mount:el=>{if(root!==el){root?.removeEventListener('click',click);root=el;body=null;el.addEventListener('click',click)}render()},
 html:()=>{safeView();const v=V[view](),c=v.c||view;return`<div class="tw"><div class="tw-h"${v.t?'':' hidden'}>${head(v.t)}</div><div class="tw-b tw-${c}">${v.p.map(p=>`<div class="tw-p p-${p[0]}">${p[1]}</div>`).join('')}</div></div>`},
 dot:()=>Object.values(DOT).some(f=>f()),open:v=>{if(V[v]){view=v;nav(v)}}};
};
