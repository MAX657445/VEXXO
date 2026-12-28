// Объёмная комната и места истории (img/room-*.webp, img/bg-*.webp). Пока картинки не загрузились, игра показывает рисунок из art-scenes.js.
// PLACE.room(ids) заменяет room(ids), PLACE.scene(имя) одно место. Обе отдают '' и сами начинают загрузку; когда всё готово, приходит событие place.
const PLACE=(()=>{const V='1',OK={},wait={},src=f=>`img/${f}.webp?v=${V}`,on=location.protocol!='file:'||navigator.webdriver;
// Вещи по порядку слоёв, менять порядок нельзя: в слое окна пятно солнца на полу. [новая x,y,w,h, старая x,y,w,h]
const L={"window":[[0,6,900,694],[9,48,891,650]],"sign":[[150,7,244,252],[152,14,242,248]],"shelf":[[636,28,264,388],[637,93,263,322]],"mirror":[[136,124,287,511],[136,151,288,457]],"stove":[[0,0,588,700],[0,0,572,699]],"lamp":[[307,0,593,700],[312,0,526,606]],"piano":[[566,275,334,425],[567,261,333,439]],"sofa":[[0,431,413,269],[0,458,411,242]]},ids8=Object.keys(L),SC=['quay','pier','market','lamp','attic'];
let t=0;const load=f=>wait[f]??=new Promise(r=>{const i=new Image;i.decoding='async';i.onload=()=>{OK[f]=i;clearTimeout(t);t=setTimeout(()=>dispatchEvent(new Event('place')),60);r()};i.onerror=r;i.src=src(f)});
const all=a=>{if(!on)return false;let ok=true;for(const f of a)if(!OK[f]){ok=false;load(f)}return ok};
const svg=s=>`<svg viewBox="0 0 900 700" class="bg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`,im=(f,x=0,y=0,w=900,h=700,a='')=>`<image href="${src(f)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"${a}/>`;
const need=own=>['bg-room','bg-room-old',...ids8.map(i=>(own.has(i)?'room-':'room-old-')+i)];
const room=ids=>{const own=new Set(ids||[]),k=ids8.filter(i=>own.has(i)).length/8,n=need(own).filter(f=>f!=(k==1?'bg-room-old':k?'':'bg-room'));if(!all(n))return'';
 return svg((k<1?im('bg-room-old'):'')+(k?im('bg-room',0,0,900,700,k<1?` opacity="${k}"`:''):'')+ids8.map(i=>im((own.has(i)?'room-':'room-old-')+i,...L[i][own.has(i)?0:1])).join(''))};
const scene=n=>SC.includes(n)&&all(['bg-'+n])?svg(im('bg-'+n)):'';
// Заранее, по одной и когда игра уже открыта: места, а потом вещи комнаты, которые игрок ещё купит
const ahead=async()=>{if(!on||navigator.connection?.saveData)return;for(const f of[...SC.map(n=>'bg-'+n),...ids8.map(i=>'room-'+i)])await load(f)};
addEventListener('load',()=>setTimeout(ahead,5000));
return{room,scene,full:()=>on?`<img src="img/room-full.webp?v=${V}" alt="">`:''}})();
