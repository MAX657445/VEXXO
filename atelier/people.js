// Живые портреты: img/p-имя-лицо.webp вместо рисунка. Нет файла или он не пришёл: остаётся прежний рисунок, игра этого не замечает.
// HEAD: имя -> [центр лица x, y, ширина кадра лица] в поле 320x320, как у рисованных. Нового героя добавить строкой и положить файлы.
// Какуся перекрашивается на месте: маска p-taya-лицо-m.webp, слева волосы (R), радужка (G), кожа (B), справа губы (R). V менять вместе с картинками.
globalThis.LIVE=(()=>{const V='1',HEAD={/*HEAD*/agata:[150,132,200,'#e9c7a0'],cass:[145,132,190,'#c9b6dc'],clerk:[142,115,190,'#9fb2c4'],damir:[176,130,190,'#bcd6a4'],efim:[148,128,215,'#9ed3cf'],gleb:[157,135,195,'#c3ccd8'],taya:[146,125,205,'#a9dccf'],lev:[156,130,195,'#d2bfe6'],mark:[145,132,195,'#a5cbe6'],mika:[140,160,215,'#a9dccf'],nora:[146,140,205,'#e6bfd2'],olha:[150,132,200,'#ffcdb2'],ruta:[140,130,200,'#b6d8c0'],vera:[154,138,205,'#b3d3e2'],zhanna:[146,155,205,'#ffd9a0'],agla:[148,158,210,'#d9c1c9'],andrey:[148,148,215,'#b7c3cd'],andreyc:[148,148,215,'#a9cfe4'],bian:[150,132,195,'#c5b3e6'],blitz:[155,125,200,'#e8c7a4'],brom:[155,132,200,'#a8d5c5'],chesh:[152,122,200,'#ffd79a'],dara:[146,126,200,'#a6e0d6'],dina:[152,128,200,'#bcc7cf'],dinac:[152,128,200,'#ffe09a'],dusya:[146,112,200,'#cfe3a8'],elnik:[153,140,220,'#c9dba6'],frol:[152,130,205,'#b9c2cc'],frolc:[152,130,205,'#b5cdf0'],glik:[150,138,210,'#ffd0b0'],ignat:[156,145,215,'#bcc6c9'],ignatc:[156,145,215,'#ffd9ac'],ines:[142,126,200,'#e9b6bd'],inessa:[155,145,215,'#d9c2f0'],kapa:[150,128,200,'#e6d0b0'],korn:[154,128,210,'#b9cbe6'],lila:[142,140,205,'#cfe0fb'],marg:[150,158,215,'#c6e2ee'],matvey:[155,150,215,'#bcc5c6'],matveyc:[155,150,215,'#ffdca3'],opal:[140,140,205,'#f3cf9c'],regi:[146,126,200,'#bfd3ee'],roza:[140,150,215,'#cfdcb2'],sofit:[146,118,200,'#b2d6e6'],stel:[140,140,205,'#f4d7a2'],tata:[160,122,290,'#bfe3f2'],tess:[135,126,200,'#cbe3bd'],tyul:[135,160,215,'#f1cfdc'],vikt:[138,140,205,'#dcc7a6'],zoya:[140,130,205,'#a9dff0']/*END*/},EYES={mid:143,gl:[[118.500,120,20,17],[169,115.500,19.500,17.500],2.2,[92,206,118]],mole:[[165,157],[186,130],[122,148],[163,180]],dots:[[120.9,139.4],[125.1,142.2],[123.8,141.9],[106.7,135.5],[128.6,138.1],[127.6,130.6],[117.3,132.5],[119.1,137.0],[106.3,132.0],[112.7,141.8],[124.4,131.2],[125.1,130.9],[120.8,130.8],[150.1,139.7],[157.5,127.9],[185.4,139.7],[160.4,141.3],[169.4,136.2],[157.4,140.9],[174.9,141.4],[182.2,129.4],[163.0,127.0],[155.2,125.2],[160.8,134.9],[150.1,136.2],[162.2,129.6],[179.5,132.7],[161.4,132.7],[143.0,121.0],[147.6,120.4],[143.7,135.2],[131.3,134.2],[137.2,130.4],[131.2,120.8]],calm:[[103,127,114,126],[153,181,109,122]],happy:[[103,127,114,126],[153,181,109,122]],worried:[[104,129,113,126],[155,184,108,122]],surprised:[[103,127,113,126],[153,182,108,122]]},M4=['calm','happy','worried','surprised'],ALT={smug:'happy',angry:'worried'},bad=new Set(),src=(id,m,x='')=>`img/p-${id}-${m}${x}.webp?v=${V}`;
const on=()=>location.protocol!='file:'||navigator.webdriver;
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),url={},last={},order=[];
const load=u=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=u});
const px=(i,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);return[c,x,x.getImageData(0,0,w,h)]};
// Цвет по яркости: от глубокой тени до света, четыре ступени из палитры
const ramp=(P,b)=>{const t=new Uint8ClampedArray(768);for(let i=0;i<256;i++){let k=0;while(k<P.length-2&&i>b[k+1])k++;const u=Math.max(0,Math.min(1,(i-b[k])/(b[k+1]-b[k])));for(let c=0;c<3;c++)t[i*3+c]=P[k][c]+(P[k+1][c]-P[k][c])*u}return t};
const tint=async(id,m,l)=>{const[a,b]=await Promise.all([load(src(id,m)),load(src(id,m,'-m'))]),W=a.naturalWidth,H=a.naturalHeight,[c,x,d]=px(a,W,H),k=px(b,W*2,H)[2].data,D=d.data;
 const S=LOOK.SKIN[l[0]],h=LOOK.HAIR[l[3]],[e1,e2]=LOOK.eyes(l).map(n=>LOOK.EYE[n]),lp=LOOK.LIPS[l[4]];
 const Hr=l[3]&&ramp([[0,0,0],hex(h[4]),hex(h[3]),hex(h[2]),hex(h[1]),[255,255,255]],[0,22,62,118,196,275]),er=e=>ramp([[4,4,8],hex(e[3]),hex(e[2]),hex(e[1]),[255,255,255]],[0,46,104,176,262]),E1=(l[1]||l[2])&&er(e1),E2=(l[1]||l[2])&&er(e2);
 const s0=[238,196,172],s1=hex(S[2]),sh=l[0]&&s1.map((v,i)=>v/s0[i]),Sr=l[0]&&ramp([[8,3,3],hex(S[4]),hex(S[3]),hex(S[2]),hex(S[1])],[0,58,126,196,244]),lm=l[4]&&hex(lp[1]).map((v,i)=>v/hex(LOOK.LIPS[0][1])[i]),mid=EYES.mid*W/320;
 const f=1/255,wk=S[6]*.12*f;
 for(let y=0,i=0;y<H;y++)for(let X=0,j=y*W*8;X<W;X++,i+=4,j+=4){if(!D[i+3])continue;const q=j+W*4,kh=k[j],ke=k[j+1],ks=k[j+2],kl=k[q];if(kh+ke+ks+kl<5)continue;
  const v0=D[i],v1=D[i+1],v2=D[i+2],L=(.35*v0+.5*v1+.15*v2|0)*3;let a=v0,b=v1,c=v2,t;
  if(sh&&(t=ks+(lm?0:kl*.75))>4){t=Math.min(1,t*f);a+=((v0*sh[0]*(1-wk*v0)+Sr[L])*.5-a)*t;b+=((v1*sh[1]*(1-wk*v1)+Sr[L+1])*.5-b)*t;c+=((v2*sh[2]*(1-wk*v2)+Sr[L+2])*.5-c)*t}
  if(lm&&kl>4){t=kl*f;a+=(v0*lm[0]-a)*t;b+=(v1*lm[1]-b)*t;c+=(v2*lm[2]-c)*t}
  if(Hr&&kh>4){t=kh*f;a+=(Hr[L]-a)*t;b+=(Hr[L+1]-b)*t;c+=(Hr[L+2]-c)*t}
  if(E1&&ke>4){const e=X<mid?E1:E2;t=ke*f;a+=(e[L]-a)*t;b+=(e[L+1]-b)*t;c+=(e[L+2]-c)*t}
  D[i]=a;D[i+1]=b;D[i+2]=c}
 x.putImageData(d,0,0);return new Promise(y=>c.toBlob(b=>y(URL.createObjectURL(b)),'image/webp',.92))};
// Мелочи поверх: веснушки, родинка, ресницы, очки. Места измерены по картинке (поле 320x320)
const R=v=>Math.round(v*10)/10;
const over=(l,m)=>{const E=EYES[m]||EYES.calm,n=l[5];let o='';
 if(n>1)o+=EYES.dots.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${[.62,.45,.75][i%3]}" fill="${n==3?['#ffd76a','#fff1b8','#f0b030'][i%3]:'#8f4a2c'}" opacity="${n==3?.95:.55}"/>`).join('');
 if(l[6]){const[x,y]=EYES.mole[l[6]-1];o+=`<circle cx="${x}" cy="${y}" r="1.5" fill="#5b2c22" opacity=".88"/><circle cx="${x-.4}" cy="${y-.5}" r=".4" fill="#fff" opacity=".35"/>`}
 // глаз: [левый край, правый край, верх века, низ]; k: в какую сторону виски
 if(l[7])o+=[[E[0],-1],[E[1],1]].map(([[a,b,t,y],k])=>{const w=b-a,X=u=>R(k>0?a+u*w:b-u*w),c='#1d1016';let q='';
  if(l[7]!=2)for(let i=0;i<7;i++){const u=.3+i*.115,yy=t+(1-Math.sin(Math.PI*(.12+u*.76)))*(y-t)*.75+.9,h=1.9+i*.3;q+=`<path d="M${X(u)} ${R(yy)}Q${X(u+.05)} ${R(yy-h*.6)} ${X(u+.1+i*.022)} ${R(yy-h)}" fill="none" stroke="${c}" stroke-width=".85" stroke-linecap="round"/>`}
  if(l[7]>1)q+=`<path d="M${X(.55)} ${R(t+.5)}Q${X(.84)} ${R(t+1.2)} ${X(.98)} ${R(t+4.4)}Q${X(1.12)} ${R(t+2.6)} ${X(1.27)} ${R(t-1.4)}Q${X(1.1)} ${R(t+1.6)} ${X(.98)} ${R(t+2.2)}Q${X(.8)} ${R(t-.5)} ${X(.55)} ${R(t+.5)}Z" fill="${c}" opacity=".93"/>`;return q}).join('');
 return o+LOOK.glasses(l[8],...EYES.gl)};
// Моргание: веко цвета кожи с линией ресниц поверх глаза, опускается на миг. Только на сцене, не на мелких лицах
const lids=(l,m)=>{const E=EYES[m]||EYES.calm,s=LOOK.SKIN[l[0]],hex=(c,i)=>parseInt(c.slice(1+2*i,3+2*i),16),tint=`rgb(${[0,1,2].map(i=>Math.round(.35*hex(s[1],i)+.65*hex(s[2],i)+(i==2?14:0)))})`;return[0,1].map(i=>{const[a,b,t,y]=E[i],w=b-a,k=y+1.2;return`<g class="lid"><path d="M${R(a-.6)} ${R(t+w*.16)}Q${R(a+w*.5)} ${R(t-w*.17)} ${R(b+.6)} ${R(t+w*.16)}Q${R(b)} ${R(k-1)} ${R(a+w*.5)} ${R(k+.6)}Q${R(a)} ${R(k-1)} ${R(a-.6)} ${R(t+w*.16)}Z" fill="${tint}"/><path d="M${R(a)} ${R(k-2.2)}Q${R(a+w*.5)} ${R(k+1.4)} ${R(b)} ${R(k-2.2)}" fill="none" stroke="#2a1218" stroke-width="1.500" stroke-linecap="round"/></g>`}).join('')};
// Герой вышел на сцену: остальные его лица подтягиваем заранее, чтобы при смене чувства не было пустого места
// Люди острова до главы 17 приглушены, потом цвет возвращается: имя с буквой c на конце
const SIX='ines bian marg zoya vikt roza tess dara tata'.split(' '),ISLE='dina matvey ignat andrey frol'.split(' ');
const near={},pre=u=>{const i=new Image;i.decoding='async';i.src=u};
const live=(id,mood='calm',crop='bust',look)=>{const G=ISLE.includes(id);if(!HEAD[id]&&/c$/.test(id)&&ISLE.includes(id.slice(0,-1)))id=id.slice(0,-1);const h=HEAD[id];if(!h||bad.has(id)||!on())return'';const m=M4.includes(mood)||SIX.includes(id)&&ALT[mood]?mood:ALT[mood]||'calm',me=id=='taya',l=me?LOOK.fix(look)||LOOK.now():0,face=crop=='face';
 let u=src(me&&l[5]==1?'taya0':id,m),k='',top='';if(me){top=over(l,m)+(face?'':lids(l,m));if([0,1,2,3,4].some(i=>l[i])){k=(l[5]==1?'taya0':id)+m+l.slice(0,5).join('_');if(url[k])u=last[m]=url[k];else if(last[m])u=last[m];if(!url[k]&&!(k in url)){url[k]='';order.push(k);if(order.length>36){const o=order.shift();if(url[o]&&!Object.values(last).includes(url[o]))setTimeout(u=>URL.revokeObjectURL(u),3e4,url[o]);delete url[o]}
  tint(l[5]==1?'taya0':id,m,l).then(v=>{url[k]=last[m]=v;for(const e of document.querySelectorAll(`image[data-lk="${k}"]`)){e.setAttribute('href',v);e.style.opacity=1}}).catch(()=>{delete url[k];for(const e of document.querySelectorAll(`image[data-lk="${k}"]`))e.style.opacity=1})}}}
 if(!face&&!near[id]){near[id]=1;setTimeout(()=>{for(const q of SIX.includes(id)?[...M4,'smug','angry']:M4)if(q!=m)pre(src(id,q))},300)}
 const[x,y,w]=h,box=face?`${x-w/2} ${y-w/2} ${w} ${w}`:'0 0 320 320',g='pl'+id;
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" class="pp pp-${crop} pp-live" aria-hidden="true">${face?`<rect x="-40" y="-40" width="400" height="400" fill="${h[3]||'#8fc3d8'}"/>`:''}<image href="${u}" data-pl="${id}" ${k?`data-lk="${k}" style="opacity:${url[k]||last[m]?1:0}"`:''} width="320" height="320"${G?' style="filter:saturate(.62) brightness(.97)"':''}/>${top}</svg>`};
// Картинка не пришла: возвращаем рисунок на то же место
document.addEventListener('error',e=>{const t=e.target,id=t?.dataset?.pl;if(!id||bad.has(id))return;const h=t.getAttribute('href')||'';if(h.includes('p-taya0')){t.setAttribute('href',h.replace('p-taya0','p-taya'));return}bad.add(id);setTimeout(()=>bad.delete(id),6e4);for(const i of document.querySelectorAll(`image[data-pl="${id}"]`)){const s=i.closest('svg'),n=s&&LIVE.old?.(id,s.classList.contains('pp-face')?'face':'bust');if(n)s.outerHTML=n}},true);
// Заранее тянем спокойные лица тех, кто чаще всех на экране
const warm=()=>{if(on())Object.keys(HEAD).forEach((id,i)=>setTimeout(()=>pre(src(id,'calm')),i*120))};
addEventListener('load',()=>setTimeout(warm,2500));
return Object.assign(live,{HEAD,EYES,V,ok:id=>on()&&!!HEAD[id]&&!bad.has(id),warm,old:null,tint})})();
