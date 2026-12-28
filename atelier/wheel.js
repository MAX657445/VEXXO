// Колесо маяка: колесо дня, золотое колесо за жетоны и колесо стиля с примеркой
const WHEEL=api=>{
const T=api.T,NEED=5,GOLD=8,SURE=8,JAR=14,GIFT=5,TAU=Math.PI/180;
// ---------- призы: [награда, вес, краска, строчка] ----------
// Номера секторов лежат в сохранении: порядок не менять, новые только в конец
const DAYW=[
[{c:10},16,'coral','Звенят в кармане, как маленький оркестр.'],
[{e:6},15,'cream','Нитка попала в иголку с первого раза.'],
[{g:['tea1']},12,'teal','Горячая. Дуй и загадывай желание.'],
[{c:15},14,'sun','Кто-то обронил, а маяк сберёг.'],
[{st:1},10,'mint','Она уже присматривается к альбому.'],
[{e:10},11,'coral','Бодрит лучше морского ветра.'],
[{g:['box']},8,'cream','Внутри что-то шуршит. Наверное, бумага.'],
[{c:30},8,'teal','Маяк сегодня щедрый.'],
[{g:['cut']},4,'sun','Режут всё, кроме дружбы.'],
[{k:1},2,'mint','Пропуск к золотому колесу.']];
const GOLDW=[
[{c:80},18,'navy','Карман приятно тяжелеет.'],
[{g:['chest']},14,'cream','Скрипит так, будто хранит секрет.'],
[{e:40},18,'plum','С такой бодростью и чайки не страшны.'],
[{g:['thr']},14,'gold','Блестит даже в темноте.'],
[{c:150},10,'navy','Кошелёк просит пощады.'],
[{g:['tea3']},12,'cream','Зови соседей, одной не выпить.'],
[{st:3},10,'plum','Сразу стайкой, как чайки.'],
[null,4,'rare','']];
const RARE=[['neck','helm','Кулон «Штурвал»','С ним легко держать курс на праздник.'],['hat','rose','Шляпа «Роза ветров»','Всегда знает, где север. И где буфет.']];
// ---------- колесо стиля ----------
const TH=['sea','fire','snow','forest'],OPP=[1,0,3,2],SL=['dress','hat','neck','shoe'],nm=k=>`«${api.THEME[TH[k]]}»`;
const at=(w,s)=>T.piece(s,w[s]),isT=(w,s,k)=>T.inTheme(at(w,s),TH[k]),cnt=(w,k)=>SL.filter(s=>isT(w,s,k)).length,strict=(w,k)=>SL.filter(s=>at(w,s)[3]==TH[k]).length;
const three=k=>[0,1,2,3].filter(i=>i!=k),dressIn=(w,k)=>[`Платье в тему ${nm(k)}`,isT(w,'dress',k)],shoeIn=(w,k)=>[`Обувь в тему ${nm(k)}`,isT(w,'shoe',k)];
// [название, награда, условия(образ, тема), решение(случай, тема): какие вещи точно дать напрокат]
const COND=[
['Тройка',{c:10,e:5},(w,k)=>{const n=cnt(w,k);return[[`Три вещи в тему ${nm(k)}: ${Math.min(3,n)} из 3`,n>2]]},(r,k)=>T.mix(SL,r).slice(0,3).map(s=>[s,k])],
['Платье и шляпа',{c:8,e:4},(w,k)=>[dressIn(w,k),['Любая шляпа',w.hat!='none']],(r,k)=>[['dress',k],['hat',r()*4|0]]],
['Без украшений',{c:10,e:5},(w,k)=>[dressIn(w,k),shoeIn(w,k),['На шее ничего',w.neck=='none']],(r,k)=>[['dress',k],['shoe',k]]],
['Одна нота',{c:10,e:5},(w,k)=>{const n=cnt(w,k),m=SL.filter(s=>at(w,s)[3]&&!isT(w,s,k)).length;return[[`Ровно одна вещь в тему ${nm(k)}${n>1?`, а сейчас ${n}`:''}`,n==1],[`Ещё две вещи из других тем: ${Math.min(2,m)} из 2`,m>1]]},(r,k)=>{const a=T.mix(SL,r),o=T.mix(three(k),r);return[[a[0],k],[a[1],o[0]],[a[2],o[1]]]}],
['Шляпа и украшение',{c:8,e:4},(w,k)=>[[`Шляпа в тему ${nm(k)}`,isT(w,'hat',k)],[`Украшение в тему ${nm(k)}`,isT(w,'neck',k)]],(r,k)=>[['hat',k],['neck',k]]],
['Все разные',{c:14,e:6},(w,k)=>{const n=new Set(SL.slice(1).map(s=>at(w,s)[3]).filter(t=>t&&t!='*'&&t!=TH[k])).size;return[dressIn(w,k),[`Шляпа, украшение и обувь из трёх других тем: ${n} из 3`,n>2]]},(r,k)=>{const o=T.mix(three(k),r);return[['dress',k],['hat',o[0]],['neck',o[1]],['shoe',o[2]]]}],
['Два на два',{c:14,e:6},(w,k)=>{const q=OPP[k],u=SL.filter(s=>at(w,s)[3]=='*').length,a=strict(w,k),v=Math.min(u,Math.max(0,2-a)),b=strict(w,q)+u-v;return[[`Две вещи в тему ${nm(k)}: ${Math.min(2,a+v)} из 2`,a+v>1],[`Две вещи в тему ${nm(q)}: ${Math.min(2,b)} из 2`,b>1]]},(r,k)=>{const a=T.mix(SL,r);return[[a[0],k],[a[1],k],[a[2],OPP[k]],[a[3],OPP[k]]]}],
['Новая причёска',{c:8,e:4},(w,k)=>[shoeIn(w,k),['Любая причёска, кроме кудрей',w.hair!='curls'],['Голова без шляпы',w.hat=='none']],(r,k)=>[['shoe',k],['hair',-1]]]];
const PRAISE=[['agata','Агата прищурилась и кивнула. Это почти овация.'],['zhanna','Жанна просит такой же, но чтобы пирожки помещались.'],['efim','Ефим сказал «ого» и уронил удочку.'],['lev','Лев сыграл три ноты в твою честь.'],['ruta','Рута поставила печать «красиво».'],['olha','Ольха расскажет всему маршруту.'],['cat','Пуговица села рядом. Значит, одобряет.']];
const NAME=['Колесо дня','Золотое колесо','Колесо стиля'],BG=['pier','festival','market'],N=[DAYW.length,GOLDW.length,COND.length,8];
// ---------- состояние ----------
// S.wh: d местный день; hi день, из которого часы перевели далеко назад; f, b взяты ли два поворота дня; o заказы за день (до 5)
// j копилка поворотов дня до сундучка; g сколько раз крутили золотое; l где стоят колёса; p что выпало, но ещё не выдано [колесо, сектор, тема]
// s задание стиля {d день, k тема, c условие, q семя проката, w образ, x сделано}; n сколько заданий стиля сделано
const num=(...a)=>T.num(...a),ok=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
const norm=o=>{const t=T.obj(o)||{},s=T.obj(t.s),p=T.arr(t.p),l=T.arr(t.l);
 return{d:num(t.d),hi:num(t.hi,-1,-1),f:t.f?1:0,b:t.b?1:0,o:num(t.o,0,0,NEED),j:num(t.j,0,0,JAR-1),g:num(t.g),n:num(t.n),l:N.map((n,i)=>num(l[i],0,0,n-1)),
  p:ok(p[0],3)&&ok(p[1],N[p[0]])&&(p[0]<2||ok(p[2],8))?p.slice(0,p[0]<2?2:3):0,
  s:s&&ok(s.k,4)&&ok(s.c,COND.length)?{d:num(s.d),k:s.k,c:s.c,q:num(s.q),w:typeof s.w=='string'&&s.w.length<100?s.w:'',x:s.x?1:0}:null}};
let last;const W=()=>{const s=api.S;if(!last||s.wh!==last)last=s.wh=norm(s.wh);return last};
// День вперёд: новые повороты. Часы отстали больше чем на неделю: значит, раньше убежали вперёд, день hi второй раз не дарит
const day=()=>{const t=W(),n=T.L();if(n>t.d){t.f=t.b=n==t.hi?1:0;t.d=n;t.o=0}else if(t.d-n>7){t.hi=Math.max(t.hi,t.d);t.d=n;if(t.s)t.s.d=Math.min(t.s.d,n)}return t};
const gk=()=>Math.max(0,api.S.gk|0),own=x=>T.arr(api.S.own).includes(x);
const ready=w=>{const t=day();return w==0?!t.f||t.o>=NEED&&!t.b:w==1?api.lvl>=GOLD&&gk()>0:(!t.s||t.s.d<t.d)&&t.d!=t.hi};
const task=()=>{const s=W().s;return s&&!s.x?s:null};
const rareI=()=>RARE.findIndex(r=>!own(r[0]+r[1])),rare=()=>{const r=RARE[rareI()];return r?{w:[r[0],r[1]]}:{c:250}};
const rareN=()=>{const r=RARE[rareI()];return r?T.known(r[0],r[1])?T.piece(r[0],r[1])[1]:r[2]:api.coins(250)};
const prize=(w,i)=>w?GOLDW[i][0]||rare():DAYW[i][0],sure=()=>W().g%SURE==SURE-1;
const cap=s=>s[0].toUpperCase()+s.slice(1),title=r=>r.w?rareN():cap(api.rtext(r).replace(/^1 (?=[нз])/,''));
const roll=a=>{let r=Math.random()*a.reduce((x,y)=>x+y,0);for(let i=0;i<a.length;i++)if((r-=a[i])<0)return i;return a.length-1};
const wts=w=>(w?GOLDW:DAYW).map(x=>x[1]),pct=(a,i)=>String(+(100*a[i]/a.reduce((x,y)=>x+y,0)).toFixed(1)).replace('.',',')+'\u00a0%',EVEN=n=>Array(n).fill(1);
// ---------- прокат ----------
// Сначала вещи, которых точно хватит на решение, потом одна-две лишние, чтобы было из чего выбрать
let lk='',lv=[];const loans=s=>{const key=[s.q,s.k,s.c].join();if(lk==key)return lv;const r=T.seed(s.q*17+s.k*5+s.c),out=[],add=(sl,k)=>{const a=T.shop(sl,s.d).filter(x=>(k<0||x[3]==TH[k])&&!out.includes(sl+x[0]));if(a.length)out.push(sl+a[r()*a.length|0][0])};
 for(const[sl,k]of COND[s.c][3](r,s.k))add(sl,k);for(let n=out.length>3?1:2;n--;)add(SL[r()*4|0],-1);lk=key;return lv=out};
const can=(s,sl,x)=>T.known(sl,x)&&(api.own(sl,x)||loans(s).includes(sl+x));
const draft=s=>{const w=T.dec(s.w);for(const k of T.SLOTK)if(!can(s,k,w[k]))w[k]=api.WEAR[k][0][0];return T.sew(w)};
const check=(s,w)=>COND[s.c][2](w,s.k);
// ---------- рисунки ----------
const svg=(b,v,x='')=>`<svg viewBox="${v}"${x} aria-hidden="true">${b}</svg>`,put=(s,x,y,w,h=w)=>s.replace('<svg',`<svg x="${x}" y="${y}" width="${w}" height="${h}"`);
const pt=(a,r)=>`${(r*Math.sin(a*TAU)).toFixed(2)} ${(-r*Math.cos(a*TAU)).toFixed(2)}`,arc=(a,b,r0,r1)=>`M${pt(a,r1)}A${r1} ${r1} 0 0 1 ${pt(b,r1)}L${pt(b,r0)}A${r0} ${r0} 0 0 0 ${pt(a,r0)}z`;
const COL={coral:['#ffb59f','#f0675c','#b93a40'],cream:['#fffdf6','#fbeccb','#e2bf86'],teal:['#6cc3bd','#23838a','#0d4a55'],sun:['#fff3bd','#ffd25e','#d98f2c'],mint:['#effaf4','#b5e2d4','#6fb3a5'],navy:['#5b9cc9','#235d8c','#0c2f50'],plum:['#cf9ad8','#8a4f9d','#4b2563'],gold:['#fff6cf','#ffd25e','#cf8427'],rare:['#fffdf0','#ffe28a','#ff8f5e'],rose:['#ffe6e6','#ffb3bd','#d9728c'],sea:['#7fd0cb','#2b8f95','#0f5561'],fire:['#ffb493','#ea6548','#a22f2d'],snow:['#e4f3fd','#8dbfe4','#3f77ad'],forest:['#b9dd9a','#5da263','#27603f']};
const defs=a=>`<defs>${[...new Set(a)].map(c=>`<radialGradient id="wh-${c}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="174">${COL[c].map((x,i)=>`<stop offset="${[.2,.72,1][i]}" stop-color="${x}"/>`).join('')}</radialGradient>`).join('')}</defs>`;
const park=(n,no)=>{try{const s=typeof PARK=='object'&&PARK.svg(n);if(s?.includes?.('<svg'))return s}catch{}return no},tok=()=>park('gold',api.ICON.c);
const pic=r=>r.w?T.known(...r.w)?T.wearPic(...r.w,r.w[0]=='neck'?{hair:'knot'}:{}):STAR:r.k?tok():r.st?api.MORE.svg('sticker'):r.g?/^tea/.test(r.g[0])?api.item('e',+r.g[0][3]):r.g[0]=='box'?api.ICON.gift:api.MORE.svg(r.g[0]):r.e?api.ICON.e:api.ICON.c;
const STARP='M32 4l9 18 19 3-14 14 3 20-17-9-17 9 3-20L4 25l19-3z',STAR=`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="${STARP}" fill="#ffb62e" stroke="#8a4a12" stroke-width="3" stroke-linejoin="round"/><path d="M32 12l6 13 13 2-10 3-9 9z" fill="#fff6c9"/></svg>`;
// Значки тем и вещей, поле 48x48
const GL={sea:'<path d="M5 17c6-7 12-7 19 0s13 7 19 0M5 29c6-7 12-7 19 0s13 7 19 0M12 40c4-4 8-4 12 0s8 4 12 0"/>',fire:'<path class="f" d="M25 3c2 9 14 14 14 27a15 15 0 0 1-30 0c0-7 5-10 6-16 3 3 4 5 4 8 4-5 6-11 6-19z"/>',snow:'<path d="M24 4v40M6.700 14l34.600 20M41.300 14L6.700 34M18 7l6 6 6-6M18 41l6-6 6 6M6 22l8-3-2-8M42 26l-8 3 2 8M6 26l8 3-2 8M42 22l-8-3 2-8"/>',forest:'<path class="f" d="M42 6C20 5 6 16 9 38c20 4 34-9 33-32z"/><path class="n" d="M6 43C14 30 24 20 34 14"/>',
dress:'<path class="f" d="M16 4h4l4 5 4-5h4l1 12-4 5 11 20c-9 5-23 5-32 0l11-20-4-5z"/>',hat:'<path class="f" d="M13 26c0-13 4-18 11-18s11 5 11 18c7 1 10 4 10 6 0 4-10 7-21 7S3 36 3 32c0-2 3-5 10-6z"/><path class="n" d="M13 26c6 3 16 3 22 0"/>',neck:'<path d="M6 5c0 17 7 23 18 23S42 22 42 5" stroke-width="6" stroke-dasharray=".1 7.400"/><path class="f" d="M24 27l9 9-9 11-9-11z"/>',shoe:'<path class="f" d="M5 11c4 9 11 11 20 17 7 4 18 2 19 10v3H25l-9-10-3 10H8z"/>',comb:'<path class="f" d="M6 10h36v12H6z"/><path d="M9 22v16M16 22v16M24 22v16M32 22v16M39 22v16"/>',note:'<path class="f" d="M10 38a7 6 0 1 0 14 0 7 6 0 1 0-14 0z"/><path d="M23 37V6c4 7 14 6 13 17"/>',no:'<path d="M7 41L41 7"/>'};
const gl=(k,x,y,z,x2='')=>`<svg x="${x}" y="${y}" width="${z}" height="${z}" viewBox="0 0 48 48" class="wh-g ${x2}">${GL[k]}</svg>`;
const quad=[0,1,2,3].map(i=>`<path d="${arc(i*90,i*90+90,0.01,21)}" fill="${COL[TH[i]][1]}" stroke="#fff" stroke-width="2.500"/>`).join('');
// Значок условия вокруг точки (0,0), примерно 76x48
const CI=[gl('dress',-39,-15,30)+gl('hat',-14,-22,28)+gl('shoe',10,-12,28),gl('dress',-34,-20,38)+gl('hat',2,-17,34),gl('neck',-20,-20,40)+gl('no',-24,-24,48,'wh-rd'),gl('note',-22,-22,44),gl('hat',-37,-18,36)+gl('neck',2,-18,36),quad,`<path d="${arc(180,360,.01,21)}" fill="${COL.sea[1]}"/><path d="${arc(0,180,.01,21)}" fill="${COL.fire[1]}"/><circle r="21" fill="none" stroke="#fff" stroke-width="3"/><path d="M0-21V21" stroke="#fff" stroke-width="3"/><path d="M-13-4h6v8h-6zM7-4h6v8H7z" fill="#fff"/>`,gl('comb',-21,-21,42)];
const ci=c=>svg(CI[c],'-42 -28 84 56'),tg=k=>svg(GL[TH[k]],'0 0 48 48',' class="wh-g wh-lt"');
const DARK={teal:1,navy:1,plum:1};
// Диск: сектор i стоит под стрелкой при повороте -i*шаг
const pegs=(n,r)=>EVEN(n).map((_,i)=>{const[x,y]=pt((i+.5)*360/n,r).split(' ');return`<circle cx="${x}" cy="${y}" r="5.500" fill="#8a5a1c"/><circle cx="${x-.8}" cy="${y-.8}" r="4.300" fill="#ffe9a8"/>`}).join('');
const ring=(n,r0,r1,cols,body,ds)=>{const s=360/n;return defs(cols)+EVEN(n).map((_,i)=>`<path data-${ds}="${i}" d="${arc((i-.5)*s,(i+.5)*s,r0,r1)}" fill="url(#wh-${cols[i]})" stroke="#fff1c4" stroke-width="2.500"/>`).join('')+EVEN(n).map((_,i)=>`<g transform="rotate(${i*s})">${body(i)}</g>`).join('')};
const plate=(y,r)=>`<circle cy="${y+2}" r="${r}" fill="#07333b" opacity=".2"/><circle cy="${y}" r="${r}" fill="#fffdf5"/><circle cy="${y}" r="${r-3}" fill="none" stroke="#e9b545" stroke-width="1.500"/>`;
const disc={0:()=>ring(N[0],44,170,DAYW.map(x=>x[2]),i=>{const[r,,c]=DAYW[i],n=r.c||r.e;return plate(-124,30)+put(pic(r),-23,-147,46)+(n?`<text y="-70" fill="${DARK[c]?'#fff':'#0a2e35'}">${n}</text>`:`<path d="M0-88l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="${DARK[c]?'#fff':'#0a2e35'}" opacity=".55"/>`)},'wsec')+pegs(N[0],162),
1:()=>ring(N[1],44,170,GOLDW.map(x=>x[2]),i=>{const[r,,c]=GOLDW[i],n=r&&(r.c||r.e||r.st);return r?plate(-122,33)+put(pic(r),-26,-148,52)+(n?`<text y="-66" fill="${DARK[c]?'#fff':'#0a2e35'}">${n}</text>`:`<path d="M0-86l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="${DARK[c]?'#fff':'#0a2e35'}" opacity=".55"/>`):EVEN(9).map((_,j)=>`<path d="M0-52L${pt(-20+j*5,166)}L${pt(-18+j*5,166)}z" fill="#fff" opacity=".6"/>`).join('')+`<circle cy="-120" r="38" fill="#fffdf0" opacity=".75"/>`+put(STAR,-37,-158,74)+'<path d="M0-79l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#a03325"/>'},'wsec')+pegs(N[1],162),
2:()=>ring(8,102,170,EVEN(8).map((_,i)=>i%2?'cream':'rose'),i=>`<g transform="translate(0 -134)">${CI[i]}</g>`,'wsec')+pegs(8,162)+'<circle r="102" fill="none" stroke="#c98a35" stroke-width="5"/>',
3:()=>ring(8,44,100,EVEN(8).map((_,i)=>TH[i%4]),i=>gl(TH[i%4],-16,-92,32,'wh-lt'),'wsin')};
const face=w=>{let h=`<defs><linearGradient id="wh-rim" x1="0" y1="0" x2=".7" y2="1">${(w==1?['#fff9dc','#ffd25e','#a55f1c']:w?['#ffe9e4','#ef8f9c','#8c3558']:['#fff0cf','#e0a45a','#7c4427']).map((c,i)=>`<stop offset="${i/2}" stop-color="${c}"/>`).join('')}</linearGradient><radialGradient id="wh-lg"><stop offset="0" stop-color="#fff6c4"/><stop offset=".4" stop-color="#ffd25e" stop-opacity=".6"/><stop offset="1" stop-color="#ffd25e" stop-opacity="0"/></radialGradient></defs>
 <circle r="172" fill="none" stroke="#07232b" stroke-width="7" opacity=".28"/><circle r="184" fill="none" stroke="#4d2710" stroke-width="27"/><circle r="184" fill="none" stroke="url(#wh-rim)" stroke-width="23"/><circle r="174" fill="none" stroke="#fff6d8" stroke-width="1.500" opacity=".7"/><path d="M-138-70A155 155 0 0 1-40-150" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".28"/>`;
 for(let i=0;i<20;i++){const[x,y]=pt(i*18+9,184).split(' ');h+=`<g class="wh-l" style="--i:${i}"><circle cx="${x}" cy="${y}" r="15" fill="url(#wh-lg)"/></g><circle cx="${x}" cy="${y}" r="5.500" fill="#fffbe6" stroke="#7a4416" stroke-width="1.500"/>`}
 return h+(w==2?'<path d="M-11-40L0-64 11-40z" fill="#ff7161" stroke="#6b1a20" stroke-width="2.500" stroke-linejoin="round"/>':'')+put(park('hub',svg('<circle cx="48" cy="48" r="46" fill="#e9a63a"/><circle cx="48" cy="48" r="38" fill="#0b4650"/>','0 0 96 96')),-49,-49,98)+'<circle class="wh-lm" cy="-22" r="24" fill="url(#wh-lg)"/>'};
// остриё у рисунка в точке 48,93, ось в 48,32
const ARROW=()=>park('arrow',svg('<path d="M48 93L20 36a28 28 0 1 1 56 0z" fill="#ff7161" stroke="#6b1a20" stroke-width="4"/>','0 0 96 96'));
const LEGS='<svg class="wh-lgs" viewBox="-200 0 400 226" aria-hidden="true"><path d="M-14 0L-122 214h28L14 0zM14 0l108 214H94L-14 0z" fill="#8f5f38"/><path d="M-14 0L-122 214h9L-4 0zM4 0l98 214h-9L-8 0z" fill="#c99560"/><path d="M-150 208h300l8 16h-316z" fill="#6d3f28"/><path d="M-150 208h300v5h-300z" fill="#d9a56a"/></svg>';
// ---------- экран ----------
let box=null,tab=-1,res=null,again=0,slot='dress',ang=[],sp=null,raf=0,endAt=-1e9,cache={},sig='',shown='';
const $=q=>box?.querySelector(q),vis=()=>!!box&&box.isConnected&&box.offsetParent!==null,set=(q,h)=>{const e=$(q);if(e)api.put(e,h);return e};
const HTML=`<div class="wh"><div class="wh-tabs" role="group" aria-label="Три колеса"></div><div class="wh-st"><div class="wh-bg"></div><i class="wh-ray"></i><div class="wh-w">${LEGS}<div class="wh-d wh-o"></div><div class="wh-d wh-n"></div><div class="wh-f"></div><div class="wh-ar"></div></div><div class="wh-ph"></div><canvas class="wh-cf"></canvas><div class="wh-card" role="status"></div><button class="wh-q" data-wheel="help" aria-label="Шансы и правила">?</button></div><div class="wh-ctl"><p class="wh-say"></p><button class="btn wh-go" data-wheel="go"></button><div class="wh-inf"></div></div><div class="wh-fit"><div class="wh-tk"></div><div class="wh-sl" role="group" aria-label="Что меняем"></div><div class="wh-doll"></div><div class="wh-pk"></div><div class="wh-ft"></div></div></div>`;
const memo=(k,f)=>cache[k]??=f();
const pips=(n,a,x='')=>`<span class="wh-pip" role="img" aria-label="${a} из ${n}">${EVEN(n).map((_,i)=>`<i${i<a?' class="on"':i==n-1&&x?` class="${x}"`:''}></i>`).join('')}</span>`;
const orders=n=>`${n} ${api.plural(n,'заказ','заказа','заказов')}`,spins=n=>`${n} ${api.plural(n,'поворот','поворота','поворотов')}`;
const jet=n=>`${n} ${api.plural(n,'золотой жетон','золотых жетона','золотых жетонов')}`;
const state=()=>{const t=day(),r=ready(tab);if(sp||t.p)return['Крутится...','',0];
 if(tab==0)return!t.f?['Крутить','Сегодня маяк дарит поворот.',1]:r?['Крутить ещё раз','Пять заказов отданы, второй поворот твой.',1]:t.b&&t.d>T.L()?[`Снова ${T.date(t.d+1)}`,'Часы спешили и забежали вперёд. Колесо ждёт, пока день их догонит.',0]:!t.b?[`Отдай ещё ${orders(NEED-t.o)}`,'За пять заказов маяк подарит второй поворот.',0]:['Завтра снова','На сегодня всё. Маяку тоже нужен отдых.',0];
 if(tab==1)return api.lvl<GOLD?[`Откроется с ${GOLD} уровня`,`Золотые жетоны можно копить уже сейчас${gk()?`. В кармане ${jet(gk())}`:''}.`,0]:r?['Крутить за жетон',`В кармане ${jet(gk())}.`,1]:['Нужен золотой жетон','Их дают за задания недели, корабли и кубки.',0];
 return res?.w==2?['К зеркалу','Вещи напрокат уже висят рядом.',1]:r?['Крутить','Крутани, и узнаем моду на сегодня.',1]:t.d>T.L()?[`Новое задание ${T.date(t.d+1)}`,'Часы спешили и забежали вперёд. Колесо ждёт, пока день их догонит.',0]:['Завтра новое задание','Сегодняшний образ готов.',0]};
const info=()=>{const t=W();if(tab==0)return`<div class="wh-ln"><b>Второй поворот</b>${t.b?'<span>уже был</span>':`${pips(NEED,t.o)}<span>${t.o} из ${NEED} заказов</span>`}</div><div class="wh-ln"><span class="wh-i">${api.MORE.svg('chest')}</span><b>Копилка поворотов</b><span class="bar"><i style="width:${100*t.j/JAR}%"></i></span><span>${t.j} из ${JAR}</span></div>`;
 if(tab==1){const n=SURE-t.g%SURE,r=RARE[rareI()];return`<div class="wh-ln"><span class="wh-i${r?' wh-wr':''}">${r?pic({w:[r[0],r[1]]}):api.ICON.c}</span><b>Редкий приз: ${rareN()}</b>${pips(SURE,t.g%SURE,'wh-big')}<span>${n==1?'точно выпадет сейчас':`точно через ${spins(n)}`}</span></div>`}
 return`<div class="wh-ln"><b>До подарка</b>${pips(GIFT,t.n%GIFT)}<span>${t.n%GIFT} из ${GIFT} образов</span></div>${task()&&again?'<button class="lk" data-wheel="back">Вернуться к прошлому заданию</button>':''}`};
const card=()=>{if(!res||res.w!=tab)return'';const x='<button class="wh-x" data-wheel="ok" aria-label="Закрыть">×</button>';
 if(tab==2){const s=W().s;return s?`<span class="wh-ci k-${TH[s.k]}">${tg(s.k)}</span><b>${COND[s.c][0]}</b><small>${check(s,draft(s)).map(q=>q[0].replace(/(: \d из \d|, а сейчас \d)$/,'')).join('. ')}.</small>`:''}
 const r=res.r,wr=r.w&&T.known(...r.w)&&api.S.wear?.[r.w[0]]!=r.w[1];return`<span class="wh-ci${r.w?' wh-wr':''}">${res.pic}</span><b>${res.t}</b><small>${res.line}</small>${wr?'<button class="btn alt" data-wheel="wear">Надеть сейчас</button>':''}${x}`};
const mode=()=>{const s=W().s;return tab<2||sp?'w':res?.w==2?'w':s&&!s.x&&!(again&&ready(2))?'fit':s?.x&&!ready(2)?'ph':'w'};
const turn=(e,a)=>{if(e)e.style.transform=`rotate(${a.toFixed(2)}deg)`};
const still=()=>{const l=W().l;if(tab<2)turn($('.wh-o'),ang[tab]??-l[tab]*360/N[tab]);else{turn($('.wh-o'),ang[2]??-l[2]*45);turn($('.wh-n'),ang[3]??-l[3]*45)}};
const draw=()=>{if(!box)return;const t=day();if(tab<0)tab=ready(0)?0:ready(1)?1:ready(2)||task()?2:0;
 const A=document.activeElement,f=box.contains(A)&&A.dataset.wheel,m=mode(),root=box.firstElementChild,s=t.s;
 root.className=`wh wh-t${tab} wh-m-${m}${sp?' wh-spin':''}${m=='w'&&!sp&&!t.p&&ready(tab)?' wh-can':''}${res&&res.w==tab?' wh-won':''}${tab==1&&api.lvl<GOLD?' wh-lock':''}`;
 set('.wh-tabs',['День','Золотое','Стиль'].map((n,i)=>`<button data-wheel="tab:${i}" class="${i!=tab&&(i<2?ready(i):ready(2)&&!task())?'dot':''}" aria-pressed="${i==tab}" aria-label="${NAME[i]}"><i class="wh-m wh-m${i}"></i>${n}</button>`).join(''));
 if(m!='fit'){set('.wh-bg',memo('bg'+tab,()=>api.back(BG[tab])));
  if(m=='w'){set('.wh-ar',memo('ar',ARROW));set('.wh-o',memo('o'+tab,()=>svg(disc[tab](),'-200 -200 400 400')));set('.wh-n',tab==2?memo('n',()=>svg(disc[3](),'-200 -200 400 400')):'');set('.wh-f',memo('f'+tab,()=>svg(face(tab),'-200 -200 400 400')));$('.wh-w').setAttribute('role','img');$('.wh-w').setAttribute('aria-label',NAME[tab]);if(!sp&&!dr)still()}
  set('.wh-ph',m=='ph'?`<div>${api.doll(T.sew(T.dec(s.w)))}</div>`:'');
  const c=set('.wh-card',m=='ph'?photo(s):card());c.hidden=!c.innerHTML;c.classList.toggle('wh-ok',m=='ph');
  const[b,y,on]=state(),g=$('.wh-go');set('.wh-say',y||'&nbsp;');api.put(g,(tab==1&&on?`<span class="wh-i">${tok()}</span>`:'')+b);g.setAttribute('aria-disabled',!on);set('.wh-inf',info())}
 else fit(s);
 if(shown!=tab+m){const was=shown;shown=tab+m;if(was&&was[0]==tab)(m=='fit'&&innerHeight<640?$('.wh-fit'):root).scrollIntoView({block:'start'})}
 if(f&&!box.contains(document.activeElement))($(`[data-wheel="${f}"]`)||$('.wh-go'))?.focus({preventScroll:true});sig=mark()};
const photo=s=>{const[w,x]=PRAISE[s.q%PRAISE.length];return`<span class="wh-fc">${api.face(w,'happy','face')}</span><b>${COND[s.c][0]}</b><small>${x}</small>`};
const SHORT={dress:'Платье',hair:'Волосы',hat:'Шляпа',neck:'Шея',shoe:'Обувь'},NONE='<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="26" fill="none" stroke="#8fb9b1" stroke-width="6"/><path d="M30 66L66 30" stroke="#8fb9b1" stroke-width="6"/></svg>';
let met=-1;const fit=s=>{const w=draft(s),q=check(s,w),ok=q.every(x=>x[1]),r=COND[s.c][1],n=q.filter(x=>x[1]).length;
 set('.wh-tk',`<div class="k-${TH[s.k]}"><span class="wh-th">${tg(s.k)}</span><h3>${COND[s.c][0]}</h3>${T.rIcons(r)}<ul>${q.map(([t,o])=>`<li class="${o?'ok':''}"><i></i>${t}</li>`).join('')}</ul></div>`);
 set('.wh-sl',T.SLOTK.map(k=>`<button data-wheel="slot:${k}" aria-pressed="${k==slot}" aria-label="${api.SLOTS[k]}">${SHORT[k]||api.SLOTS[k]}</button>`).join(''));
 set('.wh-doll',api.doll(w)).className=`wh-doll k-${TH[s.k]}`;
 set('.wh-pk',api.WEAR[slot].filter(x=>can(s,slot,x[0])).map(x=>{const[id,n,,th]=x,lo=!api.own(slot,id);return`<button data-wheel="pick:${id}"><span>${id=='none'?NONE:T.wearPic(slot,id)}</span><b>${n}</b>${th?`<small class="k-${th=='*'?TH[s.k]:th}">${th=='*'?'любая тема':api.THEME[th]}</small>`:'<small>без темы</small>'}${lo?'<em>напрокат</em>':''}</button>`}).join(''));
 for(const b of box.querySelectorAll('.wh-pk button')){const o=b.dataset.wheel=='pick:'+w[slot];b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)}
 set('.wh-ft',`<button class="btn${ok?' ok':''}" data-wheel="done" aria-disabled="${!ok}">${ok?'Показать городу':`Условия: ${n} из ${q.length}`}</button>${ready(2)?'<button class="btn alt" data-wheel="again">Другое задание</button>':''}`);
 if(met>=0&&n>met){if(ok)api.chord([523,659,784]);else api.beep(760)}met=n};
// ---------- вращение ----------
// Угол по времени: лёгкий замах назад, разгон, долгое плавное торможение. Конец всегда ровно там, где решено заранее
const POW=2.6,way=(r,t)=>{if(t<r.tb)return-r.bk*(1-Math.cos(Math.PI*t/r.tb))/2;const v=(r.D+r.bk)/(r.ta/2+r.td/POW);t-=r.tb;if(t<r.ta)return-r.bk+v*t*t/2/r.ta;t-=r.ta;return t>=r.td?r.D:r.D-v*r.td/POW*(1-t/r.td)**POW};
// Стрелка входит в выпавший сектор и проходит от трети до двух третей: ни у края, ни на границе она не замирает
const aim=(i,n,dir,from,want)=>{const s=360/n,to=-i*s-dir*s*(.5-(.36+.3*Math.random()));let D=(((to-from)*dir)%360+360)%360;return D+360*Math.max(1,Math.round((want-D)/360))};
const ringOf=(q,i,n,dir,from,v,x=0)=>{const td=(v?3+.6*Math.min(1,v/1700):3.1)+x,want=v?Math.min(1700,Math.max(560,v))*td/POW:1500-x*900;return{q,n,dir,from,D:aim(i,n,dir,from,want),tb:v?0:.2,bk:v?0:6,ta:v?.001:.3,td}};
const secs=r=>r.tb+r.ta+r.td;
const go=(dir=1,v=0)=>{const now=performance.now(),t=day(),w=tab;if(sp||t.p||now-endAt<600)return;const[,why,on]=state();
 if(res?.w==2&&w==2){res=null;draw();return}
 if(!on){api.toast(why);api.beep(180);return}
 let i,k=0;if(w==0){i=roll(wts(0));if(!t.f)t.f=1;else t.b=1;t.p=[0,i];api.save()}
 else if(w==1){i=sure()?SURE-1:roll(wts(1));t.p=[1,i];t.g++;if(!api.gold(-1)){t.p=0;t.g--;draw();return}}
 else{i=roll(EVEN(8));k=roll(EVEN(8));t.s={d:t.d,k:k%4,c:i,q:Math.random()*1e6|0,w:'',x:0};t.p=[2,i,k];again=0;met=-1;slot=i==4?'hat':i==7?'shoe':'dress';api.save()}
 res=null;endAt=now;if(T.calm()||!vis()){finish();return}
 const a=ang[w]??-W().l[w]*360/N[w];sp={w,t0:0,r:[ringOf('.wh-o',i,N[w],dir,a,v)],a:0,av:0,beep:0,on:now};
 if(w==2)sp.r.push(ringOf('.wh-n',k,8,-dir,ang[3]??-W().l[3]*45,v,.25));
 for(const r of sp.r)r.id=Math.floor(r.from*r.n/360+.5);sp.T=Math.max(...sp.r.map(secs));draw();api.beep(300);cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)};
const tick1=(id,r,ts)=>{if(id==r.id)return 0;r.id=id;if(ts-sp.beep>45){sp.beep=ts;api.beep(r.q=='.wh-o'?640:880,.035,'triangle')}return 1};
const frame=ts=>{if(!sp)return;if(!vis()){land();return}sp.t0||=ts;const t=(ts-sp.t0)/1e3,dt=Math.min(.05,Math.max(0,t-(sp.pt||0)));sp.pt=t;
 sp.r.forEach((r,j)=>{const a=r.from+r.dir*way(r,t),s=360/r.n;turn($(r.q),a);const hit=tick1(Math.floor(a/s+.5),r,ts);if(j)return;
  // Стрелка: колышек отводит её, она срывается и пружинит обратно
  const side=t<r.tb?-r.dir:r.dir,left=side>0?s-((a/s+.5)%1+1)%1*s:((a/s+.5)%1+1)%1*s;if(hit){sp.a=-side*24;sp.av=side*120}
  for(let n=5;n--;){sp.av+=(-900*sp.a-20*sp.av)*dt/5;sp.a+=sp.av*dt/5}
  const push=left<6?-side*24*(1-left/6):0;turn($('.wh-ar'),Math.abs(push)>Math.abs(sp.a)?push:Math.max(-26,Math.min(26,sp.a)))});
 if(t>=sp.T)land();else raf=requestAnimationFrame(frame)};
const land=()=>{const s=sp;sp=null;cancelAnimationFrame(raf);if(!s)return;s.r.forEach((r,j)=>{const a=(r.from+r.dir*r.D)%360;ang[j?3:s.w]=a;turn($(r.q),a)});turn($('.wh-ar'),0);endAt=performance.now();finish()};
// Выдача: отметка снимается раньше награды, поэтому приз приходит ровно один раз, даже если страницу закрыли посреди вращения
const finish=()=>{const t=W(),p=t.p,v=vis();if(!p){draw();return}const[w,i]=p;t.p=0;t.l[w]=i;if(!v||T.calm())ang[w]=null;
 if(w==2){t.l[3]=p[2];if(!v||T.calm())ang[3]=null;if(v)res={w};api.save();api.chord([523,659,784]);api.tell('spin');draw();if(v)confetti(40);return}
 let r=prize(w,i),line=w?GOLDW[i][3]:DAYW[i][3];const q=w&&i==SURE-1?RARE[rareI()]:null,nt=title(r),pc=pic(r);if(w&&i==SURE-1)line=q?q[3]:'Все редкие вещи уже у тебя, поэтому монеты.';
 if(!w&&++t.j>=JAR){t.j=0;r=T.sum([r,{g:['chest']}]);line='Копилка поворотов полна, держи ещё и сундучок.'}
 if(v&&tab==w)res={w,i,r,pic:pc,t:r.g?.length&&!w&&r.g[r.g.length-1]=='chest'?nt+' и сундучок':nt,line};
 const text=T.pay(r);api.tell('spin');T.got(text);draw();if(v)confetti(w?i==SURE-1?150:110:80)};
// ---------- конфетти ----------
let cfr=0;const CC=['#ff7161','#ffd25e','#7fe0c4','#fff','#8dbfe4','#e58fb0'];
const confetti=n=>{const c=$('.wh-cf');if(!c||T.calm()||!vis())return;cancelAnimationFrame(cfr);const d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight,x=c.getContext('2d'),a=[];c.width=w*d;c.height=h*d;x.scale(d,d);
 for(let i=0;i<n;i++){const l=i%2,s=Math.random;a.push({x:l?-6:w+6,y:h*(.55+.3*s()),u:(l?1:-1)*w*(.35+.9*s()),v:-h*(.9+1.1*s()),r:s()*6,k:(s()-.5)*14,z:4+5*s(),c:CC[i%6]})}
 let p=0;const f=ts=>{const dt=p?Math.min(.05,(ts-p)/1e3):0;p=ts;x.clearRect(0,0,w,h);let on=0;for(const q of a){q.v+=h*2.1*dt;q.u*=1-1.6*dt;q.x+=q.u*dt;q.y+=q.v*dt;q.r+=q.k*dt;if(q.y>h+12)continue;on=1;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.scale(1,Math.cos(q.r*1.7));x.fillStyle=q.c;x.fillRect(-q.z/2,-q.z/3,q.z,q.z*.66);x.restore()}if(on&&vis())cfr=requestAnimationFrame(f);else x.clearRect(0,0,w,h)};cfr=requestAnimationFrame(f)};
// ---------- палец ----------
let dr=null;const ptr=e=>[e.clientX-dr.x,e.clientY-dr.y],hyp=a=>Math.hypot(...a);
const down=e=>{if(!e.target.closest?.('.wh-w')||e.button||dr||sp||W().p||mode()!='w'||!ready(tab)||res?.w==2)return;const b=$('.wh-w').getBoundingClientRect();dr={id:e.pointerId,x:b.left+b.width/2,y:b.top+b.height/2,h:[],sum:0,go:0};dr.p=ptr(e);if(hyp(dr.p)>b.width/2+6){dr=null;return}
 dr.base=[ang[tab]??-W().l[tab]*360/N[tab],ang[3]??-W().l[3]*45];dr.n=Math.floor(dr.base[0]*N[tab]/360+.5);for(const[k,f]of LIST)document.addEventListener(k,f)};
const mv=e=>{if(!dr||e.pointerId!=dr.id)return;const p=ptr(e);if(hyp(p)<18){dr.p=p;return}let a=(Math.atan2(p[1],p[0])-Math.atan2(dr.p[1],dr.p[0]))/TAU;a=((a+540)%360+360)%360-180;dr.p=p;dr.sum+=a;dr.go+=Math.abs(a);dr.h.push([performance.now(),a]);const A=dr.base[0]+dr.sum;turn($('.wh-o'),A);if(tab==2)turn($('.wh-n'),dr.base[1]-dr.sum);const n=Math.floor(A*N[tab]/360+.5);if(n!=dr.n){dr.n=n;api.beep(640,.035,'triangle')}};
const up=e=>{if(!dr||e.pointerId!=dr.id)return;for(const[k,f]of LIST)document.removeEventListener(k,f);const q=dr,now=performance.now();dr=null;const h=q.h.filter(x=>now-x[0]<120),s=h.reduce((a,x)=>a+x[1],0),v=h.length?s/Math.max(.03,(now-h[0][0])/1e3):0;
 if(e.type=='pointerup'&&(Math.abs(v)>110||Math.abs(q.sum)>70)){const e0=endAt,k0=ang[tab],k1=ang[3];ang[tab]=(q.base[0]+q.sum)%360;if(tab==2)ang[3]=(q.base[1]-q.sum)%360;go((Math.abs(v)>110?v:q.sum)<0?-1:1,Math.max(560,Math.abs(v)));if(!sp){if(endAt==e0){ang[tab]=k0;ang[3]=k1}still()}return}
 const o=$('.wh-w');o?.classList.add('wh-back');still();setTimeout(()=>o?.classList.remove('wh-back'),320);if(e.type=='pointerup'&&q.go<4)api.toast('Потяни колесо и отпусти. Или нажми кнопку')};
const LIST=[['pointermove',mv],['pointerup',up],['pointercancel',up]];
const letGo=()=>{if(dr){for(const[k,f]of LIST)document.removeEventListener(k,f);dr=null}};
// ---------- действия ----------
const help=()=>{const row=(i,t,p)=>`<div class="row"><span class="ic">${i}</span><span>${t}</span><b>${p}</b></div>`,w=tab;let h='';
 if(w==0)h=`<p>Один поворот в день дарит маяк, второй приходит за ${NEED} отданных заказов. За ${JAR} поворотов будет сундучок.</p>`+DAYW.map((x,i)=>row(pic(x[0]),title(x[0]),pct(wts(0),i))).join('');
 else if(w==1)h=`<p>Поворот стоит один золотой жетон. Каждый ${SURE}-й поворот точно приносит редкий приз, в остальные разы шансы такие:</p>`+GOLDW.map((x,i)=>row(x[0]?pic(x[0]):STAR,x[0]?title(x[0]):`Редкий приз: ${rareN()}`,pct(wts(1),i))).join('')+`<p>Редкие призы идут по порядку: ${RARE.map(r=>r[2][0].toLowerCase()+r[2].slice(1)).join(', ')}, а потом по 250 монет.</p>`;
 else h=`<p>Раз в день колесо загадывает тему и условие. Вещей напрокат всегда хватает, чтобы собрать образ. За каждые ${GIFT} образов подарок: ножницы или наклейка.</p>`+[0,1,2,3].map(k=>row(`<span class="wh-th k-${TH[k]}">${tg(k)}</span>`,`Тема ${nm(k)}`,pct(EVEN(4),k))).join('')+COND.map((c,i)=>row(`<span class="wh-cc">${ci(i)}</span>`,`${c[0]}<br><small>${api.rtext(c[1])}</small>`,pct(EVEN(8),i))).join('');
 api.plain(`<h2>${NAME[w]}</h2><div class="wh-help">${h}<p>Что выпадет, решается в момент поворота, а стрелка только показывает. Повороты нельзя купить, они приходят сами, пока ты играешь.</p></div><button class="btn mid" data-a="0">Понятно</button>`);api.dlg(()=>api.close())};
const ACT={go:()=>go(),help,ok:()=>{res=null;draw()},back:()=>{again=0;draw()},again:()=>{again=1;draw()},
 tab:i=>{if(sp||dr||!ok(+i,3))return;tab=+i;res=null;again=0;cancelAnimationFrame(cfr);$('.wh-cf').width=1;api.beep(520);draw()},
 slot:k=>{if(!T.SLOTK.includes(k))return;slot=k;draw();const e=$('.wh-pk');if(e)e.scrollTop=0},
 wear:()=>{const w=res?.r?.w;if(!w||!own(w.join(''))||!T.known(...w))return;api.S.wear[w[0]]=w[1];api.chord([659,784]);api.toast('Надето. Зеркало довольно');api.done();draw()},
 pick:x=>{const s=task();if(!s||!can(s,slot,x))return;const w=draft(s);if(w[slot]==x)return;w[slot]=x;s.w=T.enc(T.sew(w));api.beep(520);api.save();draw()},
 done:()=>{const s=task();if(!s)return;const w=draft(s),q=check(s,w),no=q.find(x=>!x[1]);if(no){api.toast(no[0].replace(/, а сейчас \d$/,''));api.beep(180);return}
  const t=W();s.x=1;s.w=T.enc(w);t.n++;let r=COND[s.c][1];if(t.n%GIFT==0)r=T.sum([r,t.n%(2*GIFT)?{g:['cut']}:{st:1}]);T.got(T.pay(r));draw();confetti(110)}};
const click=e=>{const b=e.target.closest?.('[data-wheel]');if(!b||!box?.contains(b))return;const[a,x]=b.dataset.wheel.split(':');ACT[a]?.(x)};
const mark=()=>{const t=W();return[t.d,t.f,t.b,t.o,t.p?1:0,t.g,t.n,gk(),api.lvl,t.s?.d,t.s?.x].join()};
return{id:'wheel',name:'Колесо маяка',lvl:4,sec:'day',
 on(ev){if(ev!='give'||api.lvl<4)return;const t=day();if(t.o<NEED&&++t.o==NEED&&!t.b)setTimeout(()=>api.toast('Колесо маяка: второй поворот готов'),2400)},
 // Поворот, который прервала перезагрузка, выдаём, как только игра свободна
 tick(){const t=day();if(sp){if(performance.now()-sp.on>9e3)land()}else if(t.p&&!T.busy())finish();else if(vis()&&sig!=mark()&&!dr)draw()},
 st(){const t=day();return ready(0)?t.f?'Второй поворот ждёт':'Бесплатный поворот ждёт':ready(1)?`Золотых жетонов: ${gk()}`:task()?'Образ ждёт у зеркала':ready(2)?'Новое задание стиля':!t.b?`Второй поворот: ${t.o} из ${NEED}`:t.d>T.L()?`Новый поворот ${T.date(t.d+1)}`:'Завтра новый поворот'},
 dot:()=>!!ready(0),say:()=>day().f?'второй поворот ждёт':'бесплатный поворот ждёт',
 can:()=>ready(0)||ready(1)||ready(2)&&!task(),
 mount(el){if(box!==el||!el._wh){letGo();box=el;if(!el._wh){el._wh=1;el.innerHTML=HTML;el.addEventListener('click',click);el.addEventListener('pointerdown',down)}ang=[];res=null;again=0;tab=-1;shown=''}draw()},
 leave(){letGo();cancelAnimationFrame(raf);cancelAnimationFrame(cfr);sp=null;res=null;box=null;tab=-1}};
};
