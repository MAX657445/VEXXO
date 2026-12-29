// Проверка перед выпуском: каждое старое сохранение из dev/saves открывается, и прогресс остаётся на месте.
// Нужен playwright. Запуск: node atelier/dev/check.js
const fs=require('fs'),path=require('path'),vm=require('vm'),{chromium}=require('playwright');
const R=path.join(__dirname,'..'),KEY='atelier-lighthouse-1';let bad=0;const no=(...a)=>{bad++;console.log('ОШИБКА',...a)};
// тексты: у каждого ответа есть кто, реплика и настроение; id сцен не повторяются и не пропадают
// файлы берём в том порядке, в каком их грузит страница
const c=vm.createContext({console}),page=fs.readFileSync(path.join(R,'index.html'),'utf8'),src=[...page.matchAll(/src="([\w-]+\.js)/g)].map(m=>m[1]).filter(f=>fs.existsSync(path.join(R,f)));
for(const f of src.filter(f=>/^(plot\d+|part\d+|side|extras|art-[\w-]+)\.js$/.test(f)))vm.runInContext(fs.readFileSync(path.join(R,f),'utf8'),c);
for(const f of fs.readdirSync(R))if(/^(plot|part)\d+\.js$/.test(f)&&!src.includes(f))no('файл глав не подключён в index.html',f);
const get=(x,d)=>vm.runInContext(`typeof ${x}=='undefined'?null:${x}`,c)??d,ITEMS=get('ITEMS'),CAST={mika:1,nora:1,...get('WHO',{}),...get('WHO2',{}),...get('WHO3',{}),...get('WHO4',{})};
const PART=[...Array(9).keys()].flatMap(i=>get('PART'+(i+2),[])),CH=[get('PLOT1'),get('PLOT2'),get('PLOT3'),...PART],LATE=[...get('LATE',[]),...get('LATE2',[]),...get('LATE3',[])],mood=['calm','happy','worried','surprised','sad','scared','suspect','angry','shy','thrill'];
const line=(l,w)=>{if(!l?.[0]||!l[1]||!mood.includes(l[2]))no('реплика',w,l);else if(!CAST[l[0]])no('незнакомый герой',w,l[0])};
// ключи выбора: один ключ либо копит числа, либо хранит слово
const keys={},walk=(q,w)=>{for(const o of q){line(o.slice(3,6),w);(keys[o[1]]??=new Set).add(typeof o[2]=='string'?'слово':'число');const n=o[6];if(n){(Array.isArray(n)?n:n.l||[]).forEach(l=>line(l,w));if(n.q)walk(n.q,w)}}},val=x=>typeof x=='function'?x({}):x;
const SIDE=[...get('SIDE',[]),...get('SIDE2',[]),...get('SIDE3',[])];
for(const x of SIDE){val(x.l).forEach(l=>line(l,x.id));walk(val(x.q),x.id);if(!CAST[x.w])no('герой отступления',x.id,x.w);if(x.need&&!SIDE.some(y=>y.id==x.need))no('need',x.id,x.need)}
const ids=SIDE.map(x=>x.id);if(new Set(ids).size!=ids.length)no('повтор id отступления');
// заказы попадают в сохранение: сервер и перенос игры не принимают в нём < > " ' и обратный апостроф
const plainT=(t,w)=>{if(/[<>"'`]/.test(t))no('в реплике заказа есть < > " \' или `',w,t)},order=(o,w)=>{const[who,need,coins,say]=o;if(!CAST[who]||!(coins>0)||!say||!need?.length||need.some(([k,l])=>!ITEMS[k]||!(l>0&&l<=ITEMS[k].length)))no('заказ',w,o);plainT(say||'',w)};
for(const l of LATE){if(!CAST[l[0]]||!l[1])no('бесконечный заказ',l);plainT(l[1]||'','LATE')}
const clues=[...CH.flatMap(C=>C.sc),...SIDE].map(x=>x.clue?.[0]).filter(Boolean);if(new Set(clues).size!=clues.length)no('повтор id улики',clues);
{const A=require('vm').runInNewContext(fs.readFileSync(path.join(__dirname,'../admin.js'),'utf8').match(/const AT=(\[\[.*?\]\]),/)[1]);CH.forEach((C,i)=>{if(JSON.stringify(A[i])!=JSON.stringify(C.at))no('admin.js: пороги сцен AT не совпали, глава '+(i+1),A[i])})}
CH.forEach((C,i)=>{const w='глава '+(i+1),up=C.at.every((a,k)=>k?a>=C.at[k-1]:!a);if(C.at.length!=C.sc.length||!up)no(w,'at и сцены',C.at,C.sc.length);C.ord.forEach(o=>order(o,w));
 for(const k in C.inter||{})line(val(C.inter[k]),w+' inter '+k);
 C.sc.forEach((s,k)=>{const z=`${w}, сцена ${k+1}`;if(!s.h||!s.sum||!CAST[s.w])no(z,'нет h, sum или героя');const L=val(s.l);if(!L?.length)no(z,'нет реплик');L.forEach(l=>line(l,z));(val(s.aft)||[]).forEach(l=>line(l,z));if(s.q)walk(val(s.q),z);if(s.q2)walk(s.q2[1],z);if(s.show&&k<C.sc.length-1)no(z,'показ не последний');if(s.show&&typeof C.fin!='function')no(w,'нет fin')});
 if(i>2){if(C.n&&C.n!=i+1)no(w,'n',C.n);if(C.ord.length!=8)no(w,'своих заказов',C.ord.length);for(const k in C.inter||{})if(C.at.includes(+k)||+k>C.at[C.at.length-1])no(w,'inter на шаге сцены или после конца',k);
  if(C.sc[C.sc.length-1].show){const S={ch:{},side:{},wear:{},shows:[]};for(const n of[1,2,3])C.fin(S,n).forEach(l=>line(l,w+' fin'))}}});
for(const k in keys)if(keys[k].size>1)no('ключ выбора и число, и слово',k);
// как сервер меряет сохранение: текст jsonb с пробелами после запятых и двоеточий. Он принимает до 24000 байт
const LIM=18000,size=x=>Array.isArray(x)?2+x.reduce((a,v)=>a+size(v),0)+2*Math.max(0,x.length-1):x&&typeof x=='object'?(e=>2+e.reduce((a,[k,v])=>a+Buffer.byteLength(JSON.stringify(k))+2+size(v),0)+2*Math.max(0,e.length-1))(Object.entries(x).filter(([,v])=>v!==undefined)):Buffer.byteLength(JSON.stringify(x??null));
// самое полное сохранение: всё пройдено, все улики, выборы и отступления, посреди сцены
const fullest=s=>{const f=JSON.parse(JSON.stringify(s)),long=[...CH.slice(3).flatMap(C=>C.ord.map(o=>o[3])),...LATE.map(l=>l[1])].sort((a,b)=>b.length-a.length)[0];f.cap=CH.length;f.sc=99;f.done=99999;f.st=9999;f.sd=[99999,45,45];f.lr=Array(10).fill(123);f.od=2**20-1;f.cq=999;f.clues=clues;f.shows=CH.map(()=>3);
 for(const k in keys)f.ch[k]??=keys[k].has('слово')?'socksss':-99;f.was=[CH.length+':99',{...f.ch}];f.sw={...f.ch};f.pos=f.was[0]&&[f.was[0],99,1];for(const i of ids){f.side[i]=1;f.side['-'+i]=1}f.mk={...f.mk,3:[2,2,11,2,2,2],4:[2,2,14,2,2,2]};f.mi={d:99999,b:[5,5,5,5,5,5,5,5],n:99,k:999};
 f.op={m:2**19-1,d:99999,s:19};f.zk={a:11,s:'z'.repeat(11)+'a',n:'z'.repeat(12),c:'2'.repeat(12),d:99999};f.bn={m:2**24-1,c:23,d:99999,x:15};f.nb={s:'33333333',v:'22222222'};
 f.ords=[0,1,2].map(()=>({w:'zhanna',need:[['f',6],['s',6]],coins:999,say:long}));f.gs={w:'cat',need:[['f',6],['s',6]],coins:999,say:'я'.repeat(90)};f.gift=Array(12).fill('chest');
 // события: всё идёт сразу, всё накоплено, итоги четырёх событий ещё не показаны
 f.ez={t:{l:31,m:31,d:31,f:31,p:31,k:31,e:31},d:[31,5],v:{n:9999,w:'k',t:2000,h:9,g:2040,q:[20849,40],b:'000000000000000000000000000000000000000000',m:1,s:31,i:1,z:1,k0:9998},w:{n:9999,t:999,s:999,l:14,g:31,q:[20849,30],p:8,o:7,i:1,z:1,k0:9999},r:{n:9999,l:2,o:1,x:4,s:9999,p:200,r:2,w:7,i:1,z:1,k0:9999},p:{n:9999,k:8,o:7,c:99,i:1,z:1,k0:9999},a:{m:'111111111111111111111111',d:99,g:31,q:[47,47,47,47,47,47]},z:[['v',{c:99999,e:9999,st:20,k:9,g:['chest','chest','chest','chest','chest']}],['w',{c:9999,e:9999,st:20,g:['chest','chest','chest','chest','chest','chest','chest','chest','chest','chest','chest','chest']}],['r',{c:50,e:15,st:2,g:['box']}],['p',{c:65,e:10,st:1,g:['tea2','box','cut','chest']}]]};
 // craft.js и wheel2.js: самые длинные значения и кайма на каждой вещи
 f.kz={n:960,s:1};f.kc={d:99999,e:10,c:1,hi:99999};f.ma={n:Array(5).fill(9999),x:[3,3,3,3,3],p:Array(5).fill(29),c:[2,2,2,2,2],q:Array(5).fill(60)};f.wn={k:'f4',t:1e13};f.wv={d:99999,hi:99999,u:99999,a:[7,8],w:3,n:40};f.vt={o:16777215,h:16777215,d:99999,hi:99999,k:3};f.vk={n:9999,p:'0123456',x:1,h:2,d:99999,hi:99999,f:8};f.uz={d:99999,hi:99999,r:[5,5,5],u:3,h:7,b:63,x:1};f.pl={d:99999,hi:99999,n:4,o:10,p:['f',5,'j',5]};f.sk={d:99999,hi:99999,m:9,s:9999,p:48,i:7,b:63,t:999,r:4,e:1,g:99999};
 // самая полная копилка: 60 красок, 6 сочетаний, 12 открыток с нарядом, весь дом и его цвета; образы в альбоме тоже крашеные
 if(f.tw)f.tw.bk=(f.tw.bk||[]).map(x=>/\.dy/.test(x)?x:x+'.dy'+'s'.repeat(6));
 f.gu='abcdefghijklmnopqrstuvwxyzABCD';f.pz={d:'f'.repeat(11),g:[9999,9999,9999],o:[0,1,2].map(i=>[30994+i,2]),z:'q29997',m:[9999,19999],c:'x'.repeat(300),s:'x'.repeat(126),a:47,u:'s'.repeat(15),k:'x'.repeat(21),h:'z'.repeat(30),p:'7'.repeat(15),t:4294967295,y:'wvu',l:[2974,'zvzuztzszrzq',1023],q:[20815,7,99999],w:9999,f:2974,b:'0'.repeat(120),v:1};
 for(const o of f.b)if(o?.c&&!o.k&&!('u'in o)&&o.c!='e')o.z=1;f.lg=LG;return f};
// Подиум: все конкурсы пройдены, на середине марафона (dev/README.md, «Подиум»)
const LGK='zzzzzzzzzzzzzzz:kkkkkk',LG={o:30,od:[20999,2],w:'4'.repeat(30),p:'4'.repeat(30),c:'zz'.repeat(30),l:[24999,9,3,9,20999,3,999,1999,20999,48],r:[1999,20999,1999,11,1,13,99],j:'ff'.repeat(11),v:'zzz'.repeat(13),h:[LGK,LGK,LGK],t:'33',e:[9999,20999,3],g:{d:20999,w:LGK,s:1},q:[20999,3],u:{k:'marathon',i:-1,n:999999,rk:9,d:20999,t:3,z:1,x:LGK,e:[LGK,LGK,LGK,LGK],s:Array(4).fill([99,99])}};if(size(LG)>830)no('Подиум занимает больше 830 байт',size(LG));
(async()=>{const b=await chromium.launch({args:['--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND']}),dir=path.join(__dirname,'saves');let max=0;
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.json')),one=async f=>{const s=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')),x=await b.newContext({viewport:{width:390,height:760}}),p=await x.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
 await x.route(/supabase|googleapis|gstatic/,r=>r.abort());await p.addInitScript(([k,s])=>{if(!localStorage[k])localStorage[k]=JSON.stringify(s)},[KEY,s]);
 const read=()=>p.evaluate(k=>JSON.parse(localStorage[k]),KEY),url='file://'+path.join(R,'index.html');await p.goto(url);await p.waitForTimeout(250);const n=await read();
 for(const k of['coins','lvl'])if(s[k]!=null&&n[k]<s[k])no(f,k,s[k],'стало',n[k]);
 for(const k of['own','room'])for(const i of s[k]||[])if(!n[k].includes(i))no(f,'пропало',k,i);
 for(const i in s.side||{}){if(n.side[i]!=s.side[i])no(f,'отступление',i);if(i[0]!='-'&&!ids.includes(i))no('удалён id отступления',i)}
 if(s.plot==3&&(n.cap!=s.cap||n.sc!=s.sc||n.done!=s.done))no(f,'место в истории',[s.cap,s.sc,s.done],[n.cap,n.sc,n.done]);
 if(s.plot==3){const t=l=>l.map(o=>o.w+o.say).join();if(!t(n.ords).startsWith(t(s.ords||[])))no(f,'начатые заказы',s.ords,n.ords);for(const k in s.mk||{})if(''+n.mk[k]!=''+s.mk[k])no(f,'платье главы',k);
  const id=c=>Array.isArray(c)?c[0]:c;for(const q of s.clues||[])if(!n.clues.some(c=>id(c)==id(q)))no(f,'улика',id(q));for(const k in s.ch||{})if(n.ch[k]!=s.ch[k])no(f,'выбор',k);
  if(s.cap>2&&PART.length&&!(n.st>=(s.st||0)&&n.st>=(s.st==null?120:0)))no(f,'шаги',s.st,n.st)}
 const T=l=>l.b.filter(o=>o?.c||o?.g).length;if(T(n)<T(s))no(f,'вещи на столе',T(s),T(n));max=Math.max(max,size(n),s.side?size(fullest(n)):0);
 // отступления пройденных глав открыты
 await p.evaluate(()=>{const d=document.querySelector('#dlg');d.hidden=true;document.querySelector('[data-v=vs]').click()});
 for(let c=0;c<Math.min(n.cap,CH.length);c++){await p.evaluate(c=>{const e=document.querySelector(`[data-ch="${c}"]`);if(e.getAttribute('aria-expanded')!='true')e.click()},c);for(const y of SIDE.filter(y=>y.c===c&&n.side[y.id]!=1&&(!y.need||n.side[y.need]==1)))if(!await p.locator(`[data-sd="${y.id}"]`).count())no(f,'закрыто отступление',y.id)}
 await p.reload();await p.waitForTimeout(250);
 for(let i=0;i<400&&await p.locator('#dlg').isVisible();i++){if(/Как тебя зовут/.test(await p.locator('#box').innerText()))await p.fill('#nm','Тест');if(await p.locator('.sm').count())await p.locator('.sm.fin [data-sm=ok],.sm:not(.fin) [data-sm=x]').first().click();else await p.locator('#box .btn:not(:disabled)').last().click();if(/Выйти к зрителям/.test(await p.locator('#box').innerText().catch(()=>'')))break}
 for(const v of['vr','vw','vs','vb'])await p.evaluate(v=>document.querySelector(`[data-v=${v}]`).click(),v);
 if(errs.length)no(f,errs);else console.log('ok',f);await x.close()};
// по четыре: вместе они перегружают процессор
for(let i=0;i<files.length;i+=4)await Promise.all(files.slice(i,i+4).map(one));
if(max>LIM)no(`самое полное сохранение ${max} байт, можно ${LIM}`);else console.log(`Самое полное сохранение: ${max} байт из ${LIM}`);
await b.close();console.log(bad?'Ошибок: '+bad:'Все сохранения открываются, прогресс на месте');process.exit(bad?1:0)})();
