// Мастерская: новинки стола (кайма, подоконник, стежок в стежок, мастерство ниток, ветер дня), витрина и выкройка.
// Колёса живут в wheel2.js. Игра зовёт отсюда только функции из конца CRAFT, без файла она идёт как раньше.

// ---------- рисунки: имя -> рисунок 96x96 ----------
// Появилась картинка img/имя.webp: впиши имя в MORE3 в art3d.js, и она встанет вместо SVG везде, на колёсах тоже
const CPIC=(()=>{
const g=i=>`url(#it-${i})`,c=i=>`url(#cf-${i})`,P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L=(d,s,w=2,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,C=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`,G=(t,...b)=>`<g transform="${t}">${b.join('')}</g>`,op=n=>`opacity="${n}"`;
const lin=(id,a,x=0,y=1)=>`<linearGradient id="cf-${id}" x1="0" y1="0" x2="${x}" y2="${y}">${a.map((s,i)=>`<stop offset="${i/(a.length-1)}" stop-color="${s}"/>`).join('')}</linearGradient>`,rad=(id,a,x=.36,y=.3,r=.75)=>`<radialGradient id="cf-${id}" cx="${x}" cy="${y}" r="${r}">${a.map((s,i)=>{const[k,o]=s.split('/');return`<stop offset="${i/(a.length-1)}" stop-color="${k}"${o?` stop-opacity="${o}"`:''}/>`}).join('')}</radialGradient>`;
const DEFS=lin('gold',['#fff9d6','#ffd451','#d98a1f','#8f4d12'],.6,1)+lin('goldL',['#fffce6','#ffe27a','#eda62f'])+lin('red',['#ff9a7d','#f0433f','#9e1836'])+lin('white',['#ffffff','#eef6fb','#a9c3d8'])+lin('cloud',['#ffffff','#e6f0fb','#b3c7e6'])+lin('dark',['#8d86c9','#4a4590','#262259'])+lin('sea',['#4fd0d8','#128aa6','#0a4a72'])+lin('sail',['#ffffff','#fff1d6','#e7bd86'],1,.6)+lin('hull',['#d98048','#8a3f22'])+lin('isle',['#8fdc74','#3fa455','#1d6b45'])+lin('sand',['#fff0c2','#f3cd84','#cf9950'])+lin('rock',['#d9cfc4','#9b8b86','#5d5058'])
 +lin('s-calm',['#ffd9b8','#ffb6a0','#f08aa0'])+lin('s-bow',['#5db7f5','#a9e2fb'])+lin('s-storm',['#5a4fb0','#2a2468'])+lin('s-rain',['#3fc0b5','#9be8cf'])+lin('s-fog',['#8fb0c9','#d5e3ea'])+lin('s-fair',['#2f8fe6','#8fd6fb'])+lin('s-clear',['#38a8f5','#bdeaff'])+lin('s-gold',['#ff9d3c','#ffd76a','#fff0b0'])
 +rad('sun',['#fffbe0','#ffe066','#ffab1f','#e8701a'])+rad('halo',['#fff3b0/.95','#ffd451/.5','#ffd451/0'],.5,.5,.5)+rad('star',['#ffd9a0','#ff8f3f','#d9471f'])+rad('shell',['#fff3e6','#ffab9a','#e0526f'],.5,.95,.95)+rad('vig',['#ffffff/0','#ffffff/0','#0a1f3c/.4'],.42,.36,.72)+'<clipPath id="cf-round"><circle cx="48" cy="48" r="41"/></clipPath>';
// круглая медаль с маленькой картиной и золотым ободком
const coin=(sky,...b)=>C(49,51,46,'#0a2440','opacity=".35"')+C(48,48,46,c('gold'))+C(48,48,43.500,'#8f4d12')+`<g clip-path="url(#cf-round)">${P('M0 0h96v96H0z',sky)}${b.join('')}${P('M0 0h96v96H0z',c('vig'))}</g>`+C(48,48,41.500,'none','stroke="#fff3c4" stroke-width="1.600"')+L('M12 38C16 22 28 11 44 9','#fff',3,op(.8));
const cloud=(x,y,k,f=c('cloud'))=>G(`translate(${x} ${y}) scale(${k})`,P('M12 40c-10 0-14-14-3-18C8 8 26 2 34 12c10-8 26-2 25 11 12 1 11 17-1 17z',f),L('M14 21c1-8 11-12 17-5M37 15c6-4 14-2 16 5','#fff',2.500,op(.9)));
const waves=(y,f=c('sea'))=>P(`M0 ${y}h96v60H0z`,f)+L(`M4 ${y+7}h22M40 ${y+6}h30M16 ${y+15}h34M62 ${y+15}h26M8 ${y+24}h20M44 ${y+24}h34`,'#c9f7f4',2,op(.65));
const boat=(x,y,k,full)=>G(`translate(${x} ${y}) scale(${k})`,P('M4 40h44c-2 9-7 13-13 13H17C10 53 6 49 4 40z',c('hull')),L('M5 41.500h42','#ffcf96',2.200),L('M25 40V2','#6d3820',2.600),full?P('M27 3c18 5 22 22 17 34H27z',c('sail'))+P('M23 9C12 15 8 26 8 37h15z','#ff7161'):P('M27 6c4 10 6 20 5 31h-5z',c('sail'))+P('M23 10c-3 8-7 19-8 27h8z','#ff7161'));
const T={
'znak-yakor':G('translate(2.500 3.500)',P('M42 34h-14v-9h14v-3a13 13 0 1 1 12 0v3h14v9H54v38c10-2 17-9 19-17l-8 3 14-19 9 22-7-3c-4 15-17 26-33 28C32 84 19 73 15 58l-7 3 9-22 14 19-8-3c2 8 9 15 19 17z','#0a2440',op(.45)))+P('M42 34h-14v-9h14v-3a13 13 0 1 1 12 0v3h14v9H54v38c10-2 17-9 19-17l-8 3 14-19 9 22-7-3c-4 15-17 26-33 28C32 84 19 73 15 58l-7 3 9-22 14 19-8-3c2 8 9 15 19 17z',c('gold'),'stroke="#7a3f0e" stroke-width="2.500" stroke-linejoin="round"')+C(48,11,5.500,'#7a3f0e')+C(48,11,4,'#1a3c63')+L('M31 28h11M45 28v45M37 8c1-4 5-7 9-7M20 62c4 9 12 15 22 17','#fffbe0',2.600,op(.9)),
'znak-rakushka':P('M50 91C30 91 7 62 9 37c1-9 11-12 16-6 0-13 14-19 20-9 6-10 22-6 22 7 5-8 19-6 21 4 4 25-18 58-38 58z','#0a2440','opacity=".4" transform="translate(1.500 3)"')+P('M36 80h24l6 11H30z',c('shell'),'stroke="#a52c50" stroke-width="2.500" stroke-linejoin="round"')+P('M48 86C28 86 6 58 8 34c1-9 11-12 16-6 0-13 14-19 20-9 6-10 22-6 22 7 5-8 20-6 22 4 3 24-20 56-40 56z',c('shell'),'stroke="#a52c50" stroke-width="2.500" stroke-linejoin="round"')+L('M46 82C38 62 28 44 24 29M48 82C46 60 44 40 44 20M50 82c8-20 14-38 16-55M44 82C28 68 15 52 9 38M53 82c16-14 28-30 34-46','#c23c61',2.200,op(.75))+L('M13 33c2-5 7-6 10-2M29 23c3-6 9-7 13-2M50 20c4-5 11-3 13 4M71 27c4-3 10-2 13 3','#fff',3,op(.9)),
'znak-chayka':G('translate(1.500 3.500)',P('M46 60C30 56 12 40 4 16c18 4 32 12 40 24 8-14 24-28 48-32-2 24-16 42-32 50 10 2 18 8 22 16-22 8-42 2-36-14z','#0a2440',op(.4)))+P('M44 58C28 54 10 39 3 15c18 3 32 11 41 24 8-15 24-29 48-33-2 25-16 42-32 51z',c('white'),'stroke="#3b5f86" stroke-width="2.500" stroke-linejoin="round"')+P('M92 6c-2 14-8 26-16 36-2-10 2-24 16-36zM3 15c4 12 10 22 18 30 1-9-5-21-18-30z','#53708f')+P('M38 50c-9-6-19-3-22 5 2 12 15 20 34 20 12 0 24-3 34-1-6-10-14-15-24-17z',c('white'),'stroke="#3b5f86" stroke-width="2.500" stroke-linejoin="round"')+P('M17 53L3 58l14 4z','#ff9a2e','stroke="#b3540f" stroke-width="2" stroke-linejoin="round"')+C(25,54,3,'#12304f')+C(24,53,1,'#fff')+L('M34 46C26 38 18 30 12 22M52 42c6-12 18-22 30-28','#fff',3,op(.95)),
'znak-mayak':C(48,22,22,c('halo'))+P('M48 14l46-12v26zM48 14L2 2v26z','#ffe98a',op(.55))+P('M20 92c4-8 52-8 58 0z',c('rock'),'stroke="#3e3040" stroke-width="2.500"')+P('M36 32h25l7 54H29z',c('white'),'stroke="#40305a" stroke-width="2.500" stroke-linejoin="round"')+P('M34.500 45h28l1.500 13H33zM31.500 70h34l2 14h-38z',c('red'))+P('M54 33h7l7 52H57z','#40305a',op(.22))+P('M32 28h33v6H32z','#40305a')+P('M38 13h21v16H38z','#fff2a8','stroke="#40305a" stroke-width="2.500"')+C(48.500,21,6,'#fff')+P('M34 14L48.500 1 63 14z',c('red'),'stroke="#40305a" stroke-width="2.500" stroke-linejoin="round"')+P('M45 74h8v10h-8z','#40305a')+L('M38 37l-5 46','#fff',2.500,op(.9)),
'znak-zvezda':(d=>P(d,'#0a2440','opacity=".4" transform="translate(1.500 4)"')+P(d,c('star'),'stroke="#a52e10" stroke-width="2.500" stroke-linejoin="round"'))('M48 4c6 0 9 26 14 30s29 0 31 6-20 19-22 26 11 26 5 30-23-14-28-14-22 18-28 14 7-23 5-30S1 46 3 40s26-2 31-6S42 4 48 4z')+[[48,18],[48,28],[48,39],[78,43],[68,46],[58,49],[18,43],[28,46],[38,49],[67,83],[61,74],[55,64],[29,83],[35,74],[41,64],[48,53]].map(([x,y],i)=>C(x,y,i==15?4:2.500,'#ffe9bf',op(.95))).join('')+L('M42 12c-2 8-4 18-9 24','#fff',3,op(.65)),
'veter-shtil':coin(c('s-calm'),C(66,30,16,c('halo')),C(66,30,8,'#fff6d6'),waves(56),boat(22,8,.95),P('M26 60h36l-10 20H34z','#0a4a72',op(.25)),L('M4 88h40M54 88h36','#c9f7f4',2,op(.6))),
'veter-raduga':coin(c('s-bow'),...[['#ff5b57',34],['#ff9d3c',29],['#ffdf4d',24],['#59d27c',19],['#3f9df0',14],['#9a6be0',9]].map(([k,r])=>L(`M${48-r} 66a${r} ${r} 0 0 1 ${2*r} 0`,k,5.600)),cloud(-4,46,.7),cloud(52,48,.68)),
'veter-groza':coin(c('s-storm'),L('M12 78l-5 12M28 80l-5 12M66 80l-5 12M84 76l-5 12','#8fb4ff',3,op(.8)),cloud(8,14,1.250,c('dark')),P('M50 44L32 68h13l-6 24 27-32H52l8-16z','#ffe14d','stroke="#fff8c9" stroke-width="2" stroke-linejoin="round"')),
'veter-dozhd':coin(c('s-rain'),...[[24,62],[40,70],[56,62],[72,70],[32,82],[64,82]].map(([x,y])=>P(`M${x} ${y-9}c5 7 6 9 6 12a6 6 0 0 1-12 0c0-3 1-5 6-12z`,'#ff7fa6','stroke="#fff" stroke-width="1.400"')),cloud(12,14,1.100),P('M8 90c10-10 26-8 34 4H8z','#2e9d5b'),P('M58 94c6-10 20-12 32-4v6H58z','#3fb56c')),
'veter-tuman':coin(c('s-fog'),P('M42 26h13l5 50H37z','#6f8ea8'),P('M43 18h11v9H43zM40 18l8-7 9 7z','#5a7a96'),C(48,22,13,c('halo')),C(48,22,4,'#fff6c4'),L('M-2 44h40M54 40h46M4 58h70M-4 70h34M44 70h60M10 82h74','#fff',8.500,op(.72)),L('M-2 50h30M62 48h40M20 64h64','#dbe8ef',5,op(.8))),
'veter-poputny':coin(c('s-fair'),L('M4 26h26c10 0 10-13 1-13-5 0-7 4-5 7M2 38h20M66 20h20c8 0 8-10 1-10','#fff',3.400,op(.95)),waves(66),boat(22,16,1.050,1),P('M14 74c4-6 12-6 16 0s12 6 16 0','#fff',op(.75))),
'veter-yasno':coin(c('s-clear'),C(48,46,44,c('halo')),...[...Array(12).keys()].map(i=>G(`rotate(${i*30} 48 46)`,P('M44.500 21L48 5l3.500 16z','#ffc52e'))),C(48,46,21,c('sun'),'stroke="#fff3b0" stroke-width="2"'),L('M35 42c1-7 7-11 13-11','#fff',4,op(.9)),cloud(-8,66,.62),cloud(62,64,.6)),
'veter-zoloto':coin(c('s-gold'),C(48,54,40,c('halo')),C(48,56,20,c('sun')),P('M0 58h96v40H0z','#d9661f'),P('M0 58h96v40H0z',c('gold'),op(.55)),L('M36 64h24M30 71h36M38 78h22M32 86h32','#fffbe0',3,op(.9)),L('M8 66h14M74 68h14M10 80h12M76 84h12','#ffe9a0',2.200,op(.7)),P('M20 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM76 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z','#fff')),
'karta-korabl':E(48,84,34,7,'#07304a',op(.3))+boat(17,8,1.300,1)+L('M12 80c5-5 11-5 16 0s11 5 16 0 11-5 16 0 11 5 16 0','#fff',3.500,op(.9)),
'karta-sosny':E(48,80,44,13,'#0a5a80',op(.35))+E(48,76,42,13,c('sand'))+P('M10 74c6-16 20-14 26-22 8 6 20-4 28 6 8 2 18 6 22 16-14 6-62 6-76 0z',c('isle'))+[[30,58,1],[50,48,1.250],[68,62,.9]].map(([x,y,k])=>G(`translate(${x} ${y}) scale(${k})`,P('M-2 8h4v10h-4z','#7a4a2c'),P('M0-30L14-8H7l9 16h-32l9-16h-7z','#1f7d52'),P('M0-30L14-8H7l9 16H0z','#0f5a45',op(.5)),L('M-6-12l5-9M-8 3l6-9','#9be88f',2,op(.8)))).join('')+L('M14 82c10 5 22 6 34 6','#fff',2.500,op(.8)),
'karta-domik':E(48,80,44,13,'#0a5a80',op(.35))+E(48,76,42,13,c('sand'))+P('M12 74c8-16 24-20 40-18 14 0 26 6 32 18-14 6-58 6-72 0z',c('isle'))+P('M34 44h28v26H34z',c('white'))+P('M52 44h10v26H52z','#40305a',op(.18))+P('M29 46l19-20 19 20z',c('red'),'stroke="#7d1230" stroke-width="2" stroke-linejoin="round"')+P('M56 26h6v12h-6z','#7a4a2c')+P('M39 50h7v8h-7z','#ffe06a')+P('M51 54h7v16h-7z','#7a4a2c')+L('M60 20c-4-4 5-7 1-12','#fff',3.500,op(.8))+L('M31 45l16-17','#ffc2ad',2.500)+L('M14 82c10 5 22 6 34 6','#fff',2.500,op(.8)),
'karta-skala':E(48,80,44,13,'#0a5a80',op(.35))+E(48,76,42,12,c('sand'))+P('M12 74l12-22 10 4 12-34 14 22 8-4 16 34c-14 6-58 6-72 0z',c('rock'),'stroke="#4b3f49" stroke-width="2" stroke-linejoin="round"')+P('M46 22l14 22 8-4 16 34c-8 3-20 5-32 5z','#3b2f45',op(.32))+L('M25 54l-8 16M45 28L36 54','#fff4e6',3,op(.8))+P('M38 78c0-14 20-14 20 0z','#2b2135')+P('M44 78c0-7 9-7 9 0z','#ffd45a')+L('M14 82c10 5 22 6 34 6','#fff',2.500,op(.8)),
'karta-kompas':C(48,50,42,'#0a2440',op(.4))+C(48,48,42,c('gold'))+C(48,48,35,'#fdf3d8')+C(48,48,35,'none','stroke="#8f4d12" stroke-width="2"')+[...Array(16).keys()].map(i=>G(`rotate(${i*22.5} 48 48)`,L(i%4?'M48 16v3':'M48 15v6','#8f4d12',i%4?1.600:3))).join('')+P('M48 20l9 28H39z',c('red'))+P('M48 76l-9-28h18z','#2b6a94')+P('M48 20v56l9-28z','#0a2440',op(.25))+C(48,48,5,c('gold'),'stroke="#8f4d12" stroke-width="1.500"')+L('M18 38c4-10 11-16 20-19','#fff',3,op(.8)),
};
const wrap=(b,v='0 0 96 96')=>`<svg viewBox="${v}" aria-hidden="true">${b}</svg>`;
// Плитки города 160x110
const tile=(...b)=>`<svg viewBox="0 0 160 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b.join('')}</svg>`,at=(n,x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 96 96">${T[n]}</svg>`;
const seg=(n,r0,r1,cols,a0=0)=>[...Array(n).keys()].map(i=>{const p=(a,r)=>`${(80+r*Math.sin(a)).toFixed(1)} ${(58-r*Math.cos(a)).toFixed(1)}`,s=2*Math.PI/n,a=(i-.5)*s+a0,b=a+s;return`<path d="M${p(a,r1)}A${r1} ${r1} 0 0 1 ${p(b,r1)}L${p(b,r0)}A${r0} ${r0} 0 0 0 ${p(a,r0)}z" fill="${cols[i%cols.length]}" stroke="#fff1c4" stroke-width="1.200"/>`}).join('');
const TILES={
uzor:()=>tile(P('M0 0h160v110H0z','#4b2a86'),C(80,58,92,c('halo'),op(.8)),C(80,60,52,'#1c0d3f',op(.4)),C(80,58,51,c('gold')),seg(6,31,47,['#ff6a5a','#ffc93c','#1fb5a8','#8d5bd6','#2f9bea','#ff7fb0']),seg(6,15,31,['#1fb5a8','#8d5bd6','#ff6a5a','#ffc93c','#ff7fb0','#2f9bea'],.3),C(80,58,15,c('gold')),at('znak-mayak',68,8,24),at('znak-mayak',70,29,20),at('znak-zvezda',70,48,20),L('M66 6L74 44h12L94 6','#fffbe0',2.500),at('znak-yakor',6,64,34),at('znak-rakushka',120,64,34)),
pogoda:()=>tile(P('M0 0h160v110H0z',c('s-fair')),C(126,22,46,c('halo')),cloud(-14,2,.9),cloud(112,70,.9),at('veter-yasno',52,4,56),at('veter-groza',4,46,54),at('veter-raduga',102,44,54),at('veter-poputny',54,54,54)),
karta:()=>tile(P('M0 0h160v110H0z',c('sea')),L('M0 24h160M0 52h160M0 80h160M30 0v110M66 0v110M102 0v110M138 0v110','#dffbf7',1,'opacity=".4" stroke-dasharray="4 5"'),at('karta-domik',2,-4,56),at('karta-skala',104,46,58),at('karta-korabl',56,42,46),L('M44 44c4 14 10 20 22 26M98 66c8-4 14-8 20-6','#fff3b0',3,'stroke-dasharray="1 7"'),at('karta-kompas',112,4,38)),
vitrina:api=>tile(P('M0 0h160v110H0z','#7b2f45'),P('M12 24h136v66H12z','#ffe7b0'),P('M12 24h136v66H12z',c('halo')),P('M12 78h136v14H12z',c('hull')),P('M4 10h152v12H4z','#5c1f33'),...[...Array(8).keys()].map(i=>P(`M${4+i*19} 12h19v14a9.500 9.500 0 0 1-19 0z`,i%2?'#fff6e2':'#ff5d5b')),into(api.item('h',4),18,36,42),into(api.item('f',4),58,32,48),into(api.item('s',4),104,38,42),P('M24 26l26 0-30 62h-8V52z','#fff',op(.28)),P('M12 90h136v5H12z','#5c1f33')),
vykroyka:a=>tile(P('M0 0h160v110H0z',c('hull')),L('M0 30h160M0 66h160M0 96h160','#5d2813',2,op(.4)),
 G('translate(58 57) rotate(-5)',P('M-46-42h92v90h-92z','#2a0f05',op(.35)),P('M-48-46h96v92h-96z','#fdf3d8'),L('M-42-40h84v80h-84z','#d99a52',1.4,'stroke-dasharray="4 3"'),
  ...[['M-36-34h36v24h-12v12h-24z','red','M-32-30h28v16h-12v12h-16z'],['M4-34h32v36h-14v-12h-18z','sea','M8-30h24v28h-6v-12h-18z'],['M-36 6h24v-12h22v14h-12v26h-34z','goldL','M-32 10h24v-12h14v6h-12v26h-26z'],['M14 2h22v32h-32v-22h10z','dark','M18 6h14v24h-24v-14h10z']].map(([d,f,l])=>P(d,'#5d2813','transform="translate(1.5 2.5)" opacity=".4"')+P(d,c(f))+L(l,'#fff',1.4,'stroke-dasharray="4 3" opacity=".85"'))),
 a?into(a.MORE.svg('cut'),98,38,60):'',a?into(a.item('f',1),108,2,40):'')};
// вставить готовый рисунок внутрь другого SVG: и <svg>, и будущий <img>
const into=(h,x,y,w,hh=w)=>{h=String(h);const m=/<img[^>]*src="([^"]+)"/.exec(h);return m?`<image href="${m[1]}" x="${x}" y="${y}" width="${w}" height="${hh}"/>`:h.replace('<svg',`<svg x="${x}" y="${y}" width="${w}" height="${hh}"`)};
const get=(n,...a)=>{if(get.img[n])return`<img src="${get.img[n]}" alt="" draggable="false">`;return TILES[n]?TILES[n](...a):T[n]?wrap(T[n]):''};
get.img={};get.names=[...Object.keys(T),...Object.keys(TILES)];get.into=into;get.defs=DEFS;get.g=c;return get})();

const CRAFT=api=>{
const T=api.T,num=T.num,$=q=>document.querySelector(q),CH='fjhsl',SILL=60,H4=144e5,calm=T.calm;
// Уровни новинок и их имена в общей очереди открыто() из quests.js. Имени нет в списке НОВИНКИ или нет самой очереди: открываем по уровню
const LV={kc:4,ma:5,uz:6,wn:6,pl:7,kz:8,vk:8,wv:9,vt:10,sk:13},NM={kc:'стежок',ma:'мастерство',uz:'узор',wn:'подоконник',pl:'перелицовка',kz:'кайма',vk:'выкройка',wv:'погода',vt:'витрина',sk:'карта'};
const inq=k=>typeof открыто=='function'&&(typeof НОВИНКИ=='undefined'||НОВИНКИ.some(n=>n[0]==NM[k]));
const op=k=>{const S=api.S;if(!S||S.tut!=99)return false;if(inq(k))try{return!!открыто(NM[k])}catch{return false}return api.lvl>=LV[k]};
// Поле сохранения: чинится один раз, когда его подменили
const fld=(k,norm)=>{let last;return()=>{const s=api.S;if(!last||s[k]!==last)last=s[k]=norm(T.obj(s[k])||{});return last}};
// День вперёд: true. Часы ушли назад больше чем на неделю: день hi второй раз не дарит
const newDay=o=>{const n=T.L();if(n>o.d){o.d=n;return n==o.hi?-1:1}if(o.d-n>7){o.hi=Math.max(o.hi,o.d);o.d=n}return 0};
const word=(n,a,b,c)=>`${n} ${api.plural(n,a,b,c)}`,low=t=>t[0].toLowerCase()+t.slice(1);
const isIt=o=>o&&o.c&&!o.k&&!o.u,iname=(c,l)=>api.ITEMS[c][l-1][0];
if(!document.getElementById('cf-defs')){const e=document.createElement('div');e.id='cf-defs';e.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${CPIC.defs}</defs></svg>`;document.body.append(e)}
if(typeof PARK=='object'&&PARK.tiles)for(const k of['uzor','pogoda','karta','vitrina','vykroyka'])PARK.tiles[k]=Object.assign([k,''],{toString:()=>CPIC(k,api)});

// ---------- праздник: конфетти, монеты и искры поверх любого места ----------
const CC=['#ff5d5b','#ffd23f','#36d6b0','#ffffff','#5db7f5','#ff8fc0','#9a6be0'];
const party=(host,n=90,x0)=>{if(!host||calm())return;let c=host.querySelector(':scope>.cf-cv');if(!c){c=document.createElement('canvas');c.className='cf-cv';c.setAttribute('aria-hidden','true');host.append(c)}
 const d=Math.min(2,devicePixelRatio||1),w=host.clientWidth,h=host.clientHeight,x=c.getContext('2d'),a=[],R=Math.random;if(!w||!h)return;c.width=w*d;c.height=h*d;x.scale(d,d);const id=c._n=(c._n|0)+1;
 for(let i=0;i<n;i++){const an=R()*6.283,v=h*(.5+R()*1.1);a.push({x:w*(x0??.5),y:h*.42,u:Math.cos(an)*v*.8,v:Math.sin(an)*v-h*.75,r:R()*6,k:(R()-.5)*14,z:5+6*R(),c:CC[i%7],g:i%4==0,t:0})}
 let p=0;const f=ts=>{if(c._n!=id||!c.isConnected)return;const dt=p?Math.min(.04,(ts-p)/1e3):0;p=ts;x.clearRect(0,0,w,h);let on=0;for(const q of a){q.t+=dt;q.v+=h*1.9*dt;q.u*=1-1.5*dt;q.x+=q.u*dt;q.y+=q.v*dt;q.r+=q.k*dt;if(q.y>h+14||q.t>2.600)continue;on=1;x.save();x.globalAlpha=Math.min(1,(2.600-q.t)*2);x.translate(q.x,q.y);
  if(q.g){x.scale(Math.cos(q.r*1.500)||.05,1);x.fillStyle='#c97a14';x.beginPath();x.arc(0,1,q.z*.85,0,7);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(0,0,q.z*.8,0,7);x.fill();x.fillStyle='#fff3b0';x.beginPath();x.arc(-q.z*.2,-q.z*.2,q.z*.35,0,7);x.fill()}
  else{x.rotate(q.r);x.scale(1,Math.cos(q.r*1.700));x.fillStyle=q.c;x.fillRect(-q.z/2,-q.z/3,q.z,q.z*.66)}x.restore()}
  if(on)requestAnimationFrame(f);else c.width=1};requestAnimationFrame(f)};

// Окно, которое ждёт, пока закроются другие
const later=f=>{const t=setInterval(()=>{if(T.busy())return;clearInterval(t);f()},300)};

// ---------- ветер дня ----------
// S.wv: d день, hi спешившие часы, u день, когда крутили, a два ветра на выбор, w какой дует (0 нет), n сколько осталось
// [имя, сколько раз, чего, что делает]. Номера в сохранении, новые только в конец
const WIND=[null,
['Штиль',10,'нажатие,нажатия,нажатий','Инструменты работают без энергии','shtil'],
['Радуга',3,'нажатие,нажатия,нажатий','Инструмент даёт почти готовую вещь для заказа, на уровень ниже нужной','raduga'],
['Гроза',40,'соединение,соединения,соединений','Пузырь с копией вещи прилетает вдвое чаще','groza'],
['Тёплый дождь',3,'кокон,кокона,коконов','Коконы на шелковице созревают сразу','dozhd'],
['Туман',3,'замена,замены,замен','Можно поменять заказ, который не по душе. Нажми на него','tuman'],
['Попутный',10,'заказ,заказа,заказов','За каждый заказ на 4 монеты больше','poputny'],
['Ясно',25,'нажатие,нажатия,нажатий','Вещи третьего уровня выходят намного чаще','yasno'],
['Золотой час',25,'вещь,вещи,вещей','Золотая кайма появляется вдвое чаще. Считаются вещи с четвёртого уровня','zoloto']];
const V=fld('wv',o=>{const a=T.arr(o.a).filter(x=>Number.isInteger(x)&&x>0&&x<9),w=num(o.w,0,0,8);return{d:num(o.d),hi:num(o.hi,-1,-1),u:num(o.u),a:a.length==2&&a[0]!=a[1]?a:0,w:w&&o.n>0?w:0,n:w?num(o.n,0,0,WIND[w][1]):0}});
const wind=()=>op('wv')?V().w:0,blow=k=>wind()==k,wleft=w=>{const[a,b,c]=WIND[w][2].split(',');return word(V().n,a,b,c)};
const puff=(k,n=1)=>{const v=V();if(v.w!=k)return;v.n-=n;if(v.n<=0){v.w=v.n=0;setTimeout(()=>api.toast(`${WIND[k][0]}: ветер сделал своё дело`),1500)}};
const bush=()=>api.S.b.find(o=>o?.g=='bush'),lateO=o=>o!=api.S.gs&&api.isLate(o);
// Предлагаем только ветер, которому есть что делать
const windOk=k=>k==4?!!bush():k==5?api.S.ords.some(lateO):k==8?op('kz'):true;

// ---------- мастерство ниток ----------
// S.ma: по пяти цепочкам n сданные вещи, x что выйдет следующим (1..3), p нажатия до подарка, c выбор ступени 3 (1 монеты, 2 пузырь), q соединения до пузыря
const STEP=[15,60,150,300,600],GIFT=40,BUBN=60,MNAME=['Ткани','Украшения','Шляпы','Обувь','Огоньки'];
const five=(a,m)=>CH.split('').map((_,i)=>num(T.arr(a)[i],0,0,m));
const M=fld('ma',o=>({n:five(o.n,9999),x:five(o.x,3),p:five(o.p,GIFT-1),c:five(o.c,2),q:five(o.q,BUBN)}));
const ci=c=>CH.indexOf(c),mas=c=>{const i=ci(c);return i<0||!op('ma')?0:STEP.filter(s=>M().n[i]>=s).length};
const PERK=[['Видно, что выйдет следующим'],[`Каждое ${GIFT}-е нажатие бесплатное и сразу даёт вещь третьего уровня`],['На выбор: прибавка к монетам или бесплатный пузырь'],['Золотая кайма в полтора раза чаще'],['Золотой инструмент']];
const roll=g=>{const q=[...api.odds(g)],s=blow(7)?Math.min(q[0],25):0,v=Math.random()*100;q[0]-=s;return v<q[0]?1:v<q[0]+q[1]?2:3};
const next=i=>{const m=M();if(!m.x[i]){m.x[i]=roll(CH[i]);api.save()}return m.x[i]};
// Радуга: чего ждут заказы. Своя цепочка инструмента первой
const wish=g=>{const S=api.S,a=[];for(const o of[...S.ords,...(S.gs?[S.gs]:[])])for(const[c,l]of o.need)if(CH.includes(c)&&l>1&&!S.b.some(x=>isIt(x)&&x.c==c&&x.l==l))a.push([c,Math.min(4,l-1)]);return a.find(x=>x[0]==g)||a[0]};
// Что даст нажатие: e сколько энергии, c и l вещь, k почему. Ничего не меняет, поэтому годится и для показа
const tap=g=>{const S=api.S,i=ci(g),m=mas(g),gift=m>1&&M().p[i]>=GIFT-1,free=gift||blow(1);if(blow(2)){const q=wish(g);if(q)return{e:1,c:q[0],l:q[1],k:'bow'}}
 let p=S.pw;if(!free)while(p>1&&p>S.e)p/=2;return{e:free?0:p,c:g,l:(gift?3:m?next(i):roll(g))+Math.log2(p),k:gift?'gift':free?'calm':''}};
const tapped=(g,X)=>{const i=ci(g),m=M();if(mas(g)>1&&X.k!='bow')m.p[i]=X.k=='gift'?0:m.p[i]+1;if(X.k!='bow'&&X.k!='gift')m.x[i]=0;if(X.k=='bow')puff(2);else if(X.k=='calm')puff(1);if(blow(7)&&X.k!='bow')puff(7);
 if(X.k=='gift')setTimeout(()=>api.toast('Мастерство: это нажатие было в подарок'),60)};

// ---------- золотая кайма ----------
// S.kz: n сколько ещё осталось до каймы (решено заранее, перезагрузка ничего не меняет), s игрок уже видел рассказ.
// В среднем одна кайма на 120 вещей с четвёртого уровня: считаем по 2, с мастерством по 3, в золотой час вдвое
const rare=()=>2*Math.min(480,Math.ceil(Math.log(1-Math.random())/Math.log(1-1/120))||1);
const K=fld('kz',o=>({n:num(o.n,6,1,960),s:o.s?1:0}));
const hem=o=>{if(!op('kz')||o.z||o.l<4||!CH.includes(o.c))return false;const k=K();k.n-=(mas(o.c)>3?3:2)*(blow(8)?2:1);if(blow(8))puff(8);if(k.n>0)return false;k.n=rare();o.z=1;return true};
const HEM='<i class="cf-hem"></i>';
const gleam=i=>{const e=api.cellEl(i);if(!e||calm())return;const s=document.createElement('i');s.className='cf-gl';e.append(s);setTimeout(()=>s.remove(),1100)};

// ---------- стежок в стежок ----------
// S.kc: d день, e сколько энергии уже дали (до 5), c отданы ли ножницы. Сама цепочка живёт, пока открыта игра
const KC=fld('kc',o=>({d:num(o.d),e:num(o.e,0,0,5),c:o.c?1:0,hi:num(o.hi,-1,-1)}));
let last=null,row=0;
const stitch=(o,A,B)=>{if(!op('kc'))return;row=last&&(A===last||B===last)?row+1:1;last=o;if(row<3)return;const k=KC(),d=newDay(k);if(d){k.e=d<0?5:0;k.c=d<0?1:0}
 let r=null;if(row==5&&!k.c){k.c=1;r={g:['cut']}}else{const e=Math.min(row==3?1:3,5-k.e);if(e>0){k.e+=e;r={e}}}if(r)api.reward(r);return r};
const off=()=>{last=null;row=0};
// Подпись, которая всплывает над клеткой
const float=(i,h,x='')=>{const e=api.cellEl(i);if(!e?.offsetParent)return;const r=e.getBoundingClientRect(),s=document.createElement('div');s.className='cf-up '+x;s.innerHTML=h;s.style.left=Math.max(56,Math.min(innerWidth-56,r.left+r.width/2))+'px';s.style.top=r.top+'px';document.body.append(s);setTimeout(()=>s.remove(),1500)};

// ---------- соединение ----------
// Вызывается сразу после соединения. und: вещь ждали в заказе, её ещё могут разъединить
const pre=()=>JSON.stringify([api.S.kz,api.S.wv,api.S.ma]),back=s=>{try{[api.S.kz,api.S.wv,api.S.ma]=JSON.parse(s)}catch{}off()};
const merged=(o,A,B,b,und)=>{const S=api.S,had=o.z,h=hem(o),i=ci(o.c);if(blow(3))puff(3);
 if(h&&!K().s){K().s=1;setTimeout(()=>later(()=>{api.plain(`<div class="cf-kz1"><span class="cf-big">${api.item(o.c,o.l)}${HEM}</span></div><h2>Золотая кайма</h2><p>Редкий ровный шов! За такую вещь заказчик платит на четверть больше. Кайма не теряется, когда вещь соединяют дальше.</p><button class="btn mid" data-a="0">Красота</button>`);api.dlg(()=>api.close())}),900)}
 if(h){setTimeout(()=>{gleam(b);float(b,'Золотая кайма','g')},60);api.chord([784,988,1319])}else if(had)setTimeout(()=>gleam(b),60);
 const r=stitch(o,A,B);if(r)setTimeout(()=>{float(b,`${row} подряд <b>${r.e?api.ICON.e+'+'+r.e:api.MORE.svg('cut')}</b>`);api.chord([523+row*60,659+row*60])},120);
 if(i>=0&&op('ma')&&mas(o.c)>2&&M().c[i]==2){const m=M();m.q[i]=Math.min(BUBN,m.q[i]+1);if(m.q[i]>=BUBN&&!und&&api.free()>3&&S.b.filter(x=>x?.u).length<2){const j=api.near(b<56?b:24);if(j!=null){m.q[i]=0;S.b[j]={c:o.c,l:3,u:Date.now()+12e4,f:1};setTimeout(()=>{api.pop(j);api.toast('Мастерство: пузырь в подарок')},80)}}}};

// ---------- подоконник ----------
// S.wn: k что стоит, t с какого времени. Последняя клетка полки
const N4=fld('wn',o=>({k:/^[fjhsl][1-4]$/.test(o.k)?o.k:'',t:num(o.t,0,0,1e14)}));
const wanted=o=>[...api.S.ords,...(api.S.gs?[api.S.gs]:[])].some(q=>q.need.some(([c,l])=>c==o.c&&l==o.l));
const sun=()=>{if(!op('wn'))return false;const S=api.S,w=N4(),now=Date.now();let o=S.b[SILL],f=false;const ok=()=>isIt(o)&&CH.includes(o.c)&&o.l<5;
 if(!ok()){if(w.k){w.k='';w.t=0}return false}if(w.k!=o.c+o.l||w.t>now){w.k=o.c+o.l;w.t=now;return false}
 if(wanted(o)){w.t=Math.max(w.t,now-H4+6e4);return false}
 while(ok()&&now-w.t>=H4&&!wanted(o)){o=S.b[SILL]={...o,l:o.l+1};w.t+=H4;api.saw(o);f=true;w.k=o.l<5?o.c+o.l:''}
 if(f)api.toast(`Подоконник: солнце вырастило вещь, теперь это ${low(iname(o.c,o.l))}`);return f};
const sillT=()=>{if(!op('wn'))return'';const o=api.S.b[SILL],w=N4();if(!isIt(o)||!CH.includes(o.c))return'';if(o.l>4)return'Солнце растит вещи до пятого уровня';if(wanted(o))return'Её ждут в заказе, солнце её не трогает';const m=Math.max(1,Math.ceil((H4-(Date.now()-(w.t||Date.now())))/6e4));return`На солнце. Станет выше через ${m<60?m+' мин':`${m/60|0} ч${m%60?` ${m%60} мин`:''}`}`};
const sillP=()=>{const w=N4();return w.k?Math.max(0,Math.min(1,(Date.now()-w.t)/H4)):0};

// ---------- заказ ----------
// Надбавки: кайма, попутный ветер, мастерство. Считаются из одного места и для карточки, и для выдачи
const bonus=(o,z)=>{let c=0;if(z)c+=Math.ceil(api.oc(o)/4);if(blow(6))c+=4;if(o.need.some(([k])=>mas(k)>2&&M().c[ci(k)]==1))c++;return c};
const gave=o=>{const tell=[];if(op('ma')){const m=M();for(const[c]of o.need){const i=ci(c);if(i<0)continue;const a=mas(c);m.n[i]=Math.min(9999,m.n[i]+1);if(mas(c)>a)tell.push([i,a+1])}}if(blow(6))puff(6);if(op('pl'))api.S.pl&&api.CR.flipOrder?.();
 if(tell.length){const[i,n]=tell[0];setTimeout(()=>{api.chord([523,659,784,1047]);api.toast(`Мастерство, ${low(MNAME[i])}: ступень ${n}. ${n==3?'Выбери подарок в карточке инструмента':PERK[n-1][0]}`,3400)},2300)}};
const mist=o=>blow(5)&&lateO(o)?V().n:0;

// ---------- карточка мастерства ----------
const maUI=g=>{let i=Math.max(0,ci(g));const show=()=>{const m=M(),n=m.n[i],k=mas(CH[i]),up=STEP[k],a=k?STEP[k-1]:0;
 api.plain(`<div class="cf-ma"><div class="cf-mt" role="group" aria-label="Цепочки">${[...CH].map((c,j)=>`<button data-a="${10+j}" aria-pressed="${j==i}" aria-label="${MNAME[j]}, ступень ${mas(c)}">${api.item(c,3)}<b>${mas(c)}</b></button>`).join('')}</div>
 <h2>Мастерство: ${low(MNAME[i])}</h2><p>${k<5?`Сдано вещей: ${n}. До ступени ${k+1} осталось ${up-n}.`:`Сдано вещей: ${n}. Все ступени твои.`}<span class="bar"><i style="width:${k<5?100*(n-a)/(up-a):100}%"></i></span></p>
 <ol class="cf-ms">${PERK.map(([t],j)=>`<li class="${j<k?'on':j==k?'nx':''}"><i>${j+1}</i><span>${t}${j==2&&k>2?`<span class="cf-ch"><button data-a="1" aria-pressed="${m.c[i]==1}">+1 монета к заказу</button><button data-a="2" aria-pressed="${m.c[i]==2}">Бесплатный пузырь за ${BUBN} соединений</button></span>`:''}</span><small>${STEP[j]}</small></li>`).join('')}</ol></div><button class="btn mid" data-a="0">Понятно</button>`);
 api.dlg(x=>{if(!x){api.close();api.done();return}if(x>9){i=x-10;api.beep(520,.08)}else if(mas(CH[i])>2){M().c[i]=x;api.chord([659,880]);api.save()}show();$(`#box [data-a="${x}"]`)?.focus({preventScroll:true})})};show()};
const choice=g=>mas(g)>2&&!M().c[ci(g)];
// Кружок слева в нижней панели: следующая вещь, полоска до ступени и её номер
const ring=g=>{if(!op('ma'))return'';const i=ci(g);if(i<0)return'';const m=M(),k=mas(g),a=k?STEP[k-1]:0,p=k<5?(m.n[i]-a)/(STEP[k]-a):1,X=k||blow(2)?tap(g):null;
 return`<button id="mas" class="cf-r${choice(g)?' hot':''}${k>4?' max':''}" style="--p:${(360*p).toFixed(0)}deg" aria-label="Мастерство, ступень ${k}. ${X?`Следующей выйдет: ${iname(X.c,X.l)}. `:''}Открыть"><span>${X?api.item(X.c,X.l):api.item(g,1)}</span><b>${k}</b></button>`};
const facts=g=>{const k=mas(g),l=[];if(blow(1))l.push(`Штиль: без энергии ещё ${V().n}`);else if(blow(2)&&wish(g))l.push(`Радуга: вещь для заказа, ещё ${V().n}`);else if(k>1){const n=GIFT-1-M().p[ci(g)];l.push(n?`До нажатия в подарок: ${n}`:'Это нажатие в подарок')}else if(k)l.push('Слева то, что выйдет');return l.length?`<br>${l[0]}`:''};
// Шансы с учётом ясной погоды
const odds=g=>{const q=[...api.odds(g)];if(blow(7)){const s=Math.min(q[0],25);q[0]-=s;q[2]+=s}return q};
const badge=g=>mas(g)&&api.S.b.length?(X=>`${X.c}${X.l}`)(tap(g)):'';

// ---------- значок ветра и нитка на столе ----------
const deco=()=>{const S=api.S,bd=$('#board');if(!bd)return;let e=bd.querySelector('#wnd'),w=wind();if(!e){e=document.createElement('button');e.id='wnd';for(const t of['pointerdown','touchstart','touchend'])e.addEventListener(t,x=>x.stopPropagation(),{passive:true});bd.append(e)}
 e.hidden=!w;if(w){api.put(e,`${CPIC('veter-'+WIND[w][4])}<b>${V().n}</b>`);e.setAttribute('aria-label',`${WIND[w][0]}: осталось ${wleft(w)}`)}
 let s=bd.querySelector('.cf-th');if(!s){s=document.createElement('div');s.className='cf-th';s.setAttribute('aria-hidden','true');bd.append(s)}
 const a=last?S.b.indexOf(last):-1,b=a<0||!isIt(last)?-1:S.b.findIndex((o,i)=>i!=a&&isIt(o)&&o.c==last.c&&o.l==last.l&&o.l<api.ITEMS[o.c].length);
 if(a<0&&last)off();
 if(b<0||!op('kc')){api.put(s,'');return}const p=i=>{const c=api.cellEl(i);return[c.offsetLeft+c.offsetWidth/2,c.offsetTop+c.offsetHeight/2]},[x,y]=p(a),[X,Y]=p(b),m=[(x+X)/2+(Y-y)*.18,(y+Y)/2-(X-x)*.18-6],d=`M${x} ${y}Q${m[0]} ${m[1]} ${X} ${Y}`;
 api.put(s,`<svg width="${bd.clientWidth}" height="${bd.clientHeight}"><path d="${d}" class="a"/><path d="${d}" class="b"/><circle cx="${X}" cy="${Y}" r="5"/></svg><b style="left:${m[0]}px;top:${m[1]}px">${row+1}</b>`)};

// ---------- витрина ----------
// S.vt: o найденные ансамбли битами, h подсказанные битами, d день, k сколько подсказок сегодня. Номера не переставлять
const ENS=[
['Осенняя прогулка','h4 f4 s4','Листья шуршат, шея в тепле, каблуки стучат по мостовой, а макушку греет круглое.','Дворник хотел подмести листья, но засмотрелся.'],
['Вечер у печки','s3 l2 f2','Ноги дома, огонёк на столе, а в руках то, из чего вяжут.','Не хватает только кота. Кот уже идёт.'],
['Первый урок','f1 j1 s1','С этих трёх мелочей начинали все портнихи.','Агата узнала свой первый день и вздохнула.'],
['Письмо моряку','h1 l1 j1','Чем писали, при чём писали и что оторвали на память.','Письмо дошло. Пришито крепко.'],
['Штормовая вахта','l5 s5 f4','Светит в бурю, не боится луж и закрывает горло.','Ефим спросил, продаётся ли витрина целиком.'],
['Большой бал','f7 j6 s6','Всё самое нарядное: от макушки до паркета.','Прохожие говорят шёпотом. Так положено.'],
['Театральный вечер','f6 j5 s4','Партер, третий ряд. Блестит на шее, шуршит до колен, каблук не скрипит.','Жанна уже ищет бинокль.'],
['Воскресный пирог','f5 j3 s3','Верх для гостей, на груди заколка, а ноги отдыхают.','Пахнет корицей. Или кажется.'],
['День рождения','l4 h3 j2','Бумажный свет, большой узел на подарке и блестящая мелочь внутри.','Мика спросила, чей праздник. Решили, что её.'],
['Ночь огней','l6 f6 h5','Много огоньков в ряд, вечерний подол и поля, под которыми прячут улыбку.','Витрину видно с моря.'],
['Свидание на пирсе','f5 j4 l4','Лёгкий верх, что-то звенит у ушей и бумажный свет в руке.','Лев заиграл медленное. Совпадение.'],
['Новогодняя ёлка','l3 l6 h3','Круглое и хрупкое, длинное и светится, сверху узел.','Ёлки нет, а праздник есть.'],
['Снежная почта','s5 h4 h2','Сугробам нипочём, уши прикрыты, а пачка писем перевязана.','Ольха оставила в витрине открытку.'],
['Рабочая ночь','f3 f1 l2','Есть из чего, есть чем, и видно, куда втыкать иголку.','Узнаёшь? Это же твой стол.'],
['Парад в порту','h6 j3 s5','Самая важная голова, знак на груди и шаг, от которого дрожит причал.','Чайки построились в шеренгу.'],
['Утро на рынке','f5 h5 s4','Свежая и с пуговицами, поля от солнца и каблук, чтобы видеть дальше очереди.','Продавец сделал скидку. Первый раз с весны.'],
['Бабушкин сундук','f2 j2 s2','Клубилось, каталось и застёгивалось. Выбросить жалко.','Три хозяйки уже сказали: точно такое было у нас.'],
['Кукольный театр','h3 j1 f3','Узел на макушке, круглый глаз и кусок для занавеса.','Занавес дрогнул. Или сквозняк.'],
['Лунная дорожка','l3 j5 s6','Круглая, как луна, блестит кругом шеи и скользит по паркету.','Вечером витрина светится сама.'],
['Уличный скрипач','f4 s2 h1','Горло бережёт, ремень держит, а в шляпе прохожие оставляют пёрышко.','Лев сказал: похоже. И ушёл играть.'],
['Королева ярмарки','h6 j4 f5','Шляпа видна издалека, у ушей звон, верх свежий.','Касса ярмарки просит вернуть королеву.'],
['Зимний каток','f4 h2 s5','Концы развеваются, косу держит, а нога не мёрзнет.','Кто-то уже подышал на стекло и написал: хочу.'],
['Тихая библиотека','f5 j1 l2','Строгий верх, одна застёжка и свет, который не мешает соседу.','Рута прошла мимо и поставила пятёрку в воздухе.'],
['Северное сияние','f6 l5 j6','Длинный подол, свет из бури и холодный блеск надо лбом.','Нора долго стояла и молчала. Это высшая оценка.']].map(([t,k,h,x])=>({t,h,x,k:k.split(' ').map(s=>[s[0],+s[1]])}));
const vkey=a=>a.map(x=>x.join('')).sort().join(),FULLB=2**ENS.length-1,VR={c:10};
const VT=fld('vt',o=>({o:num(o.o,0,0,FULLB),h:num(o.h,0,0,FULLB),d:num(o.d),hi:num(o.hi,-1,-1),k:num(o.k,0,0,3)}));
const has=(b,i)=>!!(b>>>i&1),cnt=b=>{let n=0;for(let i=0;i<ENS.length;i++)n+=b>>>i&1;return n};
const FOLKP=['efim','zhanna','olha','lev','ruta','agata'].filter(w=>api.CAST[w]);
const vitrina=()=>{let el=null,put=[],said=null,lit=0,won=-1,page=0;
 const stock=()=>{const m={};for(const o of api.S.b)if(isIt(o)&&CH.includes(o.c))m[o.c+o.l]=[o.c,o.l];return Object.values(m).sort((a,b)=>CH.indexOf(a[0])-CH.indexOf(b[0])||a[1]-b[1])};
 const VTd=()=>{const v=VT(),d=newDay(v);if(d)v.k=d<0?3:0;return v};
 const who=()=>FOLKP[(cnt(VT().o)*5+VT().k+T.L())%FOLKP.length];
 const draw=()=>{if(!el)return;const v=VTd(),s=stock(),n=cnt(v.o),S=k=>s.some(x=>x.join('')==k);put=put.filter(x=>S(x.join('')));
  const w=won>=0?ENS[won]:null;
  api.put(el,`<div class="cf-vt${w?' won':''}"><div class="cf-win"><div class="cf-aw">${'<i></i>'.repeat(9)}</div><div class="cf-gls"><i class="cf-lamp"></i><i class="cf-lamp"></i><i class="cf-lamp"></i>
  ${[0,1,2].map(i=>`<button class="cf-pod${put[i]?' on':''}" data-cf="out:${i}" aria-label="${put[i]?`${iname(...put[i])}. Убрать`:'Пустая подставка'}"><span>${put[i]?api.item(...put[i]):''}</span></button>`).join('')}<i class="cf-shine"></i></div><b class="cf-sign">${w?w.t:'Ателье у маяка'}</b></div>
  <div class="cf-say"><span class="p">${api.face(who(),w?'happy':'calm','face')}</span><p role="status">${said||'Поставь на витрину три вещи со стола. Какие из них дружат, прохожие скажут сами. Вещи останутся у тебя.'}</p></div>
  ${w?`<button class="btn mid" data-cf="more">Собрать ещё</button>`:`<button class="btn mid" data-cf="show" ${put.length<3?'disabled':''}>${put.length<3?`Выбери ${3-put.length==3?'три вещи':3-put.length==2?'ещё две':'ещё одну'}`:'Показать прохожим'}</button>`}
  <h3>Вещи со стола</h3><div class="cf-st">${s.map(([c,l])=>{const on=put.some(x=>x[0]==c&&x[1]==l);return`<button data-cf="in:${c}${l}" class="${on?'on':''}" aria-pressed="${on}" aria-label="${iname(c,l)}">${api.item(c,l)}</button>`}).join('')||'<p>На столе пока нет готовых вещей. Загляни, когда что-нибудь сошьёшь.</p>'}</div>
  <h3>Альбом ансамблей: ${n} из ${ENS.length}</h3><p class="cf-hintl">${n==ENS.length?'Все ансамбли найдены. Город гордится.':v.k<3?`<button class="btn alt" data-cf="ask">Спросить прохожего</button> <small>Сегодня подскажут ещё ${word(3-v.k,'раз','раза','раз')}</small>`:'<small>На сегодня прохожие разошлись. Завтра подскажут ещё.</small>'}</p>
  <div class="cf-en">${ENS.map((e,i)=>[e,i]).sort((a,b)=>(has(v.h,b[1])&&!has(v.o,b[1]))-(has(v.h,a[1])&&!has(v.o,a[1]))||has(v.o,b[1])-has(v.o,a[1])).map(([e,i])=>has(v.o,i)?`<div class="ok"><span>${e.k.map(x=>api.item(...x)).join('')}</span><b>${e.t}</b><small>${e.x}</small></div>`:has(v.h,i)?`<div class="hi"><span>${e.k.map(x=>`<i>${gen(x[0])}</i>`).join('')}</span><b>${e.t}</b><small>${e.h}</small></div>`:`<div><span><i>?</i><i>?</i><i>?</i></span><b>Не найден</b></div>`).join('')}</div></div>`)};
 const A={in:k=>{if(won>=0){won=-1;put=[];said=null}const x=[k[0],+k[1]],i=put.findIndex(y=>y.join('')==k);if(i>=0)put.splice(i,1);else if(put.length>2){api.toast('На витрине три места. Сначала убери одну вещь');return}else put.push(x);api.beep(i>=0?380:560,.08);draw()},
  out:i=>{if(won>=0||!put[i])return;put.splice(i,1);api.beep(380,.08);draw()},more:()=>{won=-1;put=[];said=null;draw()},
  ask:()=>{const v=VTd();if(v.k>2)return;const s=stock().map(x=>x.join('')),l=ENS.map((e,i)=>[i,e.k.filter(x=>s.includes(x.join(''))).length]).filter(([i])=>!has(v.o,i)&&!has(v.h,i)).sort((a,b)=>b[1]-a[1]);const o=l[0];if(!o){said='Я уже всё рассказал. Посмотри в альбоме, там записано.';draw();return}v.h|=1<<o[0];v.h>>>=0;v.k++;said=`Есть у меня мысль. Назову её «${ENS[o[0]].t}». ${ENS[o[0]].h}`;api.save();api.chord([523,659]);draw();el.querySelector('.cf-say')?.scrollIntoView({block:'center'})},
  show:()=>{if(put.length<3)return;const v=VTd(),k=vkey(put),i=ENS.findIndex(e=>vkey(e.k)==k);if(i>=0&&!has(v.o,i)){v.o|=1<<i;v.o>>>=0;const all=v.o==FULLB,r=all?{c:VR.c,g:['chest']}:VR;won=i;said=`${ENS[i].x} <b>${T.pay(r)}</b>`;api.save();draw();el.querySelector('.cf-win')?.scrollIntoView({block:'center'});api.chord([523,659,784,1047]);party(el.querySelector('.cf-win'),110);api.done();return}
   if(i>=0){said=`Помню, помню. Это «${ENS[i].t}», уже видели и хлопали.`;draw();return}
   const m=Math.max(...ENS.map((e,j)=>has(v.o,j)?0:e.k.filter(x=>put.some(y=>y.join('')==x.join(''))).length));said=m==2?'Две вещи точно дружат, а третья из другой истории.':m==1?'Одна вещь тут на месте. Остальные пока молчат.':'Красиво, но каждая сама по себе.';api.beep(240);draw()}};
 return{id:'vitrina',name:'Витрина',lvl:LV.vt,sec:'col',st:()=>{const n=cnt(VT().o);return n==ENS.length?'Все ансамбли найдены':`Ансамблей: ${n} из ${ENS.length}`},dot:()=>false,
  mount(e){if(el!==e||!e._cf){el=e;e._cf=1;put=[];said=null;won=-1;e.addEventListener('click',x=>{const b=x.target.closest('[data-cf]');if(!b||b.disabled)return;const[a,y]=b.dataset.cf.split(':');A[a]?.(y)})}draw()},leave(){el=null}}};

// ---------- выкройка ----------
// S.vk: n сколько сшито (он же номер задания), p где лежат детали, x сшито сегодня, h подсказки, d день, f узор ткани
const FAB=['Коралл','Клетка','Горох','Волны','Якоря','Полоска','Звёзды','Ёлочка','Золото'],FCOL=[['#ff6a5a','#d9363f'],['#ffc22e','#e0851a'],['#1fbfae','#0f7f86'],['#9a6be0','#6438ad'],['#3f9df0','#1c62b8'],['#ff86b4','#d9477f'],['#6fcf5c','#2e9148']];
const Q=6,VKR={c:5,e:2};
const cut=n=>{for(let k=0;k<400;k++){const r=T.seed(n*131+17+k*7919),m=n%2?7:6,g=Array(36).fill(-1),z=Array(m).fill(1),free=T.mix([...g.keys()],r);for(let i=0;i<m;i++)g[free[i]]=i;
  for(let left=36-m;left;){const o=[...z.keys()].sort((a,b)=>z[a]-z[b]+(r()-.5)*2.400);let ok=0;for(const i of o){const c=[];for(let j=0;j<36;j++)if(g[j]<0&&nb(j).some(t=>g[t]==i))c.push(j);if(c.length){g[c[r()*c.length|0]]=i;z[i]++;left--;ok=1;break}}if(!ok)break}
  if(g.includes(-1)||Math.min(...z)<4||Math.max(...z)>8)continue;
  return[...z.keys()].map(i=>{const a=g.map((x,j)=>x==i?j:-1).filter(j=>j>=0),x0=Math.min(...a.map(j=>j%Q)),y0=Math.min(...a.map(j=>j/Q|0));return{at:y0*Q+x0,w:Math.max(...a.map(j=>j%Q))-x0+1,h:Math.max(...a.map(j=>j/Q|0))-y0+1,c:a.map(j=>[j%Q-x0,(j/Q|0)-y0])}})}return[]};
const nb=j=>[j%Q?j-1:-1,j%Q<Q-1?j+1:-1,j-Q,j+Q].filter(x=>x>=0&&x<36);
const VK=fld('vk',o=>({n:num(o.n,0,0,9999),p:typeof o.p=='string'&&/^[0-9a-z.]{0,7}$/.test(o.p)?o.p:'',x:o.x?1:0,h:num(o.h,0,0,2),d:num(o.d),hi:num(o.hi,-1,-1),f:num(o.f,0,0,FAB.length-1)}));
const pat=(f,i)=>{const[a,b]=FCOL[i%FCOL.length],w='rgba(255,255,255,';return[`linear-gradient(135deg,${a},${b})`,`repeating-linear-gradient(0deg,${w}.28) 0 6px,transparent 6px 14px),repeating-linear-gradient(90deg,${w}.28) 0 6px,transparent 6px 14px),linear-gradient(${a},${b})`,`radial-gradient(circle,${w}.85) 0 2.500px,transparent 3px) 0 0/12px 12px,linear-gradient(${a},${b})`,`radial-gradient(circle at 50% 120%,transparent 8px,${w}.6) 8.500px 10px,transparent 10.500px) 0 0/18px 12px,linear-gradient(${a},${b})`,`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="white" stroke-opacity=".8" stroke-width="1.600" stroke-linecap="round"><path d="M10 5v11M6 8h8M4 12c1 6 11 6 12 0"/><circle cx="10" cy="3.500" r="1.600"/></svg>'),linear-gradient(${a},${b})`,`repeating-linear-gradient(45deg,${w}.4) 0 4px,transparent 4px 11px),linear-gradient(${a},${b})`,`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" fill-opacity=".85"><path d="M6 1l1.500 3.500L11 6 7.500 7.500 6 11 4.500 7.500 1 6l3.500-1.500zM16 12l1 2.600 2.600 1-2.600 1-1 2.600-1-2.600-2.600-1 2.600-1z"/></svg>'),linear-gradient(${a},${b})`,`repeating-linear-gradient(120deg,${w}.35) 0 3px,transparent 3px 8px) 0 0/50% 100%,repeating-linear-gradient(60deg,${w}.35) 0 3px,transparent 3px 8px) 100% 0/50% 100%,linear-gradient(${a},${b})`,`repeating-linear-gradient(115deg,${w}.55) 0 2px,transparent 2px 16px),linear-gradient(135deg,#fff0a8,#ffc22e 45%,${b})`][f]};
const vykroyka=()=>{let el=null,sel=-1,pcs=[],pn=-1,dr=null,joy=0;
 const st=()=>{const v=VK();if(v.x&&newDay(v)>0){v.x=0;v.p='';v.h=0}const n=v.x?Math.max(0,v.n-1):v.n;if(pn!=n){pn=n;pcs=cut(n);sel=-1}return v};
 const pos=()=>{const v=VK();if(v.x)return pcs.map(p=>p.at);const g=new Set;return pcs.map((p,i)=>{const c=v.p[i],a=c&&c!='.'?parseInt(c,36):-1;if(a<0||a>35)return-1;const l=cells(p,a);if(!l||l.some(j=>g.has(j)))return-1;l.forEach(j=>g.add(j));return a})};
 const cells=(p,a)=>{const x=a%Q,y=a/Q|0;return x+p.w>Q||y+p.h>Q?null:p.c.map(([u,w])=>(y+w)*Q+x+u)};
 const keep=a=>{VK().p=a.map(x=>x<0?'.':x.toString(36)).join('');api.save()};
 const fit=(i,a)=>{const l=a>=0&&cells(pcs[i],a),o=pos();return!!l&&!l.some(j=>pcs.some((p,k)=>k!=i&&o[k]>=0&&cells(p,o[k]).includes(j)))};
 const place=(i,a)=>{const o=pos();if(a>=0&&!fit(i,a))return false;o[i]=a;keep(o);api.beep(a<0?360:620,.08,'triangle');sel=-1;if(!o.includes(-1))win();else draw();return true};
 const win=()=>{const v=VK();if(v.x)return;newDay(v);v.x=1;v.d=Math.max(v.d,T.L());v.n++;v.p='';const nf=v.n%5==0&&v.n/5<FAB.length?v.n/5:0;if(nf)v.f=nf;const t=T.pay(VKR);joy=nf||-1;api.save();draw();api.chord([523,659,784,1047]);party(el?.querySelector('.cf-vb'),120);api.toast('Сшито! '+t);api.done()};
 const shape=(p,i,u,x='')=>`<span class="cf-pc" style="--w:${p.w};--h:${p.h};--u:${u};${x}">${p.c.map(([a,b])=>{const h=(x,y)=>p.c.some(q=>q[0]==x&&q[1]==y);return`<i style="left:calc(${a}*var(--u));top:calc(${b}*var(--u));background:${esc(pat(VK().f,i))};background-position:calc(${-a}*var(--u)) calc(${-b}*var(--u));--l:${h(a-1,b)?0:1};--r:${h(a+1,b)?0:1};--t:${h(a,b-1)?0:1};--b:${h(a,b+1)?0:1}"></i>`}).join('')}</span>`,esc=s=>s.replace(/"/g,"&quot;");
 const draw=()=>{if(!el)return;const v=st(),o=pos(),done=v.x,nf=5-v.n%5;
  api.put(el,`<div class="cf-vk${done?' done':''}"><p class="cf-lead">${done?`Лоскут сшит. ${joy>0?`Новый узор ткани: ${low(FAB[joy])}. `:''}Завтра Агата вырежет другую выкройку.`:'Закрой лоскут деталями без дыр. Тяни деталь на ткань, или нажми на неё, а потом на клетку.'}</p>
  <div class="cf-vb" role="group" aria-label="Лоскут">${[...Array(36).keys()].map(j=>{const i=o.findIndex((a,k)=>a>=0&&cells(pcs[k],a).includes(j));return`<button class="cf-cl" data-cf="cell:${j}" aria-label="Ряд ${(j/Q|0)+1}, место ${j%Q+1}: ${i<0?'пусто':`деталь ${i+1}`}" ${done?'tabindex="-1"':''}></button>`}).join('')}${o.map((a,i)=>a<0?'':shape(pcs[i],i,'var(--q)',`left:calc(${a%Q}*var(--q));top:calc(${a/Q|0}*var(--q))`)).join('')}<span class="cf-gh" hidden></span></div>
  ${done?'':`<div class="cf-tr" role="group" aria-label="Детали">${pcs.map((p,i)=>o[i]>=0?'':`<button class="${sel==i?'on':''}" data-cf="pc:${i}" aria-pressed="${sel==i}" aria-label="Деталь ${i+1}, клеток ${p.c.length}">${shape(p,i,'var(--k)')}</button>`).join('')}</div>
  <div class="cf-vf"><button class="btn alt" data-cf="tip" ${v.h>1?'disabled':''}>${v.h>1?'Подсказок больше нет':`Подсказка: ${2-v.h}`}</button><button class="btn alt" data-cf="clear" ${o.some(a=>a>=0)?'':'disabled'}>Убрать всё</button></div>`}
  <div class="row"><span class="ri">${api.ricons(VKR)}</span><span>За готовый лоскут, раз в день</span></div>
  <p class="cf-fl">${Math.floor(v.n/5)>=FAB.length-1?'Все узоры ткани собраны':`Новый узор ткани через ${word(nf,'лоскут','лоскута','лоскутов')}`}</p><div class="cf-fb" role="group" aria-label="Узор ткани">${FAB.map((n,i)=>i<=v.n/5?`<button data-cf="fab:${i}" aria-pressed="${v.f==i}" aria-label="${n}" style="background:${esc(pat(i,i))}"></button>`:'<span>?</span>').join('')}</div></div>`)};
 const A={pc:i=>{if(Date.now()-(A.t||0)<250)return;sel=sel==+i?-1:+i;api.beep(520,.06);draw();el.querySelector(`[data-cf="pc:${i}"]`)?.focus({preventScroll:true})},
  cell:j=>{if(Date.now()-(A.t||0)<250)return;j=+j;const o=pos(),i=o.findIndex((a,k)=>a>=0&&cells(pcs[k],a).includes(j));if(VK().x)return;if(i>=0){place(i,-1);sel=i;draw();return}if(sel<0){api.toast('Сначала выбери деталь внизу');return}const p=pcs[sel];for(const[u,w]of p.c){const x=j%Q-u,y=(j/Q|0)-w,a=y*Q+x;if(x>=0&&y>=0&&fit(sel,a)){place(sel,a);return}}api.toast('Сюда эта деталь не встаёт');api.beep(180)},
  tip:()=>{const v=VK();if(v.h>1||v.x)return;const o=pos(),i=pcs.findIndex((p,k)=>o[k]!=p.at);if(i<0)return;const l=cells(pcs[i],pcs[i].at);pcs.forEach((p,k)=>{if(k!=i&&o[k]>=0&&cells(p,o[k]).some(j=>l.includes(j)))o[k]=-1});o[i]=-1;keep(o);v.h++;place(i,pcs[i].at)},
  clear:()=>{keep(pcs.map(()=>-1));sel=-1;api.beep(320);draw()},fab:i=>{VK().f=+i;api.save();api.beep(560,.08);draw();el.querySelector(`[data-cf="fab:${i}"]`)?.focus({preventScroll:true})}};
 // Деталь за пальцем: приподнята над ним, на ткани видно, куда она ляжет
 const bdr=()=>el.querySelector('.cf-vb').getBoundingClientRect();
 const down=e=>{if(dr||e.button||VK().x)return;let i=-1,b=e.target.closest('[data-cf^="pc:"]');const B=bdr(),q=B.width/Q;if(b)i=+b.dataset.cf.slice(3);else if(e.target.closest('.cf-vb')){const j=(Math.floor((e.clientY-B.top)/q))*Q+Math.floor((e.clientX-B.left)/q),o=pos();i=o.findIndex((a,k)=>a>=0&&cells(pcs[k],a).includes(j))}if(i<0)return;
  dr={i,id:e.pointerId,x:e.clientX,y:e.clientY,on:0,t:e.pointerType,b};for(const[k,f]of LS)document.addEventListener(k,f,{passive:false})};
 const mv=e=>{if(!dr||e.pointerId!=dr.id)return;const B=bdr(),q=B.width/Q,p=pcs[dr.i];if(!dr.on){const dx=e.clientX-dr.x,dy=e.clientY-dr.y;if(Math.hypot(dx,dy)<8)return;dr.on=1;const g=document.createElement('div');g.className='cf-dg';g.innerHTML=shape(p,dr.i,q+'px');document.body.append(g);dr.g=g;el.firstChild.classList.add('drag');dr.o=pos();const o=pos();o[dr.i]=-1;dr.rest=o;(dr.b||[...el.querySelectorAll('.cf-vb>.cf-pc')][dr.o.filter((a,k)=>a>=0&&k<dr.i).length])?.classList.add('lift')}
  const lift=dr.t=='mouse'?0:q*.9,x=e.clientX-p.w*q/2,y=e.clientY-p.h*q/2-lift-(dr.t=='mouse'?0:p.h*q/4);dr.g.style.transform=`translate(${x}px,${y}px)`;
  const c=Math.round((x-B.left)/q),r=Math.round((y-B.top)/q),a=c>=0&&r>=0&&c+p.w<=Q&&r+p.h<=Q?r*Q+c:-1;dr.a=a>=0&&fit(dr.i,a)?a:-1;const h=el.querySelector('.cf-gh');h.hidden=dr.a<0;if(dr.a>=0){const l=p.c.map(([u,w])=>`<i style="left:calc(${c+u}*var(--q));top:calc(${r+w}*var(--q))"></i>`).join('');if(h._h!=l){h._h=l;h.innerHTML=l}}};
 const end=e=>{if(!dr||e.pointerId!=dr.id)return;for(const[k,f]of LS)document.removeEventListener(k,f);const d=dr;dr=null;if(!d.on)return;A.t=Date.now();d.g.remove();el?.firstChild.classList.remove('drag');if(!el)return;if(e.type=='pointerup'&&d.a>=0)place(d.i,d.a);else{const B=bdr(),out=e.type=='pointerup'&&(e.clientY>B.bottom||e.clientY<B.top);if(d.o[d.i]>=0&&out)place(d.i,-1);else{el._h=null;draw()}}};
 const LS=[['pointermove',mv],['pointerup',end],['pointercancel',end]];
 return{id:'vykroyka',name:'Выкройка',lvl:LV.vk,sec:'play',st:()=>st().x?'Завтра новый лоскут':pos().some(a=>a>=0)?'Лоскут начат':'Лоскут ждёт',dot:()=>false,
  mount(e){if(el!==e||!e._cf){el=e;e._cf=1;sel=-1;e.addEventListener('click',x=>{const b=x.target.closest('[data-cf]');if(!b||b.disabled)return;const[a,y]=b.dataset.cf.split(':');A[a]?.(y)});e.addEventListener('pointerdown',down)}draw()},
  tick(){if(el?.isConnected&&!dr&&VK().x&&T.L()>VK().d){joy=0;draw()}},leave(){if(dr){for(const[k,f]of LS)document.removeEventListener(k,f);dr.g?.remove();dr=null}el=null;joy=0}}};

// ---------- нажатия в нижней панели ----------
document.addEventListener('click',e=>{const b=e.target.closest?.('#mas,#flip,#wnd');if(!b||!api.S||api.S.tut!=99)return;const o=api.S.b[api.sel];if(b.id=='mas'&&o?.g)maUI(o.g);else if(b.id=='flip'&&isIt(o))api.CR.flip?.(api.sel);else if(b.id=='wnd'){const w=wind();if(!w)return;api.plain(`<div class="cf-kz1"><span class="cf-big">${CPIC('veter-'+WIND[w][4])}</span></div><h2>${WIND[w][0]}</h2><p>${WIND[w][3]}.</p><p>Осталось: ${wleft(w)}. По времени ветер не сгорает.</p><button class="btn mid" data-a="0">Хорошо</button>`);api.dlg(()=>api.close())}});

let asked=0;
const tick=()=>{if(!asked&&api.S?.tut==99){asked=1;for(const k in LV)op(k)}if(T.busy())return false;let f=sun();if(blow(4)){const b=bush();if(b&&b.n<5){const k=Math.min(5-b.n,V().n);b.n+=k;puff(4,k);f=true;api.toast('Тёплый дождь: коконы созрели на шелковице')}}return f};
const CR={op,inq,LV,NM,fld,newDay,word,low,isIt,iname,party,float,gleam,WIND,V,wind,wleft,windOk,M,mas,ci,CH,
 // то, что зовёт game.js
 tap,tapped,odds,off,pre,back,merged,hem:o=>{const h=hem(o);if(h){const i=api.S.b.indexOf(o);setTimeout(()=>{gleam(i);float(i,'Золотая кайма','g')},60)}return h},HEM,storm:()=>blow(3)?2:1,bonus,gave,mist,fog:()=>puff(5),ring,facts,badge,gold:g=>mas(g)>4,deco,tick,
 sill:i=>i==SILL?sillT():'',sillP:()=>op('wn')?sillP():-1,flipBtn:o=>op('pl')&&CR.flipOk?.(o)?`<button class="cf-fb1" id="flip" aria-label="Перелицевать: превратить в вещь другой цепочки">${FLIP}</button>`:'',
 mods:[vitrina(),vykroyka()]};
const FLIP='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 20a16 16 0 0 1 28-6l4-4v14H27l5-5a10 10 0 0 0-17 3z" fill="#ffd451"/><path d="M39 28a16 16 0 0 1-28 6l-4 4V24h14l-5 5a10 10 0 0 0 17-3z" fill="#ff7f6b"/></svg>';
api.CR=CR;return CR};
// Рассказ о новинках. Когда открывает сосед, он может взять тексты отсюда: [уровень, имя для открыто(), название, текст, рисунок]
const CRAFTNEWS=[[4,'kc','Стежок в стежок','Соединяй дальше ту вещь, что только что вышла. Три подряд дают энергию, пять подряд дают ножницы. Золотая нитка покажет пару.'],
[5,'ma','Мастерство ниток','Сданные вещи учат руку. Нажми инструмент, а потом кружок слева: там ступени и подарки.'],
[6,'uz','Узор из трёх колец','Три вращения в день. Удержи кольца, которые нравятся, и докрути остальные.','uzor'],
[6,'wn','Подоконник','Последняя клетка полки теперь на солнце. Оставь там вещь, и за четыре часа она станет на уровень выше.'],
[7,'pl','Перелицовка','Лишняя вещь может стать вещью другой цепочки. Выбери её на столе и нажми кнопку с двумя стрелками.'],
[8,'kz','Золотая кайма','Иногда шов выходит золотым. За такую вещь в заказе платят на четверть больше.'],
[8,'vk','Выкройка','Каждый день новый лоскут: уложи детали без дыр. Времени сколько угодно.','vykroyka'],
[9,'wv','Колесо погоды','Раз в день прилетают два ветра. Один выбираешь, и он помогает за столом.','pogoda'],
[10,'vt','Витрина','Поставь рядом три вещи и найди двадцать четыре ансамбля. Вещи остаются у тебя.','vitrina'],
[13,'sk','Морская карта','Штурвал говорит, сколько миль, а куда плыть, решаешь ты. Ищи три острова.','karta']];
const CRAFTPIC={kc:a=>a.MORE.svg('thr'),ma:a=>a.gen('f'),wn:()=>CPIC('veter-yasno'),pl:a=>a.MORE.svg('cut'),kz:a=>a.item('f',6)};
// Плитки города одним списком: сосед может сложить их внутрь своих
const CRAFTTILES=api=>{const c=CRAFT(api);if(typeof открыто=='function'&&открыто.рисунок)for(const[,k,,,p]of CRAFTNEWS){открыто.рисунок[c.NM[k]]=()=>p?CPIC(p):CRAFTPIC[k](api);if(p)открыто.куда[c.NM[k]]=p}
 const w=typeof WHEEL2=='function'?WHEEL2(api,c):[];return[...w,...c.mods]};
