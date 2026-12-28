// Страница автора игры. Без пароля сервер не отдаёт ни список игроков, ни права что-то менять (server/game.sql)
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const BASE={sec:20,cap:80},lim=(x,a,b)=>Math.max(a,Math.min(b,x)),code=id=>id.slice(0,6).toUpperCase(),esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2400)};
const TK='atelier-lighthouse-1-gm';let tok='',G=null,gErr='',opened='',sure=0,admQ;try{tok=localStorage.getItem(TK)||''}catch{}
const RES=[['coins','Монеты',0,999999,100],['e','Энергия',0,9999,20],['lvl','Уровень',1,99,1]],SPD=[['sec','Секунд на +1 энергию',1,3600,5],['cap','Запас энергии',10,2000,10]],GIFT=[['coins','Монеты',-999999,999999,100],['e','Энергия',-9999,9999,20]];
const rows=(p,L,v,ph='')=>L.map(([k,n,a,b,d])=>`<div class="row adm"><label for="${p+k}">${n}</label><button class="btn alt" data-d="st:${p+k}:${-d}" aria-label="${n}: меньше на ${d}">−</button><input id="${p+k}" type="number" inputmode="numeric" min="${a}" max="${b}" value="${v[k]??''}" placeholder="${ph}"><button class="btn alt" data-d="st:${p+k}:${d}" aria-label="${n}: больше на ${d}">+</button></div>`).join('');
const num=q=>{const e=$('#'+q),x=Math.round(+e.value);return e.value.trim()===''||!isFinite(x)?null:lim(x,+e.min,+e.max)};
const dur=t=>{t=Math.round(t);const h=t/3600|0,q=t%3600/60|0;return h||q?`${h?h+' ч ':''}${q} мин`:t+' с'};
const ago=t=>t<60?'сейчас в игре':t<3600?`был ${t/60|0} мин назад`:t<86400?`был ${t/3600|0} ч назад`:`был ${t/86400|0} дн. назад`;
const plr=p=>{const s=p.state,o=opened==p.id;return`<div class="pl${o?' on':''}"><button class="ph" data-d="pl:${p.id}" aria-expanded="${o}"><b>${esc(p.name||'Игрок '+code(p.id))}</b><small>${code(p.id)}, ${ago(p.ago)}${p.wait?`, ждёт изменений: ${p.wait}`:''}</small><span>${s.ch>8?'Пройдено глав: '+s.ch:'Глава '+((s.ch||0)+1)+', заказов: '+(s.done||0)}. Монеты: ${s.coins??0}. Энергия: ${s.e??0} из ${s.max??0}. Уровень: ${s.lvl??1}${p.sec||p.cap?'. Своя скорость энергии':''}. ${p.saved==null?'Облачного сохранения ещё нет':`Сохранено ${p.saved<60?'только что':dur(p.saved)+' назад'}`}</span></button>${o?`<div>${rows('p-',RES,s)}<p>Своя скорость энергии. Пусто: как у всех.</p>${rows('p-',SPD,p,'как у всех')}<button class="btn" data-d="psave">Сохранить этому игроку</button>${p.saved==null?'':'<button class="btn alt" data-d="plink">Скопировать ссылку на его игру</button><p>Отправь её игроку, если у него пропал прогресс. По ссылке откроется его игра.</p>'}${!back?'<button class="btn alt" data-d="bks">Прошлые копии игры</button>':back.length?`<p>Вернуть игру к прошлой копии:</p>${back.map((b,i)=>`<div class="row"><span>${long(b.ago)} назад<br>${b.ch>8?'Пройдено глав: '+b.ch:`Глава ${b.ch+1}, сцена ${b.sc+1}`}, монеты: ${b.coins}</span><button class="btn alt" data-d="bk:${i}">${backQ==i?'Точно?':'Вернуть'}</button></div>`).join('')}`:'<p>Прошлых копий пока нет.</p>'}<button class="btn alt" data-d="del">${delQ==p.id?'Точно удалить? Вернуть будет нельзя':'Удалить игрока'}</button>${delQ==p.id?'<p>Сохранение и копии сотрутся. Если человек снова откроет игру, он начнёт с нуля как новый игрок.</p>':''}</div>`:''}</div>`};
// Черновик события хранится, пока его не запустили: список игроков можно обновлять, текст не пропадёт
let evOpen=0,ev={title:'',txt:'',kind:'coins2',act:'give',n:20,coins:200,e:30,wait:0,days:3};
const KIND={coins2:'Двойные монеты за заказы',xp2:'Двойной опыт',energy2:'Энергия вдвое быстрее',goal:'Цель с наградой'},ACT={give:'Сдать заказы',merge:'Соединить пары',spend:'Потратить энергию'};
const opt=(o,v)=>Object.entries(o).map(([k,t])=>`<option value="${k}"${k==v?' selected':''}>${t}</option>`).join('');
const evList=()=>(G.events||[]).map(e=>`<div class="row"><span><b>${esc(e.title)}</b><br>${KIND[e.kind]}${e.kind=='goal'?`: ${ACT[e.act].toLowerCase()}, ${e.n}`:''}. ${e.wait>0?`Начнётся через ${long(e.wait)}`:`Идёт, осталось ${long(e.left)}`}</span><button class="btn alt" data-d="evstop:${e.id}">${stopQ==e.id?'Точно?':'Завершить'}</button></div>`).join('')||'<p>Сейчас событий нет.</p>';
const long=t=>t>=172800?`${t/86400|0} дн.`:t>=3600?`${t/3600|0} ч`:`${Math.max(1,t/60|0)} мин`;
const evForm=()=>`<label for="v-title">Название</label><input id="v-title" maxlength="40" value="${esc(ev.title)}"><label for="v-txt">Текст для игроков, можно пусто</label><textarea id="v-txt" maxlength="200" rows="2">${esc(ev.txt)}</textarea><label for="v-kind">Что будет</label><select id="v-kind">${opt(KIND,ev.kind)}</select>${ev.kind=='goal'?`<label for="v-act">Цель</label><select id="v-act">${opt(ACT,ev.act)}</select>${rows('v-',[['n','Сколько раз',1,9999,5],['coins','Награда, монеты',0,99999,50],['e','Награда, энергия',0,999,10]],ev)}`:''}${rows('v-',[['wait','Начать через, дней',0,365,1],['days','Длится, дней',1,90,1]],ev)}<button class="btn" data-d="evadd">Запустить событие</button><button class="btn alt" data-d="evnew">Отмена</button>`;
const evRead=()=>{for(const k in ev){const x=$('#v-'+k);if(x)ev[k]=x.type=='number'?num('v-'+k)??ev[k]:x.value}};
let stopQ=0,back=null,backQ=-1,delQ='',wipeQ=0;
// Опасная кнопка: второе нажатие срабатывает не раньше чем через полсекунды
const arm=d=>{adminUI();const e=$(`[data-d="${d}"]`);e.disabled=true;setTimeout(()=>{e.disabled=false;if(document.activeElement==document.body)e.focus({preventScroll:true})},500)};
const adminUI=()=>{const y=scrollY;if(evOpen)evRead();
 const srv=gErr=='missing'?'<p>Сервер игры ещё не подключён. Выполни файл <b>atelier/server/game.sql</b> в Supabase, задай пароль и обнови страницу.</p>'
  :!tok?`<p>Войди, чтобы менять игру у всех, кто уже играет.</p><input id="gp" type="password" autocomplete="current-password" placeholder="Пароль админки" aria-label="Пароль админки"><button class="btn" data-d="login">Войти</button>${gErr?`<p role="alert"><b>${gErr}</b></p>`:''}`
  :!G?`<p>${gErr||'Загружаю игроков…'}</p>${gErr?'<button class="btn alt" data-d="load">Повторить</button>':''}`
  :`<h3>Энергия у всех игроков</h3>${rows('g-',SPD,G.config)}<p id="g-t"></p><button class="btn" data-d="cfg">Сохранить для всех</button>
   <h3>Подарок всем игрокам</h3>${rows('a-',GIFT,{coins:0,e:0})}<button class="btn" data-d="gift">${sure?`Точно отправить? Игроков: ${G.total}`:'Отправить всем'}</button>
   <h3>События</h3>${evList()}${evOpen?evForm():'<button class="btn alt" data-d="evnew">Новое событие</button>'}
   <h3>Игроки: ${G.total}, сейчас в игре: ${G.online}</h3><button class="btn alt" data-d="load">Обновить список</button>${G.players.map(plr).join('')||'<p>Пока никого нет.</p>'}${G.total>G.players.length?`<p>Показаны последние ${G.players.length}.</p>`:''}${G.total?`<h3>Начать заново у всех</h3><p>Каждый игрок начнёт с первой сцены. Имена останутся, прошлую игру можно вернуть из копий.</p><button class="btn alt" data-d="wipe">${wipeQ?`Точно сбросить? Игроков: ${G.total}`:'Сбросить игру у всех'}</button>`:''}<button class="btn alt" data-d="logout">Выйти из панели</button>`;
 const ae=document.activeElement,fd=ae?.dataset.d,fi=ae?.id,same=$('.pl.on .ph')?.dataset.d=='pl:'+opened,kept=$$('#va input').filter(e=>e.value!==e.defaultValue&&(same||e.id[0]!='p')).map(e=>[e.id,e.value]);if(!G)sure=0;
 $('#va').innerHTML=`<div>${srv}</div>`;for(const[i,v]of kept){const e=$('#'+i);if(e)e.value=v}
 (fd?$$('#va button').find(b=>b.dataset.d==fd):fi?$('#va #'+fi):null)?.focus({preventScroll:true});scrollTo(0,y);
 for(const e of $$('#va select'))e.onchange=()=>{evRead();adminUI();$('#'+e.id)?.focus()};
 const time=()=>{const t=$('#g-t');if(t){const c=num('g-cap')??G.config.cap,q=num('g-sec')??G.config.sec;t.textContent=`Полный запас ${c} накопится за ${dur(c*q)}. Обычно ${BASE.sec} секунд и ${BASE.cap}.`}};time();
 for(const e of $$('#va input'))e.oninput=()=>{time();if(sure){sure=0;$('[data-d=gift]').textContent='Отправить всем'}};
 for(const e of $$('#va input[type=number]'))e.onkeydown=q=>{const a={g:'cfg',p:'psave'}[e.id.split('-')[0]];if(q.key=='Enter'&&a)admQ(a)};
 if($('#gp'))$('#gp').onkeydown=e=>{if(e.key=='Enter')admQ('login')};
 admQ=async d=>{const[a,b,c]=d.split(':');
  if(a=='st'){const e=$('#'+b);e.value=lim((num(b)??(b[0]=='p'&&G.config[b.slice(2)]||0))+ +c,+e.min,+e.max);e.oninput();return}
  if(a=='evnew'){evOpen=!evOpen;if(evOpen)adminUI();else{evOpen=0;adminUI()}return}
  if(a=='evstop'&&stopQ!=b){stopQ=b;adminUI();return}
  if(a=='bk'&&backQ!=+b){backQ=+b;adminUI();return}
  if(a=='pl'){const at=()=>$(`[data-d="${d}"]`).getBoundingClientRect().top,t=at();back=null;backQ=-1;delQ='';opened=opened==b?'':b;adminUI();scrollBy(0,at()-t);return}
  if(a=='del'&&delQ!=opened){delQ=opened;arm(d);return}
  if(a=='wipe'&&!wipeQ){wipeQ=1;arm(d);return}
  if(a=='gift'&&!sure){if(!num('a-coins')&&!num('a-e')){toast('Впиши, сколько подарить');return}sure=1;const g=$('[data-d=gift]');g.textContent=`Точно отправить? Игроков: ${G.total}`;g.disabled=true;setTimeout(()=>{g.disabled=false;if(document.activeElement==document.body)g.focus({preventScroll:true})},500);return}
  if(a=='plink'){const u=new URL('./',location.href).href+'#me='+opened;navigator.clipboard?.writeText(u).then(()=>toast('Ссылка скопирована'),()=>prompt('Ссылка на игру',u));return}
  if(busy)return;busy=1;try{await srvQ(a,b)}catch(e){fail(e)}finally{busy=0}}};
let busy=0;
const fail=e=>{gErr=e.missing?'missing':'Нет связи с сервером. Проверь интернет и попробуй ещё раз.';if(!G||e.missing)adminUI();else toast('Связь прервалась. Обнови список и проверь, дошло ли изменение')};
const dropTok=m=>{tok='';G=null;gErr=m;try{localStorage.removeItem(TK)}catch{}adminUI()};
const chk=r=>{if(r?.error=='forbidden'){dropTok('Вход устарел, войди снова.');throw{quiet:1}}if(r?.error){toast('Сервер не принял изменение');throw{quiet:1}}return r};
const load=async said=>{let r;try{r=await NET.rpc('gm_admin_load',{p_token:tok})}catch(e){if(!said)throw e;adminUI();toast(said+', но список не обновился: нет связи');return}G=chk(r);gErr='';adminUI()};
const srvQ=async(a,b)=>{try{
 if(a=='login'){const r=await NET.rpc('gm_login',{p_pass:$('#gp').value});if(r.error){gErr={wrong:'Пароль не подошёл.',wait:'Слишком много попыток. Подожди 10 минут.',nopass:'Пароль ещё не задан: выполни select gm_set_password(...) в Supabase.'}[r.error]||'Не получилось войти.';adminUI();return}tok=r.token;gErr='';try{localStorage.setItem(TK,tok)}catch{}adminUI();await load()}
 if(a=='load'){delQ='';wipeQ=0;await load();toast('Список обновлён')}
 if(a=='logout'){const t=tok;dropTok('');await NET.rpc('gm_logout',{p_token:t})}
 if(a=='cfg'){const c=G.config,sec=num('g-sec')??c.sec,cap=num('g-cap')??c.cap;chk(await NET.rpc('gm_admin_config',{p_token:tok,p_sec:sec,p_cap:cap}));G.config={sec,cap};for(const e of $$('#va [id^=g-]'))e.value=e.defaultValue;toast('Сохранено для всех');await load('Сохранено')}
 if(a=='gift'){sure=0;$('[data-d=gift]').textContent='Отправить всем';const o={m:'add'};for(const k of['coins','e'])if(num('a-'+k))o[k]=num('a-'+k);chk(await NET.rpc('gm_admin_send',{p_token:tok,p_player:null,p_op:o}));for(const k of['coins','e'])$('#a-'+k).value=0;toast('Отправлено всем игрокам');await load('Подарок отправлен')}
 if(a=='evadd'){evRead();if(!ev.title.trim()){toast('Напиши название события');$('#v-title').focus();return}const r=await NET.rpc('gm_admin_event',{p_token:tok,p:ev});if(r?.error=='many'){toast('Слишком много событий. Заверши лишние.');return}chk(r);evOpen=0;ev={...ev,title:'',txt:''};toast(ev.wait?'Событие запланировано':'Событие запущено');await load('Событие создано')}
 if(a=='evstop'){stopQ=0;chk(await NET.rpc('gm_admin_event_stop',{p_token:tok,p_id:+b}));toast('Событие завершено');await load('Событие завершено')}
 if(a=='bks'){back=chk(await NET.rpc('gm_admin_backups',{p_token:tok,p_player:opened})).list;backQ=-1;adminUI()}
 if(a=='bk'){const x=back[+b];chk(await NET.rpc('gm_admin_restore',{p_token:tok,p_player:opened,p_at:x.at}));back=null;backQ=-1;toast('Игра возвращена. У игрока появится за полминуты или при входе');await load('Игра возвращена')}
 if(a=='del'){const p=opened;delQ='';chk(await NET.rpc('gm_admin_delete',{p_token:tok,p_player:p}));opened='';back=null;G.players=G.players.filter(x=>x.id!=p);toast('Игрок удалён');await load('Игрок удалён')}
 if(a=='wipe'){wipeQ=0;chk(await NET.rpc('gm_admin_reset',{p_token:tok}));opened='';back=null;toast('Готово: игра начнётся заново у всех');await load('Игра сброшена')}
 if(a=='psave'){const p=G.players.find(x=>x.id==opened),o={m:'set'};for(const[k]of RES){const e=$('#p-'+k),v=num('p-'+k);if(v!=null&&e.value!==e.defaultValue&&v!=p.state[k])o[k]=v}const sec=num('p-sec'),cap=num('p-cap'),spd=sec!=p.sec||cap!=p.cap;
  if(Object.keys(o).length<2&&!spd){toast('Ничего не изменено');return}
  if(spd)chk(await NET.rpc('gm_admin_player',{p_token:tok,p_player:p.id,p_sec:sec,p_cap:cap}));if(Object.keys(o).length>1)chk(await NET.rpc('gm_admin_send',{p_token:tok,p_player:p.id,p_op:o}));
  toast(p.ago<60?'Отправлено, дойдёт за полминуты':'Отправлено, дойдёт при следующем входе');p.sec=sec;p.cap=cap;for(const e of $$('#va [id^=p-]'))e.value=e.defaultValue;await load('Отправлено')}
}catch(e){if(!e.quiet)throw e}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b?.dataset.d)admQ(b.dataset.d)});
adminUI();if(tok){busy=1;load().catch(e=>e.quiet||fail(e)).finally(()=>busy=0)}
}
