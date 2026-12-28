// Пляж: раскопки (DIG) и рыбалка (FISH). BEACH общее для них: рисунки, песчинки и брызги на холсте
const BEACH={
 art:(o,k,i)=>{try{const s=o.svg(k,i);return s?.includes?.('<svg')?s:''}catch{return''}},
 park:(k,i)=>BEACH.art(typeof PARK=='object'&&PARK,k,i),pets:(k,i)=>BEACH.art(typeof PETS=='object'&&PETS,k,i),
 at:(s,x,y,w,h)=>s.replace('<svg',`<svg x="${x}" y="${y}" width="${w}" height="${h}"`),
 any:a=>a[Math.random()*a.length|0],rr:(a,b)=>a+Math.random()*(b-a),
 // Частицы: s 0 капля, 1 искра, 2 круг на воде. Холст работает, только пока есть что рисовать
 fx:cv=>{const x=cv.getContext('2d');let a=[],raf=0,t0=0,W=0,H=0;
  const step=t=>{const dt=Math.min(.04,Math.max(0,(t-t0)/1e3));t0=t;x.clearRect(0,0,W,H);a=a.filter(p=>(p.t+=dt)<p.l);
   for(const p of a){if(p.t<0)continue;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const q=1-p.t/p.l,r=p.r;x.globalAlpha=Math.min(1,q*2)*(p.a||1);x.beginPath();
    if(p.s==2){x.strokeStyle=p.c;x.lineWidth=2;x.ellipse(p.x,p.y,r*(1.15-q),r*.34*(1.15-q),0,0,7);x.stroke();continue}
    x.fillStyle=p.c;if(p.s){const k=r*(.4+q*.6);x.moveTo(p.x,p.y-k);x.quadraticCurveTo(p.x,p.y,p.x+k,p.y);x.quadraticCurveTo(p.x,p.y,p.x,p.y+k);x.quadraticCurveTo(p.x,p.y,p.x-k,p.y);x.quadraticCurveTo(p.x,p.y,p.x,p.y-k)}else x.arc(p.x,p.y,r*(.5+q/2),0,7);x.fill()}
   x.globalAlpha=1;raf=a.length?requestAnimationFrame(step):0};
  return{add(n,f){const w=cv.clientWidth,h=cv.clientHeight,k=Math.min(2,devicePixelRatio||1);if(!w)return;if(W!=w||H!=h||cv.width!=Math.round(w*k)){W=w;H=h;cv.width=Math.round(w*k);cv.height=Math.round(h*k);x.setTransform(k,0,0,k,0,0)}
    for(let i=0;i<n;i++)a.push({t:0,g:900,vx:0,vy:0,r:3,l:.6,s:0,c:'#fff',...f(i)});a=a.slice(-240);if(!raf){t0=performance.now();raf=requestAnimationFrame(step)}},
   stop(){cancelAnimationFrame(raf);raf=0;a=[];x.clearRect(0,0,W,H)}}},
 STAR:'<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M50 20q3 21 22 25-19 4-22 25-3-21-22-25 19-4 22-25z" fill="#fff6c9"/><path d="M26 58q1.500 10 11 12-9.500 2-11 12-1.500-10-11-12 9.500-2 11-12zM74 62q1.200 8 9 9.500-7.800 1.500-9 9.500-1.200-8-9-9.500 7.800-1.500 9-9.500z" fill="#ffe08a"/></svg>'};

// ---------- Клад на пляже ----------
const DIG=api=>{
const T=api.T,{park,pets,any,rr}=BEACH,W=6,N=W*W,CAP=30,PER=20,LVL=14,ZERO='0'.repeat(N);
// Находки: название, что даёт сразу, строчка. Размер в клетках: ширина и высота
const FINDS=[
['Ракушка',{c:1},'Внутри шумит. Отвечать не обязательно.'],
['Старая монета',{c:4},'На ней профиль. Нос узнаётся, имя нет.'],
['Перстень',{c:3},'Кто-то очень долго искал его не там.'],
['Компас',{e:1},'Уверенно показывает на булочную.'],
['Подзорная труба',{e:2},'В неё видно завтрашнюю погоду. Почти.'],
['Бутылка с письмом',{c:2},''],
['Якорь',{c:3},'Тяжёлый и упрямый. Зато никуда не денется.'],
['Сундук',{c:5},'Замок ржавый, а внутри звенит.'],
['Весло',{e:2},'Второе, видимо, гребёт само.'],
['Штурвал',{c:3},'Крутится в обе стороны. Проверено.']];
const SIZE=[[1,1],[1,1],[1,1],[1,1],[1,2],[1,2],[2,2],[2,2],[1,3],[2,2]],POOL={A:[6,7,9],B:[4,5],C:[8],D:[0,1,2,3]};
const LETTERS=['«Если нашли, передайте Ефиму: ключ под горшком».','«Бутылка была из-под лимонада. Лимонад был отличный».','«Ответ на загадку: сапог».','«Проверка связи. Кто поймал, тот молодец».','«Рецепт ухи: сначала поймай рыбу. Дальше не помню».','«Скучаю по маяку. Он тоже, просто не показывает».','«Здесь мог быть план сокровищ, но кончились чернила».','«Привет с того берега! У нас тоже песок».','«Кто нашёл бутылку, тому сегодня повезёт с чаем».'];
// Пляжи: чем дальше, тем больше мелочи под песком и тем богаче сундук
const PLACES=[
['Тихая бухта','Здесь копают даже чайки.','ABD',{c:8,e:3}],
['Лодочный пляж','Лодки спят, песок мягкий.','ACD',{g:['tea1']}],
['Коса с чайками','Чайки следят за каждой ямкой.','ABDD',{c:10,e:4}],
['Старый причал','Что роняли с досок, то лежит здесь.','CBDD',{g:['cut']}],
['Пляж смотрителя','Он закапывал тут варенье. И не только.','AABD',{c:12,e:4}],
['Ракушечный мыс','Под ногами хрустит и поёт.','ACBDD',{c:6,st:1}],
['Пещера с эхом','Скажи «клад», и она согласится.','CBBDD',{g:['thr']}],
['Остров на час','Появляется только в отлив. Успеешь, он не спешит.','ABDDD',{c:30,g:['chest']}]];
const SHELF={c:40,g:['cut']};
const SALT=['Песок искрится: рядом что-то есть.','Пахнет солью и тайной. Копай рядом.','Лопатка тихо звякнула. Совсем близко!'],DRY=['Пусто, и рядом тоже тихо.','Только песок. Зато какой!','Здесь никто ничего не прятал.','Ямка отличная. Жаль, пустая.'],
 PART=['Есть! Показался кусочек. Копай дальше.','Что-то торчит из песка. Интересно!','Нашлось начало. Где-то рядом конец.'];
// S.dg: n пройдено пляжей, s семя расклада, b вскопанные клетки, h лопатки, p энергия до следующей, f полка находок битами, g награда за полку, v день, когда заходили.
// Находка откопана, когда открыты все её клетки: отдельной отметки об оплате нет, платим в тот же миг, когда открылась последняя
let last;const seedNew=()=>Math.random()*4294967296>>>0;
const norm=o=>{const t=T.obj(o)||{},s=T.num(t.s,-1,-1,4294967295);return{n:T.num(t.n,0,0,99999),s:s<0?seedNew():s,b:typeof t.b=='string'&&/^[01]{36}$/.test(t.b)?t.b:ZERO,h:T.num(t.h,5,0,CAP),p:T.num(t.p,0,0,PER-1),f:T.num(t.f,0,0,1023),g:t.g==1?1:0,v:T.num(t.v)}};
const F=()=>{const s=api.S;if(!last||s.dg!==last)last=s.dg=norm(s.dg);return last};
// Расклад целиком считается из семени: у всех находок есть место, они не касаются друг друга, если это возможно
let mp=null;const map=()=>{const t=F(),i=t.n%PLACES.length,key=i+':'+t.s;if(mp?.key==key)return mp;
 const r=T.seed(t.s),u=Array(N).fill(-1),f=[],bag={};
 for(const z of PLACES[i][2]){bag[z]??=T.mix(POOL[z],r);const k=bag[z].pop();let[w,h]=SIZE[k],o=0;if(w!=h&&r()<.5){[w,h]=[h,w];o=1}
  const fit=g=>{const a=[];for(let y=0;y<=W-h;y++)for(let x=0;x<=W-w;x++){let ok=1;for(let j=y-g;j<y+h+g;j++)for(let q=x-g;q<x+w+g;q++)if(q>=0&&j>=0&&q<W&&j<W&&u[j*W+q]>=0)ok=0;if(ok)a.push([x,y])}return a};
  let a=fit(1);if(!a.length)a=fit(0);if(!a.length)continue;const[x,y]=a[r()*a.length|0],c=[];for(let j=0;j<h;j++)for(let q=0;q<w;q++)c.push((y+j)*W+x+q);for(const j of c)u[j]=f.length;f.push({k,x,y,w,h,o,c})}
 const e=u.map((v,i)=>v<0?i:-1).filter(i=>i>=0);return mp={key,u,f,crab:e[r()*e.length|0]}};
const on1=(t,i)=>t.b[i]=='1',full=(t,f)=>f.c.every(i=>on1(t,i)),all=()=>{const t=F();return map().f.every(f=>full(t,f))};
const near=i=>{const a=[],x=i%W,y=i/W|0;for(let j=y-1;j<=y+1;j++)for(let q=x-1;q<=x+1;q++)if(q>=0&&j>=0&&q<W&&j<W&&(q!=x||j!=y))a.push(j*W+q);return a};
const salt=i=>{const t=F(),u=map().u;return near(i).some(j=>u[j]>=0&&!on1(t,j))};
const shelfN=()=>{let n=0;for(let i=0;i<10;i++)n+=F().f>>i&1;return n},shelfOk=()=>shelfN()==10&&!F().g;
const spade=n=>`${n} ${api.plural(n,'лопатка','лопатки','лопаток')}`;
// ---------- вид ----------
let root=null,cells=[],fx=null,cur=0,msg='',lock=0,said='';
const $=q=>root?.querySelector(q),sec=()=>performance.now();
const FRAME=`<div class="dg"><div class="dg-hd"></div><ul class="dg-gs"></ul><div class="dg-sea"><div class="dg-fo" aria-hidden="true"></div><div class="dg-bd" role="group" aria-label="Пляж шесть на шесть. Стрелки выбирают место, пробел копает"><div class="dg-un" aria-hidden="true"></div>${'<button class="dg-c" data-dig="c" tabindex="-1"></button>'.repeat(N)}<canvas class="dg-fx" aria-hidden="true"></canvas><div class="dg-win"></div></div></div><div class="dg-in"><div class="dg-sh"></div><p role="status"></p><div class="dg-go"></div></div><div class="dg-lo"></div></div>`;
const where=i=>`ряд ${(i/W|0)+1}, место ${i%W+1}`;
const label=(t,m,i)=>{const k=m.u[i];return where(i)+': '+(!on1(t,i)?'песок':k>=0?(full(t,m.f[k])?FINDS[m.f[k].k][0].toLowerCase():'кусочек находки'):i==m.crab?'краб':salt(i)?'ямка искрится, рядом что-то есть':'пустая ямка')};
const draw=()=>{if(!root)return;const t=F(),m=map(),P=PLACES[t.n%8],done=all(),put=api.put,v=i=>i+3*(i/W|0);
 put($('.dg-hd'),`<h3>${P[0]}</h3><p>${P[1]}</p><span class="dg-pp"><small>Пляж ${t.n%8+1} из 8</small><span aria-hidden="true">${PLACES.map((_,i)=>`<i${i<t.n%8?' class="on"':i==t.n%8?' class="now"':''}></i>`).join('')}</span></span><button class="dg-q" data-dig="help" aria-label="Как копать">?</button>`);
 put($('.dg-gs'),m.f.map(f=>{const o=full(t,f),[n]=FINDS[f.k],[w,h]=SIZE[f.k];return`<li class="dg-g${o?' on':''}" aria-label="${n}${o?', найдено':', ещё под песком'}"><span style="--w:${w};--h:${h}">${park('find',f.k)}</span></li>`}).join('')+`<li class="dg-ch" aria-label="Сундук пляжа: ${T.rText(P[3])}"><small>Сундук</small>${T.rIcons(P[3])}</li>`);
 put($('.dg-un'),(done?'':cells.map((_,i)=>on1(t,i)?`<i class="dg-ho" style="--x:${i%W};--y:${i/W|0}">${park('hole',v(i))}${i==m.crab?`<b>${pets('fish',4)}</b>`:''}</i>`:'').join(''))+m.f.filter(f=>f.c.some(i=>on1(t,i))).map(f=>`<div class="dg-f${full(t,f)?' on':''}" data-n="${f.c[0]}" style="--x:${f.x};--y:${f.y};--w:${f.w};--h:${f.h}"><span style="--w:${SIZE[f.k][0]};--h:${SIZE[f.k][1]}"${f.o?' class="dg-r"':''}>${park('find',f.k)}</span></div>`).join(''));
 cells.forEach((e,i)=>{const o=on1(t,i),s=o&&!done&&m.u[i]<0&&i!=m.crab&&salt(i),k='dg-c'+(o?' dg-o':'')+(s?' dg-s':'');if(e.className!=k)e.className=k;put(e,o?s?BEACH.STAR:'':park('sand',v(i)));const l=label(t,m,i);if(e._l!=l){e._l=l;e.setAttribute('aria-label',l)}const q=i==cur?0:-1;if(e.tabIndex!=q)e.tabIndex=q});
 $('.dg-bd').classList.toggle('dg-done',done);
 put($('.dg-win'),done?`<div><h3>Пляж пройден!</h3><span class="dg-cp">${park('find',7)}</span><p>${T.rIcons(P[3])}<small>${T.rText(P[3])}</small></p><button class="btn" data-dig="chest">Открыть сундук</button></div>`:'');
 put($('.dg-sh'),`<span class="dg-si">${park('shovel')}</span><b>${t.h}</b>`);$('.dg-sh').setAttribute('aria-label',spade(t.h));$('.dg-sh').setAttribute('role','img');
 const left=PER-t.p,n=m.f.filter(f=>!full(t,f)).length;
 put($('.dg-in p'),`${msg||(done?'Все находки у тебя. Открывай сундук!':t.h?t.b==ZERO?`Нажми на песок и копай. Под ним ${n} ${api.plural(n,'находка','находки','находок')}.`:`Осталось откопать: ${n}. Где искрится, там близко.`:'Лопатки закончились. Пляж подождёт.')}<small>${t.h>=CAP?'Лопаток полный запас':`Новая лопатка через ${left} ${left==1?'энергию':'энергии'}`}<span class="bar"><i style="width:${t.h>=CAP?100:100*t.p/PER}%"></i></span></small>`);
 put($('.dg-go'),!t.h&&!done?'<button class="btn alt" data-dig="desk">К столу</button>':'');
 const sn=shelfN();put($('.dg-lo'),`<h3>Полка находок</h3><div class="dg-sf">${FINDS.map(([n],i)=>{const o=t.f>>i&1;return`<button data-dig="see${i}" class="${o?'on':''}" aria-label="${o?n:'Пока не найдено'}">${park('find',i)}</button>`}).join('')}</div><div class="row">${T.rIcons(SHELF)}<span>${t.g?'Полка собрана, награда у тебя':`Найдено ${sn} из 10<br><small>За всю полку: ${T.rText(SHELF)}</small>`}</span>${shelfOk()?'<button class="btn" data-dig="shelf">Забрать</button>':''}</div>`)};
// ---------- песок летит ----------
const SANDC=['#fbe7b8','#eac681','#d9ab63','#c08c4a'],mid=i=>{const b=$('.dg-fx').getBoundingClientRect(),c=cells[i].getBoundingClientRect();return[c.left-b.left+c.width/2,c.top-b.top+c.height/2,c.width]};
const burst=(i,hit)=>{if(T.calm()||!fx)return;const[x,y,w]=mid(i);
 fx.add(30,()=>{const a=rr(-2.7,-.45),v=rr(90,330);return{x:x+rr(-.3,.3)*w,y:y+rr(-.1,.35)*w,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:980,r:rr(1.5,4.5),l:rr(.4,.8),c:any(SANDC)}});
 if(hit)fx.add(9,k=>({s:1,x,y,vx:Math.cos(k*.7)*rr(60,130),vy:Math.sin(k*.7)*rr(60,130),g:0,r:rr(7,12),l:.55,c:k%2?'#fff6c9':'#ffd25e'}));
 const s=document.createElement('span');s.className='dg-sw';s.style.cssText=`left:${cells[i].offsetLeft}px;top:${cells[i].offsetTop}px`;s.innerHTML=park('shovel');$('.dg-bd').append(s);
 const go=()=>s.remove();s.animate([{transform:'translate(35%,-60%) rotate(35deg)',opacity:0},{transform:'translate(8%,-22%) rotate(8deg)',opacity:1,offset:.35},{transform:'translate(-6%,-40%) rotate(-38deg)',opacity:1,offset:.7},{transform:'translate(-20%,-70%) rotate(-55deg)',opacity:0}],{duration:360,easing:'ease-out'}).finished.then(go,go);setTimeout(go,900)};
// Находка выпрыгивает и летит к своему месту в списке
const fly=k=>{if(T.calm())return;const f=map().f[k],a=$(`.dg-f[data-n="${f.c[0]}"]`),b=$('.dg-gs').children[k],R=$('.dg');if(!a||!b)return;const p=R.getBoundingClientRect(),q=a.getBoundingClientRect(),z=b.getBoundingClientRect(),e=document.createElement('div');
 e.className='dg-fly';e.style.cssText=`left:${q.left-p.left}px;top:${q.top-p.top}px;width:${q.width}px;height:${q.height}px`;e.innerHTML=park('find',f.k);R.append(e);const s=Math.min(z.width/q.width,z.height/q.height)*.8,dx=z.left+z.width/2-q.left-q.width/2,dy=z.top+z.height/2-q.top-q.height/2,go=()=>{e.remove();b.classList.remove('dg-pop');void b.offsetWidth;b.classList.add('dg-pop')};
 e.animate([{transform:'none'},{transform:'translateY(-14%) scale(1.3) rotate(-7deg)',offset:.35},{transform:'translateY(-10%) scale(1.22) rotate(6deg)',offset:.55},{transform:`translate(${dx}px,${dy}px) scale(${s})`}],{duration:950,easing:'ease-in-out'}).finished.then(go,()=>e.remove());setTimeout(()=>e.remove(),1500);
 if(fx)f.c.forEach(i=>{const[x,y]=mid(i);fx.add(8,()=>{const a=rr(0,6.3),v=rr(70,190);return{s:1,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:160,r:rr(6,13),l:rr(.6,1),c:any(['#fff6c9','#ffd25e','#ff9d86','#a9dccf'])}})})};
const shake=e=>{if(!e||T.calm())return;e.animate([{transform:'none'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(-3px)'},{transform:'none'}],{duration:260})};
// ---------- действия ----------
const dig=i=>{if(sec()<lock)return;const t=F(),m=map();cur=i;if(all())return;
 if(on1(t,i)){const k=m.u[i];msg=k>=0?full(t,m.f[k])?`${FINDS[m.f[k].k][0]} уже в списке.`:'Тут кусочек. Остальное рядом.':i==m.crab?'Краб занят. Он сторожит ямку.':salt(i)?'Эта ямка искрится. Копай рядом с ней.':'Ямка пустая, рядом тоже пусто.';api.beep(300);draw();return}
 if(!t.h){msg='';api.beep(150);shake($('.dg-in'));draw();return}
 t.h--;t.b=t.b.slice(0,i)+'1'+t.b.slice(i+1);const k=m.u[i],f=m.f[k],win=f&&full(t,f);
 if(win){const[n,r,s]=FINDS[f.k];t.f|=1<<f.k;const p=T.pay(r);msg=`${n}! ${s||'Записка: '+any(LETTERS)}`;draw();burst(i,1);fly(k);if(all())lock=sec()+600;T.got(n.toLowerCase()+', '+p);return}
 if(f){msg=any(PART.filter(x=>x!=said));api.beep(560,.1);setTimeout(()=>api.beep(720,.1),90)}
 else if(i==m.crab){t.h=Math.min(CAP,t.h+2);msg='Краб! Он нашёл две чужие лопатки и отдал тебе.';api.chord([440,587])}
 else if(salt(i)){msg=any(SALT.filter(x=>x!=said));api.beep(430,.09)}else{msg=any(DRY.filter(x=>x!=said));api.beep(230,.09)}
 said=msg;api.save();draw();burst(i,!!f)};
const chest=()=>{if(sec()<lock||!all())return;const t=F(),r=PLACES[t.n%8][3];t.n++;t.s=seedNew();t.b=ZERO;const p=T.pay(r),had=root?.contains(document.activeElement);api.tell('dig',{n:t.n});lock=sec()+500;cur=0;msg=`Дальше ${PLACES[t.n%8][0]}. ${t.n%8?'Там свой сундук.':'Круг начался заново, песок уже другой.'}`;T.got(p);
 if(!root)return;const b=$('.dg-bd');b.classList.remove('dg-new');void b.offsetWidth;b.classList.add('dg-new');if(had)cells[0]?.focus({preventScroll:true})};
const help=()=>{api.plain(`<h2>Как копать</h2><div class="row"><span class="ic">${park('shovel')}</span><span>Одна ямка стоит одну лопатку. Лопатка появляется за каждые ${PER} энергии, потраченной за столом. В запас помещается ${CAP}.</span></div><div class="row"><span class="ic dg-hs">${BEACH.STAR}</span><span>Ямка искрится, если рядом, сбоку или наискосок, ещё что-то закопано.</span></div><div class="row"><span class="ic">${park('find',6)}</span><span>Откопай находку целиком, и она твоя. Соберёшь все, откроется сундук и новый пляж.</span></div><button class="btn mid" data-a="0">Копать</button>`);api.dlg(()=>api.close())};
const see=i=>{const[n,r,s]=FINDS[i],o=F().f>>i&1;api.plain(`<div class="dg-pic${o?'':' dg-no'}">${park('find',i)}</div><h2 class="tw-c">${o?n:'Ещё под песком'}</h2><p class="tw-c">${o?s||any(LETTERS):`Эта находка пока прячется. ${SIZE[i][0]*SIZE[i][1]>1?`Занимает мест: ${SIZE[i][0]*SIZE[i][1]}.`:'Она маленькая, одна ямка.'}`}</p>${o?`<p class="tw-c tw-sm">Каждый раз даёт: ${T.rText(r)}.</p>`:''}<button class="btn mid" data-a="0">Закрыть</button>`);api.dlg(()=>api.close())};
const click=e=>{const b=e.target.closest('[data-dig]');if(!b)return;const k=b.dataset.dig;
 if(k=='c'){const i=cells.indexOf(b);if(i>=0)dig(i)}else if(k=='chest')chest();else if(k=='help')help();else if(k=='desk')api.go?.('vb');else if(k.startsWith('see'))see(+k.slice(3));
 else if(k=='shelf'&&shelfOk()){F().g=1;T.got(T.pay(SHELF));root?.querySelector('[data-dig=see0]')?.focus({preventScroll:true})}};
const key=e=>{const i=cells.indexOf(document.activeElement);if(i<0)return;const d={ArrowLeft:i%W?-1:0,ArrowRight:i%W<W-1?1:0,ArrowUp:i>=W?-W:0,ArrowDown:i<N-W?W:0}[e.key];if(d==null)return;e.preventDefault();cells[cur].tabIndex=-1;cur=i+d;cells[cur].tabIndex=0;cells[cur].focus()};
return{id:'dig',name:'Клад на пляже',lvl:LVL,sec:'play',
 on:(ev,x)=>{if(ev!='spend'||api.lvl<LVL)return;const t=F();t.p+=T.num(x?.n,0,0,999);while(t.p>=PER&&t.h<CAP){t.p-=PER;t.h++}t.p=Math.min(t.p,PER-1)},
 tick(){},
 st:()=>{if(api.lvl<LVL)return'';const t=F();return all()?'Сундук пляжа ждёт':t.h?`${spade(t.h)}, пляж ${t.n%8+1} из 8`:`Лопатка через ${PER-t.p} ${PER-t.p==1?'энергию':'энергии'}`},
 dot:()=>api.lvl>=LVL&&!!(all()||shelfOk()),
 can:()=>{if(api.lvl<LVL)return false;const t=F();return all()||shelfOk()||t.h>=10&&t.v!=T.L()},
 mount:el=>{if(root!==el){root=el;msg='';cur=lock=0;el.innerHTML=FRAME;cells=[...el.querySelectorAll('.dg-c')];fx=BEACH.fx($('.dg-fx'));api.put($('.dg-fo'),park('foam'));el.addEventListener('click',click);el.addEventListener('keydown',key)}
  const t=F(),d=T.L();if(t.v!=d){t.v=d;api.save()}draw()},
 leave:()=>{fx?.stop();fx=null;root=null;cells=[]}}};

// ---------- Рыбалка на пирсе ----------
const FISH=api=>{
const T=api.T,{park,pets,any,rr}=BEACH,LVL=10,FREE=3,CAP=5,PER=3,K=12,NEW=5;
const RAR=[0,0,0,0,1,1,1,1,2,2,2,3],RN=['обычный житель','необычный житель','редкий житель','легенда'];
const PAY=[{c:2},{c:2},{e:1},{c:3},{c:3},{e:2},{c:3},{c:3},{c:6},{c:5,e:2},{c:7},{c:20,g:['cut']}],AW=[[4,{c:40,e:10}],[8,{c:60,g:['cut','tea2']}],[12,{c:150,g:['chest','thr'],k:1}]];
// Нрав по редкости: ширина зоны, скорость зоны, прибавка и убыль за секунду, рывки
const MOOD=[[.44,.13,14,4,0],[.38,.18,13,5,.25],[.33,.23,12,7,.4],[.3,.27,11,8,.55]];
const HELLO=['Познакомились и отпустили домой.','Сняли мерку и отпустили обратно.','Пожелали хорошего дня и отпустили.','Помахали вслед. Кажется, в ответ тоже.'],MISS=['Рыба ушла по делам, зато на крючке ракушка.','Сорвалась! А ракушка никуда не спешила.','Рыба оказалась хитрее. Ракушка тоже ничего.'],
 WAIT=['Тише. Рыба читает меню.','Поплавок дремлет. Ждём.','Кто-то там внизу думает.','Чайка тоже смотрит.'],EARLY=['Рано. Пусть подойдёт поближе.','Ещё нет. Поплавок сам скажет.'],LATE=['Рыба передумала. Сейчас вернётся.','Уплыла за подругой. Ждём.'],
 FEEL=['Попалась! Держи её в зелёном.','Ого, сильная! Держи в зелёном.','Вот это характер! Держи в зелёном.','Пирс скрипит! Там кто-то огромный.'],
 PULL=['Рыба устала и плывёт к пирсу.','Леска ослабла. Рыба задумалась.','Рыба разглядывает твои туфли.','Тихо. Рыба отдыхает.'],LET=['Рыба рвётся вглубь!','Леска звенит, как струна.','Удочка согнулась дугой.','Рыба вспомнила, что спешит.'];
const info=i=>{const f=typeof PETS=='object'&&PETS?.fishes?.[i]||[];return{n:f[0]||'Рыба',t:f[1]||'',a:+f[2]>0?+f[2]:10,b:+f[3]>0?+f[3]:30}},cm=m=>String(m/10).replace('.',',')+' см';
// S.fi: d местный день, u сколько бесплатных забросов ушло, k день, из которого часы вернули далеко назад, b наживка, o заказы до наживки,
// a лучший размер в мм по видам, c сколько раз встречали, g награды альбома битами, q [вид, размер] рыба, которая уже на крючке, n всего забросов,
// z забросы без редких, x промахи подряд, m режим (0 как в системе, 1 спокойный, 2 обычный), v день, когда заходили
let last;const norm=o=>{const t=T.obj(o)||{},{num,arr}=T,li=(a,m)=>{a=arr(a);return Array.from({length:K},(_,i)=>num(a[i],0,0,m))},a=li(t.a,9999),q=arr(t.q),ok=q.length==2&&Number.isInteger(q[0])&&q[0]>=0&&q[0]<K&&Number.isInteger(q[1])&&q[1]>0&&q[1]<1e4;
 return{d:num(t.d),k:num(t.k),u:num(t.u,0,0,FREE),b:num(t.b,0,0,CAP),o:num(t.o,0,0,PER-1),a,c:li(t.c,999).map((n,i)=>a[i]?Math.max(1,n):0),g:num(t.g,0,0,7),q:ok?[q[0],q[1]]:0,n:num(t.n,0,0,99999),z:num(t.z,0,0,999),x:num(t.x,0,0,3),m:num(t.m,0,0,2),v:num(t.v)}};
const F=()=>{const s=api.S;if(!last||s.fi!==last)last=s.fi=norm(s.fi);return last};
// Часы назад новых забросов не дают. Если они отстали больше чем на неделю, раньше они убегали вперёд: сегодня считаем отыгранным
const day=()=>{const t=F(),n=T.L();if(t.d-n>7){t.k=t.d;t.d=n;t.u=FREE}if(n>t.d){t.d=n;t.u=n==t.k?FREE:0}return n},left=()=>{const n=day(),t=F();return n<t.d?0:FREE-t.u};
const kinds=()=>F().a.filter(x=>x).length,award=()=>AW.findIndex(([n],i)=>kinds()>=n&&!(F().g>>i&1)),star=()=>T.seed(day()*17+3)()*8|0,easy=()=>{const m=F().m;return m==1||!m&&T.calm()};
const pick=()=>{const t=F(),n=t.n,r=Math.random()*100;if(n<2){const a=[0,1,2,3].filter(i=>!t.a[i]);return any(a.length?a:[0,1,2,3])}
 const L=n<10?0:t.a[11]?1.5:Math.min(15,2+Math.max(0,n-30)*.5),R=n<4?0:8+Math.max(0,t.z-8)*2,k=r<L?3:r<L+R?2:r<L+R+28?1:0,s=star(),w=RAR.map((q,i)=>q!=k?0:(t.a[i]?1:2.5)*(i==s?3:1));let v=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<K;i++)if(w[i]&&(v-=w[i])<=0)return i;return w.findIndex(x=>x)};
// ---------- сцена ----------
let root=null,fx=null,ph='idle',held=0,pids=new Set,raf=0,t0=0,tm=0,hold=0,keyed=0,card=null,lock=0,msg='',g={},R={},turn=null,sig='';
const $=q=>root?.querySelector(q),now=()=>performance.now(),live=()=>ph!='idle'&&ph!='card'&&ph!='turn',FL=[318,268];
const FISHI='<svg viewBox="0 0 48 32" aria-hidden="true"><path d="M3 5q9 5 11 9Q20 4 31 4q11 0 15 12-4 12-15 12-11 0-17-10-2 5-11 9 3-6 3-11T3 5z" fill="#ff7161" stroke="#7d1c38" stroke-width="2" stroke-linejoin="round"/><circle cx="37" cy="13" r="2.600" fill="#07333b"/><path d="M24 11q4 5 0 11" fill="none" stroke="#7d1c38" stroke-width="2" stroke-linecap="round"/></svg>';
const OVER=()=>{const f=pets('float');return`<svg class="fi-ov" viewBox="0 0 640 420" aria-hidden="true"><g class="fi-sw1"><path d="M0 0q16-13 38-6l14-9-4 15 4 15-14-9q-22 7-38-6z" fill="#07333b" opacity=".24"/></g><g class="fi-sw2"><path d="M0 0q12-10 28-5l10-7-3 12 3 12-10-7q-16 5-28-5z" fill="#07333b" opacity=".2"/></g><g class="fi-sha"><path d="M-34 0q20-19 48-8l20-13-6 21 6 21-20-13q-28 11-48-8z" fill="#052830" opacity=".5"/></g><path class="fi-line" fill="none" stroke="#fffdf4" stroke-width="2" opacity=".9"/><g class="fi-fl">${f?BEACH.at(f,-34,-62,68,84):'<circle r="12" fill="#ff7161" stroke="#fff" stroke-width="4"/>'}</g><path class="fi-rod" fill="none" stroke="#5a371d" stroke-width="11" stroke-linecap="round"/><path class="fi-rod" fill="none" stroke="#e0a563" stroke-width="5" stroke-linecap="round"/><path d="M596 372l22 56" stroke="#7d1c38" stroke-width="22" stroke-linecap="round"/><path d="M594 374l20 50" stroke="#ff7161" stroke-width="7" stroke-linecap="round"/></svg>`};
const FRAME=()=>`<div class="fi"><div class="fi-sc">${pets('pier')}${OVER()}<canvas class="fi-fx" aria-hidden="true"></canvas><div class="fi-ga" hidden aria-hidden="true"><div class="fi-tr"><i class="fi-zo"></i><b class="fi-mk">${FISHI}</b></div><div class="fi-pr"><i></i></div></div><b class="fi-ex" hidden aria-hidden="true">!</b><p class="fi-say" role="status"></p><div class="fi-card" hidden></div></div><div class="fi-ct"><button class="btn fi-go" data-fish="go"></button><div class="fi-two" hidden><button class="btn" data-fish="t1">Тянуть</button><button class="btn alt" data-fish="t0">Отпустить</button></div></div><div class="fi-cs"></div><div class="fi-al"></div></div>`;
const say=t=>{msg=t;api.put($('.fi-say'),t)};
// Удочка, леска, поплавок и тень рыбы: всё из нескольких чисел в g
const pose=()=>{const{b=0,s=0,x,y,sl=0,sx,sy,so=0,rt=0}=g,tx=440-46*b+s*84,ty=112+58*b-s*36,X=x??tx-4,Y=y??ty+92,d=`M612 420Q${566-34*b+s*30} ${236-14*b} ${tx} ${ty}`;for(const e of R.rod)e.setAttribute('d',d);
 R.fl.setAttribute('transform',`translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${rt.toFixed(1)})`);const q=Y-38;R.line.setAttribute('d',so>.4?`M${tx} ${ty}L${sx} ${sy-6}`:`M${tx} ${ty}Q${(tx+X)/2} ${(ty+q)/2+sl} ${X} ${q}`);
 R.sha.setAttribute('transform',`translate(${(sx??0).toFixed(1)} ${(sy??0).toFixed(1)}) scale(${g.fs||1})`);R.sha.style.opacity=so;R.fl.style.opacity=so>.4?0:1};
const rest=()=>{g=F().q?{x:FL[0],y:FL[1],sl:26}:{};if(root){R.ga.hidden=R.ex.hidden=true;root.firstElementChild.classList.remove('fi-on','fi-out','fi-in','fi-bite','fi-pl','fi-rare');pose()}};
const splash=(n,x,y,v=1)=>{if(T.calm()||!fx)return;const k=$('.fi-fx').clientWidth/640;fx.add(n,()=>({x:(x+rr(-16,16))*k,y:y*k,vx:rr(-120,120)*v*k*1.6,vy:rr(-330,-90)*v*k*1.6,g:900*k*1.6,r:rr(1.6,4.4),l:rr(.4,.8),c:any(['#ffffff','#d9f7f3','#a5dcd2'])}));fx.add(2,i=>({s:2,x:x*k,y:y*k,g:0,r:(46+i*26)*v*k*1.5,l:.7+i*.25,t:-i*.12,c:'#ffffff',a:.8}))};
const loop=()=>{cancelAnimationFrame(raf);t0=now();raf=requestAnimationFrame(frame)};
const frame=t=>{if(!root||!live())return;if(!root.offsetParent){release();ph='idle';msg='';rest();draw();return}if(!F().q){ph='idle';rest();draw();return}raf=requestAnimationFrame(frame);const dt=Math.min(.05,Math.max(0,(t-t0)/1e3));t0=t;if(T.busy()){hold=0;return}tm+=dt;STEP[ph]?.(dt);if(root&&live())pose()};
const bob=()=>{g.y=FL[1]+Math.sin(tm*2.6)*3;g.rt=Math.sin(tm*1.9)*5};
const STEP={
 fly:()=>{const p=Math.min(1,tm/.85),q=Math.max(0,(p-.3)/.7);g.s=p<.3?p/.3:Math.max(-.25,1-(p-.3)*5);if(p<.3){g.x=g.y=undefined;return}g.s=p>.6?-.25*(1-p)/.4:g.s;const e=1-(1-q)**1.6;g.x=520+(FL[0]-520)*e;g.y=170+(FL[1]-170)*e-90*Math.sin(Math.PI*q);g.rt=-200*(1-q);g.sl=-30;if(p>=1){splash(16,...FL);api.beep(300,.14);ph='wait';tm=0;plan();say(any(WAIT));draw()}},
 wait:()=>{bob();g.s=0;g.sl=26;if(g.nb.length&&tm>g.nb[0]){g.nb.shift();g.dip=tm;splash(3,FL[0],FL[1]+4,.45);api.beep(380,.05)}const d=tm-(g.dip??-9);if(d<.35)g.y+=11*Math.sin(Math.PI*d/.35);
  g.so=.32*Math.min(1,tm/g.at);g.sx=FL[0]+140*(1-Math.min(1,tm/g.at))+20;g.sy=FL[1]+52;g.fs=.8;if(tm>g.at){ph='bite';tm=0;R.ex.hidden=false;root.firstElementChild.classList.add('fi-bite');splash(18,...FL,1.1);api.beep(720,.16);setTimeout(()=>ph=='bite'&&api.beep(880,.16),130);try{navigator.vibrate?.(40)}catch{}say('Клюёт! Подсекай!');draw()}},
 bite:()=>{g.y=FL[1]+22+Math.sin(tm*22)*5;g.rt=Math.sin(tm*26)*14;g.sl=4;g.b=.25;if(tm>(F().n<4?3.4:2.4)){ph='wait';tm=0;g.b=0;plan(1);R.ex.hidden=true;root.firstElementChild.classList.remove('fi-bite');say(any(LATE));draw()}},
 pull:dt=>{const m=g.m;
  // рыба слушается пальца, но редкие иногда дёргают сами
  if(m[4]&&(g.jt-=dt)<0){g.jt=rr(1.4,2.8)/(.5+m[4]);g.jv=(g.h>.5?-1:1)*m[4];g.jd=.26;splash(7,g.sx,g.sy-14,.7)}if(g.jd>0)g.jd-=dt;
  const want=(hold?.6:-.5)+(g.jd>0?g.jv:0);g.v+=(want-g.v)*Math.min(1,dt*6.5);g.h+=g.v*dt;if(g.h<0||g.h>1){g.h=Math.max(0,Math.min(1,g.h));g.v*=-.2}
  if(tm>8){g.z=Math.min(.75,g.z+dt*.035);R.zo.style.height=100*g.z+'%';if(!g.old){g.old=1;say('Рыба устаёт. Зелёного стало больше!');g.st=1.6}}
  const z=g.z/2;g.zc=Math.max(z,Math.min(1-z,g.zc));const far=g.zt-g.zc;if(Math.abs(far)<.02||(g.zw-=dt)<0){g.zt=rr(Math.min(.5,z+.04),Math.max(.5,1-z-.04));g.zw=rr(1.3,2.6)}g.zc+=Math.sign(far)*Math.min(Math.abs(far),m[1]*dt*Math.min(1,tm/1.2));
  const d=g.h-g.zc,ok=Math.abs(d)<=z+.03;if(ok)g.p+=m[2]*dt;else if(tm>1.4){g.p-=m[3]*dt;g.miss+=dt}if(tm<3)g.p=Math.max(10,g.p);
  const s=Math.floor(g.p/12);if(ok&&s>g.sn){g.sn=s;api.beep(420+s*55,.05)}
  g.b=.45+.4*(hold?1:.35)+.05*Math.sin(tm*17);g.sx=FL[0]-10+96*Math.sin(tm*.9+g.f)*(1-g.h*.4);g.sy=FL[1]+66-54*g.h;g.fs=.9+.5*g.h+.12*RAR[F().q[0]];g.so=.75;if(hold&&Math.random()<dt*7)splash(2,g.sx,g.sy-12,.5);
  R.zo.style.bottom=100*(g.zc-z)+'%';R.mk.style.bottom=100*g.h+'%';R.pr.style.height=Math.max(0,Math.min(100,g.p))+'%';
  const c=ok?'fi-in':'fi-out',cl=root.firstElementChild.classList;if(!cl.contains(c)){cl.remove('fi-in','fi-out');cl.add(c)}
  g.st=(g.st||0)-dt;if(tm>1.5&&g.st<0){const k=ok?g.p>72?'Ещё чуть-чуть!':'Отлично, так и держи!':d<0?'Держи! Пусть поднимется.':'Отпусти! Пусть опустится.';if(k!=msg){say(k);g.st=.5}}
  if(g.p>=100)win();else if(g.p<=0)lose()}};
// Поклёвка: одно-два лёгких касания, потом поплавок уходит под воду
const plan=again=>{g.at=again?rr(1.4,2.2):rr(1.9,3.6);g.nb=again?[g.at*.55]:[g.at*.42,g.at*.74];g.dip=-9};
const grab=()=>{const t=F(),r=RAR[t.q[0]],m=MOOD[r];ph='pull';tm=0;R.ex.hidden=true;R.ga.hidden=false;const c=root.firstElementChild.classList;c.remove('fi-bite');c.add('fi-pl');c.toggle('fi-rare',r>1);
 Object.assign(g,{m,z:Math.min(.6,m[0]+(t.n<4?.12:t.n<9?.06:0)+t.x*.05),h:.38,v:0,zc:.42,zt:.5,zw:1.6,p:34,sn:2,jt:2.2,jd:0,jv:0,f:rr(0,6),miss:0,st:0});R.zo.style.height=100*g.z+'%';splash(20,...FL,1.2);api.chord([392,523]);say(FEEL[r]);draw()};
// ---------- заброс и улов ----------
const cast=()=>{if(ph!='idle'||now()<lock)return;const t=F(),n=left();
 if(!t.q){if(!n&&!t.b)return;const i=pick(),f=info(i),k=Math.random();t.q=[i,Math.max(1,Math.min(9999,Math.round(10*(f.a+(f.b-f.a)*(.15+.85*k*k)*rr(.92,1)))))];n?t.u++:t.b--;t.n++;api.save()}
 card=null;hold=0;tm=0;rest();for(const q of['.fi-ct','.fi-sc'])$(q).scrollIntoView({block:'nearest'});if(easy()){ph='turn';turn={ok:0,no:0,a:[]};next();$('.fi-two .btn').focus({preventScroll:true});return}
 R.go.focus({preventScroll:true});ph='fly';g={};root.firstElementChild.classList.add('fi-on');say('Лети, поплавок!');api.beep(520,.1);draw();loop()};
const finish=c=>{card=c;ph='card';lock=now()+650;held=hold;release();cancelAnimationFrame(raf);rest();msg=''};
const win=()=>{const t=F();if(!t.q)return;const[i,m]=t.q,f=info(i),fresh=!t.a[i],rec=!fresh&&m>t.a[i],clean=ph=='pull'&&g.miss<.05,at=[g.sx||FL[0],g.sy||FL[1]];t.q=0;t.a[i]=Math.max(t.a[i],m);t.c[i]=Math.min(999,t.c[i]+1);t.z=RAR[i]>1?0:t.z+1;t.x=0;
 const r={...PAY[i]};if(fresh)r.c=(r.c||0)+NEW;if(clean)r.c=(r.c||0)+1;const p=T.pay(r);api.tell('fish',{id:i});finish({i,m,fresh,rec,clean,r,s:any(HELLO)});splash(34,...at,1.5);T.got(p);leap()};
const lose=()=>{const t=F();if(!t.q)return;t.q=0;t.x=Math.min(3,t.x+1);t.z++;const r={c:1+(Math.random()*3|0)},p=T.pay(r);finish({i:-1,r,s:any(MISS)});T.got(p);leap()};
const leap=()=>{const e=$('.fi-card .fi-pc');if(!e||T.calm())return;e.animate([{transform:'translateY(70%) scale(.35) rotate(-50deg)',opacity:0},{transform:'translateY(-26%) scale(1.12) rotate(14deg)',opacity:1,offset:.55},{transform:'none',opacity:1}],{duration:720,easing:'cubic-bezier(.3,.7,.4,1)'})};
const free=()=>{if(now()<lock)return;const ok=card?.i>=0;card=null;ph='idle';lock=now()+300;msg=ok?'Плюх! Теперь расскажет своим.':'';if(ok){splash(22,...FL,1.2);api.beep(340,.12)}draw()};
// Спокойный режим: без реакции на время, четыре понятных решения
const next=()=>{const[a,b]=turn.a;turn.k=a!=null&&a===b?1-a:Math.random()*2|0;turn.a=[turn.k,a];turn.t=any((turn.k?PULL:LET).filter(x=>x!=turn.t));g={x:FL[0],y:FL[1]+(turn.k?0:16),sl:turn.k?26:0,b:turn.k?0:.5};say(turn.t);draw();pose()};
const answer=k=>{if(ph!='turn'||!F().q||now()<lock)return;lock=now()+160;if(k==turn.k){turn.ok++;api.beep(520+turn.ok*90)}else{turn.no++;api.beep(200)}const was=$('.fi-two').contains(document.activeElement);if(turn.ok>2)win();else if(turn.no>2)lose();else{next();return}if(was)R.go.focus({preventScroll:true})};
const press=()=>{if(ph=='wait'){if(tm>.25){say(any(EARLY));api.beep(240,.07);g.dip=tm}}else if(ph=='bite'){hold=1;grab()}else if(ph=='pull')hold=1;R.go.classList.toggle('fi-dn',!!hold)},release=()=>{hold=0;R.go?.classList.remove('fi-dn')};
// ---------- вид ----------
const pips=(n,m)=>`<span class="fi-pp" aria-hidden="true">${Array.from({length:m},(_,i)=>`<i${i<n?' class="on"':''}></i>`).join('')}</span>`;
const draw=()=>{if(!root)return;const A=document.activeElement,fo=root.contains(A)&&A.dataset.fish,t=F(),n=left(),put=api.put,no=ph=='idle'&&!t.q&&!n&&!t.b,go=R.go,two=ph=='turn';
 if(two&&!t.q){ph='idle';rest();draw();return}
 go.hidden=two;$('.fi-two').hidden=!two;if(go.dataset.fish!=(no?'desk':'go'))go.dataset.fish=no?'desk':'go';go.classList.toggle('alt',ph=='fly'||ph=='wait'||no);
 put(go,{idle:no?'К столу за наживкой':t.q?'Достать поплавок':'Закинуть удочку',fly:'Жди поклёвку',wait:'Жди поклёвку',bite:'Подсекай!',pull:'Держи и отпускай',card:card?.i>=0?'Отпустить в море':'Беру ракушку'}[ph]||'');
 if(ph=='idle')put($('.fi-say'),msg||(t.q?'Поплавок в воде, и там кто-то есть.':no?'На сегодня всё, рыба отсыпается. Завтра снова три заброса.':t.n?`Сегодня чаще клюёт: ${info(star()).n.toLowerCase()}.`:'Закинь удочку и жди поклёвку.'));
 $('.fi-say').hidden=ph=='card';$('.fi-say').setAttribute('aria-live',ph=='pull'?'off':'polite');
 const c=$('.fi-card');c.hidden=ph!='card';if(ph=='card'&&card){const k=card,f=k.i>=0?info(k.i):null;c.className='fi-card fi-r'+(f?RAR[k.i]:0);put(c,`<div class="fi-pc">${f?pets('fish',k.i):park('find',0)}</div><div class="fi-tx">${k.fresh?'<em>Новый вид!</em>':k.rec?'<em>Новый рекорд!</em>':k.clean?'<em>Чистая работа!</em>':''}<h3>${f?f.n:'Ракушка'}</h3>${f?`<small><b>${cm(k.m)}</b>, ${RN[RAR[k.i]]}</small>`:''}<p>${k.s}</p>${T.rIcons(k.r)}</div>`)}
 put($('.fi-cs'),two?`<div class="fi-tn"><b>Поймать: ${turn.ok} из 3</b>${pips(turn.ok,3)}<small>Рыба тянет, отпускай. Рыба отдыхает, тяни.</small></div>`:`<div role="img" aria-label="Забросов на сегодня: ${n} из ${FREE}"><b>Забросы</b>${pips(n,FREE)}<small>${n?`сегодня ещё ${n}`:'новые завтра'}</small></div><div role="img" aria-label="Наживка: ${t.b} из ${CAP}"><span class="fi-bi">${park('bait')}</span><b>Наживка</b>${pips(t.b,CAP)}<small>${t.b>=CAP?'запас полный':`ещё ${PER-t.o} ${api.plural(PER-t.o,'заказ','заказа','заказов')} до новой`}</small></div>`);
 const kn=kinds(),aw=award();put($('.fi-al'),`<h3>Альбом пирса</h3><p>Познакомились с ${kn} из ${K}<span class="bar"><i style="width:${kn/K*100}%"></i></span></p><div class="fi-aw">${AW.map(([m,r],i)=>{const o=t.g>>i&1;return`<div class="${o?'on':i==aw?'rdy':''}"><b>${m} ${api.plural(m,'вид','вида','видов')}</b>${T.rIcons(r)}${o?'<small>получено</small>':kn>=m?`<button class="btn" data-fish="aw${i}">Забрать</button>`:`<small>ещё ${m-kn}</small>`}</div>`}).join('')}</div><div class="fi-gr">${RAR.map((r,i)=>{const o=t.a[i],f=info(i);return`<button class="fi-k fi-r${r}${o?' on':''}" data-fish="see${i}" aria-label="${o?`${f.n}, лучший размер ${cm(o)}`:`Незнакомец, ${RN[r]}`}"><span>${pets('fish',i)}</span><b>${o?f.n:'Кто это?'}</b><small>${o?cm(o):RN[r].split(' ')[0]}</small></button>`}).join('')}</div><div class="fi-ft"><button class="btn alt" data-fish="mode" aria-pressed="${easy()}">Спокойный режим: ${easy()?'включён':'выключен'}</button><button class="btn alt" data-fish="help">Как ловить</button></div><p class="fi-nt">Всех, кого поймали, отпускаем обратно в море. Они не против познакомиться ещё раз.</p>`);if(fo&&!root.contains(document.activeElement))(root.querySelector(`[data-fish="${fo}"]`)||root.querySelector('[data-fish^=aw],[data-fish=mode]'))?.focus({preventScroll:true})};
const help=()=>{api.plain(`<h2>Как ловить</h2><div class="row"><span class="ic">${pets('float')||FISHI}</span><span>Закинь удочку и жди. Когда поплавок нырнёт и появится знак «!», нажми.</span></div><div class="row"><span class="ic">${FISHI}</span><span>Держишь кнопку: рыба поднимается. Отпускаешь: опускается. Держи её в зелёной зоне, пока полоска рядом не заполнится. На клавиатуре это пробел.</span></div><div class="row"><span class="ic">${park('bait')}</span><span>Каждый день есть ${FREE} заброса. Ещё одну наживку дают за каждые ${PER} заказа.</span></div><p>Не хочешь спешить? Включи под альбомом спокойный режим.</p><button class="btn mid" data-a="0">К воде</button>`);api.dlg(()=>api.close())};
const see=i=>{const t=F(),o=t.a[i],f=info(i),r=RAR[i];api.plain(`<div class="fi-big fi-r${r}${o?'':' fi-no'}">${pets('fish',i)}</div><h2 class="tw-c">${o?f.n:'Незнакомец'}</h2><p class="tw-c">${o?f.t:['Живёт у самого пирса. Скоро встретитесь.','Заходит сюда не каждый день.','Редкий гость. Чем дольше ловишь, тем он ближе.','О нём рассказывают у маяка. Говорят, приходит к терпеливым.'][r]}</p>${o?`<p class="tw-c tw-sm">Лучший размер: ${cm(o)}. Встречались: ${t.c[i]} ${api.plural(t.c[i],'раз','раза','раз')}. Это ${RN[r]}.</p>`:''}<button class="btn mid" data-a="0">Закрыть</button>`);api.dlg(()=>api.close())};
const click=e=>{if(held){held=0;if(e.detail)return}const b=e.target.closest('[data-fish]');if(!b){if(e.target.closest('.fi-sc')&&ph=='idle'&&(F().q||left()||F().b))cast();return}const k=b.dataset.fish;
 if(k=='go'){if(ph=='idle')cast();else if(ph=='card')free()}else if(k=='desk')api.go?.('vb');else if(k=='t1'||k=='t0')answer(+k[1]);else if(k=='help')help();else if(k.startsWith('see'))see(+k.slice(3));
 else if(k=='mode'){if(ph!='idle'&&ph!='card'){api.toast('Сначала достань рыбу');return}F().m=easy()?2:1;api.save();draw()}
 else if(k.startsWith('aw')){const i=+k[2],t=F();if(!AW[i]||kinds()<AW[i][0]||t.g>>i&1)return;t.g|=1<<i;T.got(T.pay(AW[i][1]))}};
const zone=e=>e.target.closest('.fi-sc,.fi-go');
const wire=el=>{el.addEventListener('click',click);
 el.addEventListener('pointerdown',e=>{held=0;if(e.button||!live()||!zone(e))return;try{e.target.setPointerCapture(e.pointerId)}catch{}keyed=0;if(e.isPrimary)pids.clear();pids.add(e.pointerId);press()});
 for(const x of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(x,e=>{if(pids.delete(e.pointerId)&&!pids.size)release()});el.addEventListener('focusout',()=>keyed&&release());
 // Долгое касание во время ловли не должно выделять текст и открывать меню
 el.addEventListener('touchstart',e=>{if(live()&&zone(e)&&e.cancelable)e.preventDefault()},{passive:false});el.addEventListener('contextmenu',e=>{if(zone(e))e.preventDefault()});
 el.addEventListener('mousedown',e=>{if(e.target.closest('.fi-sc'))e.preventDefault()});
 el.addEventListener('keydown',e=>{if(e.key!=' '&&e.key!='Enter')return;if(!e.repeat)held=0;else if(e.target.closest('.fi-go')){e.preventDefault();return}if(!live()||e.target.closest('button')&&!zone(e))return;e.preventDefault();if(!e.repeat){keyed=1;press()}});
 el.addEventListener('keyup',e=>{if((e.key==' '||e.key=='Enter')&&live()){e.preventDefault();release()}else if(e.key==' '&&hold)release()})};
return{id:'fish',name:'Рыбалка на пирсе',lvl:LVL,sec:'play',
 on:ev=>{if(ev!='give'||api.lvl<LVL)return;const t=F();if(++t.o>=PER){if(t.b<CAP){t.b++;t.o=0}else t.o=PER-1}},
 tick:()=>{if(!root||ph!='idle')return;const s=day()+'|'+left();if(sig!=s){sig=s;draw()}},
 st:()=>{if(api.lvl<LVL)return'';const t=F(),n=left();return award()>=0?'Награда за альбом ждёт':t.q?'Поплавок ещё в воде':n?`Забросов на сегодня: ${n}`:t.b?`Наживки: ${t.b}`:`Альбом: ${kinds()} из ${K}`},
 dot:()=>api.lvl>=LVL&&award()>=0,
 can:()=>{if(api.lvl<LVL)return false;return award()>=0||left()==FREE&&F().v!=day()},
 mount:el=>{if(root!==el){root=el;ph='idle';card=turn=null;msg='';hold=lock=0;el.innerHTML=FRAME();R={rod:el.querySelectorAll('.fi-rod'),line:$('.fi-line'),fl:$('.fi-fl'),sha:$('.fi-sha'),ga:$('.fi-ga'),zo:$('.fi-zo'),mk:$('.fi-mk'),pr:$('.fi-pr i'),ex:$('.fi-ex'),go:$('.fi-go')};fx=BEACH.fx($('.fi-fx'));wire(el);rest()}
  const t=F(),d=day();if(t.v!=d){t.v=d;api.save()}sig=d+'|'+left();draw()},
 leave:()=>{cancelAnimationFrame(raf);fx?.stop();fx=null;root=null;R={};ph='idle';card=turn=null;hold=0;g={}}}};
