// Проверка перед выпуском: каждое старое сохранение из dev/saves открывается, и прогресс остаётся на месте.
// Нужен playwright. Запуск: node atelier/dev/check.js
const fs=require('fs'),path=require('path'),vm=require('vm'),{chromium}=require('playwright');
const R=path.join(__dirname,'..'),KEY='atelier-lighthouse-1';let bad=0;const no=(...a)=>{bad++;console.log('ОШИБКА',...a)};
// тексты: у каждого ответа есть кто, реплика и настроение; id сцен не повторяются и не пропадают
const c=vm.createContext({});for(const f of fs.readdirSync(R).filter(f=>/^(plot\d+|side)\.js$/.test(f)))vm.runInContext(fs.readFileSync(path.join(R,f),'utf8'),c);
const SIDE=vm.runInContext('SIDE',c),mood=['calm','happy','worried','surprised'],line=(l,w)=>{if(!l[0]||!l[1]||!mood.includes(l[2]))no('реплика',w,l)};
const walk=(q,w)=>{for(const o of q){line(o.slice(3,6),w);const n=o[6];if(n){(Array.isArray(n)?n:n.l||[]).forEach(l=>line(l,w));if(n.q)walk(n.q,w)}}},val=x=>typeof x=='function'?x({}):x;
for(const x of SIDE){val(x.l).forEach(l=>line(l,x.id));walk(val(x.q),x.id)}
const ids=SIDE.map(x=>x.id);if(new Set(ids).size!=ids.length)no('повтор id в side.js');
(async()=>{const b=await chromium.launch(),dir=path.join(__dirname,'saves');
await Promise.all(fs.readdirSync(dir).filter(f=>f.endsWith('.json')).map(async f=>{const s=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')),x=await b.newContext({viewport:{width:390,height:760}}),p=await x.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
 await x.route(/supabase|googleapis|gstatic/,r=>r.abort());await p.addInitScript(([k,s])=>{if(!localStorage[k])localStorage[k]=JSON.stringify(s)},[KEY,s]);
 const read=()=>p.evaluate(k=>JSON.parse(localStorage[k]),KEY),url='file://'+path.join(R,'index.html');await p.goto(url);await p.waitForTimeout(250);const n=await read();
 for(const k of['coins','lvl'])if(s[k]!=null&&n[k]<s[k])no(f,k,s[k],'стало',n[k]);
 for(const k of['own','room'])for(const i of s[k]||[])if(!n[k].includes(i))no(f,'пропало',k,i);
 for(const i in s.side||{}){if(n.side[i]!=s.side[i])no(f,'отступление',i);if(i[0]!='-'&&!ids.includes(i))no('удалён id отступления',i)}
 if(s.plot==3&&(n.cap!=s.cap||n.sc!=s.sc||!s.late&&n.done!=s.done))no(f,'место в истории',[s.cap,s.sc,s.done],[n.cap,n.sc,n.done]);
 const T=l=>l.b.filter(o=>o?.c||o?.g).length;if(T(n)<T(s))no(f,'вещи на столе',T(s),T(n));
 for(let i=0;i<400&&await p.locator('#dlg').isVisible();i++){if(/Как тебя зовут/.test(await p.locator('#box').innerText()))await p.fill('#nm','Тест');await p.locator('#box .btn:not(:disabled)').last().click();if(/Выйти к зрителям/.test(await p.locator('#box').innerText().catch(()=>'')))break}
 for(const v of['vr','vw','vs','vb'])await p.evaluate(v=>document.querySelector(`[data-v=${v}]`).click(),v);
 if(errs.length)no(f,errs);else console.log('ok',f);await x.close()}));
await b.close();console.log(bad?'Ошибок: '+bad:'Все сохранения открываются, прогресс на месте');process.exit(bad?1:0)})();
