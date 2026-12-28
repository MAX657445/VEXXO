// Объёмные картинки вещей (img/*.webp, 192x192). Пока картинка не загрузилась или её нет, игра показывает прежний рисунок.
// P3(имя,поверх) отдаёт готовый <svg> или пустую строку. Новая картинка: файл в img/ и имя в списке. V менять, только когда меняются сами картинки.
{const N='f1 f2 f3 f4 f5 f6 f7 h1 h2 h3 h4 h5 h6 j1 j2 j3 j4 j5 j6 s1 s2 s3 s4 s5 s6 l1 l2 l3 l4 l5 l6 m1 m2 m3 m4 m5 m6 gf gh gj gs gl tea1 tea2 tea3 tea4 cut thr bubble chest x2 x4 ticket sticker bush0 bush1 bush2 bush3 bush4 bush5 cover energy coin level gift shelf lock broom check gold shovel bait keg star5 stamp crate'.split(' ');
const ok={},V='1',src=n=>`img/${n}.webp?v=${V}`;let left=N.length,seen=0;
globalThis.P3=(n,top='')=>ok[n]?`<svg viewBox="0 0 96 96" aria-hidden="true"><image href="${src(n)}" ${n=='cover'?'width="96" height="96"':'x="3" y="3" width="90" height="90"'}${n=='cover'?' clip-path="url(#it-cover)"':''}/>${top}</svg>`:'';
// Перерисовываем стол, когда пришла очередная порция
const tell=()=>{if(seen)return;seen=setTimeout(()=>{seen=0;dispatchEvent(new Event('p3'))},left?350:0)};
if(location.protocol!='file:'||navigator.webdriver)for(const n of N){const i=new Image;i.decoding='async';i.onload=()=>{ok[n]=i;left--;tell()};i.onerror=()=>{left--;tell()};i.src=src(n)}
// Значки
for(const[k,n]of Object.entries({e:'energy',c:'coin',x:'level',gift:'gift',shelf:'shelf',lock:'lock',broom:'broom',check:'check'})){const old=ICON[k];Object.defineProperty(ICON,k,{get:()=>P3(n)||old})}
// Чай, ножницы, куст, билеты, награды города
const key=(a,i)=>a=='tea'?i==null?'':'tea'+(i+1):a=='bush'?'bush'+Math.max(0,Math.min(5,i|0)):a=='cup'?'cup'+(i%3+1):(a=='crate'||a=='stamp')&&i?'':a;
for(const O of[MORE,PARK]){const old=O.svg;O.svg=(n,i)=>P3(key(n,i))||old.call(O,n,i);
 for(const k of['ticket','sticker','gold','star5','x2','x4','chest','cut','thr','shovel','bait','keg','stamp','crate']){const v=O[k];if(!Array.isArray(v)||typeof v[0]!='string')continue;const a=[...v];Object.defineProperty(a,'toString',{value:()=>P3(k)||''+v});O[k]=a}}}
