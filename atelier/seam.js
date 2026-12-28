// «Читай шов» (SEAM) и полка Мики (SHELF). Стили обоих в seam.css
const SEAM=api=>{
const T=api.T,{num,obj}=T;
// Швы: заголовок, слова по строкам, цвет нитки, конец. open() принимает номер или такой же объект со своими словами
const SEAMS=[
{t:'Шов под заплатой',w:['МЫ ВСЕ','УТОНУЛИ'],c:'#d5403c',end:'Вот что было под заплатой.'},
{t:'Метка на изнанке',w:['ВОСПИТАННИЦА'],c:'#1f6f9c',end:'Имени нет. Только это слово.'}];
// Буквы одной нитью: ширина и путь в клетке высотой 100. M прокол без стежка, L прямо, C дуга
const O='M30 0C8 0 0 22 0 50C0 78 8 100 30 100C52 100 60 78 60 50C60 22 52 0 30 0',Z='M4 14C14 -6 52 -4 50 24C49 40 36 48 20 48C42 48 56 56 56 74C56 104 14 106 2 84',YI='M4 0L4 100L56 0L56 100';
const ABC={А:[60,'M0 100L30 0L60 100M12 62L48 62'],Б:[58,'M52 0L4 0L4 100L30 100C64 100 64 44 30 44L4 44'],В:[56,'M4 100L4 0L28 0C54 0 54 47 28 47L4 47M28 47C64 47 64 100 28 100L4 100'],Г:[52,'M4 100L4 0L52 0'],Д:[66,'M0 118L0 100L66 100L66 118M12 100C22 70 22 40 22 0L54 0L54 100'],
Е:[52,'M52 0L4 0L4 100L52 100M4 50L44 50'],Ё:[52,'M52 0L4 0L4 100L52 100M4 50L44 50M12 -20L20 -20M36 -20L44 -20'],Ж:[76,'M2 0L38 50L2 100M38 0L38 100M74 0L38 50L74 100'],З:[56,Z],И:[60,YI],Й:[60,YI+'M18 -24C22 -12 38 -12 42 -24'],К:[56,'M4 0L4 100M52 0L4 52L54 100'],Л:[58,'M0 100C16 92 16 50 16 0L56 0L56 100'],
М:[70,'M2 100L6 0L35 66L64 0L68 100'],Н:[60,'M4 0L4 100M4 50L56 50M56 0L56 100'],О:[60,O],П:[60,'M4 100L4 0L56 0L56 100'],Р:[56,'M4 100L4 0L30 0C64 0 64 54 30 54L4 54'],С:[56,'M56 16C44 -6 2 -8 2 50C2 108 44 106 56 84'],Т:[60,'M0 0L60 0M30 0L30 100'],У:[58,'M2 0L30 56M58 0L30 56C22 84 16 102 2 98'],
Ф:[76,'M38 0L38 100M38 14C-10 14 -10 76 38 76M38 14C86 14 86 76 38 76'],Х:[60,'M2 0L58 100M58 0L2 100'],Ц:[66,'M4 0L4 100L64 100L64 118M52 0L52 100'],Ч:[56,'M4 0C4 40 8 56 52 50M52 0L52 100'],Ш:[76,'M4 0L4 100L72 100L72 0M38 0L38 100'],Щ:[84,'M4 0L4 100L82 100L82 118M37 0L37 100M70 0L70 100'],
Ъ:[64,'M0 0L16 0L16 100L38 100C68 100 68 46 38 46L16 46'],Ы:[76,'M4 0L4 100L26 100C58 100 58 46 26 46L4 46M72 0L72 100'],Ь:[56,'M6 0L6 100L30 100C64 100 64 46 30 46L6 46'],Э:[60,'M2 14C16 -8 58 -6 58 50C58 106 16 108 2 86M18 50L58 50'],Ю:[86,'M4 0L4 100M4 50L28 50M56 0C34 0 28 24 28 50C28 76 34 100 56 100C78 100 84 76 84 50C84 24 78 0 56 0'],Я:[56,'M52 100L52 0L28 0C-6 0 -6 54 28 54L52 54M28 54L2 100'],
'-':[46,'M6 50L40 50'],0:[60,O],1:[38,'M6 24L32 0L32 100'],2:[58,'M4 26C8 -8 54 -6 54 28C54 54 20 74 4 100L56 100'],3:[56,Z],4:[60,'M42 100L42 0L2 68L58 68'],5:[58,'M52 0L10 0L8 44C34 32 58 46 56 70C54 104 14 106 2 84'],6:[60,'M48 2C20 14 4 40 4 68C4 110 56 110 56 70C56 36 10 36 4 68'],7:[56,'M2 0L56 0L22 100'],8:[60,'M30 46C0 42 0 0 30 0C60 0 60 42 30 46C-6 50 -6 100 30 100C66 100 66 50 30 46'],9:[60,'M12 98C40 86 56 60 56 32C56 -10 4 -10 4 30C4 64 50 64 56 32']};
const GAP=24,SPC=54,ROW=168,STEP=30,TONE=[0,3,5,7,10];
// Путь в проколы: up значит «игла вышла в новом месте», s номер прямого куска
const holes=(d,x,y)=>{const a=[];let p,s=0;for(const[,c,n]of d.matchAll(/([MLC])([^MLC]+)/g)){const v=n.trim().split(/\s+/).map(Number),e=v.slice(-2);s++;
 if(c=='M'){const q=a[a.length-1];if(!q||q.x!=x+e[0]||q.y!=y+e[1])a.push({x:x+e[0],y:y+e[1],up:1,s})}
 else{const f=c=='L'?t=>[p[0]+(e[0]-p[0])*t,p[1]+(e[1]-p[1])*t]:t=>[0,1].map(i=>(1-t)**3*p[i]+3*t*(1-t)**2*v[i]+3*t*t*(1-t)*v[2+i]+t**3*e[i]);
  let len=0,o=p;for(let i=1;i<9;i++){const q=f(i/8);len+=Math.hypot(q[0]-o[0],q[1]-o[1]);o=q}const m=Math.max(1,Math.round(len/STEP));for(let i=1;i<=m;i++){const q=f(i/m);a.push({x:x+q[0],y:y+q[1],s:c=='L'?s:s+i/99})}}
 p=e}return a};
const layout=w=>{const L=[];let W=0;const rows=w.map((r,j)=>{let x=0;const l=[];for(const ch of r.toUpperCase()){const g=ABC[ch];if(!g){if(x)x+=SPC-GAP;continue}l.push({ch,x,y:j*ROW,w:g[0],d:g[1]});x+=g[0]+GAP}x-=GAP;W=Math.max(W,x);return[l,x]});
 for(const[l,x]of rows)for(const g of l){g.x+=(W-x)/2;g.h=holes(g.d,g.x,g.y);L.push(g)}return{L,W,H:(w.length-1)*ROW+100}};
// S.sm: w слова начатого шва, l сколько букв уже прошито, e спокойный режим
const norm=o=>{const t=obj(o)||{};return{w:typeof t.w=='string'?t.w.slice(0,80):'',l:num(t.l,0,0,80),e:t.e==1?1:0}};
let last;const F=()=>{const s=api.S;if(!last||s.sm!==last)last=s.sm=norm(s.sm);return last};
const buzz=p=>{if(api.S.snd)try{navigator.vibrate?.(p)}catch{}};
// ---------- вид ----------
let G=null;const $=q=>G.el.querySelector(q);
const cur=()=>G.M.L[G.l],at=()=>cur()?.h[G.i],prev=()=>G.i?cur().h[G.i-1]:null;
const NEEDLE='<path d="M1.500-1.500L46-52c5-6 13-2 9 5L3 1z" fill="#5a7d86" transform="translate(3 4)" opacity=".28"/><path d="M0 0L44-51c5-6 13-1 8 5z" fill="#eef6f4" stroke="#48707a" stroke-width="1.600" stroke-linejoin="round"/><path d="M44-45l5-5" stroke="#48707a" stroke-width="3" stroke-linecap="round"/><path d="M4-5L40-46" stroke="#fff" stroke-width="1.500" opacity=".9"/>';
const stitch=(a,b,n)=>{const d=Math.hypot(b.x-a.x,b.y-a.y)||1,k=Math.min(4,d/4),ux=(b.x-a.x)/d*k,uy=(b.y-a.y)/d*k,p=`M${(a.x+ux).toFixed(1)} ${(a.y+uy).toFixed(1)}L${(b.x-ux).toFixed(1)} ${(b.y-uy).toFixed(1)}`;return`<g class="sm-s${n?' new':''}"><path class="a" d="${p}"/><path class="b" pathLength="1" d="${p}"/><path class="c" d="${p}"/></g>`};
const sewn=(g,n)=>{let h='';for(let i=1;i<n;i++)if(!g.h[i].up)h+=stitch(g.h[i-1],g.h[i]);return h};
const box=()=>{const M=G.M;return`<div class="sm"><div class="sm-hd"><small>Читай шов</small><h2>${G.o.t}</h2><p class="sm-say" aria-live="polite"></p></div>
<div class="sm-cl" tabindex="0" role="button" aria-label="Ткань со швом. Пробел или Enter делает следующий стежок"><svg width="100%" height="100%" aria-hidden="true"><defs><pattern id="sm-tx" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0h5v5H0z" fill="#c9cdc3"/><path d="M0 0h2.500v2.500H0zM2.500 2.500H5V5H2.500z" fill="#d6d9cf"/><path d="M0 2.500h2.500M2.500 0H5" stroke="#b7bdb4" stroke-width=".5"/></pattern><radialGradient id="sm-li"><stop offset=".5" stop-color="#07333b" stop-opacity="0"/><stop offset="1" stop-color="#07333b" stop-opacity=".38"/></radialGradient></defs>
<g class="sm-w" style="--th:${G.o.c}"><rect x="-900" y="-900" width="${M.W+1800}" height="${M.H+1800}" fill="url(#sm-tx)"/><g class="sm-hem"><rect x="-70" y="-62" width="${M.W+140}" height="${M.H+128}" rx="16"/><rect x="-60" y="-52" width="${M.W+120}" height="${M.H+108}" rx="10"/></g><g class="sm-h">${M.L.map((g,j)=>`<g>${g.h.map(p=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.200"/>`).join('')}</g>`).join('')}</g><g class="sm-l">${M.L.map((g,j)=>`<g>${j<G.l?sewn(g,g.h.length):''}</g>`).join('')}</g>
<path class="sm-gd"/><g class="sm-nx"><circle class="r" r="13"/><circle class="o" r="5"/></g><path class="sm-th"/><g class="sm-ne"><g>${NEEDLE}</g></g></g><rect class="sm-lt" width="100%" height="100%" fill="url(#sm-li)"/></svg></div>
<div class="sm-ft"><div class="sm-rd" role="img"></div><div class="sm-bt"><button class="btn alt" data-sm="e"></button><button class="btn alt" data-sm="x">Пропустить</button><button class="btn" data-sm="ok" hidden>Дальше</button></div></div></div>`};
// Камера: активная буква крупно, в конце весь шов целиком
const cam=(jump)=>{const c=$('.sm-cl'),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const g=cur(),M=G.M,b=g?[g.x,g.y,g.w,100]:[-46,-38,M.W+92,M.H+80];
 const s=G.s=g?Math.max(1.1,Math.min((w-96)/84,(h-84)/122,3.4)):Math.min(w/b[2],h/b[3],2.2);G.x=w/2-(b[0]+b[2]/2)*s;G.y=h/2-(b[1]+b[3]/2)*s;G.w=w;G.h=h;const e=$('.sm-w');e.classList.toggle('jump',!!jump);e.style.transform=`translate(${G.x.toFixed(1)}px,${G.y.toFixed(1)}px) scale(${s.toFixed(3)})`;if(jump)void e.getBoundingClientRect()};
const put=(x,y)=>{const n=$('.sm-ne'),p=prev();n.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);const X=x+48/G.k(),Y=y-49/G.k();n.firstChild.setAttribute('transform',`scale(${(1/G.k()).toFixed(3)})`);$('.sm-th').setAttribute('d',p?`M${p.x} ${p.y}Q${(p.x+X)/2} ${Math.max(p.y,Y)+26} ${X} ${Y}`:'')};
const stopDemo=()=>{G.dm?.cancel();G.dm=null;clearTimeout(G.id)};
// Подсказка сама ведёт иглу по ближайшим стежкам, пока игрок думает
const demo=()=>{stopDemo();if(!G||!at()||G.dn)return;const g=cur(),a=[];const p=prev();if(p)a.push(p);for(let i=G.i;i<g.h.length&&a.length<4;i++){if(i>G.i&&g.h[i].up)break;a.push(g.h[i])}
 $('.sm').classList.add('hint');if(T.calm()||a.length<2)return;const e=$('.sm-ne').firstChild,q=a[0],o=prev()||at(),s=1/G.k();try{G.dm=e.animate([...a.map((h,i)=>({transform:`translate(${h.x-o.x}px,${h.y-o.y}px) scale(${s})`,opacity:i?1:.2,offset:.1+.7*i/(a.length-1)})),{transform:`translate(${a[a.length-1].x-o.x}px,${a[a.length-1].y-o.y}px) scale(${s})`,opacity:0,offset:1}],{duration:500+a.length*330,iterations:1/0,easing:'ease-in-out'})}catch{}};
const wait=(t=4500)=>{clearTimeout(G.id);G.id=setTimeout(demo,t)};
const mark=()=>{const h=at(),p=prev(),n=$('.sm-nx'),g=$('.sm-gd');n.style.display=h?'':'none';g.style.display=h?'':'none';if(!h){$('.sm-ne').style.display=$('.sm-th').style.display='none';return}
 n.setAttribute('transform',`translate(${h.x} ${h.y}) scale(${(1.9/G.k()).toFixed(3)})`);g.setAttribute('d',p?`M${p.x} ${p.y}L${h.x} ${h.y}`:'');if(!G.dn){const q=p||h;put(q.x,q.y)}};
const read=()=>{let h='',n=0;const txt=[];for(const r of G.o.w){let u='';for(const ch of r.toUpperCase()){if(!ABC[ch]){h+='<i class="g"></i>';u+=' ';continue}const on=n<G.l;h+=`<i class="${on?'on':n==G.l?'now':''}">${on?ch:''}</i>`;u+=on?ch:'_';n++}h+='<i class="g"></i>';txt.push(u)}
 const e=$('.sm-rd');api.put(e,h.replace(/<i class="g"><\/i>$/,''));e.setAttribute('aria-label',G.l?'Уже читается: '+txt.join(' ').replace(/_+/g,' … '):'Пока ничего не читается')};
const say=t=>api.put($('.sm-say'),t);
const ease=()=>{const e=F().e,b=$('[data-sm=e]');api.put(b,'Спокойный режим');b.setAttribute('aria-pressed',!!e);$('.sm').classList.toggle('easy',!!e);if(!G.fin)say(e?'Нажимай куда угодно или держи: стежок ляжет сам.':'Веди иглу от точки к точке. Можно и просто нажимать.')};
// ---------- стежки ----------
const tone=()=>{const n=performance.now();if(n-(G.bt||0)<45)return;G.bt=n;const i=G.i,k=TONE[i%5]+12*(i/5|0);api.beep(196*2**((k%36)/12),.16,'triangle')};
const sew=()=>{const g=cur(),h=at();if(!h||G.fin)return false;const p=prev();if(p&&!h.up){const w=$('.sm-l').children[G.l];w.insertAdjacentHTML('beforeend',stitch(p,h,1))}
 $('.sm-h').children[G.l].children[G.i].classList.add('on');tone();buzz(9);G.i++;G.bad=0;$('.sm').classList.remove('hint','lost');stopDemo();
 if(G.i>=g.h.length)letter();else{mark();wait(G.dn?6000:4500)}return true};
const letter=()=>{const w=$('.sm-l').children[G.l];w.classList.add('ok');G.l++;G.i=0;const t=F();t.w=G.key;t.l=G.l;api.save();read();G.lt=performance.now();if(!cur()){finish();return}
 api.chord([392,587]);buzz(20);const g=G;setTimeout(()=>{if(G!=g||g.fin)return;cam();mark();wait(G.dn?6000:3500)},T.calm()?0:170);$('.sm-nx').style.display='none'};
const finish=q=>{G.fin=1;stopDemo();stop();$('.sm').classList.add('fin');$('.sm').classList.remove('hint','lost');mark();read();say(G.o.end||'Прочитано.');cam();const g=G;api.chord(q?[392,523,659]:[392,494,587,784,988]);buzz([20,50,40]);
 $('[data-sm=e]').hidden=$('[data-sm=x]').hidden=true;const b=$('[data-sm=ok]');b.hidden=false;b.disabled=true;setTimeout(()=>{if(G!=g)return;b.disabled=false;b.focus({preventScroll:true})},T.calm()?350:800)};
const skip=()=>{if(G.fin)return;G.M.L.forEach((g,j)=>{if(j>=G.l){$('.sm-l').children[j].innerHTML=sewn(g,g.h.length);for(const c of $('.sm-h').children[j].children)c.classList.add('on')}});G.l=G.M.L.length;G.i=0;finish(1)};
const over=()=>{const g=G,t=F();t.w='';t.l=0;api.save();G.ro.disconnect();stopDemo();stop();G=null;api.close();g.done?.()};
const miss=()=>{if(++G.bad==1)api.beep(150,.08);if(G.bad>1)$('.sm').classList.add('lost','hint')};
// ---------- палец, мышь, клавиши ----------
const stop=()=>{if(!G)return;clearInterval(G.hold);G.hold=0;G.dn=0};
const world=e=>{const r=G.r;return{x:(e.clientX-r.left-G.x)/G.s,y:(e.clientY-r.top-G.y)/G.s}};
const near=(p,h)=>Math.hypot(p.x-h.x,p.y-h.y)*G.s;
// Расстояние от прокола до пройденного отрезка: быстрый росчерк не пропускает точек
const pass=(a,b,h)=>{const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,((h.x-a.x)*dx+(h.y-a.y)*dy)/l)):0;return[Math.hypot(a.x+dx*t-h.x,a.y+dy*t-h.y)*G.s,t]};
const HIT=26,rad=()=>Math.max(HIT,Math.min(34,STEP*G.s*.42));
const drag=(a,b)=>{let t0=0,n=0;while(at()&&!G.fin&&n<9){const g=cur(),i=G.i;let ok=0;for(let k=0;k<3&&g.h[i+k];k++){if(k&&g.h[i+k].up)break;const[d,t]=pass(a,b,g.h[i+k]);if(d<(k?rad()*.62:rad())&&t>=t0-.001){t0=t;ok=k+1;break}}
  if(!ok)break;const l=G.l;while(ok--)sew();n++;G.far=0;if(G.l!=l)return}};
const down=e=>{if(e.button||!e.isPrimary||G.fin)return;const c=$('.sm-cl');e.preventDefault();c.focus({preventScroll:true});try{c.setPointerCapture(e.pointerId)}catch{}G.r=c.getBoundingClientRect();G.dn=1;G.pid=e.pointerId;G.far=0;stopDemo();$('.sm').classList.remove('hint');
 if(F().e){sew();const g=G;clearInterval(G.hold);let w=2;G.hold=setInterval(()=>{if(G!=g||!g.dn||document.hidden){stop();return}if(w-->0||performance.now()-(G.lt||0)<420)return;sew()},150);return}
 if(performance.now()-(G.lt||0)<170&&!G.i){G.p=world(e);return}
 const p=G.p=world(e),g=cur(),R=rad()*1.25;let k=-1,d=R;for(let i=G.i;i<g.h.length;i++){if(i>G.i&&(g.h[i].up||g.h[i].s!=at().s))break;const q=near(p,g.h[i]);if(q<d-.5){d=q;k=i}}
 if(k>=0){const l=G.l;while(G.l==l&&G.i<=k)sew()}else if(!prev()||near(p,prev())>R)miss();else wait();if(at())put(p.x,p.y)};
const move=e=>{if(!G.dn||e.pointerId!=G.pid||F().e||G.fin)return;const l=e.getCoalescedEvents?.()||[],a=l.length?l:[e];for(const q of a){const p=world(q);if(performance.now()-(G.lt||0)<170&&!G.i){G.p=p;continue}const s=G.l+':'+G.i;drag(G.p,p);G.far=s==G.l+':'+G.i?G.far+near(p,G.p):0;G.p=p;if(G.fin)return;if(G.far>420){G.far=0;miss()}}if(at())put(G.p.x,G.p.y)};
const up=e=>{if(!G.dn||e.pointerId!=G.pid)return;stop();if(!G.fin){mark();wait(G.bad>1?250:3000)}};
const wire=el=>{const c=$('.sm-cl');c.addEventListener('pointerdown',down);c.addEventListener('pointermove',move);for(const x of['pointerup','pointercancel','lostpointercapture'])c.addEventListener(x,e=>G&&up(e));
 for(const x of['touchstart','touchmove'])c.addEventListener(x,e=>e.cancelable&&e.preventDefault(),{passive:false});c.addEventListener('contextmenu',e=>e.preventDefault());
 c.addEventListener('keydown',e=>{if(![' ','Enter','ArrowRight','ArrowDown'].includes(e.key))return;e.preventDefault();const n=performance.now();if(G.fin||e.repeat&&n-(G.kt||0)<90)return;if(n-(G.lt||0)<(e.repeat?420:170)&&!G.i)return;G.kt=n;sew()});
 // Escape здесь ничего не бросает: он только переводит на кнопку «Пропустить»
 el.addEventListener('keydown',e=>{if(e.key=='Escape'){e.stopPropagation();$(G.fin?'[data-sm=ok]':'[data-sm=x]').focus()}});
 el.addEventListener('click',e=>{const b=e.target.closest('[data-sm]');if(!b||!G)return;const k=b.dataset.sm;if(k=='x')skip();else if(k=='ok')over();else{const t=F();t.e=t.e?0:1;api.save();api.beep(520);ease();if(e.detail)$('.sm-cl').focus({preventScroll:true})}})};
return{on:()=>!!G,open:(k,done)=>{const o=typeof k=='object'&&k?k:SEAMS[k]||SEAMS[0],w=[].concat(o.w||[]).filter(x=>[...String(x).toUpperCase()].some(c=>ABC[c]));if(!w.length){done?.();return}
 const t=F(),key=w.join(' ').slice(0,80);if(G){G.ro.disconnect();stopDemo();stop()}G={o:{c:'#d5403c',t:'Шов',...o,w},key,done,M:layout(w),i:0,bad:0,far:0,k:()=>Math.max(.7,G.s)};G.l=t.w==key&&t.l<G.M.L.length?t.l:0;
 api.plain(box());const d=document.getElementById('dlg');d.classList.add('sm-on');G.el=d.querySelector('.sm').parentNode;wire($('.sm'));for(const c of[...$('.sm-h').children].slice(0,G.l))for(const q of c.children)q.classList.add('on');
 cam(1);read();ease();mark();const g=G;G.ro=new ResizeObserver(()=>{if(G!=g)return;const c=$('.sm-cl');if(c.clientWidth==G.w&&c.clientHeight==G.h)return;cam(1);mark();G.r=c.getBoundingClientRect()});G.ro.observe($('.sm-cl'));$('.sm-cl').focus({preventScroll:true});wait(700)}}};

// ---------- Полка Мики ----------
// open: когда полка уже есть (по умолчанию после первой сцены четвёртой главы)
const SHELF=(api,open=()=>api.S.cap>3||api.S.cap==3&&api.S.sc>0)=>{
const T=api.T,{num,obj}=T,N=8,TOP=6,GIFT={c:150,e:30,g:['chest','thr']};
const COME=['Агата говорит, это обрезок. А я говорю, это начало.','Пальцев уколола три. Осталось семь.','Нитка кончилась раньше, чем я.','Положу сюда. Если криво, долго не смотри.','Это был рукав. Он не справился.','Зашила дырку. Рядом появилась ещё одна, сама.','Край ровный. С той стороны, где не я резала.','Ольха видела, как я шью. Сказала «ого». Я считаю, хорошее «ого».','Узелок большой, чтобы не убежал.'];
const MADE=['','','Мешочек. Кривой, зато с дном.','Фартук для куклы. Куклы пока нет, пусть ждёт.','Шапка. Уши помещаются, если по очереди.','Варежки. Обе левые. Я так и хотела.'];
const LONE=['','Лоскут пока один. Ему скучно.','Мешочку нужен второй. Туда положу первый.','Фартук один, а кукол бывает две.','Шапку не трогай, она думает.','Варежки есть. Осталось найти такие же.'];
// S.mi: d день последней вещи, b восемь мест (уровень или 0), n сшитые платья, k сколько вещей она принесла
const norm=o=>{const t=obj(o)||{},b=Array.isArray(t.b)?t.b:[];return{d:num(t.d,-1,-1),b:Array.from({length:N},(_,i)=>num(b[i],0,0,TOP-1)),n:num(t.n,0,0,999),k:num(t.k)}};
let last,el=null,msg='',fresh=-1,ft=0;const F=()=>{const s=api.S;if(!last||s.mi!==last)last=s.mi=norm(s.mi);return last};
const art=l=>{try{return api.item('m',l)}catch{return''}},name=l=>api.ITEMS.m?.[l-1]?.[0]||'Вещь';
const buzz=p=>{if(api.S.snd)try{navigator.vibrate?.(p)}catch{}};
// Часы ушли назад: больше чем на неделю, начинаем считать с сегодняшнего дня, меньше ждём
const due=()=>{const t=F(),n=T.L();if(t.d-n>7){t.d=n;api.save()}return n>t.d&&t.b.includes(0)};
const twin=i=>{const b=F().b;return b[i]?b.findIndex((v,j)=>j!=i&&v==b[i]):-1};
const take=()=>{const t=F(),i=t.b.indexOf(0);t.b[i]=1;t.d=T.L();msg=COME[t.k%COME.length];t.k++;fresh=i;ft=Date.now();api.save()};
const face=m=>{try{return api.CAST.mika?api.face('mika',m,'face'):''}catch{return''}};
const draw=()=>{if(!el?.isConnected)return;const on=open();el.hidden=!on;if(!on)return;const t=F();if(due()){take();api.beep(520,.1,'triangle')}
 const pr=t.b.some((v,i)=>twin(i)>=0),full=!t.b.includes(0),fc=face('happy'),fo=el.contains(document.activeElement)?document.activeElement.dataset.mi:null;
 api.put(el,`<div class="mi-hd">${fc?`<span class="p">${fc}</span>`:''}<div><h2>Полка Мики</h2><p aria-live="polite">${msg?`«${msg.replace(/\.$/,'')}»${/[.]$/.test(msg)?'.':''}`:pr?'Нажми на вещь, у которой есть пара.':'Каждый день Мика кладёт сюда что-нибудь своё.'}</p></div>${t.n?`<div class="mi-dr" role="img" aria-label="${name(TOP)}">${art(TOP)}</div>`:''}</div>
<div class="mi-b" role="group" aria-label="Полка Мики, восемь мест">${t.b.map((v,i)=>v?`<button class="mi-c${twin(i)>=0?' pr':''}${i==fresh?' new':''}" data-mi="${i}" aria-label="${name(v)}${twin(i)>=0?', есть пара, соединить':''}">${art(v)}</button>`:'<span class="mi-c"></span>').join('')}</div>
<small class="mi-ft">${full?pr?'Места нет. Соедини одинаковые, и Мика принесёт ещё.':'Места нет.':pr?'Одинаковые соединяются одним касанием.':'Завтра Мика принесёт ещё.'}</small>`);
 if(fo!=null&&!el.contains(document.activeElement))(el.querySelector(`[data-mi="${fo}"]`)||el.querySelector('[data-mi]'))?.focus({preventScroll:true})};
const fly=(from,to,h)=>{if(T.calm()||!from||!to)return;const a=from,b=to.getBoundingClientRect(),e=document.createElement('span');e.className='mi-fly';e.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;e.innerHTML=h;document.body.append(e);
 try{e.animate([{transform:'none'},{transform:`translate(${b.left-a.left}px,${b.top-a.top}px) scale(.7)`,opacity:.3}],{duration:190,easing:'ease-in'}).onfinish=()=>e.remove()}catch{e.remove()}setTimeout(()=>e.remove(),400)};
const tap=i=>{const t=F(),v=t.b[i];if(!v)return;const j=twin(i);if(j<0){msg=LONE[v];fresh=-1;api.beep(300,.09);draw();const e=el.querySelector(`[data-mi="${i}"]`);if(!T.calm())e?.animate?.([{transform:'rotate(-7deg)'},{transform:'rotate(6deg)'},{transform:'none'}],{duration:260});return}
 const r=el.querySelector(`[data-mi="${j}"]`)?.getBoundingClientRect(),h=art(v);t.b[j]=0;buzz(14);
 if(v+1==TOP){t.b[i]=0;t.n++;msg='Держит!';fresh=-1;const got=T.pay(GIFT);api.done();draw();api.chord([523,659,784,1047,1319]);buzz([20,50,40]);const fc=face('happy');
  api.plain(`<div class="mi-win"><div class="mi-big">${art(TOP)}</div>${fc?`<span class="p">${fc}</span>`:''}<h2>${t.n>1?'Ещё одно платье Мики':name(TOP)}</h2><p>${t.n>1?'«Первое я не отдам. А это можно кому-нибудь подарить». Мика думает и добавляет: «Потом».':'Рукава разные, подол кривой. Мика стоит перед большим зеркалом и не дышит. Потом кружится, пока не садится на пол. «Держит!»'}</p><p>Мика дарит тебе: ${got}.</p></div><button class="btn mid" data-a="0">Обнять Мику</button>`);
  api.dlg(()=>{api.close();draw();el?.querySelector('[data-mi]')?.focus({preventScroll:true})});return}
 t.b[i]=v+1;msg=MADE[v+1];fresh=i;ft=Date.now();api.save();api.chord([380+v*90,570+v*110]);draw();fly(r,el.querySelector(`[data-mi="${i}"]`),h)};
return{mount:e=>{if(el!==e){el=e;msg='';if(Date.now()-ft>1500)fresh=-1;e.addEventListener('click',x=>{const b=x.target.closest('[data-mi]');if(b)tap(+b.dataset.mi)})}draw()},
 // Точка на вкладке: сегодняшняя вещь ещё не показана
 dot:()=>open()&&due(),
 tick:()=>{if(el?.isConnected&&el.offsetParent&&open()&&(el.hidden||due()))draw()}}};
