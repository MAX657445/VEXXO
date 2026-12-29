// Остров, дополнение: четыре подарка для WEAR, рисунок трёх тканей платья «Серый парус» и мини-игры «Второй голос» (notes) и «Один чужой стежок» (odd).
// Подключать после wear-more.js, seam.js и purse.js, но до game.js. Стили игр в isle-more.css, рамка и кнопки общие с seam.css.
// Кисти берутся из WKIT, новые краски в ISLEMORE.DEFS: префикс aw-, имена с i. Полей в сохранении своих нет
const ISLEMORE=(()=>{
let DEFS='';
// ================= ГАРДЕРОБ =================
try{(()=>{
const {HAT,NECK,SHOE,BOOT,SHAPE,U,P,L,C,E,op,r1,dots,sparks,rays,rot,stops,inside,LIT,COOL,bz,walk,at,lineD,flow,xy,arr,SHADE}=WKIT;
// Шестое поле 1: подарок, в продаже не виден. id навсегда, дописывать в конец
const ADD={neck:[['yelo','Брошь «Жёлтая пуговица»',1,'fire',2,1],['whis','Свисток «Два коротких»',1,'sea',2,1]],
 shoe:[['sock','Носки «Без башмаков»',1,'forest',2,1]],
 hat:[['sail','Косынка «Серый парус»',1,'sea',3,1]]};
for(const k in ADD)for(const w of ADD[k])if(!WEAR[k].some(x=>x[0]==w[0]))WEAR[k].push(w);
// Имя краски: [x1,y1,x2,y2,ступени]
const LG={isail:[0,0,1,.7,['#fffdf2','#dfdccf','#98a4a9']],isailD:[0,0,1,.7,['#e9e6da','#b9beba','#76858c']],ishel:[0,0,1,.5,['#fff6ea','#f3c9b4','#b97b7c']],isock:[0,0,1,.5,['#8cc79a','#3f8a63','#1c4f47']],iyel:[.1,0,.9,1,['#fff0a0','#ffc933','#dd8a14']]};
const SOCK='M125 541C126 558 128.8 574 127.4 587C123 594 116 599 114.4 605C112.6 612.6 121 616.2 131 615.2C142.4 614 149.4 607 149.6 597.4C150 577 152 558 153.6 541Q139 548 125 541Z',
 KER='M103 113C95 78 116 49 150 48.6C185 48.6 206 78 198 112C187 99 169 92.6 150 92.6C132 92.6 114 99 103 113Z';
Object.assign(SHAPE,{isock:SOCK,iker:KER});
DEFS=Object.entries(LG).map(([n,[a,b,c,d,s]])=>`<linearGradient id="aw-${n}" x1="${a}" y1="${b}" x2="${c}" y2="${d}">${stops(s)}</linearGradient>`).join('')+[['isock',SOCK],['iker',KER]].map(([n,d])=>`<clipPath id="aw-c-${n}">${P(d,'#000')}</clipPath>`).join('');

// ---------- лоскуты ----------
// Цвета, которые остров прятал под робами. Четырёхугольники с узором, швом по краю и мелкими значками с роб: рыбка, мельница, крендель, колокольчик
const RAG=['#d9584a','#e6ab3c','#4c9270','#2f8296','#efe3c6','#80609f','#cf7391','#4a6796','#a3bb68','#bd6d3e'];
const SIGN=[q=>`M${q(-7,0)}Q${q(0,-7)} ${q(5,0)}Q${q(0,7)} ${q(-7,0)}ZM${q(5,0)}L${q(9,-4)}L${q(9,4)}Z`,q=>`M${q(0,0)}L${q(-3,-8)}L${q(3,-8)}ZM${q(0,0)}L${q(8,-3)}L${q(8,3)}ZM${q(0,0)}L${q(3,8)}L${q(-3,8)}ZM${q(0,0)}L${q(-8,3)}L${q(-8,-3)}Z`,
 q=>`M${q(0,3)}C${q(-9,8)} ${q(-9,-7)} ${q(-2,-4)}C${q(3,-1)} ${q(3,4)} ${q(-4,6)}M${q(0,3)}C${q(9,8)} ${q(9,-7)} ${q(2,-4)}C${q(-3,-1)} ${q(-3,4)} ${q(4,6)}`,q=>`M${q(-6,5)}Q${q(-4,2)} ${q(-4,-2)}Q${q(-3,-7)} ${q(0,-7)}Q${q(3,-7)} ${q(4,-2)}Q${q(4,2)} ${q(6,5)}ZM${q(0,5)}V${q(0,8).split(' ')[1]}`];
const quilt=(Q,s=1,ink='#fffaf0')=>{const by={},ln={},sg=[],dt=[],ed=[],st=[];
 Q.forEach(([a,b,c,d,k,t])=>{const m=(u,v)=>[0,1].map(i=>(a[i]*(1-u)+b[i]*u)*(1-v)+(d[i]*(1-u)+c[i]*u)*v),w=(u,v)=>xy(m(u,v)),f=RAG[k%RAG.length],pale=k%RAG.length==4,p=pale?'#c65a4c':ink;
  (by[f]??=[]).push(`M${w(0,0)}L${w(1,0)}L${w(1,1)}L${w(0,1)}Z`);ed.push(`M${w(0,0)}L${w(1,0)}L${w(1,1)}L${w(0,1)}Z`);st.push(`M${w(.1,.11)}L${w(.9,.11)}L${w(.9,.89)}L${w(.1,.89)}Z`);
  if(t==1)(ln[p]??=[]).push([.3,.5,.7].map(v=>`M${w(.1,v)}L${w(.9,v)}`).join(''));if(t==2)(ln[p]??=[]).push([.34,.66].map(v=>`M${w(v,.12)}L${w(v,.88)}M${w(.1,v)}L${w(.9,v)}`).join(''));
  if(t==3)dt.push(...[[.3,.32],[.7,.32],[.5,.58],[.27,.76],[.73,.76]].map(([u,v])=>[...m(u,v).map(r1),1.7*s,p]));
  if(t>3){const[x,y]=m(.5,.5).map(r1),q0=rot(x,y,(k%3-1)*9);sg.push([SIGN[t-4]((u,v)=>q0(u*s*.9,v*s*.9)),p,t==6])}});
 return Object.entries(by).map(([f,d])=>P(d.join(''),f)).join('')+Object.entries(ln).map(([p,d])=>L(d.join(''),p,1.5*s,op(.62))).join('')+[ink,'#c65a4c'].map(p=>(a=>a.length?dots(a,p,op(.8)):'')(dt.filter(x=>x[3]==p).map(x=>x.slice(0,3)))).join('')
  +sg.map(([d,p,o])=>o?L(d,p,1.5*s,op(.9)):P(d,p,`stroke="${p}" stroke-width=".8" stroke-linejoin="round" ${op(.9)}`)).join('')+L(ed.join(''),'#1c2b36',1.1,op(.42))+L(st.join(''),'#fffdf4',1.1*s,`${op(.8)} stroke-dasharray="${r1(3*s)} ${r1(2.4*s)}"`)};
// Ряды лоскутов по юбке: rows сколько в ряду снизу вверх, top высота последнего. m(u,h) место на юбке
const COLR=[0,4,3,1,5,2,7,6,8,9],TYPE=[1,0,4,3,0,2,5,0,1,7,3,6,0,2];
const rowsQ=(m,rows,bot,top)=>{const o=[];let n=0;const y=i=>bot+(top-bot)*(i/rows.length)**1.08;rows.forEach((c,r)=>{const e=i=>i<=0?-1.05:i>=c?1.05:-1.05+2.1*(i+(r%2?.16:-.12)*Math.sin(i*2.3+r))/c;for(let i=0;i<c;i++,n++){const h=y(r+1),l=y(r),j=k=>Math.sin(n*1.7+k)*1.6;o.push([m(e(i),h+j(0)),m(e(i+1),h+j(1)),m(e(i+1),l+j(2)*(r?1:0)),m(e(i),l+j(3)*(r?1:0)),COLR[(n*3+r*2)%10],TYPE[(n*5+r)%14]])}});return o};
// Корпус куклы изгибается по точкам, поэтому пути здесь только с прописными командами
// Рисунок ткани на полотне юбки: i номер полотна, H длина, V видимая высота, n частота, F ткань, m место
WKIT.sail=(i,H,V,n,F,m)=>{const big=i<2,ln=h=>{const a=arr(13,j=>m(j/6-1,h));return`M${xy(a[0])}${flow(a)}`},seam=(u,a,b)=>`M${xy(m(u,a))}L${xy(m(u*.98,(a+b)/2))}L${xy(m(u*.94,b))}`;
 // «Роба наизнанку»: снаружи серая, подол отвёрнут, и видно, что внутри
 if(F.sail==1){const h=big?30:17,us=big?[-.62,-.2,.22,.64]:[-.5,0,.5];
  return L(us.map(u=>seam(u,h,big?H*.8:V)).join(''),F.d,2.2,op(.3))+L(us.map(u=>seam(u+.025,h,big?H*.8:V)).join(''),F.l,1.1,`${op(.6)} stroke-dasharray="3.4 2.6"`)
   +quilt(rowsQ(m,[n*2-(big?3:5)],-7,h),big?.95:.62)+L(ln(h),F.d,4.4,`${op(.36)} transform="translate(0 -1.600)"`)+L(ln(h),F.l,2.4)+L(ln(h+5),F.l,1.2,`${op(.85)} stroke-dasharray="4 3"`)
   // прорехи: из-под серого выглядывает цвет
   +(big?[[-.42,92,0],[.44,74,1],[.06,136,2],[-.36,164,3]].filter(q=>q[1]<V).map(([u,y,k])=>{const[a,b,c,d]=[m(u-.012,y+15),m(u+.09,y+2),m(u+.012,y-15),m(u-.075,y-1)];return P(`M${xy(a)}Q${xy(b)} ${xy(c)}Q${xy(d)} ${xy(a)}Z`,RAG[[0,1,3,2][k]],`stroke="${F.d}" stroke-width="1.200" stroke-opacity=".5"`)+L([-.55,0,.55].map(t=>{const p=m(u-.06,y+t*15+2),q=m(u+.07,y+t*15-2);return`M${xy(p)}L${xy(q)}`}).join(''),'#fffaf0',1.5)}).join(''):'')}
 // «Тридцать семь лоскутов»: их на юбке ровно столько, у колокола по трём ярусам
 if(F.sail==2)return quilt(rowsQ(m,{0:[10,9,8,6,4],1:[10,9,8,6,4],2:[8,7],3:[7,5],4:[6,4]}[i],-7,big?H*.84:V-(i==4?4:6)),big?1:.72);
 // «Парус в соли»: полотнища, рифы с верёвочками и белая кромка соли
 const us=big?[-.66,-.24,.2,.62]:[-.5,0,.5],y=big?[V*.42,V*.8]:[V*.6];
 return L(us.map(u=>seam(u,-6,big?H*.86:V)).join(''),'#7d8b90',2.8,op(.42))+L(us.flatMap(u=>[seam(u-.02,-6,big?H*.86:V),seam(u+.02,-6,big?H*.86:V)]).join(''),'#6d7c82',1,`${op(.75)} stroke-dasharray="3 2.4"`)
  +y.map((h,r)=>L(ln(h),'#c9c4b2',5.6,op(.9))+L(ln(h+2.6),'#8d8876',.9,op(.8))+L(ln(h-2.6),'#8d8876',.9,op(.8))+arr(big?7-r:7,j=>{const u=(j+.5)/(big?7-r:7)*1.9-.95,[x,z]=m(u,h).map(r1),s=big?1:.7;const p=(a,b,c,d)=>`M${x} ${z}Q${r1(x+a*s)} ${r1(z+b*s)} ${r1(x+c*s)} ${r1(z+d*s)}`,q=p(-3,7,-1,13)+p(4,6,3,11);return L(q,'#8a6a3c',2.2*s)+L(q,'#e6cb92',1.1*s)+C(x,z,r1(1.9*s),'#8a6a3c')}).join('')).join('')
  +(big?quilt([[m(-.52,70),m(-.3,73),m(-.29,48),m(-.54,46),0,4],[m(.3,58),m(.5,61),m(.52,36),m(.31,34),3,3]],1):'')
  // соль: разводы от волн и кристаллы
  +(w=>P(`M${xy(w[0])}${flow(w)}L${xy(m(1.05,-8))}L${xy(m(-1.05,-8))}Z`,'#ffffff',op(.55))+L(`M${xy(w[0])}${flow(w)}`,'#ffffff',2.4)+L(`M${xy(w[0])}${flow(w)}`,'#9fb4bb',.8,`${op(.8)} transform="translate(0 1.800)"`))(arr(n*2+1,j=>m(j/n*1.05-1.05,(j%2?13:21)*(big?1:.6)+j%3*2)))
  +sparks(arr(n+3,j=>[...m((j+.5)/(n+3)*1.96-.98,(big?[8,27,14,36,20,30,10][j%7]:[6,14,9][j%3])).map(r1),(big?4.4:3)-j%3*.8]),'#ffffff')+dots(arr(n*3,j=>[...m((j+.5)/(n*3)*1.98-.99,(big?1:.5)*(6+j*11%38)).map(r1),j%2?1.1:.8]),'#ffffff')};
// Изнанка шлейфа и накидки: спереди её видно по бокам, там и собран весь остров
WKIT.sailb=(k,F)=>{const[x,y,w,h,c,r]=k=='trn'?[62,322,240,300,8,8]:[54,186,222,204,8,6];return quilt(rowsQ((u,v)=>[r1(x+(u+1)/2*w),r1(y+h-v)],arr(r,i=>c-i%2),0,h),.95)};

// ---------- подарки ----------
// Пуговица обтянута ниткой, как те, что вяжут на колечке: спицы, плетёная серёдка, обмётанный край
NECK.yelo=(()=>{const x=131,y=216,R=12.4;return L(`M${x+3} ${y+8}C${x+12} ${y+17} ${x+5} ${y+25} ${x+11} ${y+32}`,'#8a5206',2.6,op(.4))+L(`M${x+2} ${y+7}C${x+11} ${y+16} ${x+4} ${y+24} ${x+10} ${y+31}`,'#d98a12',2.4)+L(`M${x+2} ${y+7}C${x+11} ${y+16} ${x+4} ${y+24} ${x+10} ${y+31}`,'#ffe07a',1.1)
 +C(x+1.6,y+3.2,R+.6,COOL,op(.34))+C(x,y,R,U('iyel'))+C(x,y,R,'none','stroke="#a8640c" stroke-width="1"')+L(rays(x,y,8.6,11.8,34),'#b9730e',1,op(.75))+L(rays(x,y,8.8,11.6,34,.5),'#fff6c0',.9,op(.9))
 +C(x,y,8.4,'#f0a81f')+C(x,y,8.4,'none','stroke="#a8640c" stroke-width=".8"')+L(rays(x,y,0,8,12),'#ffe68c',1.5)+L(rays(x,y,0,8,12,.5),'#b9730e',.8,op(.7))
 +[5.9,4,2.2].map((q,i)=>C(x,y,q,'none',`stroke="${i%2?'#fff0a8':'#d98a12'}" stroke-width="1.500" stroke-dasharray="${r1(q*.38)} ${r1(q*.14)}"`)).join('')+C(x,y,1.5,'#fff6c8')+L(`M${x-9} ${y-5.6}Q${x-6.4} ${y-10} ${x-1.6} ${y-10.8}`,'#fffbe0',1.9,op(.95))})();
// Ракушка-свисток. На шнурке бусины: две коротких, одна длинная
NECK.whis=(()=>{const f=bz([[135,184],[137.6,204],[145,215],[151,218]],[[151,218],[157.4,215],[164.4,204],[166,182]]),w=walk(f,5.4),p=t=>f(t).map(r1),b=(t,l)=>{const[x,y]=p(t),[u,v]=p(t+.02),a=r1(Math.atan2(v-y,u-x)*180/Math.PI);return`<g transform="translate(${x} ${y}) rotate(${a})">${`<rect x="${-l}" y="-3.200" width="${2*l}" height="6.400" rx="3.200" fill="#0b4650" opacity=".3" transform="translate(.8 2)"/><rect x="${-l}" y="-3.200" width="${2*l}" height="6.400" rx="3.200" fill="#d9584a" stroke="#7d2434" stroke-width=".8"/>`+L(`M${r1(-l+2)} -1.400H${r1(l-2.4)}`,'#ffc4b0',1.3)}</g>`};
 const cone='M-9.400 -13C-4 -17.600 6 -17 9.600 -11.600C11 -7 7.600 -2 6.400 3C5 10 3.400 17 .4 23C-2.600 17 -4.600 10 -6.200 3.400C-7.600 -2 -11.600 -8 -9.400 -13Z';
 return L(lineD(w),COOL,4,'opacity=".28" transform="translate(1 2.200)"')+L(lineD(w),'#5a4632',2.8)+L(lineD(w),'#d9b98a',1.7,'stroke-dasharray="2.600 1.800"')+b(.16,3.6)+b(.28,3.6)+b(.72,7.4)
  +L('M151 217V223','#5a4632',2.4)+C(151,222,3.4,'none','stroke="#8a5a1a" stroke-width="2.600"')+C(151,222,3.4,'none','stroke="#ffd76a" stroke-width="1.400"')
  +`<g transform="translate(151 234) rotate(-13) scale(.84)">${P(cone,COOL,'opacity=".34" transform="translate(1.800 3)"')+P(cone,U('ishel'),'stroke="#8a5058" stroke-width="1"')
   +P('M9.600 -11.600C11 -7 7.600 -2 6.400 3C5 10 3.400 17 .4 23C2 14 3 4 3.600 -3C4 -8 6 -11 9.600 -11.600Z','#8a5058',op(.3))+L('M-9.800 -8.600Q0 -3.400 9.600 -8M-7.800 -1.800Q0 3 7.400 -.8M-6 4.800Q0 8.800 5.600 5.600M-4 11.200Q0 14 3.800 11.800M-2.200 16.800Q0 18.600 2.200 17.200','#a8646a',1.4)+L('M-9 -10.400Q0 -5.600 9.400 -9.800M-7.400 -3.600Q0 1 7 -2.600M-5.600 3.200Q0 7 5.200 4','#fffaf2',1.1,op(.9))
   // отверстие свистка
   +E(-.6,-12.4,4.8,2.5,'#5a2c38')+E(-.2,-11.7,3.6,1.5,'#9a5a62',op(.8))+L('M-7.600 -11C-5.600 -3 -3.600 6 -1.400 14','#ffffff',1.6,op(.75))}</g>`})();
// Носки без башмаков: полоски, жёлтая пятка с носком и штопка
BOOT.sock=SOCK;
SHOE.sock=P(SOCK,'#0f2e2c','transform="translate(0 2.200)"')+P(SOCK,U('isock'))+inside('isock',(()=>{const s=[['M118 563Q139 571 160 562','#fff3d6',6],['M118 576Q139 584 160 575','#e2624f',6.4],['M118 589Q136 597 160 589','#fff3d6',6],['M112 596Q126 604 141 619','#e2624f',6]];
  return s.map(([d,c,w])=>L(d,c,w)).join('')+s.map(([d])=>L(d,'#0f2e2c',1,`${op(.28)} transform="translate(0 3.200)"`)).join('')
   +P('M110 598Q121 603 127 618L108 620Z','#ffc845')+L('M113 598Q122 604 127 616','#a8640c',1.1,op(.7))+P('M143 588Q152 587 153 598L149 608Q142 600 143 588Z','#ffc845')+L('M143.400 589Q142.600 600 148.600 607','#a8640c',1.1,op(.7))
   // петельки вязки
   +L(arr(11,r=>arr(6,j=>`M${126+j*5} ${551+r*6}l1.700 1.800l1.700 -1.800`).join('')).join(''),'#0f2e2c',.8,op(.26))+P('M146 548C147.600 572 147.600 598 133 615C143 614 149.600 607 149.600 597C150 577 152.400 558 153.600 541Z','#0f2e2c',op(.3))})())
 +P('M124.400 541Q139 548.400 154.200 541L153.200 551.400Q139 558 125.200 551.400Z',U('iyel'))+L(arr(7,j=>`M${r1(128+j*3.8)} ${r1(544.4+Math.sin((j+.6)/7.2*Math.PI)*2.6)}l.2 8`).join(''),'#a8640c',1.2,op(.6))+L('M125 542.200Q139 549 153.600 542.200','#fffbe0',1.3,op(.9))
 +P('M134.400 566L142 565L143 572.600L135.200 573.600Z','#6fa8c9','stroke="#fffdf4" stroke-width="1" stroke-dasharray="2 1.500"')+L('M129 556C129.800 568 130.800 580 128.800 588.400C125 594.400 119.600 599 117.600 603',LIT,1.5,op(.7));
// Косынка из остатков паруса: серое полотно, лоскуты с роб, узел сбоку
HAT.sail=(()=>{const T1='M196 103C212 99 230 106 245 123C229 128 209 124 195 113Z',T2='M194 107C208 116 218 133 217 155C203 149 192 131 190 113Z',e=bz([[103,113],[114,99],[132,92.6],[150,92.6]],[[150,92.6],[169,92.6],[187,99],[198,112]]),w=walk(e,5),st='stroke="#5d6b72" stroke-width="1"';
 return SHADE+P(T2,COOL,'opacity=".28" transform="translate(1.600 3)"')+P(T1,U('isailD'),st)+P(T2,U('isail'),st)+L('M199 107C212 107 226 112 237 121M196 112C204 122 210 135 212 147','#7d8b90',1.3,op(.7))+L('M203 103.600C216 103.600 230 109 240 119M200 114C208 124 213 137 214 149','#fffdf4',1.3,`${op(.95)} stroke-dasharray="3 2.400"`)
  +P(KER,U('isail'))+inside('iker',quilt([[[112,54],[133,46],[139,68],[117,79],0,1],[[160,47],[183,56],[179,79],[158,70],1,3],[[92,84],[112,81],[117,103],[97,116],3,4],[[181,82],[204,84],[203,114],[181,101],2,2]],1)
   +L('M150 46C146 62 146 78 150 94','#7d8b90',2.4,op(.5))+L('M147.600 48C144 63 144 79 147.600 92M152.400 48C148.600 63 148.600 79 152.400 92','#5d6b72',.9,`${op(.8)} stroke-dasharray="3 2.400"`)
   +P('M184 52C206 74 206 96 199 114L182 101C190 86 192 66 184 52Z','#2c4350',op(.24))+P('M192 108C176 88 160 72 138 62C160 66 182 80 195 102ZM190 112C168 100 146 88 118 86C146 82 174 92 194 106Z','#2c4350',op(.2))+L('M190 104C176 86 162 74 144 66M188 109C168 98 148 90 124 89','#fffdf4',1.5,op(.7))+L('M106 96C104 78 116 58 140 52',LIT,2.6,op(.8)))
  +P(KER,'none','stroke="#5d6b72" stroke-width="1"')+L(lineD(w),'#8a6a3c',5)+L(lineD(w),'#e6cb92',3.4)+L(w.map(p=>`M${at(p,-1,-1.6)}L${at(p,1,1.6)}`).join(''),'#8a6a3c',1.1)
  +P('M190 101C195 96.600 203 98.600 204 105C204.600 112 199 117.600 192.600 115.600C186.600 113.600 185.600 105.600 190 101Z',U('isail'),st)+L('M192 103Q196 100.600 200 103.600M191 109Q195 112 200 110','#7d8b90',1.3)})();
// Главный цвет для красильни: косынку красить целиком, иначе победит лоскут
try{DYE.MAIN['h:sail']='*#c9ccc4';DYE.MAIN['s:sock']='#3f8a63'}catch{}
// Метки для судей Подиума, вид как в league.js: цвета, детали, стиль | тепло | парадность | смелость
try{Object.assign(LEAGUE_ART.TAG,{neckyelo:'gold,button,folk|0|0|2',neckwhis:'pink,red,shell,folk|0|0|1',shoesock:'green,red,wool,stripe,folk|2|0|2',hatsail:'silver,white,stripe,folk,street|1|0|2'})}catch{}
})()}catch(e){console.error(e)}

// ================= МИНИ-ИГРЫ =================
// Общая рамка: те же классы, что у «Читай шов». Проиграть нельзя, «Пропустить» есть всегда. Спокойный режим общий с ним же, поле S.sm.e
const frame=api=>{let G=null;
 const calm=()=>{try{return api.T.calm()}catch{return matchMedia('(prefers-reduced-motion:reduce)').matches}},sm=()=>{const o=api.S.sm;return o&&typeof o=='object'&&!Array.isArray(o)?o:null};
 const easy=v=>{if(v==null)return sm()?.e==1;const o=sm();if(o)o.e=v?1:0;else api.S.sm={w:'',l:0,e:v?1:0};api.save()};
 const X={calm,easy,get G(){return G},$:q=>G.el.querySelector(q),$$:q=>[...G.el.querySelectorAll(q)],
  buzz:p=>{if(api.S.snd)try{navigator.vibrate?.(p)}catch{}},
  // Отложенное дело: пропадает вместе с игрой и по stop()
  later:(t,f)=>{const g=G,id=setTimeout(()=>{g.tm.delete(id);if(G==g)f()},t);g.tm.add(id);return id},stop:()=>{for(const t of G.tm)clearTimeout(t);G.tm.clear()},
  say:(t,sr='')=>{api.put(X.$('.sm-say'),`${t}${sr?`<span class="im-sr">${sr}</span>`:''}`)},
  face:(w,m='calm')=>{try{return w&&api.CAST[w]?api.face(w,m,'face'):''}catch{return''}},
  open(o,cls,sub,body,g,done){if(G)X.stop();G={o,done,tm:new Set,fin:0,...g};
   api.plain(`<div class="sm im ${cls}"><div class="sm-hd"><small>${sub}</small><h2>${o.t}</h2><p class="sm-say" aria-live="polite"></p></div><div class="im-bd">${body}</div><div class="sm-ft"><div class="sm-bt"><button class="btn alt" data-sm="e" aria-pressed="${easy()}">Спокойный режим</button><button class="btn alt" data-sm="x">Пропустить</button><button class="btn" data-sm="ok" hidden>Дальше</button></div></div></div>`);
   const d=document.getElementById('dlg');d.classList.add('sm-on');G.el=d.querySelector('.im');G.el.classList.toggle('easy',easy());
   // Escape ничего не бросает, только переводит на кнопку
   G.el.addEventListener('keydown',e=>{if(e.key=='Escape'){e.stopPropagation();X.$(G.fin?'[data-sm=ok]':'[data-sm=x]').focus()}});
   G.el.addEventListener('click',e=>{const b=e.target.closest('[data-sm]');if(!b||!G)return;const k=b.dataset.sm;if(k=='ok')X.over();else if(k=='x')G.skip();else{easy(!easy());b.setAttribute('aria-pressed',easy());G.el.classList.toggle('easy',easy());api.beep(520);G.ease()}})},
  // Конец: остаётся одна кнопка
  end(t){G.fin=1;G.el.classList.add('fin');X.say(t);X.buzz([20,50,40]);X.$('[data-sm=e]').hidden=X.$('[data-sm=x]').hidden=true;const b=X.$('[data-sm=ok]');b.hidden=false;b.disabled=true;X.later(calm()?350:800,()=>{b.disabled=false;b.focus({preventScroll:true})})},
  over(){const g=G;X.stop();G=null;api.close();g.done?.()}};
 return X};
const rnd=n=>Math.random()*n|0;

// ---------- «Второй голос»: повторить мелодию по светящимся клавишам ----------
const NAME=['до','ре','ми','фа','соль','ля','си'],HZ=[261.63,293.66,329.63,349.23,392,440,493.88],KEYC=['#e4574b','#ee8a2e','#e0b21c','#3f9d5c','#2490a8','#4a6bd0','#9a55c0'];
// row: строки мелодии номерами клавиш 0..6. low: нижний голос под теми же нотами, null значит молчит. who: чьи лица у верхней и нижней строки. wait: слова на ошибку
const TUNES=[{t:'Второй голос',who:['taya','dina'],row:[[2,5,4,2],[3,2,1,2,0],[1,3,5,4,6,5]],low:[[5,null,0,null],[1,null,4,null,5],[1,null,3,null,4,5]],wait:'Не та. Дина держит свою ноту и ждёт.',all:'А теперь обе строки подряд.',end:'Два голоса, одна мелодия.'},
 {t:'Песня «Полыни»',who:['taya'],row:[[2,5,4,5,2],[1,3,2,1,2],[2,5,6,5,4,3,5]],wait:'Не та. Песня подождёт.',all:'А теперь всё вместе.',end:'Горька полынь, да дом не горек.'}];
const notes=api=>{const X=frame(api),{$,$$,say,later,easy,calm}=X;
 const tone=(k,lo,d=.5)=>api.beep(HZ[k]/(lo?2:1),lo?d*1.6:d,lo?'sine':'triangle'),row=()=>X.G.o.row[X.G.r],low=(r,i)=>X.G.o.low?.[r]?.[i]??null,PH=['Первая строка','Вторая строка','Третья строка','Четвёртая строка'];
 // ---------- листок с нотами: сверху наша строка, снизу нижний голос ----------
 // s состояние ноты: 0 спрятана, 1 показана, 2 сыграна
 const sheet=()=>{const g=X.G,all=g.all,rs=all?g.o.row.map((_,i)=>i):[g.r],N=rs.flatMap(r=>g.o.row[r].map((k,i)=>({k,l:low(r,i),r,i}))),st=all?31:50,W=Math.max(N.length*st+26,250),y0=g.o.low?0:18,two=!!g.o.low,H=two?150:112,x=j=>(W-N.length*st)/2+st*(j+.5),yy=k=>y0+64-k*8,R=all?10:14.5;let h='';
  h+=`<path d="${[0,1,2,3,4].map(i=>`M6 ${y0+16+i*12}H${W-6}`).join('')}" class="ln"/>`+(two?`<path d="${[0,1,2].map(i=>`M6 ${110+i*13}H${W-6}`).join('')}" class="ln"/>`:'');
  N.forEach(({k,l,r,i},j)=>{const done=all||i<g.i,open=done||g.sh==i||g.open>i||easy()||g.i==i&&g.miss,cur=all?g.sh==j:g.sh==i||g.ph=='turn'&&g.i==i,cx=x(j),cy=open?yy(k):y0+40;
   h+=`<g class="n${done?' dn':open?' op':''}${cur?' cu':''}">${open?`<path d="M${cx+R-1.5} ${cy}V${cy-(all?20:25)}" class="st"/>`:''}<circle cx="${cx}" cy="${cy}" r="${R}" ${open?`fill="${KEYC[k]}"`:''}/>${open?all?'':`<text x="${cx}" y="${cy+4.2}"${NAME[k].length>3?' style="font-size:10.5px"':''}>${NAME[k]}</text>`:`<text x="${cx}" y="${cy+5}" class="q">${i+1}</text>`}</g>`;
   if(l!=null)h+=`<g class="n lo${done&&(!all||j<=g.sh||g.fin)?' dn':''}"><circle cx="${cx}" cy="${135-l*3.6}" r="${all?8:10}"/></g>`});
  api.put($('.im-sh'),`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${h}</svg>`)};
 const dotsUI=()=>{const g=X.G;api.put($('.im-pr'),g.o.row.map((_,i)=>`<i class="${i<g.r||g.all?'on':i==g.r?'now':''}"></i>`).join(''));$('.im-pr').setAttribute('aria-label',g.all?'Сыграно целиком':`${PH[g.r]||'Строка '+(g.r+1)} из ${g.o.row.length}`)};
 const lit=(k,c,t)=>{const e=$$('.im-k')[k];if(!e)return;e.classList.remove('me','sh');void e.offsetWidth;e.classList.add(c);clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove(c),t)};
 const hint=()=>{const g=X.G;$$('.im-k').forEach((e,k)=>e.classList.toggle('hi',!g.fin&&g.ph=='turn'&&k==row()[g.i]&&(easy()||g.miss>1||g.idle)))};
 const idle=()=>{const g=X.G;clearTimeout(g.wt);g.tm.delete(g.wt);g.wt=later(7000,()=>{if(g.ph=='turn'){g.idle=1;hint()}})};
 // Показ строки: клавиши загораются по одной, их имена есть и на листке, поэтому звук не нужен
 const show=()=>{const g=X.G,a=row(),dt=easy()?860:620;X.stop();g.ph='show';g.sh=-1;g.open=0;g.idle=0;hint();sheet();dotsUI();say(g.r?'Следующая строка. Смотри на клавиши.':'Смотри, какие клавиши загорятся.','Ноты: '+a.map(k=>NAME[k]).join(', ')+'.');$('.im-ag').disabled=true;
  a.forEach((k,i)=>later(700+i*dt,()=>{g.sh=i;lit(k,'sh',dt*.72);tone(k,0,.45);sheet()}));later(760+a.length*dt,turn)};
 const turn=()=>{const g=X.G;g.ph='turn';g.sh=-1;$('.im-ag').disabled=false;say(`Теперь ты. ${g.i?'Продолжай с того же места.':`Нот: ${row().length}.`}`);sheet();hint();idle()};
 const press=k=>{const g=X.G;if(!g)return;tone(k);X.buzz(8);focus(k);if(g.fin||g.ph=='all'||g.ph=='gap'){lit(k,'me',240);return}
  if(g.ph=='show'){X.stop();g.open=0;turn()}
  if(k!=row()[g.i]){lit(k,'no',260);g.miss++;say(g.miss>1?`Вот она: ${NAME[row()[g.i]]}. Клавиша светится.`:g.o.wait||'Не та. Попробуй ещё.');sheet();hint();idle();return}
  lit(k,'me',300);const l=low(g.r,g.i);if(l!=null)tone(l,1,.6);g.i++;g.miss=0;g.idle=0;sheet();hint();idle();if(g.i<row().length){if(g.i==1)say('Так. Дальше.');return}
  X.stop();g.ph='gap';hint();api.put($('.im-pr'),$('.im-pr').innerHTML.replace('now','on'));say(['Строка сошлась.','И эта сошлась.','Вся мелодия на месте.'][Math.min(g.r,2)]);later(calm()?700:1000,()=>{if(g.r+1<g.o.row.length){g.r++;g.i=0;show()}else finale()})};
 // Обе строки целиком. Кнопка «Дальше» уже есть, ждать не обязательно
 const finale=q=>{const g=X.G,a=g.o.row.flat(),b=g.o.row.flatMap((r,j)=>r.map((_,i)=>low(j,i)));X.stop();g.all=1;g.sh=q?a.length:-1;g.ph='all';dotsUI();$('.im-ag').disabled=true;if(q)g.fin=1;sheet();X.end(q?g.o.end:g.o.all||g.o.end);hint();if(q){api.chord([392,523,659]);return}
  a.forEach((k,i)=>later(500+i*330,()=>{g.sh=i;lit(k,'sh',250);tone(k,0,.5);if(b[i]!=null)tone(b[i],1,.7);sheet()}));later(700+a.length*330,()=>{g.sh=a.length;sheet();say(g.o.end);api.chord([220,440,523,659])})};
 const focus=k=>$$('.im-k').forEach((e,i)=>e.tabIndex=i==k?0:-1);
 return{on:()=>!!X.G,TUNES,open:(k,done)=>{const o=typeof k=='object'&&k?{...TUNES[0],low:null,...k}:TUNES[k]||TUNES[0],rows=(Array.isArray(o.row)?o.row:[]).map(r=>(Array.isArray(r)?r:[]).filter(n=>Number.isInteger(n)&&n>=0&&n<7)).filter(r=>r.length);if(!rows.length){done?.();return}
  const f=(o.who||[]).map(w=>X.face(w,'calm'));
  X.open({...o,row:rows},'im-nt','Сыграй по нотам',`<div class="im-pp${o.low?'':' one'}">${f.length&&f.every(Boolean)?`<div class="im-fs" aria-hidden="true">${f.map(h=>`<span>${h}</span>`).join('')}</div>`:''}<div class="im-sh"></div></div>
<div class="im-rw"><div class="im-pr" role="img"></div><button class="btn alt im-ag">Показать ещё раз</button></div>
<div class="im-pn"><div class="im-ac" aria-hidden="true">${NAME.map(()=>'<i><b></b></i>').join('')}</div><div class="im-ks" role="group" aria-label="Клавиши пианино. Стрелки выбирают, пробел нажимает, цифры от 1 до 7 играют сразу">${NAME.map((n,i)=>`<button class="im-k" data-k="${i}" style="--k:${KEYC[i]}" tabindex="${i?-1:0}" aria-label="${n}"><em></em><span>${n}</span><small aria-hidden="true">${i+1}</small></button>`).join('')}${[0,1,3,4,5].map(i=>`<u style="--i:${i+1}" aria-hidden="true"></u>`).join('')}</div></div>`,
   {r:0,i:0,miss:0,sh:-1,open:0,ph:'show',idle:0,all:0,skip:()=>finale(1),ease:()=>{sheet();hint();if(X.G.ph=='turn')say(easy()?'Нужная клавиша светится. Нажимай, когда удобно.':'Теперь по памяти. Если забудешь, клавиша подскажет сама.')}},done);
  const ks=$('.im-ks');let pt=0;
  ks.addEventListener('pointerdown',e=>{const b=e.target.closest('.im-k');if(!b||e.button)return;e.preventDefault();pt=Date.now();b.focus({preventScroll:true});press(+b.dataset.k)});ks.addEventListener('pointerup',()=>pt=Date.now());
  // Клавиатура и экранный диктор приходят сюда без касания. Долго державший палец щелчком второй раз не нажмёт
  ks.addEventListener('click',e=>{const b=e.target.closest('.im-k');if(b&&(!e.detail||Date.now()-pt>900))press(+b.dataset.k)});ks.addEventListener('contextmenu',e=>e.preventDefault());
  X.G.el.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const n='1234567'.indexOf(e.key);if(n>=0&&e.key){e.preventDefault();if(!e.repeat){$$('.im-k')[n].focus({preventScroll:true});press(n)}return}
   const b=e.target.closest('.im-k'),d={ArrowLeft:-1,ArrowRight:1}[e.key];if(!b)return;if([' ','Enter'].includes(e.key)&&e.repeat){e.preventDefault();return}const i=+b.dataset.k,j=d?Math.max(0,Math.min(6,i+d)):e.key=='Home'?0:e.key=='End'?6:null;if(j==null)return;e.preventDefault();focus(j);$$('.im-k')[j].focus({preventScroll:true})});
  $('.im-ag').addEventListener('click',()=>{if(X.G.ph!='turn')return;show();$$('.im-k')[0].focus({preventScroll:true})});
  $$('.im-k')[0].focus({preventScroll:true});show()}}};

// ---------- «Один чужой стежок»: три письма, у одной петли узелок с другой стороны ----------
// l: письма (n чьё, x что вышито, c нитка), bad номер письма с чужой петлёй. Уголки загнуты: под ними то, о чём герои догадаются сами
const ODDS=[{t:'Один чужой стежок',bad:0,l:[{n:'Письмо Дине',x:'Поцелуй от меня Мику',c:'#b23a48'},{n:'Письмо Матвею',x:'Голубчик, береги себя',c:'#2c7a62'},{n:'Письмо Какусе',x:'Живи спокойно, я тебя отпустила',c:'#3b5fa8'}],end:'Вот она. Узелок с другой стороны.'}];
const LOOP='M4 29C13 31 27 26 30 15C31.500 8 26 3.500 20.500 4.500C14 5.700 11.500 12.500 16 20C20 26.500 29 29 38 19',N=12,FOLD=2;
const odd=api=>{const X=frame(api),{$,$$,say,later,easy}=X;
 // Петля одной ниткой: тень, нить, блик и узелок. m зеркальная
 const loop=(m,c,a=0,z=1)=>`<svg viewBox="0 0 44 36" aria-hidden="true"><g transform="translate(22 18) rotate(${a}) scale(${m?-z:z} ${z}) translate(-22 -18)" fill="none" stroke-linecap="round"><path d="${LOOP}" stroke="#2a2433" stroke-width="5" opacity=".28" transform="translate(${m?-1:1} 1.800)"/><path class="th" d="${LOOP}" stroke="${c}" stroke-width="4.400"/><path d="${LOOP}" stroke="#fff" stroke-width="1.200" stroke-dasharray="2 3.400" opacity=".6"/><circle class="kn" cx="38" cy="18.500" r="4.200" fill="${c}"/><circle cx="37" cy="17.200" r="1.300" fill="#fff" stroke="none" opacity=".75"/></g></svg>`;
 const cells=()=>$$('.im-c'),low=s=>s[0].toLowerCase()+s.slice(1);
 const lens=(b,big)=>{const e=$('.im-lp'),h=$('.im-bd').getBoundingClientRect(),r=b.getBoundingClientRect(),s=e.offsetWidth,x=r.left+r.width/2-h.left,y=r.top+r.height/2-h.top;api.put(e.firstElementChild,b.innerHTML);e.style.left=Math.max(s/2,Math.min(h.width-s/2,x))+'px';e.style.top=(big?Math.max(s/2,Math.min(h.height-s/2,y)):y-s*.86<s*.3-20?y+s*.86:y-s*.86)+'px';e.classList.add('on');e.classList.toggle('big',!!big);clearTimeout(X.G.lt);X.G.tm.delete(X.G.lt);if(!big)X.G.lt=later(1500,()=>e.classList.remove('on'))};
 // Подсказки: сначала гаснут письма, где всё ровно, потом светится сама петля
 const help=n=>{const g=X.G;if(g.fin||g.hp>=n)return;g.hp=n;$$('.im-l').forEach((e,i)=>e.classList.toggle('dim',i!=g.o.bad));if(n<2)say(`Остаётся ${low(g.o.l[g.o.bad].n)}. Узелок ищи слева.`);else{g.bad.classList.add('hi');say('Одна петля светится. Посмотри на неё поближе.')}};
 const wait=()=>{const g=X.G;clearTimeout(g.wt);g.tm.delete(g.wt);const k=easy()?.4:1;g.wt=later((g.hp?16e3:22e3)*k,()=>{help(g.hp+1);if(g.hp<2)wait()})};
 const OK=['Тут узелок справа. Своя.','Своя. Просто нитка легла криво.','Ровная петля. Ищем дальше.','И эта тянется к себе.'];
 const win=(b,q)=>{const g=X.G;X.stop();$$('.im-l').forEach((e,i)=>e.classList.toggle('dim',i!=g.o.bad));b.classList.remove('hi');b.classList.add('win');b.closest('.im-l').classList.add('got');lens(b,1);X.end(g.o.end);cells().forEach(c=>c.tabIndex=-1);api.chord(q?[392,523,659]:[392,494,587,784,988])};
 const tap=b=>{const g=X.G;if(g.fin)return;if(b.classList.contains('im-fd')){api.beep(300,.09);say('Уголок загнут. Сначала то, что на виду.');return}
  focus(b);if(b==g.bad){win(b);return}const nw=!b.classList.contains('ck');b.classList.add('ck');lens(b);api.beep(330+g.n%5*20,.08,'triangle');X.buzz(8);say(OK[g.n++%OK.length]);if(nw)g.k++;if(g.k>=12)help(2);else if(g.k>=6)help(1);wait()};
 const focus=b=>cells().forEach(c=>c.tabIndex=c==b?0:-1);
 return{on:()=>!!X.G,ODDS,open:(k,done)=>{const q=typeof k=='object'&&k?k:ODDS[k]||ODDS[0],o={...ODDS[0],...q,l:(Array.isArray(q.l)&&q.l.length?q.l:ODDS[0].l).slice(0,3)};o.bad=Number.isInteger(o.bad)&&o.l[o.bad]?o.bad:0;const at=1+rnd(N-FOLD-1);
  X.open(o,'im-od','Найди стежок',`<div class="im-ex"><span>${loop(0,'#7a6bb0')}</span><p>Так тянут к себе: узелок справа. Одну петлю тянули от себя.</p></div><div class="im-ls">${o.l.map((l,i)=>`<section class="im-l" style="--c:${l.c}" aria-label="${api.esc?.(l.n)||l.n}"><small>${l.n}</small><p>${l.x}</p><div class="im-g">${Array.from({length:N},(_,j)=>{if(j>=N-FOLD)return'<i></i>';const m=i==o.bad&&j==at;return`<button class="im-c" data-c="${i}.${j}" tabindex="-1" aria-label="${l.n}, петля ${j+1}. Узелок ${m?'слева':'справа'}">${loop(m,l.c,rnd(17)-8,.94+rnd(12)/100)}</button>`}).join('')}<button class="im-fd" tabindex="-1" aria-label="${l.n}, загнутый уголок"></button></div></section>`).join('')}</div><div class="im-lp" aria-hidden="true"><div></div></div>`,
   {n:0,k:0,hp:0,skip:()=>win(X.G.bad,1),ease:()=>{say(easy()?'Спешить некуда. Подсказка придёт скорее.':'Ищем сами. Подсказка придёт, если долго не находится.');wait()}},done);
  const g=X.G;g.bad=$(`[data-c="${o.bad}.${at}"]`);
  $('.im-ls').addEventListener('click',e=>{const b=e.target.closest('button');if(b)tap(b)});
  $('.im-ls').addEventListener('keydown',e=>{const b=e.target.closest('.im-c'),A=cells(),i=A.indexOf(b);if(i<0||g.fin)return;let j=null;if(e.key=='ArrowRight')j=i+1;else if(e.key=='ArrowLeft')j=i-1;else if(e.key=='Home')j=0;else if(e.key=='End')j=A.length-1;
   // Вверх и вниз: ближайшая петля соседнего ряда, письма могут стоять и столбиком, и рядом
   else if(e.key=='ArrowDown'||e.key=='ArrowUp'){const d=e.key=='ArrowDown'?1:-1,r=b.getBoundingClientRect();let v=1e9;A.forEach((c,n)=>{const q=c.getBoundingClientRect(),y=(q.top-r.top)*d;if(y>8){const w=y*3+Math.abs(q.left-r.left);if(w<v){v=w;j=n}}})}
   if(j==null&&!/^Arrow/.test(e.key))return;e.preventDefault();const t=A[j];if(t){focus(t);t.focus({preventScroll:true})}});
  say('Узелок у каждой петли справа. Найди ту, где он слева.');focus(cells()[0]);cells()[0].focus({preventScroll:true});wait()}}};
// Сцена с подарком уже пройдена, а рисунка тогда ещё не было: дарим при загрузке. Ничего не отнимает и второй раз не даёт
const GIFTS=['neckyelo','neckwhis','shoesock','hatsail'];
const late=(S,CH,SIDE)=>{const g=x=>{if(GIFTS.includes(x.own)&&!S.own.includes(x.own)&&Object.keys(WEAR).some(k=>WEAR[k].some(w=>k+w[0]==x.own)))S.own.push(x.own)};
 CH.forEach((C,c)=>{if(c<=S.cap)C.sc.forEach((x,i)=>{if(x.own&&(c<S.cap||i<S.sc))g(x)})});for(const x of SIDE)if(x.own&&S.side[x.id]==1)g(x);
 return S};
return{DEFS,late,notes,odd}})();
