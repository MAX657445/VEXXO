// Проверка сложности «Подиума» перебором, без браузера. Лига: node dev/league-model.js 100 duel, сюжетные конкурсы: node dev/league-model.js 60 shows
const fs=require('fs'),path=require('path'),vm=require('vm'),R=path.join(__dirname,'..');global.document={getElementById:()=>null,querySelector:()=>null};
const opt=f=>fs.existsSync(path.join(R,f))?fs.readFileSync(path.join(R,f),'utf8'):'';let s='';for(const f of ['art-items.js','art-look.js','art-people.js','art-people2.js','art-wear.js','wear-more.js'])s+=opt(f)+'\n';
const art=opt('league-art.js'),txt=opt('league-text.js');
vm.runInThisContext(s+art+'\n'+txt+'\n'+opt('league.js').split('/*UI*/')[0]+';globalThis.G={WEAR,ART:typeof LEAGUE_ART=="object"?LEAGUE_ART:{},X:LEAGUE_TEXT,LEAGUE_CORE,LEAGUE_PLAY}');
const {WEAR,ART,X,LEAGUE_CORE,LEAGUE_PLAY}=G,C=LEAGUE_CORE(WEAR,ART),P=LEAGUE_PLAY(C,X,WEAR),day=Math.floor(Date.UTC(2027,1,1)/864e5),rnd=Math.random,any=a=>a[rnd()*a.length|0],N=+process.argv[2]||60;
// гардероб из n покупных вещей плюс то, что есть у всех, и вещи из подготовки
const bag=(n,kit=[])=>{const o={},all=C.SL.flatMap(k=>WEAR[k].filter(w=>w[2]).map(w=>[k,w])).filter(([,w])=>n>40||w[2]<300&&!w[5]);for(const k of C.SL)o[k]=WEAR[k].filter(w=>!w[2]&&w[0]!='none').map(w=>w[0]);for(const[k,w]of P.mix(all,rnd).slice(0,n))o[k].push(w[0]);for(const[k,x]of kit)o[k].push(x);return o};
const LIGHT=['warm','cold','dark'],POSE=['calm','turn','grand'],noisy=(a,p)=>a.filter(()=>rnd()<p);
// Живой игрок: надевает что-то в тему, потом по очереди пробует вещи на каждом месте и смотрит на полоски. Вкусы судей знает не все, загадки понимает не всегда, вес полосок чувствует на глаз
const human=(K,L,noise,see)=>(pool,q)=>{const j=q.j.map(j=>({love:noisy(j.love,K),hate:noisy(j.hate,K)})),c=noisy(q.c,see),e=()=>.75+rnd()*.5,W=[e(),e(),e(),e(),e()],q2={...q,j,c};
 const val=w=>{const p=C.score(w,q2);return W[0]*p.th+W[1]*p.co+W[2]*p.wh+W[3]*(p.j[0]+p.j[1]+p.j[2])+W[4]*(p.bo+p.fr)+p.cs*1.1+p.x+(rnd()-.5)*noise};let w={};for(const k of C.SL){const a=pool[k].filter(x=>C.tag(k,x).th==q.th);w[k]=any(a.length?a:pool[k])}let b=val(w);
 for(const k of['dress','hat','shoe','neck','hair'])for(const x of P.mix(pool[k],rnd).sort((x,y)=>(C.tag(k,y).th==q.th)-(C.tag(k,x).th==q.th)).slice(0,L)){const y={...w,[k]:x},v=val(y);if(v>b){b=v;w=y}}return w};
const DUMB={rnd:(pool,q)=>Object.fromEntries(C.SL.map(k=>[k,any(pool[k])])),rich:pool=>Object.fromEntries(C.SL.map(k=>[k,[...pool[k]].sort((a,b)=>C.cost(k,b)-C.cost(k,a))[0]])),theme:(pool,q)=>Object.fromEntries(C.SL.map(k=>{const a=pool[k].filter(x=>C.tag(k,x).th==q.th);return[k,any(a.length?a:pool[k])]}))};
// n вещей, выбор наряда, как часто верный приём, что дают ответы сопернице за выход: себе и ей
const PL=[['случайный, 30 вещей',30,DUMB.rnd,.33,[1,.5]],['только дорогое, 60',60,DUMB.rich,.33,[1,.5]],['только тема, 30',30,DUMB.theme,.33,[1,.5]],['новичок, прокат',0,human(.15,5,6,.8),.6,[1,.7]],['внимательный, 15',15,human(.4,6,5,.9),.75,[1.2,.9]],['внимательный, 30',30,human(.7,8,4,.95),.85,[1.2,1.4]],['внимательный, 60',60,human(.9,10,4,.97),.9,[1.2,1.6]]];
const play=(pl,own,rk,kind,at=-1,H={h:[]},kit=[])=>{const[,,wear,sure,rep]=pl,m=P.make({k:kind,i:at,n:rnd()*1e6|0,rk,d:day}),done=[];let me=0,he=0;
 for(let i=0;i<m.ro;i++){const pool={};for(const k of C.SL){pool[k]=[...new Set([...(kind=='rent'?kit.filter(x=>x[0]==k).map(x=>x[1]):own[k]),...m.rack[k],...(/hat|neck/.test(k)?['none']:[])])].filter(x=>!P.used(done,k,x));if(!pool[k].length)pool[k]=[WEAR[k][0][0]]}if(m.fix)pool[m.fix[0]]=[m.fix[1]];
  const old=/rent|client/.test(kind)?[]:H.h.slice(0,3),q=P.ctx(m,i,{h:old}),w=wear(pool,kind=='secret'&&rnd()<.15&&!(at>=0&&i)?{...q,th:any(['sea','fire','snow','forest'])}:q),p=C.score(w,q),A=m.short?[LIGHT,['safe','risk']]:[['first','last'],LIGHT,POSE,['safe','risk']],f=P.foe(m,i);
  const mv=A.map(a=>rnd()<sure?[...a].sort((x,y)=>C.moves(w,p,[y])[0].v-C.moves(w,p,[x])[0].v)[0]:any(a)),c1=C.look(w).by.dress.c,c2=C.look(f.w).by.dress.c,same=m.fix||kind=='client'||!c1.length||!c1.every(c=>c2.includes(c))?0:-2;
  me+=Math.max(5,Math.round(p.all+C.moves(w,p,mv).reduce((a,x)=>a+x.v,0)+rep[0]+same));he+=Math.max(5,Math.round(f.s-rep[1]));done.push(w)}
 if(kind!='client')H.h=[...done].reverse().concat(H.h).slice(0,3);return{win:me>=he,mg:(me-he)/he,d:(me-he)/m.ro,m}};
const rate=(pl,rk,kind,n=N)=>{let y=0,own;const H={h:[]};for(let z=0;z<n;z++){if(z%10==0)own=bag(pl[1]);y+=play(pl,own,rk,kind,-1,H).win}return 100*y/n};
const kitTo=i=>X.SHOWS.slice(0,i+1).flatMap(z=>z.prep.filter(q=>q.x&&C.row(...q.x)).map(q=>q.x)),rkOf=i=>Math.min(7,i*8/Math.max(24,X.SHOWS.length)|0),show=(pl,i,kit,n=N)=>{let y=0,d=0;const s=X.SHOWS[i];for(let z=0;z<n;z++){const r=play(pl,bag(pl[1],kit?kitTo(i):[]),rkOf(i),s.kind,i,{h:[]},kit?s.prep.filter(q=>q.x).map(q=>q.x):[]);y+=r.win;d+=r.d}return[100*y/n,d/n]};
const p4=x=>String(Math.round(x)).padStart(5);
const main=()=>{const k=process.argv[3]||'duel',only=process.argv[4];console.log(`вещей с метками: ${C.SL.map(k=>WEAR[k].length)}, состязаний на клетку: ${N}`);
 if(k=='shows'){console.log('конкурс'.padEnd(34)+'новичок, с набором, 15 вещей и набор, 30 и набор, случайный');X.SHOWS.forEach((s,i)=>console.log(`${i+1}. ${s.n} (${s.kind})`.padEnd(36)+[[3,0],[3,1],[4,1],[5,1],[0,1]].map(([p,q])=>p4(show(PL[p],i,q)[0])).join('  ')));return}
 for(const kind of k.split(',')){console.log('\n'+kind+'\nступень'.padEnd(22)+[1,2,3,4,5,6,7,8,9,10].map(x=>String(x).padStart(5)).join(''));for(const pl of PL)if(!only||pl[0].includes(only))console.log(pl[0].padEnd(21)+[0,1,2,3,4,5,6,7,8,9].map(rk=>p4(rate(pl,rk,kind))).join(''))}};
if(require.main===module)main();
module.exports={play,rate,show,PL,bag,human,rkOf,kitTo,C,P,X,WEAR,ART,day};
