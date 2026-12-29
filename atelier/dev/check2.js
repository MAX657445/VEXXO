// Проверка текстов второй и третьей частей без браузера: node dev/check2.js
const fs=require('fs'),path=require('path'),vm=require('vm'),R=path.join(__dirname,'..'),c=vm.createContext({});let bad=0,max=0,lines=0,chars=0;const no=(...a)=>{bad++;if(bad<40)console.log('ОШИБКА',...a)};
const rd=f=>fs.readFileSync(path.join(R,f),'utf8'),get=x=>vm.runInContext(x,c);for(const f of ['art-look.js','plot1.js','plot2.js','plot3.js','side.js','part2.js','part3.js'])vm.runInContext(rd(f),c,{filename:f});
const isle=rd('art-isle.js'),ppl=rd('art-people.js').match(/const WHO=\{.*/)[0]+rd('art-people2.js').match(/const WHO2=\{.*/)[0]+isle.match(/const WHO4=\{.*/)[0],WHO=[...ppl.matchAll(/(\w+):\{n:/g)].map(m=>m[1]).concat('mika','nora');
const sc=rd('art-scenes.js')+rd('art-scenes2.js')+isle,used=new Set(),BG=w=>{used.add(w);return['archive','yard','room'].includes(w)||new RegExp('SC\\.'+w+'\\s*=').test(sc)},MOOD=['calm','happy','worried','surprised','sad','scared','suspect','angry','shy','thrill'];
const STR={know:['love_vera','vera_agata','vera_zhanna','ruta_zhanna'],coat:['knife','fork','flag','needle'],theme9:['snow','sea']},STR3={badge:['scis','light','cat'],note:['soup','socks','edge'],veld:['hard','soft'],anna:['write','wait'],vote:['dear','joke'],cake:['andr','dina','quiet'],sail:['pants','coat','signs'],theme17:['sea','fire','forest']};
let KEYS='lev rival damir pros cass ruta zhanna warm nerve vera nora efim'.split(' '),WORDS=STR,put=new Set();
// метки внешности {рыжая} и {веснушки|..|..}: в игре их подставляет LOOK.say
const seen=new Set(),text=(s,w)=>{if(typeof s=='string'&&s.includes('{')&&!/undefined/.test(s))s=get('LOOK').say(s);if(/[{}|]/.test(s))no('метка',w,s);if(typeof s!='string'||!s.trim()||/undefined|\[object/.test(s))return no('пусто',w,s);if(seen.has(s))return;seen.add(s);if(/[<>"'`]/.test(s))no('знак',w,s);if(s.length>190)no('длинно',s.length,w,s);else if(s.length>170)console.log('больше 170:',s.length,s);if(/[—–]/.test(s))no('тире',w,s);if((s.match(/«/g)||[]).length!=(s.match(/»/g)||[]).length)no('кавычки',w,s);max=Math.max(max,s.length);lines++;chars+=s.length};
// четвёртое поле реплики: место на сцене
const line=(l,w)=>{if(!Array.isArray(l)||l.length<3||l.length>4||!WHO.includes(l[0])||!MOOD.includes(l[2])||l.length>3&&!BG(l[3]))no('реплика',w,l);else text(l[1],w)};
const walk=(q,w)=>{if(!Array.isArray(q)||q.length<2||q.length>4)return no('ответы',w);if(new Set(q.map(o=>o[0])).size!=q.length)no('одинаковые ответы',w);for(const o of q){text(o[0],w);if(!(WORDS[o[1]]?WORDS[o[1]].includes(o[2]):KEYS.includes(o[1])&&o[2]>0))no('ключ',w,o);put.add(o[1]+(typeof o[2]=='string'?'='+o[2]:''));line(o.slice(3,6),w);const n=o[6];if(n){(Array.isArray(n)?n:n.l||[]).forEach(l=>line(l,w));if(n.q){text(n.t,w);walk(n.q,w)}}}};
const SIDE=get('SIDE'),old=get('[PLOT1,PLOT2,PLOT3]').flatMap(p=>p.sc.map(s=>s.clue?.[0])).filter(Boolean),cl=[...old],ALL=[...SIDE,...get('SIDE2'),...get('SIDE3')],ids=ALL.map(x=>x.id);if(new Set(ids).size!=ids.length)no('повтор id');
// P главы, first номер первой, all сочетания выборов
const part=(name,P,S2,L,first,count,late,all)=>{const at0=seen.size,last=first+P.length-1;if(P.length!=count||L.length!=late)no('число глав или реплик без конца',name,P.length,L.length);
P.forEach((C,i)=>{const w='гл.'+C.n;if(C.n!=i+first||C.ord.length!=8||C.at.length!=C.sc.length||C.at[0]||C.at.some((a,j)=>j&&a<=C.at[j-1]))no('устройство',w);if(!BG(C.bg))no('место',w,C.bg);text(C.title,w);
 for(const a of C.away||[])if(C.ord.some(o=>o[0]==a))no('заказывает тот, кого нет',w,a);
 for(const o of C.ord){if(!WHO.includes(o[0])||!o[1].every(([g,l])=>'fjhsl'.includes(g)&&l>0&&l<7)||!(o[2]>0))no('заказ',w,o);text(o[3],w)}
 for(const s of C.sc){const v=w+' '+s.h;[s.h,s.sum].forEach(t=>text(t,v));if(!BG(s.bg))no('место',v,s.bg);if(!WHO.includes(s.w))no('кто',v);if(s.clue){if(cl.includes(s.clue[0])||s.clue.length!=3)no('улика',v,s.clue);cl.push(s.clue[0]);text(s.clue[1],v);text(s.clue[2],v)}if(!!s.play+!!s.q+!!s.show!=1)no('чем кончается',v)}});
for(const x of S2){[x.h,x.sum].forEach(t=>text(t,x.id));if(!BG(x.bg)||!WHO.includes(x.w)||!(x.c>=first-1&&x.c<last)||x.at>=P[x.c-first+1].sc.length||x.need&&!ids.includes(x.need))no('отступление',x.id)}
if(new Set(L.map(x=>x[1])).size!=L.length)no('повтор реплик без конца',name);for(const l of L){if(!WHO.includes(l[0]))no(name,l);text(l[1],name)}
for(const c of all){const v=x=>typeof x=='function'?x(c):x;for(const C of P){for(const k in C.inter){if(C.at.includes(+k))no('шаг занят',C.n,k);line(v(C.inter[k]),'гл.'+C.n+' '+k)}
  for(const s of C.sc){const w='гл.'+C.n+' '+s.h,l=v(s.l);if(!s.show&&(l.length<5||l.length>10))no('длина сцены',w,l.length);l.forEach(x=>line(x,w));if(s.q){walk(v(s.q),w);const z=(v(s.aft)||l).at(-1)[1];if(first>9&&z.length>120)no('длинный вопрос',w,z.length,z)}(v(s.aft)||[]).forEach(x=>line(x,w));if(s.q2){text(s.q2[0],w);walk(s.q2[1],w)}}
  if(C.fin)for(const n of [1,2,3])C.fin({ch:c,side:{}},n).forEach(x=>line(x,'финал'))}for(const x of S2){v(x.l).forEach(l=>line(l,x.id));walk(v(x.q),x.id)}}
console.log(name,{сочетаний:all.length,строк:seen.size-at0})};
const nums=z=>Object.fromEntries(KEYS.map(k=>[k,z])),all=[{}];for(const heart of [undefined,'lev','mark','damir','self'])for(const fate of [undefined,'court','mercy','silence'])for(const dsee of [undefined,'cold'])for(const z of [0,5])for(const know of [undefined,...STR.know])for(const coat of STR.coat)all.push({heart,fate,dsee,know,coat,...nums(z)});
part('LATE2',get('PART2'),get('SIDE2'),get('LATE2'),4,6,24,all);
// Третья часть: каждую сцену читаем со всеми сочетаниями старых выборов, а новые слова идут по кругу и ещё все попарно с сердцем
KEYS=[...KEYS,'dina','andr','frol'];WORDS=STR3;put=new Set();const pick=(o,i)=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v[i%v.length]])),all3=[{}];let i=0;
for(const heart of [undefined,'lev','mark','damir','self'])for(const fate of [undefined,'court','mercy','silence'])for(const know of [undefined,...STR.know])for(const coat of [undefined,...STR.coat])for(const z of [0,1,2,3,4,9])all3.push({heart,fate,know,coat,...nums(z),nerve:i%2?z+1:z,...pick(STR3,i++)});
for(const heart of ['lev','mark','damir','self'])for(const know of [undefined,'love_vera'])for(const a in STR3)for(const b in STR3)for(const x of STR3[a])for(const y of STR3[b])if(a!=b)all3.push({heart,know,[a]:x,[b]:y});
part('LATE3',get('PART3'),get('SIDE3'),get('LATE3'),10,8,32,all3);
// каждое новое слово можно выбрать, и каждое кто-то вспоминает
const src=rd('part3.js');for(const k in STR3){for(const v of STR3[k])if(!put.has(k+'='+v))no('слово нельзя выбрать',k,v);if(k!='theme17'&&!new RegExp(`BY3\\(c,'${k}'|c\\.${k}\\b`).test(src))no('слово не вспоминают',k)}
// тайны следующих глав
for(const s of get('JSON.stringify([PART3,LATE3,SIDE3],(k,v)=>typeof v=="function"?String(v):v)').match(/[^"]+/g))if(/Нор[аыеу]\b|мадам|пансион|воспитанниц|часовщик/i.test(s))no('тайна вслух',s);
console.log({строк:lines,знаков:chars,'самая длинная':max,улик:cl.length-old.length,отступлений:ALL.length,места:[...used].join()},bad?'Ошибок: '+bad:'Тексты в порядке');process.exit(bad?1:0);
