// Проверка копилки (purse.js) без браузера: тексты, рисунки, починка полей сохранения, размер, цены.
// Запуск: node atelier/dev/check-purse.js
const fs=require('fs'),vm=require('vm'),path=require('path'),C=path.join(__dirname,'..')+path.sep;
const el={innerHTML:'',insertAdjacentHTML(){}};const ctx={console,setTimeout,Date,Math,document:{addEventListener(){},querySelector:()=>null,createElement:()=>({dataset:{}})},MutationObserver:class{observe(){}}};
vm.createContext(ctx);const src=f=>fs.readFileSync(C+f,'utf8');
vm.runInContext(src('art-purse.js')+'\n'+src('purse.js').replace('return api=>{','globalThis.TX={Z,GK,GP,GW_,GE,GT,M,MQ,SQ,SS,SX,SA,SB,SC,HT,KT,TT_,TH,CT,PK,PA,PP,PG,RANK};return api=>{').replace("return{id:'purse'","globalThis.IN={proj,dream,shopNow,goods,gifts,treats,told,party,P,HT,KT,price,paid,setDye,put2,dye,key,combo,goal};return{id:'purse'")+`
;globalThis.X={PURSE,PURSEART,DYE}`,ctx);
const {PURSE,PURSEART,DYE}=ctx.X;let S={coins:1000,lvl:30,tut:99,room:[],wear:{}};
const seed=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const api={get S(){return S},lvl:30,T:{D:()=>20815,seed,hash:t=>{let h=7;for(const c of t)h=Math.imul(h,31)+c.charCodeAt()>>>0;return h},mix:(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},SLOTK:['dress','hair','hat','neck','shoe'],busy:()=>false},CAST:new Proxy({},{get:(t,k)=>({n:String(k)})}),toast(){},beep(){},save(){},coins:n=>''+n,WEAR:{}};
const P=PURSE(api),norm=P.norm;
const J=x=>JSON.stringify(x);let bad=0;const T=(c,...a)=>{if(!c){bad++;if(bad<10)console.log('ПЛОХО',...a)}};
const junk=[null,undefined,NaN,Infinity,-1,1e99,1.5,'', 'x','<b>','ffffffffffff','zzzzzzzzzzzz',[],[[]],[null],{},{a:1},true,'0'.repeat(9999),'я',[1e9,-5,'q'],-7,47,999,[[1000,2],[1001,1],[5,9]],'p','m3','f12','f9999999',2**60,'__proto__',['0','1']];
const full={v:1,a:1,u:'0123456789abcde',k:'abcdefghijklmno'+'110000',d:'fffffff3ff0',o:[[1003,1],[30,2],[40,0]],g:[3,1,0],z:'f3',m:[9,7600],c:'Ab13k',s:'abcdefghijklmno110000',h:'zz'.repeat(15),p:'235123214313211',t:2**32-1,y:'2dn',l:[2974,'0923',3],q:[1,3,14],w:5,f:2973,b:'0189014001'+'1234256105'};
const r=seed(5);let mx=0;const R=JSON.stringify(norm(full));T(J(norm(JSON.parse(R)))==R,'норма не устойчива',R,J(norm(JSON.parse(R))));
for(let i=0;i<60000;i++){const x=JSON.parse(J(full));for(let k=0;k<1+r()*4;k++){const key=Object.keys(full)[r()*Object.keys(full).length|0];x[key]=r()<.3?undefined:Array.isArray(x[key])&&r()<.6?Object.assign([...x[key]],{[r()*4|0]:junk[r()*junk.length|0]}):typeof x[key]=='string'&&r()<.5?[...x[key]].map(c=>r()<.1?'<z9A"'[r()*5|0]:c).join(''):junk[r()*junk.length|0]}
 try{const a=norm(x),j=J(a);T(j==J(norm(JSON.parse(j))),'не устойчива',J(x),j);T(!/[<>'`]/.test(j),'знаки',j);mx=Math.max(mx,j.length);S.pz=x;S.coins=1e6;P.hint();P.late();P.dye(S.wear);T(S.pz.o.every(o=>o&&o.length==2),'o',J(S.pz.o))}catch(e){T(0,e.stack.split('\n').slice(0,2),J(x))}}
for(const x of junk){try{norm(x);S.pz=x;P.hint()}catch(e){T(0,'junk',e.message)}}
// самое полное поле
const w9='zzz';const big={d:'f'.repeat(11),g:[1e6,1e6,1e6],o:[0,1,2].map(i=>[1000+3*9998+i,2]),z:'f30996',m:[9999,19999],c:'',s:'',h:'zz'.repeat(15),p:'777777777777777',t:2**32-1,y:'wvu',l:[2974,'zvzuztzszrzq',1023],q:[20815,7,99999],w:99999,f:2974,b:'01j9014001'.repeat(12),v:1};
const K='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';for(let i=0;i<60;i++)big.c+='q'+K[i]+'x'+'sg';big.a=47;big.u='s'.repeat(15);big.k='abcdefghijklmnosgsgsg';big.z='q29997';for(let i=0;i<6;i++)big.s+='abcdefghijklmn'+K[i]+'sgsgsg';
const n=norm(big);console.log('полное поле',J(n).length+7,'знаков; краски',n.c.length/5,'сочетаний',n.s.length/21,'открыток',n.b.length/10,'дом',n.h,n.p);T(J(n).length+7<=900,'поле больше 900');
// тексты и рисунки
const X=ctx.TX,A=PURSEART,walk=(x,w)=>{if(typeof x=='string'){T(!/[<>"'`]/.test(x),'знак в тексте',w,x);T(!/\s\s|\s[,.!?]/.test(x),'пробелы',w,x)}else if(x&&typeof x=='object')for(const k in x)walk(x[k],w+'.'+k)};walk(X,'');
const pic=(s,w)=>T(typeof s=='string'&&s.length>60&&!/undefined|NaN/.test(s),'рисунок',w);
T(X.Z.length>=40&&X.Z.length<=44,'затей',X.Z.length);X.Z.forEach(z=>{pic(A.fund(z[0]),z[0]);T(z[5].length>=2&&z[6]&&z[7],'затея',z[3])});T(new Set(X.Z.map(z=>z[3])).size==X.Z.length,'имена затей');X.GK.forEach(k=>pic(A.fund(k[0]),k[0]));
T(X.HT.length==Object.keys(A.HOME).length,'мест в доме',X.HT.length,Object.keys(A.HOME).length);let items=0;X.HT.forEach((q,i)=>{items+=q[2].length;T(q[2].length<=10,'не больше 10 вещей на место',q[0]);q[2].forEach((x,k)=>{const h=A.home(q[0],k);pic(h,q[0]+k);T(!k||x[1]>0,'цена',x[0])})});
X.KT.forEach(k=>{pic(A.kn(k[0]),k[0]);T(k[2]>0,'цена',k[1])});X.TT_.forEach(k=>pic(A.kn(k[0]),k[0]));X.CT.forEach(k=>pic(A.kn(k[0]),k[0]));X.PA.forEach((_,i)=>pic(A.act(i),'act'+i));X.M.forEach((m,i)=>{pic(A.dream(i),'dream'+i);T(m[1]>=2e4,'мечта дешевле 20 000',m[0])});
// ---------- правила, которые легко сломать правкой текста или списка ----------
const I=ctx.IN,day=n=>api.T.D=()=>n;S={coins:1e7,lvl:60,tut:99,cap:9,room:[],wear:{dress:'tide',hair:'curls',hat:'gull',neck:'none',shoe:'wave'},mk:{}};I.P();
// затеи из частей: внутри размера просьба не повторяется 50 затей, подпись не повторяет слова Таи, на экране три разные просьбы
for(let s=0;s<3;s++){const at={},nm={};for(let j=0;j<400;j++){const p=I.proj(1000+3*j+s);T(!(at[p.q]>j-50),'просьба повторилась рано',s,j,p.q);at[p.q]=j;T(!(nm[p.n]>j-112),'имя повторилось рано',p.n);nm[p.n]=j;T(!p.t.includes(p.l[1][1]),'подпись как у Таи',p.n);T(!X.Z.some(z=>p.n.startsWith(z[3])&&z[3]!='Книжный домик'),'имя как у написанной',p.n)}}
let two=0,all=0;for(let a=0;a<40;a++)for(let b=Math.max(0,a-2);b<a+3;b++)for(let c=Math.max(0,a-2);c<a+3;c++){all++;if(new Set([0,1,2].map((s,k)=>I.proj(1000+3*[a,b,c][k]+s).q)).size<3)two++}T(two/all<.03,'одинаковые просьбы на экране',two/all);
S.cap=4;for(let s=0;s<3;s++)for(let j=0;j<120;j++)T(!['agata','vera','mika'].includes(I.proj(1000+3*j+s).w),'герой до конца истории');S.cap=9;
// мечта: на каждую четверть сценка
T(X.MQ.length==X.M.length&&X.MQ.every(q=>q.length==3&&q.every(l=>l.length>1)),'сценки четвертей');X.SS.forEach(q=>T(q.length==3,'стройка корабля'));for(let i=8;i<40;i++)T(!/{|}/.test(JSON.stringify([I.dream(i).q,I.dream(i).l,I.dream(i).st])),'имя корабля',i);
// гостинцы: еду не называют вещью и наоборот, сосед не повторяется два раза подряд; угощения: 36 разных пар
const was={};let rep=0,tot=0;for(let d=20815;d<21180;d++){day(d);for(const g of I.gifts()){const o=X.TH[g.w].find(x=>x[1]==g.say&&typeof x!='string');T(!o||o[0]==g.t[3],'гостинец',g.w,g.t[1],g.say);tot++;if(was[g.w]==g.say)rep++;was[g.w]=g.say}}
T(rep/tot<.05,'сосед повторяется подряд',rep/tot);
{const s=new Set;for(let w=0;w<36;w++){const t=I.treats(2970+w);T(t[0]!=t[1],'угощение дважды');s.add([...t].sort()+'')}T(s.size>=33,'пар угощений',s.size)}
// лавка не пустеет: год покупаем всё, что привезли
{S.pz=null;let min=6;for(let w=0;w<60;w++){day(20815+7*w);const q=I.shopNow();T(q.s.length==6&&new Set(q.s).size==6,'полка',q.s);const g=q.s.map(I.goods);min=Math.min(min,g.filter(x=>!x.on).length);T(g.every(x=>x.p>=90&&x.n&&x.pic),'товар',J(q.s));const p=I.P();for(const c of q.s){const i=parseInt(c[1],36);if(/[A-O]/.test(c)){const h=c.charCodeAt()-65;p.u=p.u.slice(0,h)+c[1]+p.u.slice(h+1)}else if(c[0]=='z')p.t+=2**i;else{const h=parseInt(c[0],36),v=parseInt(p.h.slice(2*h,2*h+2),36)|1<<i;p.h=p.h.slice(0,2*h)+v.toString(36).padStart(2,'0')+p.h.slice(2*h+2);p.p=p.p.slice(0,h)+c[1]+p.p.slice(h+1)}}T(J(norm(JSON.parse(J(p))))==J(p),'лавка портит поле')}T(min>=5,'в лавке пусто',min)}
day(20815);
// сочетание не стирает оплаченную краску вещи и второй раз за неё не платят
{api.WEAR={dress:[['work'],['tide']],hair:[['curls']],hat:[['none'],['gull']],neck:[['none']],shoe:[['plain'],['wave']]};api.own=()=>true;api.done=api.chord=()=>{};S.pz=null;const p=I.P();I.setDye('dress','tide','30');p.s=I.combo();I.setDye('dress','tide','m0');I.put2(0);T(I.dye(S.wear).startsWith('30'),'сочетание не надето',I.dye(S.wear));T(p.c.endsWith('m0'),'краска стёрта',p.c);T(I.price('dress','tide','m0')==0&&I.price('dress','tide','30')==0,'повторная плата');T(I.price('dress','tide','50')==120,'цена')}
console.log('затей',X.Z.length,'вещей для дома',items,'диковинок',X.KT.length,'номеров',X.PA.length,'красок',DYE.COL.length,'узоров',DYE.PAT.length);
console.log(bad?'Ошибок: '+bad:'Копилка в порядке');process.exit(bad?1:0);
