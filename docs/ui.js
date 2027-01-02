{
const $=i=>document.getElementById(i),cv=$('cv'),g=cv.getContext('2d');
const store={get(k,d){try{const v=localStorage.getItem('ts_'+k);return v?JSON.parse(v):d}catch{return d}},set(k,v){if(store.gel)return;try{v===null?localStorage.removeItem('ts_'+k):localStorage.setItem('ts_'+k,JSON.stringify(v))}catch{}store.vu?.(k)}};
const fmt=n=>{n=Math.floor(n);return n<1e4?String(n):n<1e6?(n/1e3).toFixed(n<1e5?1:0).replace('.',LG.dec('.'))+' k':n<1e9?(n/1e6).toFixed(1).replace('.',LG.dec('.'))+' M':(n/1e9).toFixed(1).replace('.',LG.dec('.'))+' '+LG.mds};
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const RC=['','r1t','r2t','r3t'];
let S,demo=1,paused=0,speed=1,sel=-1,tab='shop',opts=Object.assign({dps:1,dz:1},store.get('opts',{d:0,snd:1,skin:0,num:1})),prog=Object.assign({sk:[0],best:[0,0],wins:0,rr:0,g:0,bw:0,name:''},store.get('prog',{}));
if(!prog.name)prog.name=(LG.fr?String.raw`Joueur `:String.raw`Player `)+(1000+Math.floor(Math.random()*9000));
let W=0,H=0,dpr=1,sc=.2,cx=0,cy=0,ground=null,last=0,acc=0,slow=0,banT=0,mode='';

// ---- son ----
// Le lecteur est dans son.js. Ici : les volumes, le bruit des boutons, et ce qui se passe dans la partie.
let muet=0;function snd(k,v){if(!muet)SON.jouer(k,v)}
const volN=k=>k==='mus'?(opts.mus??opts.snd)?opts.vm??60:0:opts.snd?opts.ve??80:0,volNiv=()=>SON.volume(volN('snd'),volN('mus'));volNiv();
const VOI={snd:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8a5 5 0 010 8M18.500 5a9 9 0 010 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',mus:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 4v10.300A3.700 3.700 0 1011 17.500V8l8-1.800v6.100a3.700 3.700 0 102 3.200V2z"/></svg>'};
const volL=(k,n)=>{const v=volN(k);return`<div class="vl${v?'':' z'}"><button data-vol="${k}" aria-label="${n}" aria-pressed="${!!v}">${VOI[k]}</button><b>${n}</b><em>${v?v+' %':$M( $T(1867))}</em><input type="range" min="0" max="100" step="5" value="${v}" style="--p:${v}%" data-vol="${k}" aria-label="${n}"></div>`},volH=()=>`<div class="vol">${volL('snd', $T(1868))}${volL('mus', $T(1869))}</div>`;
function volMaj(k){store.set('opts',opts);volNiv();const d=document.querySelector(`.vol input[data-vol=${k}]`)?.parentNode,v=volN(k);if(!d)return;d.classList.toggle('z',!v);d.firstChild.setAttribute('aria-pressed',!!v);d.querySelector('em').textContent=v?v+' %':$M( $T(1867));const i=d.lastChild;if(+i.value!==v)i.value=v;i.style.setProperty('--p',v+'%')}
$('mbox').addEventListener('input',e=>{const k=e.target.dataset.vol;if(!k)return;const v=+e.target.value;if(k==='mus'){if(v)opts.vm=v;opts.mus=v?1:0}else{if(v)opts.ve=v;opts.snd=v?1:0}volMaj(k)});
$('mbox').addEventListener('change',e=>{if(e.target.dataset.vol==='snd')snd('achat-boutique')});
$('mbox').addEventListener('click',e=>{const k=e.target.closest('button[data-vol]')?.dataset.vol;if(k){opts[k]=volN(k)?0:1;volMaj(k)}});
// Chaque bouton fait un bruit, sauf si l'action en a déjà un (le coffre en partie reste muet : choix du créateur)
window.addEventListener('click',e=>{const b=e.target.closest?.('button,a,.card,[data-a],[data-b]');if(!b||b.disabled||b.id==='bChest'||!b.closest('#menu,#modal,#game,#panel,#hud,#meta,#visite'))return;
 const ouv=()=>!$('modal').hidden||META.on,o=ouv(),m=mode,t=performance.now(),g=!!b.closest('.ong,.tabs,nav,#grid');
 setTimeout(()=>{if(SON.dernier>=t)return;const p=ouv();snd(m!=='pause'&&mode==='pause'?'pause':m==='pause'&&!mode&&!demo?'reprise':!o&&p?'ouvrir':o&&!p?'fermer':g?'onglet':'clic')},0)},true);
// À chaque image : musique du moment, puis ce qui est nouveau depuis la dernière fois (tirs, effets, coups reçus). On ne fait que lire la partie.
const sVu=new WeakSet(),sEt=new WeakMap(),sT=new WeakMap();let sS=null,sBr=0,sHp=0,sAch=0,sIm=0,sFin=0;
const sSil=n=>{const w=sSil.m??=new Map(WEAPONS.filter(w=>w.s&&w.m!=='area'&&w.n!=='Goblin Land Mines').map(w=>[w.n,1]));return w.has(n)}; // ceux-là ont déjà fait leur bruit au départ du tir
function sonTour(dt){
 SON.taire(!!pubK);
 const file=mode==='file'&&(NET.room||NET.off)&&!NET.qState()?.m||mode==='cfile'&&NET.room&&!NET.cqState()?.m;SON.boucle('recherche-boucle',file?.7:0);
 if(mode==='end')sFin+=dt;else sFin=0;
 SON.musique(file&&volN('snd')?'':demo||sFin>7?'menu':S.over||mode==='end'?'':S.E.some(e=>e.boss&&e.hp>0)?'boss':'jeu');
 const act=!demo&&!S.over&&S.time>=0&&(!paused&&!stop||S.co||S.kind==='rank'),A=new Set(),neuf=S!==sS;let gl=0,he=0,ma=0,gr=0;
 if(act)for(const W of S.w){const n=WEAPONS[W.i].n;if(n==='Spinning Glaive')gl=W.on?1:0;else if(W.tg2){if(S.E.length&&W.tg2.some(Boolean))n[0]==='H'?he=1:n[0]==='M'?ma=1:gr=1}else if(n==='Flamecaster'){if(W.t>(sT.get(W)??9))A.add(n);sT.set(W,W.t)}}
 SON.boucle('Spinning Glaive',gl?.22:0);SON.boucle('Healthstone',he?.25:0);SON.boucle('Manastone',ma?.25:0);SON.boucle('Ice Beam',gr?.25:0);
 if(demo){sS=null;return}
 for(const f of S.F){if(sVu.has(f))continue;sVu.add(f);if(neuf)continue;
  if(f.k==='die')f.h===14?snd('or-gagne'):snd('ennemi-tue');
  else if(f.k==='hit')S.hurtT>0?snd('tour-touchee'):S.mana>0&&!S.broken&&snd('bouclier-touche');
  else if(f.n&&f.k!=='imp'&&(f.k!=='zap'||f.o)&&(f.k!=='boom'||!sSil(f.n)))A.add(f.n)}
 for(const p of S.P){if(sVu.has(p))continue;sVu.add(p);if(!neuf)if(p.k==='s')A.add(WEAPONS[p.W].n);else if(p.k==='mage')A.add("Necromancer's Tome")}
 for(const n of S.N){if(sVu.has(n))continue;sVu.add(n);if(!neuf&&n.big&&!n.or)snd('ennemi-touche-critique')}
 if(A.size&&!muet)SON.armes([...A],dt);else SON.armes([],dt);
 if(!neuf&&act){if(S.broken&&!sBr)snd('bouclier-brise');if(sHp>0&&S.ach===sAch&&S.hp-sHp>maxHp(S)*.12)snd('soin');if(S.hp>0&&S.hp<maxHp(S)*.35&&!S.down)snd('vie-basse')}
 if(!(sIm++%6))for(const e of S.E){const v=(e.frz>0?1:0)|(e.stun>0?2:0),o=sEt.get(e)||0;if(v!==o){sEt.set(e,v);if(!neuf&&act){if(v&1&&!(o&1))snd('gel');if(v&2&&!(o&2))snd('etourdi')}}}
 sS=S;sBr=S.broken;sHp=S.hp;sAch=S.ach}
// ---- terrain ----
// La vitesse est en bas, sous le pouce ; en haut s'il manque de la place, et en coop où elle ne se change pas.
// Boutique plus grande (classe gd) quand il reste assez de mer pour ne pas réduire l'île, barre de bouclier comprise
function place(){const b=$('bSpeed'),f=$('field'),G=$('game').classList;if((S?.co||f.clientWidth<=340)){if(b.parentNode!==$('bStop').parentNode)$('bStop').before(b)}else if(b.parentNode!==$('acts'))$('bCib').before(b);
 G.remove('gd');if(demo||innerWidth>=innerHeight)return;const top=$('hud').offsetHeight+($('mpb').hidden?24:0);if(f.clientHeight-36-top-32>=.822*2560*f.clientWidth/2/(SPAWN*1.07))G.add('gd')}
function resize(){
 place();
 const r=$('field').getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;
 const top=$('hud').offsetHeight||0;cx=W/2;// tout le cercle d'arrivée des monstres (SPAWN) reste visible sous la barre du haut, avec la place de leur silhouette
 const hh=SPAWN*KY*1.03,room=H-top-30;sc=Math.min(W/2/(SPAWN*1.07),room/2/hh);cy=top+26+(room-hh*sc*2)/2+hh*sc;
 ville=!demo&&S&&S.kind==='meta'&&IMG.place&&IMG.place.width?1:0;
 // île entière, avec la même marge en haut et en bas (dans l'image, elle va de 37 % au-dessus de la tour à 45,2 % au-dessous)
 if(!ville){sc=Math.min(sc,(H-top-32)/(.822*2560));const h=2560*sc;cy=Math.max(top+18+hh*sc,top+(H-top-.822*h)/2+.37*h)}
 ground=document.createElement('canvas');ground.width=cv.width;ground.height=cv.height;const q=ground.getContext('2d');q.scale(dpr,dpr);
 const s=2560*sc,x=cx-s/2,y=cy-s*(ville?.478:.459);ISL.w=0;
 if(ville)solVille(q,s,x,y);else solIle(q,s,x,y);
 const v=q.createRadialGradient(cx,cy,Math.min(W,H)*.4,cx,cy,Math.max(W,H)*.75);v.addColorStop(0,'transparent');v.addColorStop(1,'rgba(8,8,30,.5)');q.fillStyle=v;q.fillRect(0,0,W,H)
}
// mode META : la place de la ville détruite, prolongée en miroir au-delà de l'image
let ville=0;
function solVille(q,s,x,y){q.imageSmoothingQuality='high';const im=IMG.place;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const X=x+i*s,Y=y+j*s;if(X>W||Y>H||X+s<0||Y+s<0)continue;q.save();q.translate(X+s/2,Y+s/2);q.scale(i?-1:1,j?-1:1);q.drawImage(im,-s/2-.5,-s/2-.5,s+1,s+1);q.restore()}
 // au-delà de l'image, la ville se perd dans la brume
 const b=IMG.brume,c=document.createElement('canvas'),z=c.getContext('2d'),f=s*.09;if(!b||!b.width)return;c.width=Math.ceil(W);c.height=Math.ceil(H);const n=Math.max(W,H)*1.1;
 for(const [h,x0,y0,x1,y1] of[[y,0,0,0,y+f],[H-y-s,0,H,0,y+s-f],[x,0,0,x+f,0],[W-x-s,W,0,x+s-f,0]]){if(h<2)continue;z.globalCompositeOperation='source-over';z.clearRect(0,0,W,H);z.drawImage(b,0,0,n,n);z.fillStyle='rgba(96,62,92,.35)';z.fillRect(0,0,W,H);z.globalCompositeOperation='destination-in';const d=z.createLinearGradient(x0,y0,x1,y1);d.addColorStop(0,'#000');d.addColorStop(Math.max(.05,(h-s*.03)/(h+f)),'rgba(0,0,0,.95)');d.addColorStop(1,'transparent');z.fillStyle=d;z.fillRect(0,0,W,H);q.drawImage(c,0,0,W,H)}}
const ISL={w:0}; // la mer et l'île séparées, pour la vue de loin
function mer(q,l,W,H){const bw=l*1.25,bh=bw*.16;q.imageSmoothingQuality='high';for(let k=0;k*bh<H;k++){q.save();q.translate(0,(k+.5)*bh);q.scale(1,k%2?-1:1);q.drawImage(IMG.ile,0,0,1600,105,(W-bw)/2,-bh/2-.5,bw,bh+1);q.restore()}q.fillStyle='rgba(24,52,92,.3)';q.fillRect(0,0,W,H)}
function solIle(q,s,x,y){const im=IMG.ile;
 // pleine mer (la bande d'eau en haut de l'image, en miroir), puis l'île aux bords fondus
 mer(q,Math.max(W,s),W,H);
 const t=document.createElement('canvas');t.width=t.height=Math.ceil(s*dpr);const z=t.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(im,0,0,t.width,t.height);z.globalCompositeOperation='destination-in';
 z.scale(t.width,t.width);const m=z.createRadialGradient(.5,.497,.455,.5,.497,.5);m.addColorStop(0,'#000');m.addColorStop(1,'transparent');z.fillStyle=m;z.fillRect(0,0,1,1);
 q.drawImage(t,x,y,s,s);if(!demo&&S?.kind==='rank'){const m=ISL.mer=document.createElement('canvas'),q=m.getContext('2d');m.width=cv.width;m.height=cv.height;q.scale(dpr,dpr);mer(q,W,W,H);Object.assign(ISL,{im:t,x,y,w:s})}
}
const KY=.82,X=x=>cx+x*sc,Y=y=>cy+y*sc*KY;
const disc=(x,y,r,a0=0,a1=7)=>{g.beginPath();g.ellipse(x,y,r,r*KY,0,a0,a1)};
const glow=(x,y,r,c)=>g.drawImage(halo(c),x-r,y-r,r*2,r*2);
function beam(x1,y1,x2,y2,c,w,z){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);if(z){const n=7;for(let i=1;i<n;i++)g.lineTo(x1+(x2-x1)*i/n+(Math.random()-.5)*z,y1+(y2-y1)*i/n+(Math.random()-.5)*z)}g.lineTo(x2,y2);g.stroke()}
function ray(x1,y1,x2,y2,c,w,z){const a=g.globalAlpha;g.globalCompositeOperation='lighter';g.globalAlpha=a*.35;beam(x1,y1,x2,y2,c,w*2.6,z);g.globalAlpha=a*.85;beam(x1,y1,x2,y2,c,w,z);g.globalAlpha=a;beam(x1,y1,x2,y2,'#fff',w*.35,z);glow(x1,y1,w*2.6,c);glow(x2,y2,w*3.6,c);g.globalCompositeOperation='source-over'}
// Chiffres de dégâts regroupés : les coups proches s'ajoutent dans un seul total, l'or dessous. Affichage seulement
let AG=[],agS=null;
function chiffres(us){
 const T=S.clock;if(agS!==S||AG.length&&T<AG[AG.length-1].t1-1){agS=S;AG=[]}
 for(const n of S.N){if(n.vu)continue;n.vu=1;if(!n.or&&!opts.num)continue;const x=X(n.x),y=Y(n.y);
  let q=AG.find(q=>T-q.t0<.75&&Math.abs(q.x-x)<us*1.5&&Math.abs(q.y-y)<us*1.1);if(!q)AG.push(q={x,y,v:0,o:0,c:{},t0:T});
  if(n.or)q.o+=n.v;else{q.v+=n.v;q.c[n.c]=(q.c[n.c]||0)+n.v;if(n.big)q.big=1}q.t1=T}
 AG=AG.filter(q=>T-q.t1<.7);g.textAlign='center';g.lineJoin='round';g.strokeStyle='rgba(12,8,20,.92)';
 for(const q of AG){const u=T-q.t1,y=q.y-us*.75-(T-q.t0)*24;g.globalAlpha=u<.4?1:Math.max(0,1-(u-.4)/.3);
  if(q.v){const c=Object.keys(q.c).sort((a,b)=>q.c[b]-q.c[a])[0],t=fmt(q.v)+(q.big?' !':'');g.font=`800 ${q.big?20:16}px Aleg,sans-serif`;g.lineWidth=4;g.strokeText(t,q.x,y);g.fillStyle=c;g.fillText(t,q.x,y)}
  if(q.o){const t='+'+fmt(q.o),k=ICO._or,z=y+(q.v?16:0);g.font='800 15px Aleg,sans-serif';g.lineWidth=4;g.strokeText(t,q.x+8,z);g.fillStyle='#ffd23e';g.fillText(t,q.x+8,z);g.drawImage(IMG.icones,k[1]*96,k[0]*96,96,96,q.x-g.measureText(t).width/2-10,z-13,17,17)}}
 g.globalAlpha=1}
// La tour reste lisible : son image d'avant les tirs et les effets est remise par-dessus, en partie transparente et fondue sur les bords
const ABRI=[];
function abriPrend(i,x,tb,th,dx,dy){const a=ABRI[i]??=document.createElement('canvas'),w=Math.ceil(th*1.3*dpr),q=a.getContext('2d');if(a.width!==w||a.height!==w)a.width=a.height=w;a.x=x-th*.65;a.y=tb-th*1.12;
 q.globalCompositeOperation='copy';q.drawImage(cv,(a.x+dx)*dpr,(a.y+dy)*dpr,w,w,0,0,w,w);q.globalCompositeOperation='destination-in';const m=q.createRadialGradient(w/2,w*.52,0,w/2,w*.52,w/2);m.addColorStop(0,'rgba(0,0,0,.8)');m.addColorStop(.55,'rgba(0,0,0,.7)');m.addColorStop(1,'transparent');q.fillStyle=m;q.fillRect(0,0,w,w)}
// Défaite : la tour s'écroule (chuT, en secondes) avant l'écran suivant. Pas en coop, où la tour à terre a déjà son dessin
const CHU=1.3,CALME=matchMedia('(prefers-reduced-motion:reduce)').matches;let chuT=-1;
const tombe=()=>S.over===1&&!S.co&&S.hp<=0;
function chute(){if(!tombe())return false;if(chuT<0){chuT=CALME?CHU:0;S.P=[];S.F=[];$('banner').classList.remove('on');snd('chute-tour')}S.shake=CALME?0:Math.max(0,.8-chuT);return chuT<CHU}
function ruine(x,tb,th,t){const K=Math.min(1,t/1.1),f=Math.max(.3,Math.min(1,K*3)*Math.min(1,2-t/1.4));
 g.fillStyle='rgba(20,10,35,.35)';g.beginPath();g.ellipse(x,tb-th*.1,th*.44,th*.2,0,0,7);g.fill();
 if(K<1){g.save();g.beginPath();g.rect(x-th,tb-th*2,th*2,th*1.97);g.clip();g.translate(x,tb+th*K*K);g.rotate(.34*K);drawTower(g,S.skin??(mayUse(opts.skin)?opts.skin:0),0,0,th);g.restore()}
 for(let i=0;i<14;i++){const a=i*1.7,d=th*(.1+.5*K)*(.45+(i%5)/8);g.fillStyle=['#8d7db3','#5d4530','#7a6a9c'][i%3];g.strokeStyle='#1c1428';g.lineWidth=1;g.save();g.translate(x+Math.cos(a)*d,tb-th*.12+Math.sin(a)*d*.42-Math.sin(K*3.1416)*th*.4*((i%4+1)/4));g.rotate(i+K*5);const w=th*(.05+.02*(i%3));g.beginPath();g.rect(-w,-w*.5,w*2,w);g.fill();g.stroke();g.restore()}
 for(let i=0;i<22;i++){const a=i*2.4,d=th*(.1+.5*K*((i*37%10)/10));g.globalAlpha=.85*f;tr.spr(37,x+Math.cos(a)*d,tb-th*.08+Math.sin(a)*d*.4-th*.22*K*((i%4)/4),th*(.16+.22*K),i+t*.2)}g.globalAlpha=1}
let US=25;const tr=tirsDe(g,{X,Y,KY,us:()=>US,sc:()=>sc,T:()=>S.clock,glow,zig:(a,b,c,d,e,f,h)=>ray(a,b,c,d,e,f,h)});
function rougeVie(T){if(S.time>=0&&S.hp<maxHp(S)*.35&&!S.down&&S.over!==2){const k=1-Math.max(0,S.hp)/maxHp(S)/.35,v=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.36,W/2,H/2,Math.max(W,H)*.66);v.addColorStop(0,'rgba(200,20,20,0)');v.addColorStop(1,`rgba(210,20,24,${(.25+.5*k)*(CALME?.9:.82+.18*Math.sin(T*6))})`);g.fillStyle=v;g.fillRect(-9,-9,W+18,H+18)}}
let mini=0,moiS=null; // mini : on dessine une île de la vue de loin ; autre : celle d'un autre joueur
function draw(){
 if(demo||!mini&&loin())return;
 const autre=mini&&S!==moiS;if(!mini)g.setTransform(dpr,0,0,dpr,0,0);const sh=!mini&&S.shake>.02?S.shake*7:0,shx=(Math.random()-.5)*sh,shy=(Math.random()-.5)*sh;g.save();if(sh)g.translate(shx,shy);
 if(!mini)g.drawImage(ground,0,0,W,H);g.lineCap='round';g.imageSmoothingQuality='medium';
 const qs=S.co?S.co.t:[S],th=Math.max(60,sc*620)*(S.co?.86:1)*(mini?1+.22*ZO.v:1),tb=cy+th*.17,top=tb-th*.78,us=US=Math.max(25,sc*210)*(mini?1+.45*ZO.v:1),T=S.clock;
 for(const Q of qs)for(const f of Q.F){const k=f.t/f.d,a=1-k,x=X(f.x),y=Y(f.y),r=f.r*sc;g.globalAlpha=a;
  if(f.k==='ring'||f.k==='snow'||f.k==='storm'){
   if(f.n){tr.autour(f,k,a,0);g.globalAlpha=a}
   g.globalAlpha=a*.28;disc(x,y,r);g.fillStyle=f.c;g.fill();g.globalCompositeOperation='lighter';g.globalAlpha=a*.5;g.strokeStyle=f.c;g.lineWidth=9;disc(x,y,r*(.3+.7*Math.sqrt(k)));g.stroke();g.globalAlpha=a;g.lineWidth=2.5;g.stroke();g.globalCompositeOperation='source-over';
   if(f.k!=='ring')for(let i=0;i<22;i++){const an=i*2.4+f.r,d=((i*37)%100)/100*f.r,px=X(f.x+Math.cos(an)*d),py=Y(f.y+Math.sin(an)*d);if(f.k==='snow'){g.fillStyle='#eefaff';g.beginPath();g.arc(px,py-26*((1-k+i*.13)%1),2.2,0,7);g.fill()}else if(i<5)ray(px,py-60,px,py,'#8fc4ff',3,14)}}
  else if(f.k==='wave'){if(tr.onde(f,k,a))continue;const R=r*(.3+.7*k);g.globalCompositeOperation='lighter';g.strokeStyle=f.c;for(const [m,w,o] of[[1,16,.35],[1,6,.9],[.82,4,.5]]){g.globalAlpha=a*o;g.lineWidth=w*a+1;disc(x,y,R*m,f.a-.3,f.a+.3);g.stroke()}g.globalCompositeOperation='source-over'}
 }
 g.globalAlpha=1;
 for(const Q of qs)for(const p of Q.P)if(p.k==='mine'){extra(g,3,X(p.x),Y(p.y)+9,26);if(Math.sin(T*9)>0)glow(X(p.x),Y(p.y)-9,8,'#ff5a4a')}
 const L=S.E.slice().sort((a,b)=>a.y-b.y),cv0=autre?0:cibVue();let tw=0;
 // épines achetées : couronne de piques au pied et sur les flancs, plus longues avec les dégâts
 const spikes=(front,S,cx)=>{const v=S.spk*(S.spkM+S.spkA);if(!(v>0))return;const len=th*Math.min(.34,.18+.035*Math.log10(1+v/20)),n=Math.min(18,8+2*Math.floor(Math.log2(1+v/40))),u=S.ups,c=u['Molten Spikes']?'#ff7a1e':u['Poisonous Spikes']?'#8fe03a':'';
  for(const [ey,er,el] of[[.1,.36,1],[.36,.2,.62]])for(let i=0;i<n;i++){const a=(i+(ey>.2?.5:0))*TAU/n+.1,f=Math.sin(a)>=0;if(f!==!!front)continue;
   const x=cx+Math.cos(a)*th*er,y=tb-th*ey+Math.sin(a)*th*er*.45,dx=Math.cos(a)*len*el,dy=(Math.sin(a)*.45-.55)*len*el,l=Math.hypot(dx,dy),nx=-dy/l*th*.05,ny=dx/l*th*.05;
   g.beginPath();g.moveTo(x-nx,y-ny);g.lineTo(x+dx,y+dy);g.lineTo(x+nx,y+ny);g.closePath();const q=g.createLinearGradient(x,y,x+dx,y+dy);q.addColorStop(0,'#737b8e');q.addColorStop(.5,c||'#c9d2e0');q.addColorStop(1,'#fff');g.fillStyle=q;g.fill();g.strokeStyle='#14101c';g.lineWidth=.9;g.stroke();
   if(c){g.globalCompositeOperation='lighter';g.globalAlpha=.5;glow(x+dx*.7,y+dy*.7,th*.06,c);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}};
 const tower=()=>{tw=1;if(S.co&&!qs[0].down&&!qs[1].down){g.globalAlpha=.5+.2*Math.sin(T*3);ray(X(qs[0].ox),tb-th*.5,X(qs[1].ox),tb-th*.5,'#c49bff',3,5);g.globalAlpha=1}for(const q of qs)tour1(q,X(q.ox||0))},tour1=(S,cx)=>{if(autre&&S.over)return ruine(cx,tb,th,2.8);if(tombe()&&chuT>=0)return ruine(cx,tb,th,chuT);if(S.down){g.save();g.translate(cx,tb);g.rotate((S.id?1:-1)*.2);g.globalAlpha=.55;towerAnim(g,S.skin??0,0,th*.12,th*.9,0);g.restore();nomTour(S,cx,tb-th*.95);return}g.fillStyle='rgba(20,10,35,.35)';g.beginPath();g.ellipse(cx,tb-th*.1,th*.44,th*.2,0,0,7);g.fill();const au=autre?-1:auMoi(S);if(au>=0)aura(g,au,cx,tb,th,T,0);spikes(0,S,cx);towerAnim(g,S.skin??(mayUse(opts.skin)?opts.skin:0),cx,tb,th,T);spikes(1,S,cx);if(au>=0)aura(g,au,cx,tb,th,T,1);if(S.co)nomTour(S,cx,tb-th*1.04);
  if(!mini&&isRace()){const r=rank(prog.rr);g.textAlign='center';g.font='800 15px Aleg,sans-serif';g.lineWidth=4;g.lineJoin='round';g.strokeStyle='rgba(12,8,20,.9)';g.strokeText(r.n,cx,tb-th*1.04);g.fillStyle=r.c;g.fillText(r.n,cx,tb-th*1.04)}
  if(S.hurtT>0){g.globalCompositeOperation='lighter';g.globalAlpha=.55;glow(cx,cy-th*.2,th*.6,'#ff4a3a');g.globalCompositeOperation='source-over';g.globalAlpha=1}
  if(S.mana>0&&!S.broken){const q=g.createRadialGradient(cx,cy-th*.24,th*.2,cx,cy-th*.24,th*.6);q.addColorStop(0,'rgba(90,170,255,0)');q.addColorStop(.75,'rgba(90,170,255,.38)');q.addColorStop(1,'rgba(205,236,255,.95)');g.globalAlpha=.55+.45*S.mana/S.manaG;g.fillStyle=q;g.beginPath();g.ellipse(cx,cy-th*.24,th*.52,th*.6,0,0,7);g.fill();g.strokeStyle='#d8f0ff';g.lineWidth=1.6;g.stroke();g.globalAlpha=1}
  if(S.egg>0)glow(cx+th*.35,cy,16+Math.sin(T*6)*3,'#ff9d2e')},nomTour=(q,x,y)=>{const me=q===S,t=q.down? $T(26):me? $T(27):q.co.names[q.id],w=th*.62;g.textAlign='center';g.font='800 14px Aleg,sans-serif';g.lineWidth=4;g.lineJoin='round';g.strokeStyle='rgba(12,8,20,.9)';x+=(q.id?1:-1)*th*.06;g.strokeText(t,x,y-10);g.fillStyle=q.down?'#ff8a6a':me?'#ffe08a':'#cfe4ff';g.fillText(t,x,y-10);const k=Math.max(0,q.hp/maxHp(q));g.fillStyle='#0b0910';g.fillRect(x-w/2-1.5,y-5.5,w+3,7);g.fillStyle=k>.5?'#2fc22f':k>.25?'#e0b020':'#e04a28';g.fillRect(x-w/2,y-4,w*k,4)};
 for(const e of L){
  if(!tw&&e.y>0)tower();
  const x=X(e.x),y=Y(e.y);if(x<-90||x>W+90||y<-60||y>H+120)continue;
  const s=e.boss?us*3.4:(e.mini?2.1:1)*us*[1,.95,1.16,1.1][e.role]*(e.th===14?1.1:1),st=stunned(e),l=Math.hypot(e.x,e.y)||1,w=T*(e.role===2?9:6.5)+e.ph*3,go=e.mv&&!st;
  const bob=go?Math.abs(Math.sin(w))*s*.055:0,rock=e.role===3||e.th===14?(go?Math.sin(w*2)*.012:0):go?Math.sin(w)*.055:0,ak=e.at>0?Math.sin(Math.min(1,e.at/(e.boss?.5:.32))*Math.PI):0,at=ak*s*.16,fr=e.at>0?3:go?[0,1,2,1][Math.floor(w/1.5708)&3]:1,in_=Math.min(1,Math.max(.5,(SPAWN+40-l)/40));
  g.globalAlpha=in_*.4;g.fillStyle='#140a20';g.beginPath();g.ellipse(x,y,s*.33,s*.12,0,0,7);g.fill();
  if(e.mini){const c='#ffb03a';g.globalCompositeOperation='lighter';g.globalAlpha=in_*(.5+.15*Math.sin(T*4));glow(x,y,s*.62,c);g.globalCompositeOperation='source-over';g.globalAlpha=in_;g.strokeStyle=c;g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,s*.4,s*.16,0,0,7);g.stroke()}if(!e.boss&&e.arm!=='d'&&opts.cer!==0){g.globalAlpha=in_*.85;g.strokeStyle=COL[{m:'N',s:'P',l:'M',h:'S'}[e.arm]];g.lineWidth=2;g.beginPath();g.ellipse(x,y,s*.36,s*.14,0,0,7);g.stroke()}
  g.globalAlpha=in_;g.save();g.translate(x-e.x/l*at,y+s*.06-bob-e.y/l*at);if(e.x>0)g.scale(-1,1);g.rotate(rock+ak*.1);if(go&&e.role!==3)g.scale(1-.025*Math.sin(w*2),1+.025*Math.sin(w*2));
  const put=v=>foe(g,e.th,e.boss?4:e.role,fr,0,0,s,v);
  g.globalAlpha=in_*.8;put(TINT.bord);g.globalAlpha=in_;put(IMG);if(e.frz>0||e.fr>8){g.globalAlpha=e.frz>0?.72:.34;put(TINT.ice)}else if(e.pois>0){g.globalAlpha=.25;put(TINT.pois)}if(e.fl>0){g.globalAlpha=.55;put(TINT.white)}
  g.restore();g.globalAlpha=1;
  if(e.bou>0){const r=s*.64,Y0=y-s*.42,q=g.createRadialGradient(x,Y0,r*.4,x,Y0,r);q.addColorStop(0,'rgba(255,190,60,.05)');q.addColorStop(.8,'rgba(255,190,60,.33)');q.addColorStop(1,'rgba(255,236,170,.95)');g.globalAlpha=Math.min(1,e.bou*2)*(.85+.15*Math.sin(T*6));g.fillStyle=q;g.beginPath();g.arc(x,Y0,r,0,7);g.fill();g.strokeStyle='#fff0b8';g.lineWidth=1.6;g.stroke();g.globalAlpha=1}
  if(e===cv0){const r=s*(e.boss?.5:.62),Y0=y-s*.42;g.globalAlpha=.9;g.strokeStyle='#ffd23e';g.lineWidth=2;for(let i=0;i<4;i++){const a=i*1.5708;g.beginPath();g.arc(x,Y0,r,a+.3,a+1.27);g.stroke();g.beginPath();g.moveTo(x+Math.cos(a)*r*.82,Y0+Math.sin(a)*r*.82);g.lineTo(x+Math.cos(a)*r*1.2,Y0+Math.sin(a)*r*1.2);g.stroke()}g.globalAlpha=1}
  if(e.fire+e.fire2>e.max*.002){g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const q=(T*1.7+i*.25+e.ph)%1;g.globalAlpha=(1-q)*.8;glow(x+Math.sin(i*2.6+T*4)*s*.16,y-s*.15-q*s*.6,s*.16*(1.1-q),i%2?'#ff7a1e':'#ffc23a')}g.globalCompositeOperation='source-over';g.globalAlpha=1}
  if(e.pois>0){g.fillStyle='#a4ee4c';for(let i=0;i<3;i++){const q=(T*.9+i*.33+e.ph)%1;g.globalAlpha=1-q;g.beginPath();g.arc(x+Math.sin(i*3+e.ph)*s*.2,y-s*.25-q*s*.5,2.6,0,7);g.fill()}g.globalAlpha=1}
  if(e.stun>0)for(let i=0;i<3;i++){const a=T*5+i*2.1;glow(x+Math.cos(a)*s*.2,y-s*.93+Math.sin(a)*s*.06,5.5,'#ffe14a')}
  if(e.hp<e.max&&!e.boss&&!e.mini){const w=s*.6,yy=y-s*1.02;g.fillStyle='#0b0910';g.fillRect(x-w/2-1.5,yy-1.5,w+3,7);const q=e.hp/e.max;g.fillStyle=q>.5?'#2fc22f':q>.25?'#e0b020':'#e04a28';g.fillRect(x-w/2,yy,w*Math.max(0,q),4);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-w/2,yy,w*Math.max(0,q),1.3)}
 }
 if(!tw)tower();
 const abri=mini||tombe()?[]:qs.filter(Q=>!Q.down&&(Q.P.length||Q.F.length||Q.w.some(A=>A.tg2||A.on)));abri.forEach((Q,i)=>abriPrend(i,X(Q.ox||0),tb,th,shx,shy));
 for(const Q of qs)for(const p of Q.P){const x=X(p.x),y=Y(p.y);
  if(p.k==='s')tr.vol(p,WEAPONS[p.W].n,x,y,th*.55);
  else if(p.k==='inf'){g.globalAlpha=.3;disc(x,y,300*sc);g.fillStyle='#3ee05a';g.fill();g.globalAlpha=1;extra(g,1,x,y+6+Math.sin(T*5)*2,us*1.25)}
  else if(p.k==='mage')extra(g,2,x,y+4+Math.sin(T*4+p.x)*1.5,us*.8)
 }
 for(const Q of qs)if(!Q.down&&!tombe())for(const A of Q.w){const ox=Q.ox||0,w=WEAPONS[A.i],n=Math.min(A.n,8);
  if(w.n==='Spinning Glaive'&&A.on)for(let k=0;k<n;k++){const a=A.a+k*TAU/n,c=ICO[w.n];for(const r of[170,310,440]){g.save();g.translate(X(ox+Math.cos(a)*r),Y(Math.sin(a)*r)-6);g.scale(1,.75);g.rotate(T*16);g.drawImage(IMG.icones,c[1]*96,c[0]*96,96,96,-17,-17,34,34);g.restore()}}
  if(w.n==='Flamecaster'&&A.on){g.globalCompositeOperation='lighter';for(let k=0;k<n;k++){const a=A.a+k*TAU/n;for(let i=1;i<10;i++){g.globalAlpha=.85-i*.065;glow(X(ox+Math.cos(a)*i*48)+(Math.random()-.5)*5,Y(Math.sin(a)*i*48)-th*.3*(1-i/9)+(Math.random()-.5)*5,7+i*1.9,i%2?'#ff6a1a':'#ffb52e')}}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  if(A.tg2)for(const id of A.tg2){const e=S.E.find(e=>e.id===id);if(e){ray(X(ox),top,X(e.x),Y(e.y)-us*.4,w.t==='C'?'#3ee05a':w.t==='M'?'#4aa4ff':'#9be8ff',6,2);tr.rayon(w.n,X(ox),top,X(e.x),Y(e.y)-us*.4)}}}
 for(const Q of qs)for(const f of Q.F){const k=f.t/f.d,a=1-k,x=X(f.x),y=Y(f.y);g.globalAlpha=a;
  if(f.k==='zap'){const o=f.o,y1=o?top:y-us*.35;if(!(f.n&&tr.eclair(f,k,a,x,y1,X(f.x2),Y(f.y2)-us*.35)))ray(x,y1,X(f.x2),Y(f.y2)-us*.35,f.c,4,13)}
  else if(f.k==='ring'||f.k==='snow'){if(f.n)tr.autour(f,k,a,1)}
  else if(f.k==='imp')tr.choc(f.n,x,y-us*.35,us*(.7+.5*k),a);
  else if(f.k==='boom'){const r=Math.max(16,f.r*sc);if(f.n&&tr.zone(f,k,a,x,y))continue;if(f.n&&tr.choc(f.n,x,y-us*.2,Math.max(us*.9,r*1.7)*(.6+.5*k),a))continue;g.globalCompositeOperation='lighter';glow(x,y-6,r*(.7+.7*k),f.c);g.globalAlpha=a*a;glow(x,y-6,r*.7*(1-k*.4),'#ffe9b0');g.globalAlpha=a*.8;g.strokeStyle=f.c;g.lineWidth=3*a+1;disc(x,y,r*(.4+.7*k));g.stroke();g.fillStyle='#ffd98a';for(let i=0;i<7;i++){const q=i*.9+f.x;g.beginPath();g.arc(x+Math.cos(q)*r*k*1.1,y-8+Math.sin(q)*r*k*.8-Math.sin(k*3.1)*12,2*a+.5,0,7);g.fill()}g.globalCompositeOperation='source-over'}
  else if(f.k==='eshot'){g.globalAlpha=1;glow(X(f.tx+(f.x-f.tx)*a),Y(f.y*a)-us*.4-th*.2*k,9,f.c)}
  else if(f.k==='die'){const s=(f.o===4?us*3.4:(f.z?2.1:1)*us*[1,.95,1.16,1.1][f.o]),m=Math.min(1,k*1.6);g.save();g.translate(x,y+s*.06);if(f.x>0)g.scale(-1,1);g.rotate(-m*m*1.35);g.globalAlpha=Math.min(1,a*1.8);foe(g,f.h,f.o,1,0,0,s);g.restore();g.globalAlpha=a;g.globalCompositeOperation='lighter';g.globalAlpha=a*.8;glow(x,y-us*.35,us*(.3+k*.5),'#ffd98a');g.globalCompositeOperation='source-over';if(mo.uef>=0&&!autre){const n=21+mo.uef,z=us*(f.o===4?3.4:1)*(.8+1.1*Math.sqrt(k));g.globalAlpha=Math.min(1,a*1.5);g.save();g.translate(x,y-us*.35);g.rotate(k*.5+f.x);g.drawImage(IMG.boutik,n%6*192,Math.floor(n/6)*192,192,192,-z/2,-z/2,z,z);g.restore()}else{g.globalAlpha=a*.55;g.fillStyle='#d9cbb8';for(let i=0;i<7;i++){const q=i*.9+f.x,d=us*(.1+.45*k);g.beginPath();g.arc(x+Math.cos(q)*d,y-us*.12+Math.sin(q)*d*.5-k*10,us*.11*a+1,0,7);g.fill()}}}
  else if(f.k==='hit'){g.globalCompositeOperation='lighter';glow(x,y-us*.35,15*a+4,f.c);g.globalCompositeOperation='source-over'}}
 g.globalAlpha=1;abri.forEach((Q,i)=>g.drawImage(ABRI[i],ABRI[i].x,ABRI[i].y,ABRI[i].width/dpr,ABRI[i].height/dpr));if(mini)return g.restore();chiffres(us);
 g.globalAlpha=1;
 rougeVie(T);
 if(S.boss||S.mn?.length){const e=S.E.find(e=>e.boss)||S.E.find(e=>e.mini);if(e){const w=W*.8,x=(W-w)/2,y=H-80;g.fillStyle='#0b0910';g.fillRect(x-3,y-3,w+6,24);g.strokeStyle='#c9a24a';g.lineWidth=2;g.strokeRect(x-3,y-3,w+6,24);const q=g.createLinearGradient(0,y,0,y+18);q.addColorStop(0,e.mini?'#ffb84a':'#ff6a4a');q.addColorStop(1,e.mini?'#9a5410':'#8f1a1a');g.fillStyle=q;g.fillRect(x,y,w*Math.max(0,e.hp/e.max),18);g.fillStyle='#fff6e0';g.font='800 15px Aleg,sans-serif';g.fillText((e.gb?gBoss(S.gb.sem)[0]:e.mini?MINI_N[e.mini]:'Bidibula')+'   '+fmt(e.hp),W/2,y+14)}}
 if(S.time<0){const t=Math.ceil(-S.time),y=Math.min(H-12,tb+58);g.font='700 52px Cinzel,serif';g.lineWidth=8;g.lineJoin='round';g.strokeStyle='#120c1c';g.strokeText(t,cx,y);g.fillStyle='#fff6e0';g.fillText(t,cx,y)}
 g.restore();
}
// ---- vue de loin (classée) : mon île au centre, celles des sept autres autour. On touche une île pour la voir de près ----
const ZO={v:0,but:0,sur:'',l:[],q:[],t:0,g:[]}; // v : 0 de près, 1 de loin ; sur : joueur regardé de près, '' moi ; l : lignes ; q : îles, toujours dans le même ordre
const CASE=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-.5,1],[.5,1]];
const ordre=(op,x)=>{const k=rk?.k,r=cbOrdre(S,op,x);if(r&&S.kind==='rank')rk.log.push(x===undefined?[k,op]:[k,op,x]);return r};
function zoZero(){Object.assign(ZO,{v:0,but:0,sur:'',l:[],q:[],t:0,g:[]})}
// Combats reçus : lus à chaque nouvelle, pour garder ceux des joueurs qui partent
function zoLit(){if(S.kind!=='rank'||!rk||NET.sim||S.over)return;rk.ids.forEach((id,n)=>{cbLit(rk.cb[id]??={n},NET.fiche(id))})}
function zoLignes(){const n=performance.now();if(ZO.l.length&&n-ZO.t<400)return;ZO.t=n;ZO.l=rkRows().filter(p=>!p.me).map(p=>({...p,mort:!!rkOut(p)}));if(!ZO.q.length)ZO.q=ZO.l.map(p=>p.id).sort((a,b)=>a<b?-1:1).slice(0,7)}
function zoJoue(dt){zoLignes();const f=performance.now()+4;ZO.l.forEach((p,i)=>cbTour(rk.cb[p.id]??={n:20+i},p,Math.min(.5,dt),f,rk.graine,VS,p.mort))}
function loin(){
 if(S.kind!=='rank'||!ISL.w||!rk)return false;if(S.over){ZO.v=ZO.but=0;ZO.sur='';return false}
 const n=performance.now(),d=ZO.but-ZO.v,dt=Math.min(.1,(n-(ZO.n||n))/1000);ZO.n=n;ZO.v=CALME||Math.abs(d)<.004?ZO.but:ZO.v+d*(1-Math.exp(-dt*7));if(!ZO.v&&!ZO.sur)return false;
 ZO.ms=(ZO.ms||16)*.95+dt*50;if(ZO.v===1&&ZO.ms>24&&(ZO.im=!ZO.im))return true; // téléphone lent : de loin, une image sur deux
 zoLignes();
 const top=$('hud').offsetHeight||0,hh=H-top,z=ZO.v,k1=Math.min(W/3/(ISL.w*.8),hh/3/(ISL.w*.86)),DX=W/3/k1,DY=(hh-6)/3/k1,k=Math.pow(k1,z),e=(k-k1)/(1-k1);
 const L=ZO.q.map((id,i)=>({p:ZO.l.find(p=>p.id===id),c:CASE[i],G:NET.sim?NET.sim.b[+id.slice(1)]?.g:rk.cb[id]?.G,id})).filter(a=>a.p).concat({p:{n: $T(27)},c:[0,0],G:S,id:''}).sort((a,b)=>a.c[1]-b.c[1]);
 const vu=L.find(a=>a.id===ZO.sur)||L.find(a=>!a.id),icx=cx,icy=ISL.y+ISL.w*.497,ox=W/2-vu.c[0]*DX*e*k,oy=icy*e+(top+hh/2)*(1-e)-vu.c[1]*DY*e*k;
 g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;g.drawImage(ISL.mer,0,0,W,H);ZO.g=[];moiS=S;
 for(const a of L){const x=ox+a.c[0]*DX*k,y=oy+a.c[1]*DY*k,w=ISL.w*k,al=a===vu?1:Math.min(1,z*4);if(al<.02||x+w/2<0||x-w/2>W||y+w/2<0||y-w/2>H)continue;ZO.g.push([a,x,y]);
  g.save();g.translate(x-icx*k,y-icy*k);g.scale(k,k);g.globalAlpha=al;g.drawImage(ISL.im,ISL.x,ISL.y,ISL.w,ISL.w);g.globalAlpha=1;
  if(a.G&&al>.6){if(a.id){a.G.skin=skinOf(a.p.sk)?a.p.sk:0;if(a.p.mort&&a.p.h<=0)a.G.over=1;if(a.G.over){a.G.E=[];a.G.P=[];a.G.F=[]}}S=a.G;mini=1;try{draw()}finally{mini=0;S=moiS}}g.restore()}
 // noms, vies et vagues, toujours à la même taille. Jamais les armes ni les améliorations des autres (choix du créateur)
 const ec=(t,x,y,c)=>{g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)},vie=(x,y,w,h,v)=>{g.fillStyle='#0b0910';g.fillRect(x-w/2-1.5,y-1.5,w+3,h+3);g.fillStyle=v>.5?'#2fc22f':v>.25?'#e0b020':'#e04a28';g.fillRect(x-w/2,y,w*v,h)};
 const V=a=>a.id?a.p.mort?0:NET.sim||a.G&&!rk.cb[a.id]?.faux?Math.max(0,Math.min(1,a.G.hp/maxHp(a.G))):a.p.h:Math.max(0,Math.min(1,S.hp/maxHp(S))),nom=a=>a.p.n+(a.p.bot?' (bot)':''),vg=a=>a.p.mort?a.p.st==='fin'? $T(1859,[a.p.w]): $T(1860): $T(101,[a.id?a.p.w||1:S.wave]);
 g.textAlign='center';g.lineJoin='round';g.strokeStyle='rgba(12,8,20,.92)';g.globalAlpha=Math.max(0,Math.min(1,(z-.45)*2.5));
 if(z>.45)for(const[a,x,y]of ZO.g){const w=W/3-10,ty=y-hh/6+14;g.lineWidth=4;g.font='800 14px Aleg,sans-serif';g.save();const l=g.measureText(nom(a)).width;if(l>w){g.translate(x,ty);g.scale(w/l,1);g.translate(-x,-ty)}ec(nom(a),x,ty,a.p.mort?'#b9b3c9':a.id?'#fff6e0':'#ffe08a');g.restore();
  if(!a.p.mort)vie(x,ty+5,Math.min(90,w*.7),4,V(a));g.font='700 12px Aleg,sans-serif';ec(vg(a),x,y+hh/6-7,a.p.mort?'#ff9a7a':'#d9d2ee')}
 if(vu.id&&z<.4){g.globalAlpha=1-z*2.5;const y=top+28;g.lineWidth=5;g.font='700 21px Cinzel,Aleg,serif';ec(nom(vu),W/2,y,'#ffe08a');if(!vu.p.mort)vie(W/2,y+10,W*.45,8,V(vu));g.lineWidth=4;g.font='700 14px Aleg,sans-serif';ec(`${rank(vu.p.rr).n}, ${vg(vu).toLowerCase()}`,W/2,y+37,'#fff6e0')}
 g.globalAlpha=1;rougeVie(S.clock);return true}
const ZIC=['<circle cx="12" cy="12" r="3.4"/><circle cx="4.5" cy="5" r="2"/><circle cx="19.5" cy="5" r="2"/><circle cx="4.5" cy="19" r="2"/><circle cx="19.5" cy="19" r="2"/>','<path d="M4 20h16M7 20V9l-2-1V4h3v2h2.500V4h3v2H16V4h3v4l-2 1v11M10.500 20v-5h3v5"/>'];
function zoUI(){const b=$('bIles'),r=!demo&&S.kind==='rank'&&!S.over,f=r&&(ZO.but||ZO.sur)?1:0;if(b.hidden===r)b.hidden=!r;if(b._k!==f){b._k=f;$('field').classList.toggle('loin',!!f);b.innerHTML=`<svg viewBox="0 0 24 24">${ZIC[f]}</svg>`;b.setAttribute('aria-label',f? $T(1861): $T(1862))}
 if(r&&!opts.iles&&S.time>6&&S.wave===1&&!mode&&!f){opts.iles=1;store.set('opts',opts);banner( $T(1863), $T(1864),5)}}
const zoLoin=()=>{if(S.kind==='rank'&&!S.over&&!demo){ZO.but=1;cibMenu(0)}};
function zoMoi(){if(ZO.sur&&!ZO.but)ZO.but=1;else{ZO.sur='';ZO.but=0}} // d'une autre île : d'abord la vue de loin, puis la mienne
function zoVers(x,y){let b=null,m=(W/5)**2;for(const[a,X,Y]of ZO.g){const d=(X-x)**2+(Y-y)**2;if(d<m){m=d;b=a}}if(b){ZO.sur=b.id;ZO.but=0;snd('onglet')}}
$('bIles').onclick=()=>{ZO.but||ZO.sur?zoMoi():zoLoin()};
{const c=$('cv'),P=new Map();let d0=0,deux=0;c.style.touchAction='none';const e2=()=>{const[a,b]=[...P.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
 c.addEventListener('pointerdown',e=>{if(e.isPrimary)P.clear();P.set(e.pointerId,[e.offsetX,e.offsetY]);deux=P.size>1;if(P.size===2)d0=e2()});
 c.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.offsetX,e.offsetY]);if(P.size!==2||!d0)return;const q=e2()/d0;if(q<.8){d0=0;zoLoin()}else if(q>1.25&&ZO.but){d0=0;const[a,b]=[...P.values()];zoVers((a[0]+b[0])/2,(a[1]+b[1])/2)}});
 for(const k of['pointerup','pointercancel'])c.addEventListener(k,e=>{const s=P.delete(e.pointerId);if(s&&k==='pointerup'&&!deux&&ZO.but&&ZO.v>.8)zoVers(e.offsetX,e.offsetY)});
 c.addEventListener('wheel',e=>{if(e.deltaY>0)zoLoin();else if(ZO.but&&ZO.v>.8)zoVers(e.offsetX,e.offsetY)},{passive:true})}
// ---- textes ----
const MODE={single:()=> ` ${$T(28)}`,splash:w=> ` ${$T(29,[w.s])}`,bounce:w=> $T(30,[w.k]),barrage:w=> $T(31,[w.k]),wave:()=> ` ${$T(32)}`,area:()=> ` ${$T(33)}`};
const SPEC={'Hache fraternelle': $T(34),'Flèches jumelles': $T(35),'Arc de liaison': $T(36),'Canon à deux mèches': $T(37),'Pacte du chaos': $T(38),'Flamecaster': $T(39),'Healthstone': $T(40),'Soulstealer': $T(41),'Blood Bomb': $T(42),'Poison Cloud': $T(43),'Cluster Rockets': $T(44),'Immolation': $T(45),'Poison Spear': $T(46),'Meatapult': $T(47),'Crippler': $T(48),'Ale Launcher': $T(49),'Spell Glaive': $T(50),'Death Generator': $T(51),'Manastone': $T(52),'Firebreather': $T(53),'Icebreather': $T(53),"Necromancer's Tome": $T(54),'Bouncing Shield': $T(55),'Phoenix Claw': $T(56),'Blight Aura': $T(57),'Inferno Stone': $T(58),'Impaler': $T(59),'Knives': $T(60),'Goblin Land Mines': $T(61),'Wind Spear': $T(62),'Ice Generator': $T(63),'Spinning Glaive': $T(64),'Storm Generator': $T(65),'Parasite': $T(66),'Ice Beam': $T(67)};
const wDesc=w=>{const f=[],sec=x=>LG.dec(Math.round(x*100)/100);if(w.stun)f.push( $T(68,[sec(w.stun)]));if(w.frost)f.push( $T(69));if(w.fire)f.push($M( $T(1720)));if(w.poison)f.push($M( $T(70)));if(w.heal)f.push( $T(71,[w.heal]));if(w.vuln)f.push( $T(72,[{Fire: $T(73),Poison: $T(74)}[w.vuln[0]]||TD[w.vuln[0]]]));if(SPEC[w.n])f.push(SPEC[w.n]);
 return  $T(75,[fmt(w.d),TD[w.t],MODE[w.m](w),w.c?w.c===1? $T(76): $T(77,[sec(w.c)]):'',w.g,f.map(x=>' '+x[0].toUpperCase()+x.slice(1)+'.').join('')])};
// Cartes sans prix en or : on affiche ce qu'elles coûtent vraiment
const MALUS={"Philosopher's Stone": $T(78),'Cursed Treasure': $T(79)},prix=c=>price(c)?fmt(price(c)):`<b class="neg">${MALUS[c.u]|| $T(80)}</b>`;
const bon=c=>{const k=c.done||S.time===undefined?0:copies(S,c);return k? ` <b class="gold2">${$T(81,[k,k,k>1?'s':'',k>1?'s':''])}</b>`:''};
const info=c=>{if(c.u){const u=UP[c.u];return{n:nm(c.u),r:u[1],i:picF(c.u),d:u[3]+'.'}}const w=WEAPONS[c.w];return{n:nm(w.n),r:w.r,i:picF(w.n),d:wDesc(w)}};
// ---- interface ----
const poss=c=>(c.u?S.ups[c.u]:S.w.find(x=>x.i===c.w)?.n)||0; // exemplaires déjà possédés dans la partie
// Bulle des bonus et reliques affichés en haut à droite : au passage de la souris, ou en touchant l'icône
let blT=0,hudY=0;
function bulle(e,garde){
 const b=e&&e.target.closest('[data-t]'),d=$('bulle');clearTimeout(blT);if(!b||garde&&!d.hidden&&d._t===b.dataset.t){d.hidden=true;return}
 const t=b.dataset.t,r=/^\d+$/.test(t)?RELS[t]:0,f=r?{n:r[0],d:r[2]}:info({u:t});d._t=t;d.innerHTML=`<b>${f.n}</b>${r? `<i>${$T(754)}</i>`:''}<span>${f.d}</span>`;
 const q=b.getBoundingClientRect(),z=$('field').getBoundingClientRect();d.style.right='';d.style.top=q.bottom-z.top+6+'px';d.hidden=false;if(q.bottom+6+d.offsetHeight>z.bottom){d.style.right=z.right-$('bonus').getBoundingClientRect().left+6+'px';d.style.top=Math.min(q.top-z.top,z.height-d.offsetHeight-6)+'px'}if(garde)blT=setTimeout(()=>d.hidden=true,5000)}
$('bonus').addEventListener('pointerover',e=>{if(e.pointerType==='mouse')bulle(e)});
$('bonus').addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')$('bulle').hidden=true});
let blS=0;$('bonus').addEventListener('pointerdown',e=>{blS=e.pointerType==='mouse'});
$('bonus').addEventListener('click',e=>{if(!blS)bulle(e,1)});
function renderShop(){
 $('grid').innerHTML=S.shop.map((c,i)=>{const f=info(c);return`<button class="card r${f.r}${bdOk(c)?' bld':''}${c.done?' done':''}${sel===i?' sel':''}" id="c${i}" data-i="${i}">${!c.done&&copies(S,c)?`<em class="bx">×${copies(S,c)}</em>`:''}${c.u?DUO[c.u]?'<em class="du">Duo</em>':'':WEAPONS[c.w].co?'<em class="du">Duo</em>':''}${f.i}<em class="nb" id="n${i}" hidden></em><span class="nm">${f.n}</span><span class="pr">${c.done? $T(82):c.pend?'…':prix(c)}</span></button>`}).join('');renderDet();tick()
}
function renderDet(){
 const c=S.shop[sel];if(!c){$('det').innerHTML=`<p>${stop? $T(1721):S.gems? $T(83,[S.gems,S.gems,S.gems]):S.dup? $T(84,[S.dup]):S.time<0?S.rrLeft? $T(85): $T(86): $T(87)}</p>`;return}
 const f=info(c);$('det').innerHTML=`<p><b class="${RC[f.r]}">${f.n}</b>${poss(c)? `<b class="gold2 po">${$T(88,[poss(c)])}</b> `:''}${f.d}${bon(c)}</p>${c.done||stop?'': `<button id="bBuy">${$T(89,[prix(c)])}</button>`}`;const D=$('det'),P=D.firstChild;for(let z=$('game').classList.contains('gd')?16:14;z>11&&P.offsetHeight>D.clientHeight+4;z--)P.style.fontSize=z+'px';tick()
}
function doBuy(i){
 if(demo||S.over)return;if(stop)return enPause();if(S.co)return coBuy(i);const c=S.shop[i],k=c&&!c.done?copies(S,c):0,G=S.gems,D=S.dup;const h0=S.hate;if(ordre('b',i)){S.ach=(S.ach||0)+1;if(S.hate&&!h0)banner( $T(90), $T(91,[Math.ceil(-S.time)]),2.5);if(k)banner( $T(92,[k]), $T(93,[[G>S.gems&&nm('Multiplication Gems'),D>S.dup&&nm('Duplicator')].filter(Boolean).join(' et '),info(c).n,k,k>1?'s':'']),4);else if(c.u==='Multiplication Gems')banner( $T(94,[S.gems]), $T(95),3);else if(c.u==='Duplicator')banner( $T(94,[S.dup]), $T(96),3);snd('achat-boutique');sel=-1;renderShop();if(S.market)market()}else snd('refus')
}
$('grid').onclick=e=>{const b=e.target.closest('.card');if(!b)return;const i=+b.dataset.i;if(sel===i&&!S.shop[i].done)doBuy(i);else{sel=i;tuRoll(S.shop[i]);document.querySelectorAll('.card').forEach((c,k)=>c.classList.toggle('sel',k===i));renderDet()}};
$('det').onclick=e=>{if(e.target.closest('#bBuy'))doBuy(sel)};
$('bRoll').onclick=()=>{if(stop)return enPause();if(S.co){if($('bRoll').disabled)return snd('refus');co.L.cmd('r',shopKey(S));sel=-1;snd('relance');return}if(ordre('r')){sel=-1;snd('relance');renderShop()}else snd('refus')};
document.querySelector('nav').onclick=e=>{const t=e.target.dataset.t;if(!t)return;tab=t;document.querySelectorAll('nav [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===t));for(const k of['shop','arms','stats'])$(k).hidden=k!==t;tick()};
function set(id,v){const e=$(id);if(e._v!==v){e._v=v;e.innerHTML=v}}
const orV=S=>income(S)*ROUND+Math.floor(S.incM*S.deliv); // revenus d'une vague, sans l'or des ennemis
function tick(){
 const mh=maxHp(S),prep=S.time<0;
 set('gold',pic('_or')+fmt(S.gold));set('inc',(prep?'':'+'+fmt(income(S))+'/s')+(S.bty>1? `<small>${$T(97,[fmt((S.bty-1)*100)])}</small>`:'')+(prep?'': `<small class="gv">${$T(98,[fmt(orV(S))])}</small>`));
 set('round',S.gb&&!prep? `${$T(99)}<u> · </u><span>${clock(Math.max(0,Math.ceil(S.gb.t)))}</span>`:prep? $T(100): `${$T(101,[vg(S)])}<u> · </u><span>${clock(S.time)}</span>`);
 const b=$('hpb');b.classList.toggle('low',S.hp<mh*.35);b.children[0].style.transform=`scaleX(${Math.max(0,S.hp/mh)})`;const r=regen(S);const flat=v=>v>.05?` (+${v<10?LG.dec(Math.round(v*10)/10):fmt(v)}/s)`:'';b.children[1].innerHTML=`${fmt(S.hp)} / ${fmt(mh)}${r?` <em${r<0?' class="neg"':''}>(${r>0?'+':'-'}${fmt(Math.abs(r))}/s)</em>`:''}${flat(S.hpGrow*S.hpM+hGain)}`;
 const m=$('mpb');if(m.hidden===!!S.manaG){m.hidden=!S.manaG;if(!demo)resize()}if(S.manaG){m.children[0].style.transform=`scaleX(${S.mana/S.manaG})`;m.children[1].innerHTML=`${fmt(S.mana)} / ${fmt(S.manaG)} <em>(+${fmt(shieldRate(S))}/s)</em>${flat(S.manaGrow+mGain)}`}
 $('timer').firstElementChild.style.transform=`scaleX(${prep?Math.min(1,-S.time/PREP):S.boss?0:1-(S.time%ROUND)/ROUND})`;
 S.shop.forEach((c,i)=>{const e=$('c'+i),q=$('n'+i),k=poss(c);if(q&&q._v!==k){q._v=k;q.textContent=k>999?fmt(k):k;q.hidden=!k}if(e)e.classList.toggle('poor',!c.done&&price(c)>S.gold)});const y=$('bBuy');if(y&&S.shop[sel])y.disabled=price(S.shop[sel])>S.gold;
 const first=(prep||S.wave===1)&&!S.gb;set('bRoll',pic('_roll')+(first?(S.rrLeft? ` ${$T(1797,[S.rrLeft])}`:' '+$M( $T(102))):S.rrFree>0? ` <span>${fmt(S.rrCost)}<small>${$T(103,[S.rrFree])}</small></span>`:' '+$M( $T(102))));$('bRoll').disabled=stop?true:first?!S.rrLeft:!S.rrFree||S.gold<S.rrCost;
 const ch=$('bChest');ch.hidden=demo||!S.chest;if(S.chest)set('bChest',pic('_coffre')+' '+fmt(S.chest.g));
 dps();
 {const b=$('bCib'),v=cibOk();if(b.hidden===v)b.hidden=!v;if(v){set('bCib',pic('Focusfire'));b.classList.toggle('a',!!opts.cib)}else if(!$('cibm').hidden)cibMenu(0)}
 if(S.pvn){const[p]=S.pvn;S.pvn=0;if(!(alT>0)){snd(p==='r'?'renforts':'armure-levee');p==='r'?banner( $T(1849), $T(1850),2.2):banner( $T(1851), $T(1852),2.2)}}
 set('bonus',demo?'':[['Multiplication Gems',S.gems],['Duplicator',S.dup],['Ankh of Reconstruction',S.ankh]].filter(x=>x[1]).map(([n,k])=>`<span data-t="${n}">${pic(n)}×${k}</span>`).join('')+(S.rel?.length?`<span class="rlb">${S.rel.map(i=>`<i data-t="${i}">${pic(RELS[i][1])}</i>`).join('')}</span>`:'')+(S.fur>S.clock?`<span>${pic('Critical Strike')}${Math.ceil(S.fur-S.clock)} s</span>`:''));{const b=$('bPub'),v=cadOk();if(b.hidden===v)b.hidden=!v;if(v)set('bPub',pic(cadK()[3])+(vip()?'':bk('tv',20)))}
 if(S.co)coTick();
 if(S.note){const a=S.note==='ankh';S.note=0;if(!demo)banner(a? $T(104): $T(105),a? $T(106,[S.ankh]): $T(107),4)}
 if(tab==='arms'){const T=Object.values(S.dealt).reduce((a,b)=>a+b,0)||1,row=(ic,n,c,d,col)=>`<div class="it">${ic}<span>${n}${c>1?` ×${c}`:''}</span><b>${fmt(d)}</b><div class="d"><i style="width:${d/T*100}%;background:${col}"></i></div></div>`;
  const l=S.w.map(a=>{const w=WEAPONS[a.i];return[S.dealt[w.n]||0,row(picF(w.n),`<span class="${RC[w.r]}">${nm(w.n)}</span>`,a.n,S.dealt[w.n]||0,COL[w.t])]});for(const [k,i,c] of[[ $T(108),'Sharpened Spikes',COL.K],[ $T(109),'Ignite',COL.F],[ $T(110),'Potent Poison',COL.T]])if(S.dealt[k])l.push([S.dealt[k],row(picF(i),k,1,S.dealt[k],c)]);
  set('arms',l.sort((a,b)=>b[0]-a[0]).map(x=>x[1]).join('')|| `<p>${$T(111)}</p>`)}
 {const m=$('mpb').hidden?$('hpb'):$('mpb'),y=m.offsetTop+m.offsetHeight+8;if(y!==hudY&&m.offsetHeight)$('field').style.setProperty('--hb',(hudY=y)+'px')}
 if(tab==='stats'){const pc=v=>'+'+Math.round(v*100)+LG.pc,gs=(n,v)=>v>.05?[[n,'+'+(v<10?LG.dec(Math.round(v*10)/10):fmt(v))]]:[],a=[[ $T(112),fmt(mh)],...gs( $T(113),S.hpGrow*S.hpM+hGain),[ $T(114),fmt(r)+'/s'],...(S.manaG?[[ $T(115),fmt(S.manaG)],[ $T(116),'+'+fmt(shieldRate(S))+'/s'],...gs( $T(117),mExtra),...gs( $T(118),S.manaGrow+mGain)]:[]),[ $T(119),Math.round(armor(S)*10)/10],[ $T(120),Math.round((1-S.dodge)*100)+LG.pc],...T5.split('').map(t=>[TN[t],pc(S.bon[t]*glob(S)-1)]),...Object.entries(elem(S)).map(([k,v])=>[{F: $T(109),T: $T(110),G: $T(121)}[k],pc(v)]),[ $T(108),fmt(S.spk*(S.spkM+S.spkA)*glob(S))],[ $T(122),pc(S.as)],[ $T(123),Math.round(S.crit*100)+LG.pc],[ $T(124),fmt(S.kills)],[ $T(125),'+'+fmt(orV(S))],[ $T(126),'+'+(5+Math.floor(S.incM*S.incGrow))+'/s'],...(S.deliv?[[ $T(127),'+'+fmt(Math.floor(S.incM*S.deliv))]]:[]),...(S.kgV===undefined?[]:[[ $T(1722),'+'+fmt(S.kgV)]]),...[ $T(1723), $T(1724), $T(128)].map((n,i)=>[n,fmt(PRIME[i][0]*S.bty)+' – '+fmt(PRIME[i][1]*S.bty)]),[ $T(1725),fmt(S.killG||0)],[ $T(129),pc(S.bty-1)],[ $T(130),pc(S.aoe-1)],[ $T(131),pc(S.bash-1)],[ $T(132),S.ankh]];
  set('stats','<div class="st">'+a.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')+'</div>'+(S.rel?.length?S.rel.map(i=> `<div class="wk">${pic(RELS[i][1])}<b class="gold2">${RELS[i][0]}<i>${$T(133)}</i></b><small>${RELS[i][2]}</small></div>`).join(''):'')+(Object.keys(S.ups).length?'<p>'+Object.entries(S.ups).map(([k,v])=>nm(k)+(v>1?' ×'+v:'')).join(', ')+'</p>':''))}
}
// ---- fenêtre des dégâts par seconde et par type (moyenne des 5 dernières secondes de jeu) ----
const DT=[...T5.split('').map(t=>[t,TN[t]]),['K', $T(108)],['F', $T(109)],['T', $T(110)],['G', $T(121)]],SRC={Épines:'K',Feu:'F',Poison:'T',Parasite:'C'};for(const w of WEAPONS)SRC[w.n]??=w.frost?'G':w.t; // givre : les coups des armes de givre
const elem=S=>({F:S.fire-1,T:S.pois-1,G:S.cold});
let hist=[],lastC=-9,mExtra=0,mGain=0,hGain=0;
function dps(){
 const c=S.clock;if(c<lastC||c-lastC>=.5){if(c<lastC||c-lastC>3)hist=[];lastC=c;const t={X:S.taken||0,Y:S.mx||0,Z:S.mg||0,H:S.hg||0};for(const k in S.dealt){const q=SRC[k]||'C';t[q]=(t[q]||0)+S.dealt[k]}hist.push([c,t]);while(hist.length>1&&c-hist[0][0]>5.2)hist.shift()}
 const a=hist[0],b=hist[hist.length-1],s=b[0]-a[0],v=DT.map(([k])=>s>0?Math.max(0,((b[1][k]||0)-(a[1][k]||0))/s):0),sum=v.reduce((x,y)=>x+y,0),rec=s>0?Math.max(0,(b[1].X-a[1].X)/s):0,own={};[mExtra,mGain,hGain]=['Y','Z','H'].map(k=>s>0?Math.max(0,(b[1][k]-a[1][k])/s):0);for(const a of S.w){const w=WEAPONS[a.i];own[w.frost?'G':w.t]=1;if(w.fire)own.F=1;if(w.poison)own.T=1}if(S.spk)own.K=1;if(S.spkPois)own.T=1;if(S.molten)own.F=1;const el=elem(S);
 const pc=x=>'+'+Math.round(x*100)+LG.pc,G=glob(S),bo=k=>k==='K'?`<small>${pc((S.spkM+S.spkA)*G-1)}</small>`:k in el?`<small>${pc(el[k])}</small>`:`<small>${pc(S.bon[k]*G-1)}</small>`+(S.grow[k]? `<small>${$T(98,[pc(S.grow[k]*G)])}</small>`:'');
 $('bDps').hidden=$('dps').hidden=demo||S.time<0;if(!opts.dps)$('dps').hidden=true;$('dps').classList.toggle('up',!!(S.boss||S.mn?.length));
 set('bDps', `${fmt(sum)}<small>${$T(134)}</small>`);
 $('dps').dataset.size=opts.dz;
 if(opts.dps)set('dps','<section>'+DT.map(([k,n],i)=>k in el||own[k]||b[1][k]||S.bon[k]>1?`<div style="--k:${COL[k]}"><span style="color:${COL[k]}">${n}</span><b>${fmt(v[i])}/s</b>${bo(k)}</div>`:'').join('')+ `<div style="--k:#ff8a70"><span class="neg">${$T(135)}</span><b>${fmt(rec)}/s</b></div></section>`)
}
// Toucher la bande : petite (sans bonus), normale, grande, puis de nouveau petite. « dégâts/s » la cache ou la rouvre.
// Cible de la tour : réglage gardé d'une partie à l'autre, permis dans tous les modes sauf le tutoriel. En coop, c'est un ordre comme les autres
const CIBT=[ $T(158), $T(1853), $T(1854), $T(1855)],cibOk=()=>!demo&&!S.over&&S.kind!=='tuto';
const cibVue=()=>{if(!S.cib||S.down||S.time<0&&!S.E.length)return;let r=0;for(const a of S.w)r=Math.max(r,WEAPONS[a.i].g<9e3?WEAPONS[a.i].g:0);const T=r?inR(S,r):[];if(S.cib===3)return T.find(e=>e.boss||e.mini);let b=0;for(const e of T)if(!b||cibK(S,e)<cibK(S,b))b=e;return b};
function cibMenu(v){const d=$('cibm');d.hidden=!v;if(v)d.innerHTML= `<b>${$T(1856)}</b>`+CIBT.map((t,i)=>`<button data-c="${i}" aria-pressed="${i===(opts.cib||0)}" class="${i===(opts.cib||0)?'a':''}">${t}</button>`).join('')}
function cibMet(){const c=opts.cib||0;if(S.kind==='tuto')S.cib=0;else if(S.kind==='rank'){if((S.cib||0)!==c)ordre('t',c)}else if(!S.co)S.cib=c;else if((S.cib||0)!==c)co.L.cmd('t',c)}
$('bCib').onclick=()=>{if(stop)return enPause();cibMenu($('cibm').hidden)};
$('cibm').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;if(stop)return enPause();opts.cib=+b.dataset.c;store.set('opts',opts);cibMet();cibMenu(0);snd('onglet');tick()};
$('cv').addEventListener('pointerdown',()=>cibMenu(0));
$('bDps').onclick=()=>{opts.dps=opts.dps?0:1;store.set('opts',opts);tick()};
if(!opts.dv){opts.dv=1;opts.dz=1;store.set('opts',opts)} // trois tailles : petite (d'office), moyenne, grande
$('dps').onclick=()=>{opts.dz=opts.dz%3+1;store.set('opts',opts);tick()};
function banner(t,s,d=2.4){$('banner').innerHTML=t+(s?`<small>${s}</small>`:'');$('banner').classList.add('on');banT=d}
$('bChest').onclick=()=>{if(stop)return enPause();if(S.co){co.L.cmd('c');return}if(ordre('c'))tick()};
$('bSpeed').onclick=()=>{if(S.co)return;speed=speed%(vip()?4:2)+1;$('bSpeed').textContent='×'+speed};
$('bPause').innerHTML=icon('roue');$('bPause').onclick=()=>pause();
// Pause sans menu, pour lire tranquillement : seulement en solo et en META
let stop=0;const stopOk=()=>!demo&&!S.co&&(S.kind==='meta'||!!S.cas&&!S.rap&&S.kind!=='rank');
function arret(v){stop=v&&stopOk()?1:0;const b=$('bStop');b.hidden=!stopOk();b.innerHTML=icon(stop?'jouer':'pause');b.setAttribute('aria-label',stop? $T(136): $T(20));b.classList.toggle('on',!!stop);$('enp').hidden=!stop;$('game').classList.toggle('arr',!!stop)}
function enPause(){snd('refus');banner( $T(1726), $T(1727),2)}
$('bStop').onclick=()=>{if(S.over)return;snd(stop?'reprise':'pause');arret(!stop);renderDet();tick();if(stop)save()};
function modal(h,c=''){$('modal').className='over '+c;$('mbox').innerHTML=h;$('mbox')._h=0;$('modal').hidden=false;$('mbox').scrollTop=0;paused=1;croix()}
// Une croix toujours visible en haut des fenêtres qui finissent par « Fermer »
const fermer=()=>$('mbox').querySelector(':scope>.big.alt[data-a=close]:last-child');
function croix(){const x=$('mx');x.hidden=!fermer();if(x.hidden)return;const r=$('mbox').getBoundingClientRect();x.style.left=Math.min(innerWidth-48,r.right-34)+'px';x.style.top=Math.max(2,r.top-10)+'px'}
$('mx').onclick=()=>fermer()?.click();new ResizeObserver(croix).observe($('mbox'));
function closeM(){$('modal').hidden=true;mode='';if(!demo)paused=0}
function pause(){
 if(demo||S.over||mode)return;save();mode='pause';
 modal( `<h2>${$T(1719)}</h2>${S.co&&!co.L.solo? `<p>${$T(142)}</p>`:S.kind==='rank'? `<p>${$T(143,[signe(RRP[rkPlace().hi-1])])}</p>`:''}<button class="big" data-a="close">${$T(136)}</button>${volH()}<div class="two" style="margin-top:8px"><button data-a="num">${$T(138,[opts.num?$M( $T(144)):$M( $T(145))])}</button><button data-a="cer">${$T(139,[opts.cer!==0?$M( $T(144)):$M( $T(145))])}</button><button data-a="bld">${$T(140,[bdActif()?esc(bdActif().n):$M( $T(146))])}</button><button data-a="help">${$T(11)}</button><button data-a="quit">${$T(141)}</button></div>${S.kind==='sim'&&NET.dev? `<button class="big alt" data-a="simend">${$T(147)}</button>`:''}`)
}
function market(){
 let k='N';mode='market';
 const L=()=>k==='K'?POOL.spk[1].map(u=>({u})):WTIER[1].filter(i=>WEAPONS[i].t===k).map(w=>({w}));
 const dr=()=>modal( `<h2>${$T(148)}</h2><p>${$T(149)}</p><div class="tabs">${[...T5,'K'].map(t=>`<button data-k="${t}" class="${t===k?'on':''}">${t==='K'? $T(108):TN[t]}</button>`).join('')}</div>${L().map((c,i)=>{const f=info(c);return`<button class="pick" data-p="${i}">${f.i}<b class="${RC[f.r]}">${f.n}</b><small>${poss(c)? `<b class="gold2">${$T(88,[poss(c)])}</b> `:''}${f.d}</small></button>`}).join('')}`);
 dr();$('mbox').onclick=e=>{const t=e.target.closest('[data-k]'),p=e.target.closest('[data-p]');if(t){k=t.dataset.k;dr()}else if(p){const c=L()[+p.dataset.p];snd('achat-boutique');$('mbox').onclick=acts;if(S.co){co.L.cmd('m',c.u||c.w);closeM();return}ordre('m',c.u||c.w);if(S.market)market();else closeM();tick()}}
}
// Application reliée au serveur : code du joueur, règles de confidentialité, et effacement de tout ce qui a été envoyé (deux touches)
function supprCompte(b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent= $T(150);return}b.disabled=true;b.textContent= $T(151);NET.ro=true;TSCompte.effacer().then(()=>{store.gel=1;try{localStorage.clear()}catch{}location.reload()}).catch(()=>{NET.ro=false;b.disabled=false;delete b.dataset.ok;b.textContent= $T(152)})}
// ---- compte avec e-mail : la progression est gardée en ligne. Dans l'application seulement (window.TSCompte) ----
const cpt={mail:'',ok:0,msg:'',etat:''},SVK=['prog','meta','gtok','en','opts','crun','mrun'];
const lsG=k=>{try{return localStorage.getItem('ts_'+k)}catch{return null}},lsS=(k,v)=>{try{v===null?localStorage.removeItem('ts_'+k):localStorage.setItem('ts_'+k,v)}catch{}};
const svData=()=>{const o={};for(const k of SVK){const v=lsG(k);if(v!==null)o[k]=v}return JSON.stringify(o)};
const svH=()=>{let h=5381;for(const c of SVK.slice(0,3).map(k=>lsG(k)||'').join('|'))h=Math.imul(h,33)^c.charCodeAt(0);return h>>>0}; // ce qui compte vraiment : progression, META, achats
const svE=()=>store.get('sv',{}),svA=()=>{let a=store.get('app','');if(!a){a=Math.random().toString(36).slice(2,12);store.set('app',a)}return a};
// Remplace la progression de ce téléphone par une sauvegarde en ligne, puis relance le jeu
function svMettre(d){let o;try{o=JSON.parse(d.j);JSON.parse(o.prog)}catch{return false}store.gel=1;for(const k of SVK)lsS(k,typeof o[k]==='string'?o[k]:null);for(const k of['run','race','rankrun','duorun','corun'])lsS(k,null);lsS('tout',"1");lsS('deb','9');lsS('sv',JSON.stringify({n:d.n,h:svH(),t:d.t}));location.reload();return true}
let svT=0,svB=0;
store.vu=k=>{if(cpt.mail&&!svT&&SVK.includes(k))svT=setTimeout(()=>{svT=0;svEnvoi()},20000)};
async function svEnvoi(force){
 if(!cpt.mail||svB||store.gel||cpt.choix&&!force)return 0;const h=svH(),e=svE();if(!force&&e.h===h)return 1;svB=1;
 try{const q=await TSCompte.sauver(svData(),e.n||0,svA(),!!force);if(q.autre){cpt.choix=q.autre;svChoix();return 0}store.set('sv',{n:q.n,h,t:Date.now()});cpt.etat='';return 1}catch{cpt.etat='attente';if(!svT)svT=setTimeout(()=>{svT=0;svEnvoi()},60000);return 0}finally{svB=0;if(mode==='compte'&&cpt.mail)cptEc()}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cpt.mail){clearTimeout(svT);svT=0;svEnvoi()}});
async function cptInit(){if(!window.TSCompte)return;await cptInit0();if(!store.gel){nomSync();bqSync()}}
async function cptInit0(){
 cptB();const q=await TSCompte.etat();cpt.mail=q.mail;cpt.ok=q.ok;cpt.g=q.g;cpt.p=q.p;cptB();const r=lsG('ggr');if(r){lsS('ggr',null);setTimeout(ggFin,0,r)}if(!q.mail)return;if(deb()===1){store.set('deb',2);closeM();debut()}
 let d;try{d=await TSCompte.lire()}catch{cpt.etat='attente';store.vu('prog');return}
 const e=svE();if(!d||d.a===svA()||d.n<=(e.n||0)){if(d)store.set('sv',{...e,n:Math.max(d.n,e.n||0)});svEnvoi();return}
 if(e.h===svH()&&demo){svMettre(d);return}cpt.choix=d;svChoix()
}
// ---- pseudo : obligatoire, unique, premier choix gratuit, ensuite payant ----
const PRIX_N=100,PRIX_G=500,NOMD=/^(Joueur|Player) \d+$/,NOMR=/^[A-Za-zÀ-ÖØ-öø-ÿ0-9 _-]{3,16}$/,nomK=n=>n.toLowerCase().replace(/[ _-]/g,''),nomNet=s=>String(s).normalize('NFC').replace(/\s+/g,' ').trim();
const nomOk=()=>!cpt.nomQ&&!NOMD.test(prog.name);
const nomMal=n=>!n? $T(153):n.length>16? $T(154):!NOMR.test(n)&&n.length>2? $T(155):nomK(n).length<3? $T(1701):/^(joueur\d*|player\d*|admin\w*|moderat\w*|modérat\w*)$/.test(nomK(n))||gFiltre(n)!==n||gFiltre(n.replace(/[_-]/g,' ').replace(/\d+$/,''))!==n.replace(/[_-]/g,' ').replace(/\d+$/,'').trim()? $T(156):'';
// true libre, false pris, null impossible à savoir (pas de connexion)
async function nomLibre(n){if(window.TSCompte)try{return await TSCompte.libre(n)}catch{return null}const k=nomK(n);return![NET.rows,NET.mrows,NET.srows,NET.drows,NET.gmem].some(l=>(l||[]).some(p=>!p.me&&nomK(String(p.n||''))===k))}
// Tirage au hasard : nom + adjectif accordé
const NH=(LG.fr?String.raw`Mage Dragon Archer Gardien Golem Corbeau Loup Griffon Titan Veilleur Forgeron Baron Renard Chevalier|Flamme Foudre Lame Louve Comète Rune Chouette Archère Sorcière Reine Tempête Lune`:String.raw`Mage Dragon Archer Warden Golem Raven Wolf Griffin Titan Watcher Smith Baron Fox Knight|Flame Thunder Blade Comet Rune Owl Huntress Witch Queen Storm Moon Falcon`).split('|').map(x=>x.split(' ')),AH=(LG.fr?String.raw`Doré Givré Brave Furieux Rusé Royal Agile Sombre Violet Rapide Farouche Ardent Discret Joyeux|Dorée Givrée Brave Furieuse Rusée Royale Agile Sombre Violette Rapide Farouche Ardente Discrète Joyeuse`:String.raw`Golden Frosty Brave Furious Clever Royal Nimble Dark Violet Swift Wild Blazing Silent Happy|Golden Frosty Brave Furious Clever Royal Nimble Dark Violet Swift Wild Blazing Silent Happy`).split('|').map(x=>x.split(' ')),hz=l=>l[Math.floor(Math.random()*l.length)];
function nomHasard(c){const g=Math.random()<.5?0:1;let n;do n=LG.fr?hz(NH[g])+' '+hz(AH[g]):hz(AH[g])+' '+hz(NH[g]);while(n.length>(c?13:16));return c?n+' '+(10+Math.floor(Math.random()*90)):n}
const nomVar=b=>{const r=()=>10+Math.floor(Math.random()*90),c=(x,s)=>x.slice(0,16-s.length).trim()+s;return[c(b,''+r()),c(b,'_'+r()),b.length<=12?String.raw`Sir `+b:c(b,' '+r()),b.length<=10?b+String.raw` Royal`:c(b,'-'+r()),c(b,''+(100+Math.floor(Math.random()*900)))].filter(x=>x.length<=16)};
let psT=0,psN=0,psC=0; // psC = changement payant
function pseudoEc(chg,msg){
 psC=chg?1:0;mode='pseudo';const v=chg||!NOMD.test(prog.name)?prog.name:'';
 modal( `${chg?'':lgBt()}<h2>${chg? $T(159): $T(160)}</h2><p class="ct">${chg? $T(161,[PRIX_N,gSolde()]):cpt.nomQ? $T(162,[esc(prog.name)]): $T(163)}</p><div class="cpt"><label>${$T(157)}<span class="mdp"><input id="psI" type="text" maxlength="16" autocomplete="off" autocapitalize="words" spellcheck="false" value="${esc(v)}"><button type="button" data-b="Cnal">${$T(158)}</button></span></label></div><p id="psM" class="ct" role="status">${msg||''}</p><div id="psV" class="psv"></div><button class="big" data-b="Cnok">${chg? $T(164,[PRIX_N]): $T(165)}</button>${chg? `<button class="big alt" data-a="close">${$T(166)}</button>`:''}`);
 $('psI').oninput=()=>{clearTimeout(psT);psN++;psReset();$('psM').textContent='';$('psV').innerHTML='';psT=setTimeout(psVoir,450)};if(!v)psHasard();else if(!chg)psVoir()
}
const psDit=(t,c)=>{const m=$('psM');if(m){m.textContent=t;m.className='ct '+(c||'')}},psReset=()=>{const b=document.querySelector('[data-b=Cnok]');if(b&&b.dataset.ok){delete b.dataset.ok;b.textContent= $T(164,[PRIX_N])}};
async function psHasard(){const k=++psN;clearTimeout(psT);psReset();$('psV').innerHTML='';for(let i=0;i<6;i++){const n=nomHasard(i>1);$('psI').value=n;const l=await nomLibre(n);if(k!==psN||mode!=='pseudo')return;if(l!==false){psDit(l? $T(167,[n]): $T(168),l?'pos':'');return}}}
async function psVoir(){ // disponible ? Sinon, propose des variantes libres
 const k=++psN,n=nomNet($('psI').value),e=nomMal(n);if(e){psDit(e,'err');return}if(psC&&n===prog.name){psDit( $T(169));return}psDit( $T(170));const l=await nomLibre(n);if(k!==psN||mode!=='pseudo')return;
 if(l===null){psDit(psC? $T(171): $T(168));return}if(l){psDit( $T(167,[n]),'pos');return}psPris(n,k)
}
async function psPris(n,k=++psN){psDit( $T(172,[n]),'err');const c=[...new Set(nomVar(n))].filter(x=>!nomMal(x)),o=await Promise.all(c.map(nomLibre));if(k!==psN||mode!=='pseudo')return;$('psV').innerHTML=c.filter((x,i)=>o[i]).slice(0,4).map(x=>`<button data-b="Cnva" data-n="${esc(x)}">${esc(x)}</button>`).join('')}
async function pseudoActs(a,b){
 if(a==='Cnch'){pseudoEc(1);return}if(mode!=='pseudo'||cpt.occ)return;
 if(a==='Cnal'){psHasard();return}if(a==='Cnva'){$('psI').value=b.dataset.n;$('psV').innerHTML='';psReset();psVoir();return}
 clearTimeout(psT);const n=nomNet($('psI').value),e=nomMal(n);psN++;if(e){psDit(e,'err');snd('refus');return}
 if(psC){if(n===prog.name){psDit( $T(169));return}if(!gOk(PRIX_N)){psDit( $T(173,[nb(PRIX_N-prog.gem)]),'err');snd('refus');return}if(!b.dataset.ok){b.dataset.ok=1;b.textContent= $T(174,[PRIX_N]);return}}
 cpt.occ=1;b.disabled=true;psDit( $T(175));let r;try{r=window.TSCompte?await TSCompte.prendre(n):await nomLibre(n)}catch{r=null}cpt.occ=0;b.disabled=false;psReset();if(mode!=='pseudo')return;
 if(r===false){psPris(n);return}if(r===null&&psC){psDit( $T(176),'err');return}
 if(psC){if(bq.on)await bqDir({o:'achat',a:'nom'});else gPaie(PRIX_N)}prog.name=n;cpt.nomQ=0;sauve();envoi();snd(psC?'buy':'win');
 if(deb()===2){mode='debut';modal( `<h2>${$T(177)}</h2><p class="ct">${$T(178,[esc(n)])}</p>${cpt.bv? `<p class="ct">${$T(181)}</p>`:''}<p class="ct">${$T(179)}</p><button class="big" data-b="Cdeb">${$T(180)}</button>`);return}
 mode='debut';modal( `<h2>${$T(182)}</h2><p class="ct">${$T(183,[esc(n)])}</p><button class="big" data-a="close">${$T(184)}</button>`)
}
// Le serveur fait foi : reprend le pseudo réservé, ou réserve celui choisi avant (ou hors connexion)
async function nomSync(){
 let s;try{s=await TSCompte.pseudo();if(!s&&nomOk()){const n=nomNet(prog.name);if(NOMR.test(n)&&nomK(n).length>2&&await TSCompte.prendre(n)){if(n!==prog.name){prog.name=n;sauve();envoi()}return}cpt.nomQ=1;if(demo&&!mode&&!$('menu').hidden&&!META.on)debut();return}}catch{return}
 if(!s||store.gel||s===prog.name)return;prog.name=s;cpt.nomQ=0;sauve();envoi();if(mode==='pseudo'&&!psC){closeM();debut()}
}
const nomLig=()=> `<div class="nick"><span>${$T(185,[esc(prog.name)])}</span><button data-b="Cnch">${$T(186)}<small> ${$T(187,[PRIX_N])}</small></button></div>`;
// ---- mon compte : profil, compte, réglages ----
const avat=(w,c='')=>`<span class="avt ${c}"><canvas data-av width="${w*2}" height="${w*2}"></canvas><em>${passNiv(passe0())}</em></span>`;
function avDraw(){for(const c of document.querySelectorAll('[data-av]')){const q=c.getContext('2d'),i=mySkin(),w=c.width;if(!w)continue;q.clearRect(0,0,w,w);try{i<15?drawTower(q,i,w/2,w*.97,w*.92):towerAnim(q,i,w/2,w*.95,w*.84,0)}catch{}}}
const cptB=()=>{const s=window.TSCompte&&!cpt.mail? $T(188): $T(189),h=`${avat(44)}<span class="tx"><b${prog.name.length>10?' class="long"':''}>${esc(prog.name)}</b><small>${s}</small></span>`;if($('bCompte')._h!==h){$('bCompte').innerHTML=$('bCompte')._h=h;avDraw()}};
let mTab='pro';const MT=[['pro', $T(190)],['cpt', $T(191)],['reg', $T(192)]];
const IC_G='<i class="gl"><svg width="24" height="24" viewBox="0 0 48 48"><path fill="#4285F4" d="M46 24.500c0-1.600-.1-3.100-.4-4.500H24v8.600h12.400c-.5 2.900-2.200 5.300-4.600 7v5.800h7.400C43.500 37.300 46 31.500 46 24.500z"/><path fill="#34A853" d="M24 47c6.200 0 11.400-2.100 15.200-5.600l-7.400-5.800c-2.100 1.400-4.700 2.200-7.800 2.200-6 0-11-4-12.800-9.500H3.600v5.900C7.400 41.800 15.100 47 24 47z"/><path fill="#FBBC05" d="M11.200 28.300c-.5-1.400-.7-2.800-.7-4.300s.3-2.900.7-4.300v-5.900H3.600C2 16.900 1.100 20.300 1.100 24s.9 7.100 2.500 10.200z"/><path fill="#EA4335" d="M24 10.200c3.400 0 6.400 1.200 8.800 3.400l6.600-6.600C35.400 3.300 30.200 1 24 1 15.100 1 7.400 6.200 3.600 13.800l7.600 5.900C13 14.200 18 10.200 24 10.200z"/></svg></i>',
 IC_M='<i class="em"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffe08a" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/></svg></i>',
 IC_N='<i class="em"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7fe06a" stroke-width="2"><path d="M7 18a5 5 0 1 1 1-9.900A6 6 0 0 1 19.500 10 4 4 0 0 1 18 18z"/></svg></i>',
 IC_L='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#ffe08a" stroke-width="1.800" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.500 9h17M3.500 15h17"/></svg>',
 IC_C='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffe08a" stroke-width="2.400" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z"/></svg>';
function monC(t,msg,bon){
 if(t)mTab=t;if(mTab==='cpt'&&!window.TSCompte)mTab='pro';mode='compte';bRet=0;if(cV!=='entrer')cV='moi';
 const ln=(i,b,s,f='')=>`<div class="car ln">${i}<span><b>${b}</b>${s?`<small>${s}</small>`:''}</span>${f}</div>`,voir=a=> `<button data-b="${a}">${$T(193)}</button>`,bb=(a,n)=>`<button data-b="${a}">${n}</button>`,id=window.TSCompte&&TSCompte.id();
 const H={
  pro:()=>{const q=passe0(),n=passNiv(q),mx=n>=P_NIV,x=mx?P_XP:q.xp%P_XP,g=guF(),l=NET.rows,k=l?l.findIndex(p=>p.me):-1,m=META.data(),C=(v,s)=>`<div class="car"><b>${v||'–'}</b><small>${s}</small></div>`;
   return `<div class="car idj">${avat(88,'g')}<div><h3><span>${nomC({...moi(),n:prog.name})}</span><button class="cr" data-b="Cnch" aria-label="${$T(194,[PRIX_N])}">${IC_C}</button></h3><small>${titreN(mo.ut)|| $T(198)}</small>${id? `<div class="cod"><span>${$T(199,[esc(id.slice(0,8))])}</span><button data-b="Mcop" aria-label="${$T(200)}">${$T(201)}</button></div>`:''}</div></div>\n   <div class="car"><div class="lni"><b>${$T(195,[n])}</b><small>${mx? $T(202):`${x} / ${P_XP} XP`}</small></div><i class="pg"><i style="width:${x/P_XP*100}%"></i></i></div>\n   ${ln(badge(prog.rr),rname(prog.rr),`${prog.rr} RR${k>=0? $T(203,[nth(k+1)]):''}`,voir('Mlad'))}${g?ln(`<span class="bl">${bla(g)}</span>`,esc(g.n), $T(204),voir('Mgu')):ln(`<span class="bl">${mn(0,1,44)}</span>`, $T(205), $T(206),voir('Mgu'))}\n   <h3>${$T(196)}</h3><div class="mst">${C(nJ(),$M( $T(207)))}${C(prog.wins, $T(208))}${C(prog.solo.bw, $T(209))}${C(m.bw, $T(210))}${C(prog.duo.bw, $T(211))}${C(prog.sk.length+mo.to.length,$M( $T(1798)))}</div>\n   <button class="big" data-b="Mper">${$T(197)}</button>`},
  cpt:()=>{const e=svE(),v=vip(),A= `<h3>${$T(212)}</h3>${ln(bk('vip',44),'VIP',v? $T(213,[new Date(v).toLocaleDateString(LG.loc)]): $T(214),voir('Mvip'))}`;
   if(!cpt.mail)return `<div class="car ce"><h3>${$T(215)}</h3><p>${$T(216)}</p></div><button class="big" data-b="Vcreer">${$T(217)}</button><button class="big alt" data-b="Ventrer">${$T(188)}</button>${A}<h3>${$T(218)}</h3><button class="rge" data-a="suppr">${$T(219)}</button>`;
   return `${ln(IC_N, $T(223),cpt.etat? $T(224):e.t? $T(225,[new Date(e.t).toLocaleString(LG.loc,{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})]): $T(226),bb('Csauve', $T(227)))}\n   <h3>${$T(220)}</h3>${cpt.g?ln(IC_G,'Google', $T(228), `<em class="oki">${$T(229)}</em>`):ggB( $T(230))}${ln(IC_M, $T(231),`<span class="ml">${esc(cpt.mail)}</span>`,cpt.ok? `<em class="oki">${$T(232)}</em>`:bb('Cverif', $T(233)))}${cpt.ok?'': `<p class="ct"><small>${$T(234)}</small></p>`}${cpt.p?bb('Cmdp', $T(235)):''}\n   ${A}<h3>${$T(221)}</h3><div class="lg">${bb('Csortir', $T(236))}<button class="rge" data-b="Vsuppr">${$T(222)}</button></div>`},
  reg:()=>{const S1=(k,n,s,v)=>`<button class="car ln" role="switch" aria-checked="${!!v}" data-b="Mo${k}"><span><b>${n}</b><small>${s}</small></span><i class="itr${v?'':' n'}"></i></button>`;
   return `<h3>${$T(237)}</h3>${ln(IC_L,LG.NOMS[LG.c],LG.choix?'': $T(240),bb('Mlg', $T(186)))}<h3>${$T(241)}</h3>${volH()}<h3>${$T(238)}</h3>${S1('num', $T(243), $T(244),opts.num)}${S1('cer', $T(245), $T(246),opts.cer!==0)}\n   <h3>${$T(11)}</h3><div class="lg">${bb('Mtut', $T(247))}${bb('Mvis', $T(248))}${bb('Mreg', $T(249))}${bb('Mwik', $T(250))}</div>\n   <h3>${$T(239)}</h3><div class="lg">${window.TS_LIENS?.conf? `<a class="btl" href="${TS_LIENS.conf}">${$T(251)}</a>`:''}${bb('cgv', $T(252))}${window.TSAds?.privacy?bb('rgpd', $T(253)):''}</div>${window.TS_VER? `<p class="ct"><small>${$T(254,[TS_VER])}</small></p>`:''}`}};
 const T=MT.filter(x=>x[0]!=='cpt'||window.TSCompte);
 ecran('en2', $T(189),'',`<div class="ong n${T.length} on3">${T.map(([k,n])=>`<button data-b="Mt${k}" class="${k===mTab?'a':''}">${n}</button>`).join('')}</div>`,H[mTab](),msg,'mc'+mTab);
 if(msg)$('gmsg').className='ct '+(bon?'pos':'err');avDraw()
}
function monActs(a,b){
 if(a.startsWith('Mt')&&a!=='Mtut'){monC(a.slice(2));return}
 if(a.startsWith('Mo')){const k=a.slice(2);opts[k]=(k==='cer'?opts.cer!==0:opts[k])?0:1;store.set('opts',opts);monC('reg');return}
 if(a==='Mcop'){const t=TSCompte.id()||'',ok=()=>{b.textContent= $T(255)},non=()=>{b.previousElementSibling.textContent=t;b.previousElementSibling.className='tou';b.remove()};try{navigator.clipboard.writeText(t).then(ok,non)}catch{non()}return}
 if(a==='Mlg'){langueEc();return}
 const F={lad:()=>ladder('rank'),gu:()=>guilde('acc',''),per:()=>skins('tours'),vip:()=>{bRet=0;boutq('vip','')},tut:()=>{closeM();tuto()},vis:()=>{closeM();visite()},reg:help,wik:wiki};F[a.slice(1)]?.()
}
// ---- langue : celle du téléphone, ou celle choisie ici. Le jeu se relance aussitôt dans la nouvelle langue ----
const lgBt=()=>LG.dispo.length>1?`<button class="lgb" data-lg="?">${IC_L}<span>${LG.NOMS[LG.c]}</span></button>`:''; // premiers écrans
function langueEc(){const d=document.createElement('div');d.id='lgs';d.className='over';d.innerHTML= `<div class="sheet"><h2>${$T(237)}</h2><div class="lgl"><button data-lg="" class="${LG.choix?'':'a'} t">${$T(256)}<small>${LG.NOMS[LG.tel()]}</small></button>${LG.dispo.map(l=>`<button data-lg="${l}" lang="${l}" class="${LG.choix===l?'a':''}">${LG.NOMS[l]}</button>`).join('')}</div><button class="big alt" data-lg="x">${$T(12)}</button></div>`;document.body.append(d)}
addEventListener('click',e=>{const b=e.target.closest?.('[data-lg]');if(!b)return;e.stopPropagation();const l=b.dataset.lg;snd('clic');if(l==='?')langueEc();else if(l==='x'||l===LG.choix)$('lgs')?.remove();else LG.mettre(l)},true);
addEventListener('languagechange',()=>{if(demo&&!LG.choix&&LG.tel()!==LG.c)location.reload()}); // langue du téléphone changée pendant que le jeu est au menu
// ---- aide : quatre entrées, décor de bibliothèque ----
function aide(){mode='help';const c=(x,y,a,t,s)=>`<button class="car" data-b="M${a}">${mn(x,y,58)}<span><b>${t}</b><small>${s}</small></span><em>›</em></button>`;
 modal( `<div class="ech ai"><h2>${$T(11)}</h2><button class="fx" data-a="close" aria-label="${$T(257)}">×</button></div><div class="co ai">${c(3,1,'tut', $T(258), $T(259))}${c(2,1,'wik', $T(250), $T(260))}${c(1,1,'reg', $T(249), $T(261))}${c(0,0,'vis', $T(248), $T(262))}</div>`,'plein aide')}
// Deux progressions différentes : le joueur choisit, en deux touches
const svRes=j=>{try{const o=JSON.parse(j),p=JSON.parse(o.prog);return $T(263,[rname(Number(p.rr)||0),Number(p.rr)||0,Number(p.solo?.bw)||0,nb(Math.floor(Number(p.gem)||0))])}catch{return $T(264)}};
let svF=null;
function svChoix(f){
 if(f)svF=f;if(!cpt.choix||!demo||META.on||!f&&mode&&mode!=='compte')return;mode='compte';const d=cpt.choix;
 modal( `<h2>${$T(265)}</h2><p class="ct">${$T(266)}</p><div class="g2"><div class="car ce"><h3>${$T(267)}</h3><small>${svRes(svData())}</small><button class="bt" data-b="Cici"><b>${$T(268)}</b></button></div><div class="car ce"><h3>${$T(269)}</h3><small>${svRes(d.j)}<br>${d.t?new Date(d.t).toLocaleDateString(LG.loc):''}</small><button class="bt" data-b="Cligne"><b>${$T(268)}</b></button></div></div><p id="gmsg" class="ct err" role="status"></p>`)
}
const CERR={'auth/email-already-in-use': $T(270),'auth/credential-already-in-use': $T(270),'auth/invalid-email': $T(271),'auth/weak-password': $T(272),'auth/password-does-not-meet-requirements': $T(272),'auth/invalid-credential': $T(273),'auth/wrong-password': $T(273),'auth/user-not-found': $T(273),'auth/too-many-requests': $T(274),'auth/operation-not-allowed': $T(275),'auth/user-disabled': $T(276)};
const cErr=e=>CERR[e?.code]|| $T(171);
let cV='creer',cMail='';
// ---- connexion Google : la page de Google s'ouvre (navigateur sur Android), puis google.html renvoie le jeton au jeu ----
const GR='https://minexlerex.github.io/under-siege/google.html',ggApk=()=>location.host==='appassets.androidplatform.net',ggOk=()=>!!window.TSCompte?.google&&(!ggApk()||/UnderSiege\/[2-9]/.test(navigator.userAgent));
const ggB=(t,b='Cgg')=>ggOk()?`<button class="ggl" data-b="${b}"><svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>${t}</button>`:'',hex=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
function ggVa(but){
 const e={e:(ggApk()?'a':'w')+hex(),n:hex(),but,t:Date.now()};store.set('gg',e);mode='compte';
 modal( `<h2>${$T(277)}</h2><p class="ct">${$T(278)}</p><p id="gmsg" class="ct" role="status"></p><button class="big" data-b="Crgg">${$T(279)}</button><button class="big alt" data-b="Cagg">${$T(166)}</button>`);
 location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:TSCompte.google,redirect_uri:window.TS_GR||GR,response_type:'id_token',scope:'openid email',nonce:e.n,state:e.e,prompt:'select_account'})
}
// Réponse de Google. Refusée si elle ne correspond pas à la demande faite sur ce téléphone il y a moins de 15 minutes
async function ggFin(brut){
 const e=store.get('gg',null),q=new URLSearchParams(String(brut).slice(0,8000));if(!e||q.get('state')!==e.e||!demo)return;store.set('gg',null);
 const rate=t=>{cptEc(cpt.mail?'moi':'creer',t)},g=q.get('id_token');if(!g){rate(q.get('error')==='access_denied'? $T(280): $T(281));return}
 let j;try{j=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(g.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))))}catch{}
 if(!j||j.nonce!==e.n||Date.now()-e.t>9e5){rate( $T(282));return}
 mode='compte';modal( `<h2>${$T(277)}</h2><p id="gmsg" class="ct" role="status">${$T(175)}</p>`);cpt.occ=1;
 try{
  if(e.but==='suppr'){NET.ro=true;await TSCompte.effacer({g});store.gel=1;localStorage.clear();location.reload();return}
  try{await TSCompte.creer({g});const q=await TSCompte.etat();cpt.occ=0;await cptNeuf(q.mail||j.email,1);return}
  catch(x){if(cpt.mail||!/(credential|email)-already-in-use/.test(x?.code))throw x}
  await cptRejoint({g},j.email)
 }catch(x){if(!store.gel)NET.ro=false;cpt.occ=0;rate(/already-in-use/.test(x?.code)? $T(283):x?.code==='auth/user-mismatch'? $T(284):cErr(x));if(!cpt.mail)cSans()}
}
window.tsGoogle=ggFin;
// Le compte vient d'être créé, ou Google vient d'être ajouté à un compte
async function cptNeuf(mail,g){
 const deja=!!cpt.mail;cpt.mail=mail;if(g){cpt.g=1;cpt.ok=1}else{cpt.p=1;cpt.ok=0}cptB();const prem=deb()===1;if(prem)store.set('deb',2);const k=await svEnvoi(1);snd('recompense');
 if(prem){cpt.bv=!g;closeM();if(nomOk()){mode='debut';modal( `<h2>${$T(285)}</h2><p class="ct">${$T(179)}</p><button class="big" data-b="Cdeb">${$T(180)}</button>`)}else debut();return}
 cptEc('moi',deja? $T(286):k? $T(287,[g?'': ` ${$T(288)}`]): $T(289),1)
}
// Connexion à un compte qui existe déjà : sa sauvegarde est lue d'abord, et le joueur choisit s'il y a deux progressions
async function cptRejoint(c,mail){
 const d=await TSCompte.regarder(c),go=async ligne=>{NET.ro=true;await TSCompte.entrer(c);if(ligne){if(!svMettre(d))throw{};return}cpt.mail=mail;store.set('sv',{});cpt.choix=null;if(!await svEnvoi(1))store.set('sv',{n:d?.n||0});if(deb()===1)store.set('deb',2);store.gel=1;location.reload()};
 if(!d||!nJ()&&!prog.g){await go(!!d);return}cpt.occ=0;cpt.choix=d;svChoix(go)
}
function cptEc(v,msg,bon){
 if(v)cV=v;mode='compte';const e=svE(),champ=(n)=> `<label>${$T(290)}<span class="mdp"><input id="cMdp" type="password" autocomplete="${n?'new-password':'current-password'}" maxlength="64"><button type="button" data-b="Cvoir" aria-label="${$T(291)}">${$T(193)}</button></span></label>`,mail= `<label>${$T(231)}<input id="cMail" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="100" value="${esc(cMail)}"></label>`,m=`<p id="gmsg" class="ct ${bon?'pos':'err'}" role="status">${msg||''}</p>`,conf=window.TS_LIENS?.conf? `<p class="ct"><small>${$T(292)} <a href="${TS_LIENS.conf}" style="color:var(--gold)">${$T(293)}</a></small></p>`:'';
 if(cpt.mail&&cV!=='suppr'){monC(v||msg?'cpt':0,msg,bon);return}
 const H={creer:()=> `<h2>${deb()===1? $T(298): $T(217)}</h2><p class="ct">${$T(294,[deb()===1? `${$T(299)} `:''])}</p>${ggB( $T(300))}<div class="cpt">${mail}${champ(1)}<small>${$T(295)}</small></div>${m}<button class="big" data-b="Ccreer">${$T(296)}</button><button class="big alt" data-b="Ventrer">${$T(297)}</button>${conf}`,
  entrer:()=> `<h2>${$T(188)}</h2>${ggB( $T(300))}<div class="cpt">${mail}${champ(0)}</div>${m}<button class="big" data-b="Centrer">${$T(188)}</button><button class="lien" data-b="Coubli">${$T(301)}</button><button class="big alt" data-b="Vcreer">${$T(217)}</button>`,
  suppr:()=> `<h2>${$T(222)}</h2><p class="ct">${$T(302)}</p>${cpt.p? `<div class="cpt">${champ(0)}</div>${m}<button class="big" data-b="Csuppr">${$T(303)}</button>`: `<p class="ct">${$T(304)}</p>${m}${ggB( $T(305),'Csgg')}`}`};
 modal((deb()===1?lgBt():'')+H[cV]()+(deb()===1&&!cpt.mail?'<div id="cSans"></div>':`<button class="big alt" data-a="close">${cpt.mail? $T(166): $T(306)}</button>`));if(cpt.sans||navigator.onLine===false)cSans()
}
// Secours : sans connexion, ou si les comptes ne sont pas ouverts, on peut quand même commencer
function cSans(){cpt.sans=1;const e=$('cSans');if(e&&!e.innerHTML)e.innerHTML= `<button class="big alt" data-b="Csans">${$T(307)}</button><p class="ct"><small>${$T(308)}</small></p>`}
async function cptActs(a,b){
 if(a.startsWith('Cn')){pseudoActs(a,b);return}
 if(a==='Csans'||a==='Cdeb'){if(cpt.occ)return;store.set('deb',2);closeM();debut();return}
 const dit=(t,bon)=>{const m=$('gmsg');if(m&&mode==='compte'){m.textContent=t;m.className='ct '+(bon?'pos':'err')}},mdp=()=>$('cMdp')?.value||'';
 if(a==='Cgg'||a==='Csgg'){if(!cpt.occ)ggVa(a==='Csgg'?'suppr':'in');return}if(a==='Crgg'){ggVa(store.get('gg',{}).but||'in');return}if(a==='Cagg'){store.set('gg',null);cptEc(cpt.mail?'moi':'creer');return}if(a==='Cvoir'){const i=$('cMdp'),v=i.type==='password';i.type=v?'text':'password';b.textContent=v? $T(309): $T(193);return}
 if($('cMail'))cMail=$('cMail').value.trim();
 if(a==='Vcreer'||a==='Ventrer'||a==='Vsuppr'){cptEc(a.slice(1));return}
 if((a==='Cici'||a==='Cligne'||a==='Csortir')&&!b.dataset.ok){document.querySelectorAll('#mbox [data-ok]').forEach(x=>{delete x.dataset.ok;x.textContent= $T(268)});b.dataset.ok=1;b.textContent= $T(310);if(a==='Csortir')dit( $T(311),1);return}
 if(cpt.occ)return;const l=[...document.querySelectorAll('#mbox button')];
 if((a==='Ccreer'||a==='Centrer'||a==='Coubli')&&!/^\S+@\S+\.\S+$/.test(cMail)){dit( $T(312));return}
 if(a==='Ccreer'&&mdp().length<8){dit( $T(313));return}if((a==='Centrer'||a==='Csuppr')&&!mdp()){dit( $T(314));return}
 cpt.occ=1;l.forEach(x=>x.disabled=true);dit( $T(175),1);const fin=()=>{cpt.occ=0;l.forEach(x=>x.disabled=false)};
 try{
  if(a==='Ccreer'){await TSCompte.creer({mail:cMail,mdp:mdp()});fin();await cptNeuf(cMail);return}
  if(a==='Centrer'){await cptRejoint({mail:cMail,mdp:mdp()},cMail);return}
  if(a==='Cici'||a==='Cligne'){const d=cpt.choix;if(svF)await svF(a==='Cligne');else if(a==='Cligne'){if(!svMettre(d))throw{}}else{if(!await svEnvoi(1))throw{};cpt.choix=null;fin();cptEc('moi', $T(315),1)}return}
  if(a==='Coubli'){await TSCompte.oubli(cMail);dit( $T(316),1)}
  if(a==='Cmdp'){await TSCompte.oubli(cpt.mail);dit( $T(317),1)}
  if(a==='Cverif'){if(await TSCompte.relire()){cpt.ok=1;fin();cptEc('moi', $T(318),1);return}await TSCompte.verifier();dit( $T(319),1)}
  if(a==='Csauve'){fin();const k=await svEnvoi(1);cptEc('moi',k? $T(320): $T(321),k);return}
  if(a==='Csortir'){fin();if(!await svEnvoi()){dit( $T(322));b.textContent= $T(236);delete b.dataset.ok;return}store.gel=1;NET.ro=true;await TSCompte.sortir();localStorage.clear();location.reload();return}
  if(a==='Csuppr'){NET.ro=true;await TSCompte.effacer(mdp());store.gel=1;localStorage.clear();location.reload();return}
 }catch(e){if(!store.gel)NET.ro=false;dit(cErr(e));if(!CERR[e?.code]||e.code==='auth/operation-not-allowed')cSans()}fin()
}
function help(){
 const from=mode;mode='help';
 modal( `<h2>${$T(323)}</h2><p>${$T(324)}</p>\n <p>${$T(325)}</p>\n <p>${$T(1865)}</p>\n <p>${$T(326)}</p>\n <p>${$T(327)}</p>\n <p>${$T(328)}</p>\n ${['N','P','M','S'].map(t=>[t,ARM[WEAK[t]]]).map(([t,d])=>`<p><b style="color:${COL[t]}">● ${TN[t]}</b> : ${d}</p>`).join('')}\n <p>${$T(329,[COL.C])}</p>\n <p>${$T(330)}</p>\n <p>${$T(1857)}</p>\n <p>${$T(1858)}</p>\n <p>${$T(332)}</p>\n <p>${$T(1728)}</p><button class="big" data-a="${from==='pause'?'back':'close'}">${$T(333)}</button>`)
}
// ---- tutoriel : une courte partie classique guidée, hors classement ----
// z = zone entourée, t = consigne, hold = le jeu attend, ok = condition pour passer à la suite (sinon bouton Suivant), fin = effet en quittant l'étape
const TU=[
 {z:'boutique',hold:1,t:()=> $T(334)},
 {z:'arme',hold:1,ok:()=>S.w.length>0,t:()=> $T(335)},
 {z:'amel',hold:1,ok:()=>Object.keys(S.ups).length>0,t:()=> $T(336)},
 {z:'temps',hold:1,fin:()=>{S.time=-2},t:()=> $T(337)},
 {ok:()=>S.kills>0||S.time>14,t:()=> $T(338)},
 {hold:1,t:()=> $T(339,[Object.keys(WEAK).map(k=>`<b style="color:${COL[k]}">${TN[k]}</b>`).join(', ')])},
 {z:'relance',hold:1,t:()=> $T(340)},
 {z:'onglets',hold:1,t:()=> $T(341)},
 {hold:1,t:()=> $T(342)},
 {ok:()=>S.wave>2,t:()=> $T(343)}];
// ---- premier lancement : 1 connexion, 2 tutoriel, 3 visite du menu, 9 fini ----
const deb=()=>store.get('deb',9);let debTu=0;
function debut(){
 let d=deb();if(store.gel)return false;if(d===1&&!window.TSCompte)store.set('deb',d=2);document.body.classList.toggle('deb1',d===1||d===2&&!nomOk());if(d!==1&&!nomOk()){if(mode!=='pseudo')pseudoEc();return true}if(d>3)return false;
 if(d===1){if(mode!=='compte')cptEc('creer');return true}
 if(d===2&&debTu){store.set('deb',d=3)}
 if(d===2){debTu=1;const go=()=>{if(!demo||mode)return;document.body.classList.contains('ok')?tuto():setTimeout(go,100)};setTimeout(go,50);return true}
 setTimeout(()=>{if(demo&&!mode&&!$('menu').hidden&&!META.on)visite()},300);return true
}
// Visite guidée : chaque bouton du menu est entouré et expliqué. Ensuite, tout le menu reste affiché
const VIS=[['bCompte', $T(189), $T(344)],
 ['bRank', $T(14), $T(345)],
 ['hEn', $T(25),()=> $T(346,[EN_C])],
 ['bCasual', $T(347), $T(348)],
 ['bPlay', $T(349), $T(1702)],
 ['bRap', $T(350), $T(1703)],
 ['bMeta', $T(13), $T(351)],
 ['bMulti', $T(352), $T(353)],
 ['bCoop','Coop', $T(354)],
 ['bGuild', $T(7), $T(355)],
 ['bShop', $T(0), $T(356)],
 ['bPass', $T(8), $T(357)],
 ['bSkins', $T(9), $T(358)],
 ['bBuild', $T(10), $T(359)],
 ['bHelp', $T(11), $T(360)]];
let vN=0,vL=[];
function visite(){store.set('tout',1);etapes();mode='visite';vN=0;vL=VIS.filter(v=>$(v[0]).offsetWidth);let e=$('visite');if(!e){e=document.createElement('div');e.id='visite';e.innerHTML='<i></i><div class="visc" role="dialog" aria-live="polite"></div>';e.onclick=x=>{const b=x.target.closest('button')?.dataset.v;if(b==='p')visFin();else if(b==='r')visVa(-1);else if(b==='n')visVa(1)};document.body.append(e)}visVue()}
function visVa(k){vN=Math.max(0,vN+k);snd('clic');vN>=vL.length?visFin():visVue()}
function visVue(){
 const e=$('visite');if(!e||mode!=='visite')return;const[i,n,t]=vL[vN],b=$(i),f=e.firstChild,c=e.lastChild,fin=vN===vL.length-1;b.scrollIntoView({block:'nearest'});
 c.innerHTML= `<b>${n}</b><p>${typeof t==='function'?t():t}</p><div><small>${$T(361,[vN+1,vL.length])}</small>${vN? `<button data-v="r">${$T(12)}</button>`: `<button data-v="p">${$T(362)}</button>`}<button data-v="n" class="bt">${fin? $T(363): $T(364)}</button></div>`;
 const r=b.getBoundingClientRect(),W=innerWidth,H=innerHeight,m=6;f.style.cssText=`left:${r.left-m}px;top:${r.top-m}px;width:${r.width+2*m}px;height:${r.height+2*m}px`;
 const w=c.offsetWidth,h=c.offsetHeight,g=16,cl=(v,a,z)=>Math.max(a,Math.min(v,z));let x=cl(r.left+r.width/2-w/2,8,W-w-8),y;
 if(r.bottom+g+h<=H-8)y=r.bottom+g;else if(r.top-g-h>=8)y=r.top-g-h;else{y=cl(r.top+r.height/2-h/2,8,H-h-8);x=r.left-g-w>=8?r.left-g-w:cl(r.right+g,8,W-w-8)}
 c.style.left=x+'px';c.style.top=y+'px'
}
function visFin(){$('visite')?.remove();mode='';const p=deb()===3;store.set('deb',9);if(p){mode='debut';modal( `<h2>${$T(365)}</h2><p class="ct">${$T(366)}</p><button class="big" data-a="again">${$T(367)}</button><button class="big alt" data-a="close">${$T(368)}</button>`)}}
addEventListener('resize',()=>{if(mode==='visite')requestAnimationFrame(visVue)});
function tuto(){
 const s=newGame(1);s.kind='tuto';s.clear=0;s.tu=0;s.shop=[...['Bow','Magic Missile','Throwing Axes','Boulder'].map(n=>({w:WI(n)})),...['Magic Coin','Repair Crew','Improved Piercing Attacks','Mana Shield'].map(u=>({u}))];
 start(s);banner( $T(369), $T(370),2)
}
const tuStep=()=>S.kind==='tuto'&&!demo&&!S.over?TU[S.tu]:null,tuHold=()=>!!tuStep()?.hold;
function tuShow(){
 const q=tuStep(),e=$('tuto');e.hidden=!q;$('game').dataset.tu=q?.z||'';
 e.innerHTML=q? `<p>${q.t()}</p><div><small>${$T(371,[S.tu+1,TU.length])}</small><button data-tq>${$T(372)}</button>${q.ok?'': `<button data-tn>${$T(364)}</button>`}</div>`:'';
 $('bonus').style.top=$('race').style.top=q?$('hud').offsetHeight+6+'px':''
}
// Première carte touchée dans le tutoriel : prévient, avant tout achat, que les relances gratuites seront perdues
function tuRoll(c){
 if(!tuStep()||S.rrMsg||!S.rrLeft||c.done)return;S.rrMsg=1;mode='help';
 modal( `<h2>${$T(373)}</h2><p>${$T(374)}</p><p>${$T(375,[S.rrLeft,pic('_roll')])}</p><p>${$T(376)}</p><button class="big" data-a="close">${$T(333)}</button>`)
}
function tuNext(){TU[S.tu].fin?.();S.tu++;if(S.tu>=TU.length)S.over=2;tuShow();resize();tick()}
function tuTick(){const q=tuStep();if(!q||paused)return;if(q.ok?.())tuNext();else if((q.z==='arme'||q.z==='amel')&&S.gold<500)S.gold=500} // toujours de quoi finir l'étape
$('tuto').onclick=e=>{if(!tuStep())return;if(e.target.closest('[data-tn]'))tuNext();else if(e.target.closest('[data-tq]')){S.over=1;tuShow();menu()}};
// Wiki : qui fait mal à qui, puis toutes les cartes rangées par type. Tout est lu dans les tables du jeu.
const WK=[['W', $T(377)],['R', $T(378)],...T5.split('').map(t=>[t,TN[t]]),['K', $T(108)],['D', $T(379)],['O', $T(380)],['V', $T(381)],['B', $T(382)],['A', $T(119)],['Q','Duo']];
const WKT={Q: $T(383),D: $T(384),O: $T(385),V: $T(386),B: $T(387),A: $T(388),K: $T(389),C: $T(390)};
const ARM={m: $T(391),s: $T(392),l: $T(393),h: $T(394)},AT={};for(const t in WEAK)AT[WEAK[t]]=t;
const CATS={B:["Mana Shield", "Energy Shield", "Maw of Death", "Energy Pulse", "Recharge", "Moonwell", "Arcane Mark"],A:["Tower Armor", "Frost Armor", "Evasion", "Poison Armor", "Blessed Armor", "Spiky Armor", "Reactive Armor", "Unbreakable Armor"],V:["Repair Crew", "Improved Masonry", "Wisp", "Mask of Death", "Imbued Masonry", "Living Wood", "Renew", "Ankh of Reconstruction", "Magic Seeds", "Healing Hand", "Rejuvenating Petal", "Mastercrafted Masonry"],O:["Magic Coin", "Magic Treasure", "Gold Mine", "Bounty Hunter", "Transmute", "Philosopher's Stone", "Cursed Treasure", "Entangled Gold Mine", "Gold Delivery", "Golden Medallion", "Golden Ring"]};
const upCat=u=>DUO[u]?'Q':UP[u][5]||(u==='Cursed Spikeshield'?'K':Object.keys(CATS).find(c=>CATS[c].includes(u))||'D');
let wkTab='W';
function wiki(){
 mode='wiki';const t=wkTab,row=(c,p)=>{const f=info(c);return`<div class="wk">${f.i}<b class="${RC[f.r]}">${f.n}<i>${p? $T(1799,[fmt(p)]):prix(c)}</i></b><small>${f.d}</small></div>`};
 const arms=WEAPONS.map((w,i)=>[w,i]).filter(([w])=>t==='Q'?w.co:w.t===t&&!w.co).sort((a,b)=>a[0].r-b[0].r),ups=Object.keys(UP).filter(u=>upCat(u)===t).sort((a,b)=>UP[a][1]-UP[b][1]);
 modal( `<h2>${$T(250)}</h2><div class="tabs">${WK.map(([k,n])=>`<button data-w="${k}" class="${k===t?'on':''}">${n}</button>`).join('')}</div>`+(t==='R'? `<p>${$T(395)}</p>${RELS.map(r=>`<div class="wk">${pic(r[1])}<b class="gold2">${r[0]}</b><small>${r[2]}</small></div>`).join('')}`:t==='W'?
   `<table class="bd wt"><tr><th>${$T(396)}</th><th>${$T(397)}</th></tr>${Object.keys(WEAK).map(k=>`<tr><td><b style="color:${COL[k]}">● ${TN[k]}</b></td><td>${ARM[WEAK[k]]}</td></tr>`).join('')}<tr><td><b style="color:${COL.C}">${$T(398)}</b></td><td>${$T(399)}</td></tr><tr><td><b style="color:${COL.K}">${$T(400)}</b></td><td>${$T(399)}</td></tr></table><p>${$T(401)}</p><h3>${$T(402)}</h3>${ARMY.map((i,n)=>[WAVES[i],i,n]).map(([w,i,n])=>`<div class="wa"><b>${w[0]}<small>${n? $T(404,[n*ARMY_EVERY+1+(isGold(n*ARMY_EVERY+1)?1:0)]): $T(405)}</small></b><div>${[0,1,2,3].map(r=>{const k=AT[w[r+1][0]];return`<span><canvas width="144" height="132" data-f="${i},${r}"></canvas><em style="color:${COL[k]}">${TN[k]}</em></span>`}).join('')}</div></div>`).join('')}<p>${$T(403)}</p>`:
   `<p>${WEAK[t]? `<b style="color:${COL[t]}">${$T(407,[ARM[WEAK[t]]])}</b>`:WKT[t]}</p>${arms.length? `<h3>${$T(408,[arms.length])}</h3>${arms.map(([w,i])=>row({w:i},w.p)).join('')}`:''}<h3>${$T(406,[ups.length])}</h3>${ups.map(u=>row({u},UP[u][0])).join('')}`)+ `<button class="big alt" data-a="close">${$T(257)}</button>`);
 document.querySelectorAll('#mbox [data-f]').forEach(c=>{const [i,r]=c.dataset.f.split(',').map(Number);foe(c.getContext('2d'),i,r,1,72,122,r>1?92:100)})
}
// Tours premium : achetées avec des gemmes, ou gagnées (pass, coffres). L'essai en partie est gratuit pour tous.
const owned=()=>{try{return JSON.parse(window.TSStore?.owned?.()||'[]')}catch{return[]}};
const mayUse=i=>i<15?test()||prog.sk.includes(i):mo.to.includes(i-15)||owned().includes(PREMIUM[i-15].id);
function skins(t){pers=1;sTab=t||sTab;bAsk='';boutq('sty','')} // écran Personnalisation : tous les objets de style
window.tsPurchased=()=>{const n=gemTake();enLine();if(mode==='boutique')boutq(bTab,n? `<b class="pos">${$T(409,[nb(n)])}</b>`:'');}; // appelé par l'application après un achat
function acts(e){
 const da=e.target.closest('[data-d]')?.dataset.d;if(da){duoActs(da);return}if(S.co&&e.target.closest('[data-a=quit]')){coQuit();return}
 const bt=e.target.closest('[data-b]');if(bt){const b=bt.dataset.b;/^[CV]/.test(b)?cptActs(b,bt):b[0]==='M'?monActs(b,bt):/^[RABGU]/.test(b)?({R:relActs,A:adActs,B:buildActs,G:guildeActs,U:auActs})[b[0]](b):/^of/.test(b)?offreActs(b):/^ch/.test(b)?chanceActs(b):boutActs(b);return}
 const s=e.target.closest('[data-s]');if(s){const i=+s.dataset.s,o=mayUse(i);if(!o&&i<15){snd('refus');return}if(i<15||pers&&o&&opts.skin!==i){opts.skin=i;store.set('opts',opts);snd('equiper');pub();boutq('sty')}else preview(i);return}
 const gm=e.target.closest('[data-g]');if(gm){gemActs(gm.dataset.g);return}
 const lt=e.target.closest('[data-l]');if(lt){ladder(lt.dataset.l);return}
 const wk=e.target.closest('[data-w]');if(wk){wkTab=wk.dataset.w;wiki();return}
 const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
 if(a==='close')closeM();if(a==='back'){mode='';pause()}
 if(a==='cer'){opts.cer=opts.cer===0?1:0;store.set('opts',opts);mode='';pause()}if(a==='bld'){bd.a=bd.a+1<Math.min(bd.l.length,bdPl())?bd.a+1:-1;prog.bd=bd;sauve();renderShop();mode='';pause()}
 if(a==='num'){opts[a]=opts[a]?0:1;store.set('opts',opts);mode='';pause()}
 if(a==='tuto'){closeM();tuto();return}if(a==='visite'){closeM();visite();return}if(a==='help')help();if(a==='suppr'){supprCompte(e.target.closest('button'));return}if(a==='quit'&&S.kind==='meta'){save();closeM();menu();openMeta()}else if(a==='quit'){if(S.kind){if(S.kind==='rank'){rkAband();return}if(S.kind==='gb'){closeM();if(S.time<0)S.gb.fait=0;S.over=1;finish();return}if(S.kind==='race'&&S.time>0)pub('fin');save(1);S.over=S.over||1;NET.leave()}else save();closeM();menu()}if(a==='menu'){closeM();menu()}if(a==='again'){closeM();if(S.kind==='meta'){menu();if(!metaOk()){metaVip();return}openMeta();if(!peut())enInfo();else if(!META.warn())metaPlay()}else if(S.rap)rapide();else play(1)}if(a==='enfull'&&NET.dev){energie(-1);enInfo()}if(a==='arbre'){closeM();menu();openMeta()}if(a==='mreset'){META.reset();closeM()}
 if(a==='abr'&&S.kind==='rank'){closeM();S.over=S.over||1;S.clear=0;finish();return}if(a==='abs'||a==='abm')abandon(a==='abm');
 if(a==='devvip'){if(!$('meta').hidden)closeMeta();boutq('vip');return}
 multiActs(a,e);
 if(a==='endless'){endless(S);closeM();banner( $T(410), $T(411))}
}
$('mbox').onclick=acts;
// ---- classement ----
let animT=0,pubT=0;
const isRace=()=>['race','sim','rank'].includes(S.kind); // sim : partie simulée du mode dev, jamais comptée
const signe=d=>(d>0?'+':d<0?'−':'±')+Math.abs(d);
const badge=(rr,big)=>{const r=rank(rr);return`<i class="bdg${big?' xl':''}" style="--c:${r.c};--t:${r.t}">${r.t===6?'':`<u>${'<i></i>'.repeat(Math.floor(rr/DIV)%3+1)}</u>`}</i>`},mn=(x,y,s=30)=>`<i class="mn" style="--x:${x};--y:${y};--s:${s}px"></i>`;
const rname=rr=>{const r=rank(rr);return`<b style="color:${r.c}">${r.n}</b>`};
const rowOf=()=>({...moi(),n:prog.name,rr:prog.rr,bw:prog.bw,g:prog.g,w:prog.wins,s:prog.sr.s,sg:prog.sr.g,sw:prog.sr.w,h:prog.sr.h});
// Saison classée en cours : g parties et w victoires de la saison, h résultats des saisons finies, du récompenses à prendre
if(!prog.sr)prog.sr={s:1,g:prog.g,w:prog.wins,h:{},du:[]};
function clTourne(){const q=prog.sr,n=clSais();if(q.s>=n||late.length)return;while(q.s<n){if(q.g){q.h[q.s]=[prog.rr,q.g,q.w];if(q.g>=CL_MIN)q.du.push(q.s)}prog.rr=clRep(prog.rr,1);q.s++;q.g=q.w=0}for(const k of Object.keys(q.h).slice(0,-12))delete q.h[k];store.set('prog',prog);NET.save(rowOf())}
// Seule la partie classée change les RR, selon la place. La place est d'abord la pire possible ; elle ne peut que s'améliorer ensuite.
function grant(pl,wave,o={}){
 const sim=o.sim,first=o.b===undefined;if(first)o.b=o.n=prog.rr;const n=Math.max(0,o.b+RRP[pl-1]),d=n-o.n;
 if(!sim){if(first){prog.g++;prog.sr.g++;prog.bw=Math.max(prog.bw,wave||1)}if(pl===1&&!o.w){o.w=1;prog.wins++;prog.sr.w++}prog.rr+=d;store.set('prog',prog);store.set('rankrun',null);NET.save(rowOf())}
 o.n=n;o.d=n-o.b;return o}
// Abandonner une partie en pause (solo ou META) : elle compte comme terminée à la vague atteinte
function abInfo(meta){const c=store.get(meta?'mrun':'crun',null);if(!c)return;mode='aband';const w=Number(c.wave)||1;
 modal( `<h2>${$T(412)}</h2><p>${$T(413,[meta? $T(417): $T(418),w])}</p><div class="abl"><div>${$T(414,[meta? $T(419,[shards(c.time>0?w:0)]): $T(420)])}</div><div>${$T(415,[EN_C])}</div></div><button class="big" data-a="close">${$T(416)}</button><button class="big alt dang" data-a="ab${meta?'m':'s'}">${$T(3)}</button>`)}
function abandon(meta){const k=meta?'mrun':'crun',c=store.get(k,null);closeM();if(!c)return;const n=meta?META.grant(c):0;if(!meta)soloGrant(c);passXp(c);store.set(k,null);snd('quitter-file');menu();if(meta){openMeta();mode='mlist';modal( `<h2>${$T(421)}</h2><p class="ecl">${$T(422,[META.sh,n])}</p><button class="big" data-a="close">${$T(184)}</button>`)}}
// Quitter une partie classée : ce que ça coûte, mis à jour pendant que le combat continue
const rkPerte=()=>{const q=rkPlace(),d=Math.max(0,prog.rr+RRP[q.hi-1])-prog.rr;return `<div>${$T(423,[d<0?'neg':'pos',signe(d),nth(q.hi)])}</div><div>${$T(424,[EN_C])}</div><div>${$T(425)}</div>`};
function rkAband(){mode='aband';modal( `<h2>${$T(426)}</h2><p class="gold2">${$T(427)}</p><div class="abl" id="abl">${rkPerte()}</div><button class="big" data-a="close">${$T(428)}</button><button class="big alt dang" data-a="abr">${$T(3)}</button>`)}
// ---- animations de lancement : portes de pierre (solo), éclair et sablier (rapide), portail (META). Une touche les passe.
let lanA=0;
function lance(k,f){
 if(lanA)return;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return f();
 mode='lance';lanA=1;const e=document.createElement('div'),c=META.on?$('meta'):$('menu'),T=[];let fait=0;e.id='lance';e.className=k;
 e.innerHTML={solo: `<div class="pte g"><i></i></div><div class="pte d"><i></i></div><div class="lu"></div><div class="fla"></div><b>${$T(429)}</b>`,rap: `<div class="ecl"></div><div class="ecl b"></div><div class="sab"></div><div class="fla"></div><b>${$T(430)}</b>`,meta: `<div class="ptl"></div><div class="ptl b"></div><div class="fla"></div><b>${$T(13)}</b>`}[k];
 document.body.append(e);if(k==='meta')c.classList.add('aspire');
 const go=()=>{if(fait)return;fait=1;c.classList.remove('aspire');mode='';f()},fin=()=>{T.forEach(clearTimeout);go();lanA=0;e.remove()},D={solo:[1250,2050,420],rap:[1500,2000,150],meta:[1500,2050,100]}[k];
 T.push(setTimeout(()=>snd('lancer-partie'),D[2]),setTimeout(()=>{go();e.classList.add('fin')},D[0]),setTimeout(fin,D[1]));e.onclick=fin
}
function play(d){if(!demo)menu();offre(()=>lance('solo',()=>play1(d)))}
function play1(d){depense();const c=store.get('crun',null);if(c){soloGrant(c);passXp(c)}const s=newGame(d);s.cas=1;start(s);save()}
function rapide(){if(!demo)menu();offre(()=>lance('rap',()=>{depense();const s=newGame(1);s.kind='rap';s.rap=1;s.cas=1;s.gold+=2000;start(s)}))}
function rapEnd(){const win=S.over===2,d=prog.rap||(prog.rap={bw:0,t:0,g:0}),w=vg(S),t=Math.max(0,Math.floor(S.time))+(win?1:0),nw=w>d.bw||w===d.bw&&t>d.t;mode='end';snd(win?'victoire':'defaite');S.reco=[d.bw,d.t];if(!S.cpt){S.cpt=1;S.nwr=nw;d.g++;if(nw){d.bw=w;d.t=t}sauve()}$('race').hidden=true;
 modal( `<h2>${win? $T(432): $T(101,[w])}</h2><p>${win? $T(433): $T(434,[clock(t)])} ${S.nwr? `<b class="gold2">${$T(435)}</b>`: $T(436,[d.bw])}</p><button class="big" id="enR" data-a="again">${$T(431)}</button><button class="big alt" data-a="menu">${$T(141)}</button>`);enLine()}
function rankLine(){$('bRank').innerHTML=badge(prog.rr)+`<span class="tx"><b>${rname(prog.rr)}</b><small>${prog.rr} RR</small></span>`;cptB()}
const derCl=()=>prog.lp? `<p class="ct"><small>${$T(437,[prog.lp.lo<prog.lp.p? `${$T(438,[nth(prog.lp.lo)])} `:'',nth(prog.lp.p),prog.lp.d<0?'neg':'pos',signe(prog.lp.d)])}</small></p>`:'';
function netRow(v){ // à l'ouverture : on garde la progression la plus avancée, en ligne ou sur l'appareil
 if(v&&(Number(v.g)||0)>prog.g){prog.rr=Math.max(0,Number(v.rr)||0);prog.g=Number(v.g)||0;prog.bw=Number(v.bw)||0;prog.wins=Number(v.w)||0;if(Number(v.s)>=prog.sr.s){const q=prog.sr;q.s=Number(v.s);q.g=Number(v.sg)||0;q.w=Number(v.sw)||0;if(v.h&&typeof v.h==='object')q.h={...v.h,...q.h}}clTourne();if(v.n&&!window.TSCompte)prog.name=String(v.n).slice(0,16);store.set('prog',prog);if(demo)rankLine();pub()}
 else if(prog.g&&(!v||v.g!==prog.g||v.rr!==prog.rr||v.n!==prog.name||v.s!==prog.sr.s))NET.save(rowOf())
}
function netChange(){zoLit();if(mode==='rank')$('lad').innerHTML=ladList();if(mode==='mlad')$('mlad').innerHTML=metaRows();if(mode==='duolad')$('dlad').innerHTML=duoRows();if(mode==='multi'){$('onl').innerHTML=online();if(!$('dev').firstChild)$('dev').innerHTML=devRow()}if(mode==='salon')salon(1);if(mode==='file')fileUI();if(mode==='cfile')cfUI();if(demo&&!$('menu').hidden)qLine();if(mode==='end'&&S.kind==='rank')rkEndUI();if(mode==='end'&&isRace()&&$('res'))$('res').innerHTML=board(NET.racers());if(!demo)raceBar()}
function ladRows(){
 const l=NET.rows,me={me:1,...rowOf()},row=(p,i)=> `<div class="lr${lrC(p)}"><b>${i}</b>${badge(p.rr)}<span>${nomJ(p)}<small>${$T(439,[p.bw,p.g,p.g>1?'s':''])}</small></span><em>${rname(p.rr)}<small>${p.rr} RR</small></em></div>`;
 const msg=NET.off&&!l? $T(440):!l?(NET.late? $T(441): $T(442)):NET.ro? $T(443):'';
 const k=l?l.slice():[];if(!k.some(p=>p.me))return k.map((p,i)=>row(p,i+1)).join('')+row(me,'–')+(msg?`<p>${msg}</p>`:prog.g?'': `<p>${$T(444)}</p>`);
 return k.map((p,i)=>row(p,i+1)).join('')+(msg?`<p>${msg}</p>`:'')
}
// Classements mondiaux : un par mode. Seule la partie classée a des RR ; solo et META : la vague la plus haute ; coop : son propre rang.
let ladTab='rank';
const LADS=[['rank', $T(445)],['solo', $T(4)],['meta','META'],['duo','Coop']],ladList=()=>({rank:ladRows,solo:soloRows,meta:metaRows,duo:duoRows})[ladTab]();
const jauge=rr=>{const r=rank(rr);return`<div class="rk">${badge(rr,1)}<span>${rname(rr)}<small>${rr} RR${r.next? $T(446,[r.next]):''}</small><i class="pg"><i style="width:${r.p*100}%;background:${r.c}"></i></i></span></div>`};
function ladder(t){
 if(typeof t==='string')ladTab=t;mode='rank';const so=ladTab==='solo'||ladTab==='meta';
 modal( `<h2>${$T(447)}</h2><div class="tabs lt">${LADS.map(([k,n])=>`<button data-l="${k}" class="${k===ladTab?'on':''}">${n}</button>`).join('')}</div>${ladTab==='rank'?jauge(prog.rr)+derCl()+clCarte():ladTab==='duo'?jauge(prog.duo.rr):''}\n ${nomLig()}<div id="lad">${ladList()}</div>\n ${so? `<p>${$T(448)}</p>`:ladTab==='duo'? `<p>${$T(449)}</p>`: `<p>${$T(450)}</p>${rrTab()}`}<button class="big alt" data-a="close">${$T(257)}</button>`)
}
// ---- classement solo ----
prog.solo=Object.assign({bw:0,t:0,g:0},prog.solo);
const soloRow=()=>({...moi(),n:prog.name,...prog.solo});
function soloGrant(s){ // s : partie finie ou abandonnée ; rejouée en mode infini, elle ne compte qu'une fois
 const d=prog.solo,t=Math.max(0,Math.floor(Number(s.time)||0)),w=Math.floor(Number(s.wave)||0),nw=w>d.bw||w===d.bw&&t>d.t;if(!w||!t)return 0;
 if(!s.cpt){s.cpt=1;d.g++}if(nw){d.bw=w;d.t=t}store.set('prog',prog);NET.saveSolo(soloRow());return nw}
function soloTake(v){const d=prog.solo,n=k=>Math.max(0,Math.floor(Number(v?.[k])||0));if(v&&n('g')>d.g){for(const k of['bw','t','g'])d[k]=n(k);store.set('prog',prog)}else if(d.g&&(!v||v.g!==d.g||v.bw!==d.bw||v.t!==d.t||v.n!==prog.name))NET.saveSolo(soloRow())}
function soloAll(){const d=prog.solo,l=NET.srows,me={me:1,...soloRow()},k=(l||[]).map(p=>p.me?me:p);if(!k.some(p=>p.me)&&d.g)k.push(me);return k.sort((a,b)=>b.bw-a.bw||b.t-a.t)}
const soloPlace=()=>NET.srows?soloAll().findIndex(p=>p.me)+1:0;
function soloRows(){
 const l=NET.srows,msg=NET.off&&!l? $T(451):!l?(NET.late? $T(441): $T(442)):NET.ro? $T(443):prog.solo.g?'': $T(452);
 return soloAll().map((p,i)=> `<div class="lr${lrC(p)}"><b>${l?i+1:'–'}</b><span>${nomJ(p)}<small>${$T(453,[p.g,p.g>1?'s':''])}</small></span><em><b>${$T(101,[p.bw])}</b><small>${clock(p.t)}</small></em></div>`).join('')+(msg?`<p>${msg}</p>`:'')}
const envoi=()=>{if(prog.g)NET.save(rowOf());if(META.data().g)NET.saveMeta(metaRow());if(prog.duo.g)NET.saveDuo(duoRow());if(prog.solo.g)NET.saveSolo(soloRow());pub()};
// ---- à plusieurs : chacun défend sa tour, tout le monde voit les scores en direct ----
function pub(st){
 const o={...moi(),gi:gu().g,n:prog.name,rr:prog.rr,sk:mayUse(opts.skin)?opts.skin:0};if(['meta','tuto','coop','gb','rap'].includes(S.kind))st='menu';if(st)o.st=st;if(!demo&&(st==='jeu'||st==='fin')){o.w=S.wave;o.t=Math.max(0,Math.floor(S.time));o.h=Math.max(0,Math.round(S.hp/maxHp(S)*50)/50);o.inc=Math.round(income(S));o.dmg=Math.round(Object.values(S.dealt).reduce((a,b)=>a+b,0));if(S.kind==='rank'){o.t=st==='fin'?Math.round(rkT()*100)/100:Math.floor(rkT());if(!NET.sim)return NET.pub(o,cbEnvoi(rk))}}NET.pub(o)
}
const byT=(a,b)=>b.t-a.t||b.dmg-a.dmg;
function board(l){return `<table class="bd"><tr><th>${$T(454)}</th><th>${$T(455)}</th><th>${$T(456)}</th><th>${$T(457)}</th><th>${$T(458)}</th></tr>${l.sort(byT).map(p=>`<tr class="${p.me?'me':''}${p.st==='jeu'&&!p.gone?'':' off'}"><td>${nomC(p)}</td><td>${fmt(p.dmg)}</td><td>${fmt(p.inc)}</td><td>${p.w||'–'}</td><td>${rname(p.rr)}</td></tr>`).join('')}</table>`}
let barOpen=0;
function raceBar(){
 if(S.co)return coBar();
 const e=$('race');let l=S.kind==='rank'?rkRows():isRace()?NET.racers().filter(p=>p.st!=='salon'):S.kind?[]:NET.lobby().filter(p=>p.st==='jeu');
 if(l.length<2){e.hidden=true;return}l.sort(byT);const n=l.length,up=l.filter(p=>p.st==='jeu'&&!p.gone).length;if(S.kind){if(e._s===S&&up<e._u&&!S.over)snd('adversaire-tombe');e._s=S;e._u=up}if(!barOpen)l=l.slice(0,5);e.hidden=false;const pt=opts.petit&&!barOpen;e.classList.toggle('pt',!!pt);const deb= $T(459,[up,up>1?'s':'']);
 e.innerHTML=pt?`<div>${S.kind?deb: $T(463,[n])}<u>▾</u></div>`:(barOpen?'': `<button aria-label="${$T(1866)}">▴</button>`)+(barOpen?board(l):l.map(p=>`<div class="${p.me?'me':''}${p.st==='jeu'&&!p.gone?'':' off'}"><span>${nomC(p)}</span><b>${p.w}</b><i><i style="width:${(p.st==='jeu'?p.h:0)*100}%"></i></i></div>`).join('')+(S.kind==='rank'?`<div>${deb}</div>`:n>5? `<div>${$T(460,[n-5])}</div>`:''))
}
// Liste des joueurs : la flèche la réduit à une ligne (choix gardé), toucher la ligne la rouvre, toucher la liste montre le tableau
let rcB=0;$('race').addEventListener('pointerdown',e=>{rcB=!!e.target.closest('button')}); // la liste est redessinée chaque seconde : on retient où le doigt s'est posé
$('race').onclick=()=>{if(S.co)return coAmi();if(rcB&&!barOpen||opts.petit&&!barOpen){opts.petit=opts.petit?0:1;store.set('opts',opts)}else barOpen=!barOpen;rcB=0;raceBar()};
// Pas de salon en ligne : sur la page de partage, certains visiteurs n'y ont pas droit. Le site du jeu, lui, marche pour tous.
const SITE='https://minexlerex.github.io/under-siege/',cnx=()=>NET.sans? $T(1729,[window.TSCompte? ` ${$T(1730)}`: ` <small>${$T(1731)}</small><a class="btl" href="${SITE}" target="_blank" rel="noopener">${$T(1732)}</a>`]): $T(462);
function online(){const l=NET.lobby();return!NET.room?`<p>${NET.off? $T(461):cnx()}</p>`: `<p><b>${$T(463,[l.length])}</b></p>`+l.map(p=>`<div class="lr${lrC(p)}">${badge(p.rr)}<span>${nomJ(p)}<small>${{menu: $T(464),salon: $T(465),fin: $T(466),jeu: $T(1800,[p.w])}[p.st]}</small></span><em>${rname(p.rr)}</em></div>`).join('')}
function multi(){
 mode='multi';
 modal( `<h2>${$T(352)} <claude-share></claude-share></h2><p>${$T(467)}</p><button class="big" data-a="create">${$T(468)}</button>\n <div class="code"><input id="code" maxlength="4" placeholder="${$T(469)}" autocapitalize="characters" autocomplete="off" aria-label="${$T(470)}"><button data-a="join">${$T(471)}</button></div><p id="merr" class="err"></p><div id="onl">${online()}</div><div id="dev">${devRow()}</div><button class="big alt" data-a="close">${$T(257)}</button>`);
}
const botOk=()=>NET.dev||test(),devRow=()=>botOk()? `<p class="vt">${$T(1829)}</p><button class="big alt" data-a="sim">${$T(1830)}<small>${$T(1831)}</small></button>`:'';
async function enter(code,host){
 const er=t=>{const e=$('merr');if(e)e.textContent=t};if(!NET.room)return er( $T(474));er( $T(475));
 try{pub('salon');await NET.join(code,host);if(mode!=='multi'){NET.leave();return}salon()}catch{pub('menu');er( $T(476))}
}
function salon(soft){
 if(!NET.race){if(mode==='salon')multi();return}mode='salon';const l=NET.racers().filter(p=>!p.gone),h=NET.isHost();
 const html= `<h2>${$T(477)}</h2>${NET.sim?'':`<div class="cd">${esc(NET.code)}</div>`}<p>${NET.sim? $T(1832): $T(480)}</p><div>${l.map(p=>`<div class="lr${lrC(p)}">${badge(p.rr)}<span>${nomJ(p)}${p.host? `<small>${$T(481)}</small>`:''}</span><em>${p.st==='jeu'? $T(1800,[p.w]):rname(p.rr)}</em></div>`).join('')}</div>${h? `<div class="${NET.sim?'two':''}">${NET.sim? `<button data-a="simn">${$T(483,[NET.sim.n+1])}</button>`:''}<button id="sdiff" data-a="rdiff">${NET.sim?'': `${$T(484)} `}${opts.d? $T(485): $T(486)}</button></div><button class="big" data-a="launch">${$T(482)}</button>${!NET.sim&&l.length<2&&botOk()? `<button class="big alt" data-a="sim">${$T(1833)}<small>${$T(1831)}</small></button>`:''}`: `<p>${$T(487)}</p>`}<button class="big alt" data-a="leave">${$T(478)}</button>`;
 if(soft){if($('mbox')._h!==html)$('mbox').innerHTML=html}else modal(html);$('mbox')._h=html
}
function raceGo(g){if(mode!=='salon'&&!(mode==='end'&&isRace()))return;NET.seen={};closeM();barOpen=0;const s=newGame(g.d,g.seed);s.kind=NET.sim?'sim':'race';const l=NET.racers().filter(p=>!p.gone);if(l.length>1)s.time-=VS;start(s);pub('jeu');raceBar();if(l.length>1)vsOpen(l,g.d);else go()}
const go=()=>banner( $T(488),S.kind==='rank'? $T(489): $T(490),3);
// ---- présentation des joueurs au lancement : un étendard par joueur (blason du rang, tour, nom). Elle dure tant que S.time < -PREP. ----
const TIPS=[ $T(491), $T(492), $T(493), $T(494), $T(495)];
const skinOf=i=>i>14?PREMIUM[i-15]:SKINS[i];
function vsOpen(l,d){
 const n=Math.min(10,l.length),W=innerWidth,H=innerHeight,cols=W>H||n<4?n:Math.ceil(n/2),rows=Math.ceil(n/cols),w=Math.floor(Math.max(54,Math.min((W-24-8*(cols-1))/cols,(H-126-12*(rows-1))/rows-142,190)));
 l=l.slice().sort((a,b)=>!!b.me-!!a.me).slice(0,n);
 $('vs').innerHTML= `<h2>${$T(496)}<small>${d===2? $T(497)+co.v:d===3? $T(498,[n]): $T(499,[n,d?$M( $T(500)):$M( $T(501))])}</small></h2><div class="vg" style="--w:${w}px;--n:${cols}">${l.map((p,i)=>{const r=rank(p.rr),k=skinOf(p.sk)?p.sk:0;return`<div class="vc${p.me?' me':''}" style="--c:${r.c};--i:${i}"><i class="pole"></i><div class="cloth"><div></div></div>${badge(p.rr)}<canvas width="${w*2}" height="${w*2}" data-i="${k}"></canvas>${w>75?`<small>${skinOf(k).n}</small>`:''}<div class="plq"><b>${nomC(p)}</b><em>${r.n}</em></div></div>`}).join('')}</div><p>${TIPS[Math.floor(Math.random()*TIPS.length)]}</p><i class="vp"><i></i></i>`;
 $('vs').className='';$('vs').hidden=false;if(d===3&&ISL.w){$('vs').className='arc';$('vs').insertAdjacentHTML('afterbegin','<canvas class="ac"></canvas><i class="ao"></i>');vsIles(0)};vsDraw()
}
function vsDraw(){document.querySelectorAll('#vs .vc canvas').forEach(c=>{const q=c.getContext('2d'),w=c.width,h=c.height;q.clearRect(0,0,w,h);q.fillStyle='rgba(0,0,0,.45)';q.beginPath();q.ellipse(w/2,h*.9,w*.34,h*.06,0,0,7);q.fill();towerAnim(q,+c.dataset.i,w/2,h*.97,h*.93,animT)})}
// Classée : les huit îles derrière les étendards ; puis les étendards s'effacent et la vue descend sur la mienne, à sa place exacte dans la partie
const VS_C=3.3,VS_Z=4.3; // secondes : fin des étendards, début du zoom
let vsMer=null;
function vsIles(u){
 const c=document.querySelector('#vs .ac');if(!c||!ISL.w)return;const w=innerWidth,h=innerHeight,q=c.getContext('2d'),f=$('field').getBoundingClientRect();
 if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)||!vsMer){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);vsMer=document.createElement('canvas');vsMer.width=c.width;vsMer.height=c.height;const m=vsMer.getContext('2d');m.scale(dpr,dpr);mer(m,w,w,h)}
 zoLignes();const x=Math.min(1,Math.max(0,(u-VS_Z)/(VS-.35-VS_Z))),z=CALME?0:x*x*(3-2*x),a=Math.min(w/3/.8,h/3/.86),k0=a/ISL.w*(CALME?1:1+.1*Math.max(0,1-u/3)**2),k=k0*Math.pow(1/k0,z),e=(k-k0)/(1-k0),DX=w/3/a*ISL.w,DY=Math.min(h*.3,a*1.3)/a*ISL.w;
 const mx=f.left+cx,my=f.top+ISL.y+ISL.w*.497,ox=mx*e+w/2*(1-e),oy=my*e+h*.49*(1-e),th=Math.max(60,sc*620);
 q.setTransform(dpr,0,0,dpr,0,0);q.globalAlpha=1;q.drawImage(vsMer,0,0,w,h);
 const L=ZO.q.map((id,i)=>({p:ZO.l.find(p=>p.id===id),c:CASE[i]})).filter(a=>a.p).concat({c:[0,0]}).sort((a,b)=>a.c[1]-b.c[1]);
 for(const{p,c:[i,j]}of L){const X=ox+i*DX*k,Y=oy+j*DY*k,s=ISL.w*k;if(X+s/2<0||X-s/2>w||Y+s/2<0||Y-s/2>h)continue;
  q.save();q.translate(X-cx*k,Y-(ISL.y+ISL.w*.497)*k);q.scale(k,k);q.drawImage(ISL.im,ISL.x,ISL.y,ISL.w,ISL.w);const t=th*(1+.22*(1-z)),tb=cy+th*.17;q.fillStyle='rgba(20,10,35,.35)';q.beginPath();q.ellipse(cx,tb-t*.1,t*.44,t*.2,0,0,7);q.fill();
  towerAnim(q,p?skinOf(p.sk)?p.sk:0:mySkin(),cx,tb,t,animT);q.restore();
  const o=Math.min(1,Math.max(0,(u-VS_C)*2.5))*Math.max(0,1-z*5);if(!o)continue;const r=rank(p?p.rr:prog.rr),T=(t,y,f,c)=>{q.font=f;q.strokeText(t,X,y,w/3-6);q.fillStyle=c;q.fillText(t,X,y,w/3-6)};
  q.globalAlpha=o;q.textAlign='center';q.lineJoin='round';q.lineWidth=4;q.strokeStyle='rgba(12,8,20,.92)';T(p?p.n+(p.bot?' (bot)':''): $T(27),Y+s*.4,'800 15px Aleg,sans-serif',p?'#fff6e0':'#ffe08a');T(r.n,Y+s*.4+16,'700 13px Aleg,sans-serif',r.c);q.globalAlpha=1}}
function vsTick(){const e=$('vs');if(e.hidden)return;{const n=Math.ceil(-PREP-S.time);if(n!==vsTick.n){vsTick.n=n;if(!demo&&n>0&&n<4)snd('rebours')}}if(demo||S.time>=-PREP){e.hidden=true;e.innerHTML='';vsMer=null;if(!demo)snd('depart');if(!demo)S.co?banner( $T(488), $T(502),3):go();return}
 const k=(-PREP-S.time)/(S.co?co.v:1);if(e.classList.contains('arc')){e.classList.toggle('vue',VS-k>VS_C);vsIles(VS-k)}e.classList.toggle('out',k<.45);e.querySelector('.vp>i').style.transform=`scaleX(${1-k/VS})`;vsDraw()}
// ---- essai des skins premium ----
let prv=15;
function preview(i){prv=i;mode='prev';const s=PREMIUM[i-15],ok=mayUse(i);
 modal( `<h2>${s.n}</h2><div class="pv"><canvas width="560" height="620" data-i="${i}"></canvas></div><p class="ct">${ok? $T(504):s.g? $T(505,[bk('gem',22),s.g,eur(s.g),gSolde()]):s.sz? $T(1733,[s.sz]): $T(506,[s.niv])}</p><p id="gmsg" class="err ct"></p><button class="big" data-a="try">${$T(503)}</button><div class="two"><button data-a="equip">${ok?(opts.skin===i? $T(507): $T(508)):s.g? $T(509):s.sz? $T(1734): $T(510)}</button><button data-a="skins">${$T(12)}</button></div>`)}
function skinAnim(){document.querySelectorAll('#mbox canvas').forEach(c=>{const au=c.dataset.au,i=au?mySkin():+(c.dataset.i||c.parentNode.dataset.s);if(!au&&!(i>=15))return;const q=c.getContext('2d'),b=c.width>300;if(c.width<=300&&c.getBoundingClientRect().bottom<0||c.width<=300&&c.getBoundingClientRect().top>innerHeight)return;q.clearRect(0,0,c.width,c.height);if(au){const h=c.height*.7,y=c.height-26;aura(q,+au,c.width/2,y,h,animT,0);towerAnim(q,i,c.width/2,y,h,animT);aura(q,+au,c.width/2,y,h,animT,1);return}towerAnim(q,i,c.width/2,c.height-(b?30:6),c.height*(b?.76:.82),animT)})}
function tryGame(i){const s=newGame(0);s.kind='try';s.skin=i;s.gold=50000;addUpg(s,'Mana Shield');addUpg(s,'Spiked Barricades');closeM();start(s);banner( $T(511), $T(1704),3)}
function multiActs(a,e){
 if(a==='create')enter(Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join(''),1);
 if(a==='sim')NET.simOpen({...moi(),n:prog.name,rr:prog.rr,sk:mySkin()}).then(()=>salon());if(a==='simn'){NET.sim.n={1:3,3:7,7:1}[NET.sim.n];salon(1)}if(a==='simend'){closeM();S.over=1;S.clear=0;finish()}
 if(a==='join'){const c=$('code').value.toUpperCase().replace(/[^A-Z]/g,'');c.length===4?enter(c,0):$('merr').textContent= $T(512)}
 if(a==='unq'){snd('quitter-file');NET.qLeave();NET.leave();closeM()}if(a==='requeue'){rkLeave().then(()=>{closeM();menu();ranked()})}if(a==='rksim'){NET.qLeave();NET.simOpen({...moi(),n:prog.name,rr:prog.rr,sk:mySkin()},1).then(()=>{if(mode==='file'){pub('salon');NET.sim.t0=0;NET.launch(1)}})}
 if(a==='rdiff'){opts.d=opts.d?0:1;store.set('opts',opts);salon(1)}if(a==='launch')NET.launch(opts.d);
 if(a==='leave'){rkLeave();closeM();menu()}if(a==='salon'){if(NET.sim)NET.sim.on=0;closeM();menu();pub('salon');salon()}
 if(a==='rank'){if(NET.race)rkLeave();closeM();menu();ladder('rank')}if(a==='lsolo'){closeM();menu();ladder('solo')}if(a==='skins'){sTab='tours';boutq('sty','')}if(a==='try')tryGame(prv);if(a==='equip'){if(mayUse(prv)){opts.skin=prv;store.set('opts',opts);preview(prv)}else achTour(prv-15)}
}
// ---- mode META ----
META.fmt=fmt;META.test=()=>!!window.TS_TEST&&!venteOk();META.init(store);META.snd=snd;META.onSave=()=>{if(META.data().g)NET.saveMeta(metaRow())};
// Le serveur reçoit toujours le vrai arbre et le vrai record (m.tst), jamais ceux de la phase de test
const metaRow=()=>{const m=META.data(),q=m.tst||m;return{...moi(),n:prog.name,bw:q.bw,t:q.t,g:m.g,e:m.e,k:q.k.join(','),l:Object.entries(q.lv).map(q=>q.join(':')).join(',')}};
// À l'ouverture : l'arbre le plus avancé gagne, en ligne ou sur l'appareil
function metaNet(v){const m=META.data();if(v&&(Number(v.g)||0)>m.g){META.take(v);if(META.on)META.open()}else if(m.g){const r=metaRow();if(!v||['g','k','l','bw','t','n'].some(c=>(v[c]??'')!==r[c]))NET.saveMeta(r)}}
function openMeta(vol){if(!metaOk())return;$('menu').hidden=true;enLine();META.open(vol===1)}
function closeMeta(){META.close();$('menu').hidden=false}
// Énergie : chaque nouvelle partie META, classée ou solo en coûte EN_C, reprendre est gratuit. Si l'heure du téléphone recule, le compte repart de maintenant.
const EN_MAX=100,EN_C=5,EN_L=4*60e3,enT=()=>vip()?EN_L/2:EN_L;let enM=null;
function energie(use,plus=0){ // plus : énergie achetée, elle peut dépasser 100

 const now=Date.now(),e=store.get('en',enM)||{n:EN_MAX,t:now,m:EN_MAX};if(e.m!==EN_MAX){e.n=Number(e.n)*EN_MAX/(e.m||5);e.m=EN_MAX} // réserve de 5 avant la 1.30
 e.n=Math.max(0,Math.min(99999,Math.floor(Number(e.n)||0)));e.t=Math.min(Number(e.t)||now,now);
 const EN_T=enT(),k=Math.floor((now-e.t)/EN_T);if(k>0){e.n=Math.max(e.n,Math.min(EN_MAX,e.n+k));e.t+=k*EN_T}if(e.n>=EN_MAX)e.t=now;
 if(use>0)e.n=Math.max(0,e.n-EN_C);if(use<0){e.n=Math.max(e.n,EN_MAX);e.t=now}e.n+=plus;
 enM=e;if(use||plus||k>0)store.set('en',e);const s=e.n<EN_MAX?Math.ceil((e.t+EN_T-now)/1000):0;return{n:e.n,s,ok:e.n>=EN_C,p:s+Math.max(0,EN_C-e.n-1)*EN_T/1000}} // s : prochaine énergie ; p : de quoi rejouer
const enPic=()=>pic('Magic Bolt'),enDuree=s=>{const m=Math.ceil(s/60);return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0'):'')};
// Le coût en énergie écrit sur chaque bouton qui lance une partie (rouge s'il en manque) 
// Mode META et guildes : réservés au VIP. Sans lui tout est gardé, mais rien ne s'ouvre.
function metaOk(){return!!vip()}
META.lim=()=>1e9;META.onLim=()=>metaVip();const metaK=()=>META.data().k;
function cout(){const ok=energie().ok,run=!!store.get('mrun',null),p=mo.gr? `<span class="cout gr">${$T(513)}</span>`:`<span class="cout${ok?'':' non'}">${enPic()}−${EN_C}</span>`,v='<span class="cout"><i class="vipt">VIP</i></span>';
 for(const [i,h] of[['bCasual',p],['bPlay',p],['bRap',p],['bCoop',p],['bMeta',metaOk()?run?'':p:v],['mGo',metaOk()?run?'':p:v],['bGuild',metaOk()?'':v]]){const b=$(i),c=b.querySelector('.cout');if(b._k===h&&(!h||c))continue;c?.remove();b._k=h;if(h)b.insertAdjacentHTML('beforeend',h)}}
function metaVip(gu){snd('refus');mode='mvip';modal( `<h2>${gu? $T(515): $T(13)}</h2><div class="ouv sm">${bk('vip',110)}</div><p class="ct"><b class="gold2">${gu? $T(516): $T(517)}</b></p><p class="ct">${gu? $T(518): $T(519,[MN])}</p>${(gu?gPlus():META.data().k.length||META.data().g)?`<p class="ct"><b class="pos">${gu? $T(520): $T(521)}</b></p>`:''}<button class="big" data-a="devvip">${$T(514)}</button><button class="big alt" data-a="close">${$T(12)}</button>`)}
const gPlus=()=>!!mo.gu?.g;
function enLine(){
 cout();
 const pt=(i,v)=>$(i).classList.toggle('pt',!!v);if(demo){pt('bShop',libre());pt('bPass',passDu().length+misDu());pt('bGuild',guDot());const n=nDu(),b=$('bTout');b.hidden=!n;if(n)b.innerHTML= `${$T(522,[bk('cadeau',26)])}<em>${n}</em>`}
 const e=energie(),set=(i,h)=>{const x=$(i);if(x&&x._h!==h)x.innerHTML=x._h=h};
 set('hEn',`${enPic()}<b${e.ok?'':' class="non"'}>${nb(e.n)}</b>`);$('hEn').setAttribute('aria-label', $T(523,[e.n,EN_MAX]));set('bGem',`${bk('gem',22)}<b>${nb(prog.gem)}</b>`);$('bGem').setAttribute('aria-label', $T(524,[nb(prog.gem)]));if(demo&&!$('menu').hidden){cptB();avDraw()}
 for(const i of['mEn'])set(i,`${enPic()}<b>${e.n} / ${EN_MAX}</b><i class="pg"><i style="width:${Math.min(1,e.n/EN_MAX)*100}%"></i></i><small>${e.s? `${$T(525)} `+clock(e.s): $T(526)}</small><em>+</em>`);
 set('enT',e.ok?`${e.s? $T(527,[clock(e.s),enDuree(e.s+(EN_MAX-e.n-1)*enT()/1000)]): $T(528)}`: $T(529,[EN_C,clock(e.p)]));
 if(mode==='end')set('enR', `${$T(431)}<small>${mo.gr? $T(530):e.ok? $T(531,[EN_C,e.n]): `${$T(532)} `+clock(e.p)}</small>`)}
function enInfo(){mode='energie';const e=energie(),n=e.ok;modal( `<h2>${n? $T(25): $T(536)}</h2><img class="cri" src="img/cristal.webp" alt="" width="452" height="300"><p class="enn"><b class="${n?'':'non'}">${e.n}</b> / ${EN_MAX}</p><i class="pg jg"><i style="width:${Math.min(1,e.n/EN_MAX)*100}%"></i></i><p class="ct"><span id="enT"></span></p><div class="two gr">${RECH.map(k=> `<button class="big" data-g="r${k}">+${k} ${enPic()}<small>${$T(537,[k,eur(k)])}</small></button>`).join('')}</div><div class="gsol">${gPic()}<b>${test()?'∞':`${nb(prog.gem)} gemme${prog.gem>1?'s':''}`}</b><button data-g="shop">${$T(534)}</button></div>${pubCarte('en')}<p id="gmsg" class="err"></p><p class="ct"><small>${$T(535,[EN_C,enT()/60e3,EN_MAX])}</small></p>${NET.dev? `<button class="big alt" data-a="enfull">${$T(538)}<small>${$T(539)}</small></button>`:''}<button class="big alt" data-a="close">${n? $T(257): $T(540)}</button>`,'enw');enLine()}
// ---- boutique : VIP, coffres, gemmes, style, gratuit ----
// mo : tout ce que le joueur possède ou a déjà réclamé
const GU0=()=>({v:1,ge:0,g:'',nom:'',emb:0,pt:0,d:{},w:0,bd:0,cl:0,k:0,na:0}),MO0=()=>({au:[],uau:-1,bd:0,gu:GU0(),to:[],c:[0],ti:[0],ca:[],ef:[],cu:[],uc:0,ut:0,uca:-1,uef:-1,ucu:-1,vip:0,np:0,gr:0,cb:0,co:0,pit:0,sp:0,bf:[],bm:[],day:{},pass:{}}),mo=prog.mo=Object.assign(MO0(),prog.mo);{const q=mo.gu;if(!q.v){q.v=1;q.ge=0;q.rb=Object.values(q.d||{}).reduce((a,x)=>a+x,0)}}
const sauve=()=>store.set('prog',prog);
setTimeout(()=>{if(mo.gu.rb){const n=mo.gu.rb;delete mo.gu.rb;sauve();META.add(n)}},0); // 1.41 : les éclats META déjà donnés à la guilde sont rendus
// Phase de test : tout est débloqué à chaque lancement (VIP, pass premium, tours, objets, builds). Sans rien changer en partie
function toutTest(){if(!test())return;const n=(a,b)=>Array.from({length:b-a},(_,i)=>a+i),s=clSais(),q=passe0(),A={au:n(0,AURAS.length),to:n(0,PREMIUM.length).filter(i=>!PREMIUM[i].sz||PREMIUM[i].sz<=s),c:n(0,COUL.length),ti:[...n(1,TITRES.length),100+saison().n,...n(200,200+TIT_G.length),...n(300,300+SAIS.length)],ca:n(0,CADRES.length),ef:n(0,EFFETS.length),cu:n(0,CURS.length),bf:n(B_FL,B_NF),bm:n(B_ML,B_NM)};
 gratis(()=>{for(const k in A)for(const i of A[k])if(!mo[k].includes(i))mo[k].push(i);mo.vip=Math.max(mo.vip,Date.now()+VIP_J*864e5);mo.sp=1;mo.bd=Math.max(mo.bd,BD_ACH)});if(!q.pr){q.pr=1;mo.tst.pr=q.s}sauve()}
const vip=()=>{let v=mo.vip;try{v=Math.max(v,Number(window.TSStore?.vip?.())||0)}catch{}return v>Date.now()?v:0},sansPub=()=>!!vip()||!!mo.sp||owned().includes('sans_pub');
const coulOk=i=>i===COUL_VIP?!!vip():mo.c.includes(i);
const moi=()=>({c:coulOk(mo.uc)?mo.uc:0,ti:mo.ut,ca:mo.uca+1,vp:vip()?1:0});
const nomC=p=>{const k=COUL[p.c]?.[1];return p.bot?`${esc(p.n)} <i class="vipt bot">BOT</i>`:k?`<span style="color:${k}">${esc(p.n)}</span>`:esc(p.n)},nomJ=p=>`${p.vp?'<i class="vipt">VIP</i>':''}${nomC(p)}${titreN(p.ti)?`<small class="tt">${titreN(p.ti)}</small>`:''}`;
const lrC=p=>(p.me?' me':'')+(CADRES[p.ca-1]?` cad c${p.ca-1}`:'');
// Compteurs du jour ; une date qui recule ne les remet pas à zéro
function jour(){const d=new Date(),k=d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();if(!(mo.day.k>=k&&mo.day.m)){mo.day={k,cb:0,en:0,gem:0,vip:0,m:{k:0,w:0,g:0,a:0,m:0},r:[0,0,0]};sauve()}return mo.day}
const demain=()=>{const d=new Date();return enDuree((new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d)/1000)};
const libre=()=>{const d=jour(),v=vip();return v&&(!d.vip||Object.keys(PUBS).some(k=>d[k]<PUBS[k][0]))||mo.cb||mo.co};
// Icônes de la boutique (boutik.webp, 6 x 6)
const BK={vip:0,cb:1,co:2,gem:3,g3:4,g5:5,sac:6,caisse:7,tresor:8,ticket:9,nopub:10,cadeau:11,tv:12,coeur:13,c:14,cos:14,vite:15,ti:30},PACK=[3,4,5,6,7,8];
const bk=(k,s=34)=>{const n=BK[k]??k;return`<i class="bk" style="--s:${s}px;background-position:${n%6*20}% ${Math.floor(n/6)*20}%"></i>`};
const vt=(i,w=40)=>`<canvas class="gt" width="${w*2}" height="${Math.round(w*2.3)}" style="width:${w}px;height:${Math.round(w*1.15)}px" data-i="${i}"></canvas>`;
const gIc=([k,v],s=34)=>k==='to'?v===undefined?bk('co',s):vt(15+v,s):k==='en'?`<i class="bk en" style="--s:${s}px">${enPic()}</i>`:bk(k==='ca'?16+v:k==='ef'?21+v:k==='cu'?26+v:k==='gem'&&v>9?'g3':k,s);
const gTx=([k,v])=>({en: $T(541,[v]),gem: $T(187,[nb(v||0)]),cb: $T(542),co: $T(543),c:v? $T(544,[COUL[v]?.[0]]): $T(545),ti:v? `${$T(591)} `+gui(titreN(v)): $T(546),to:PREMIUM[v]?.n|| $T(547),vip: $T(548,[v,v>1?'s':'']),cos: $T(549),ca:CADRES[v],ef:EFFETS[v],cu:CURS[v]?.[0]})[k];
// ======== banque : avec le serveur des gemmes (window.TS_BANQUE), c'est lui qui tient les comptes. Le téléphone garde une copie. ========
// Dépenser et ouvrir un coffre attendent sa réponse (bqDir). Les gains sont montrés tout de suite puis envoyés (bqF) ; il peut les refuser.
// Sans serveur (artefact, hors application), tout se passe ici comme avant.
// Phase de test (TS_TEST) : tout est gratuit dans la boutique. mo.tst note ce qui a été pris ainsi, pour le retirer à l'ouverture des ventes
const test=()=>!!window.TS_TEST&&!venteOk(),gOk=n=>test()||prog.gem>=n,gPaie=n=>{if(!test())prog.gem-=n},gSolde=()=>test()?'∞':nb(prog.gem);
let grOn=0;function gratis(f){ // fait f et note les objets reçus
 if(!test()||grOn)return f();grOn=1;const t=mo.tst||(mo.tst={vip:mo.vip,sp:mo.sp,bd:mo.bd,pr:0,l:[]}),a={};for(const k of BQL)a[k]=mo[k].slice();const r=f();grOn=0;for(const k of BQL)for(const v of mo[k])if(!a[k].includes(v))t.l.push([k,v]);sauve();return r}
// Fin de la phase : reprend les objets, le pass prêté et ses cadeaux, l'énergie gratuite (t.en) ; annule la partie META en pause, commencée avec l'arbre gratuit
function finTest(){const t=mo.tst;if(!t||test())return;for(const[k,v]of t.l)mo[k]=mo[k].filter(x=>x!==v);mo.vip=t.vip;mo.sp=t.sp;mo.bd=t.bd;if(t.pr===mo.pass.s){for(const n of mo.pass.p){const[k,v]=passGain(n,1,t.pr);if(BQL.includes(k))mo[k]=mo[k].filter(x=>x!==v)}mo.pass.pr=0;mo.pass.p=[]}store.set('mrun',null);{const x=Math.min(t.en||0,energie().n-EN_MAX);if(x>0)energie(0,-x)}delete mo.tst;if(!mo.ti.includes(mo.ut))mo.ut=0;if(!mo.c.includes(mo.uc))mo.uc=0;if(!mo.au.includes(mo.uau))mo.uau=-1;for(const k of['ca','ef','cu'])if(!mo[k].includes(mo['u'+k]))mo['u'+k]=-1;if(!mayUse(opts.skin)){opts.skin=0;store.set('opts',opts)}sauve()}
const bq={on:!!(window.TS_BANQUE&&window.TSCompte)&&!window.TS_TEST,p:Promise.resolve(),vol:0,t:0,ok:0,rep:0},BQL=['au','to','c','ti','ca','ef','cu','bf','bm'],BQN=['cb','co','pit','bd','sp','es','pd'];
function bqApp(B){ // recopie les comptes du serveur
 prog.gem=B.gem;mo.vip=B.vip;for(const k of BQL)mo[k]=B[k]||[];for(const k of BQN)mo[k]=B[k];
 const q=mo.pass,p=B.pass;if(p.s&&p.s>=(q.s||0)){const xp=p.s===q.s?Math.max(q.xp||0,p.xp):p.xp;mo.pass={s:p.s,xp,pr:p.pr,f:p.f,p:p.p,b:p.b}}else if(q.s>p.s){q.pr=0;q.f=[];q.p=[];q.b=0}
 const d=jour();if(B.day.k===d.k)for(const k of['cb','en','gem','vip'])d[k]=B.day[k]||0;else for(const k of['cb','en','gem','vip'])d[k]=0;
 const e=mo.enV===undefined?0:B.en-mo.enV;mo.enV=B.en;if(e>0)energie(0,e);if(!mo.ti.includes(mo.ut))mo.ut=0;if(!mayUse(opts.skin)){opts.skin=0;store.set('opts',opts)}sauve()}
async function bqEnv(ops){
 const j=await TSCompte.jeton(),id=TSCompte.id(),f=(mo.bqf||[]).slice(0,60),c=new AbortController(),h=setTimeout(()=>c.abort(),12000),x={j,f,ops};bq.vol=f.length;
 if(mo.bq!==id){x.i={gem:prog.gem,mo:{vip:mo.vip,pass:mo.pass,day:mo.day}};for(const k of[...BQL,...BQN])x.i.mo[k]=mo[k]}
 try{const r=await fetch(TS_BANQUE,{method:'POST',body:JSON.stringify(x),signal:c.signal});if(!r.ok)throw Error('banque '+r.status);const d=await r.json();if(store.gel)throw Error('gel');
  mo.bqf=(mo.bqf||[]).slice(f.length);mo.bq=id;if(mo.bqf.length)sauve();else bqApp(d.B);bq.ok=1;return d.r}finally{clearTimeout(h);bq.vol=0}}
const bqTour=f=>bq.p=bq.p.catch(()=>{}).then(f);
// Envoie les gains en attente et relit les comptes. Sans connexion, réessaie plus tard
function bqSync(){if(!bq.on||store.gel||cpt.choix)return;clearTimeout(bq.t);bq.t=0;
 bqTour(async()=>{do await bqEnv([]);while(mo.bqf.length)}).then(()=>{if(demo)enLine();if(mode==='boutique')boutq(bTab)},()=>{bq.ok=0;if(!bq.t)bq.t=setTimeout(bqSync,60000)})}
function bqF(o){if(!bq.on)return;const l=mo.bqf=mo.bqf||[],d=l[l.length-1];if(o.o==='pass'&&d?.o==='pass'&&d.s===o.s&&l.length>bq.vol&&d.l.length<200){d.l.push(...o.l);d.xp=Math.max(d.xp,o.xp)}else l.push(o);sauve();clearTimeout(bq.t);bq.t=setTimeout(bqSync,1200)}
// Une dépense ou un coffre : renvoie le gain, ou null si rien n'a été fait
let bqE=null;function bqVoile(v){if(v&&!bqE){bqE=document.createElement('div');bqE.id='bqv';bqE.setAttribute('role','status');bqE.innerHTML= `<span>${$T(550,[gPic()])}</span>`;document.body.append(bqE)}else if(!v&&bqE){bqE.remove();bqE=null}}
function avis(t){document.getElementById('bqm')?.remove();const e=document.createElement('div');e.id='bqm';e.setAttribute('role','alert');e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),4200)}
const BQ_NON={gem: $T(551),deja: $T(552),vide: $T(553)};
async function bqDir(o){if(bqE)return null;bqVoile(1);try{const r=await bqTour(async()=>{while(mo.bqf?.length)await bqEnv([]);return(await bqEnv([o]))[0]});if(r.e){snd('refus');avis(BQ_NON[r.e]|| $T(554));if(mode==='boutique')boutq(bTab);return null}return r.g}
 catch{snd('refus');avis( $T(555));clearTimeout(bq.t);bq.t=setTimeout(bqSync,4000);return null}finally{bqVoile(0)}}
const bqFait=f=>{bq.rep=1;try{return f()}finally{bq.rep=0}}; // pendant f, donner() ne compte rien : le serveur l'a déjà fait
addEventListener('online',()=>bqSync());
window.tsBqEff=async()=>{if(!bq.on)return;const r=await fetch(TS_BANQUE,{method:'POST',body:JSON.stringify({j:await TSCompte.jeton(),effacer:true})});if(!r.ok&&r.status!==410)throw Error('banque')};
// Donne un gain et renvoie ce qui a été reçu ; un objet déjà possédé devient des gemmes
function donner([k,v]){
 if(bq.rep)return[k,v];
 if(mo.tst&&!grOn&&test()){ // gagné pour de vrai pendant le test : gardé après
  const j=mo.tst.l.findIndex(q=>q[0]===k&&q[1]===v);if(j>=0){mo.tst.l.splice(j,1);sauve();return[k,v]}if(k==='vip')mo.tst.vip=Math.max(Date.now(),mo.tst.vip||0)+v*864e5}
 const pris=(l,i)=>{l.push(i);return[k,i]},hasard=a=>a[Math.floor(Math.random()*a.length)],LC=[...COUL.keys()].filter(i=>i&&i!==COUL_VIP&&i!==COUL_PASS),LT=[...TITRES.keys()].filter(i=>i),LP=[...Array(PREM_G).keys()],dbl=['gem',k==='to'?200:60];let g=[k,v];
 if(k==='cos'){const a=LC.filter(i=>!mo.c.includes(i)).map(i=>['c',i]).concat(LT.filter(i=>!mo.ti.includes(i)).map(i=>['ti',i]));return donner(a.length?hasard(a):dbl)}
 if('c ti to'.split(' ').includes(k)&&v===undefined){const a=(k==='c'?LC:k==='ti'?LT:LP).filter(i=>!mo[k].includes(i));return donner(a.length?[k,hasard(a)]:dbl)}
 if('c ti to ca ef cu'.split(' ').includes(k))g=mo[k].includes(v)||k==='to'&&mayUse(15+v)?donner(dbl):pris(mo[k],v);
 else if(k==='en'){energie(0,v);if(bq.on&&mo.enV!==undefined)mo.enV+=v}else if(k==='gem')prog.gem+=v;else if(k==='vip')mo.vip=Math.max(Date.now(),mo.vip)+v*864e5;else mo[k]+=v;
 sauve();return g}
let bTab='vip',sTab='tours',pTab='rec',bRet=0,bAsk='',pers=0;
const BT=[['vip','VIP','vip'],['cof', $T(556),'cb'],['gem', $T(557),'gem'],['sty', $T(9),'c'],['gratuit', $T(80),'cadeau']];
const etat=()=>boutique()?'':test()? `<p class="ct">${$T(1809)}</p>`:NET.dev? `<p class="ct"><b class="gold2">${$T(558)}</b></p>`: `<p class="ct"><b class="gold2">${$T(559)}</b></p>`;
// Équivalent en euros d'un prix en gemmes, au tarif du plus petit pack (sans remise de quantité), d'après le prix de Google Play s'il est connu
function eur(n){const t=prixR('gem80')||GEMS[0][2],m=/\d+(?:[.,]\d+)?/.exec(t);if(!m)return'';const v=(Number(m[0].replace(',','.'))/GEMS[0][1]*n).toFixed(2).replace('.',/,/.test(m[0])?',':'.');return'≈\u00a0'+t.replace(m[0],v).replace(' ','\u00a0')}
const g100=n=>`<span class="pri">${bk('gem',20)}${nb(n)}<small class="eu">${eur(n)}</small></span>`;
const cgvB=()=> `<p class="ct">${$T(560)}</p><button class="lien" data-b="cgv">${$T(561)}</button>`;
// Conditions de vente : texte à faire relire avant d'ouvrir les ventes
function cgv(){const de=mode;mode='help';const V=VENDEUR,L=(t,x)=>`<h3>${t}</h3><p>${x}</p>`;
 modal( `<h2>${$T(252)}</h2>${venteOk()?L( $T(562), $T(563,[esc(V.nom),esc(V.adresse),esc(V.mail),esc(V.siret)])): `<p>${$T(564)}</p>`}\n ${L( $T(565), $T(566))}\n ${L( $T(567), $T(568))}\n ${L( $T(557), $T(569))}\n ${L( $T(570), $T(571,[esc(prixR('vip_mois')||VIP_PRIX)]))}\n ${L( $T(572), $T(573))}\n ${L( $T(574), $T(575))}\n ${L( $T(576), $T(577,[venteOk()?`à ${esc(V.mail)}`: $T(578),venteOk()? $T(579,[esc(V.mediateur)]):'']))}\n ${L( $T(580), $T(581))}\n <button class="big" data-${de==='boutique'?'b="tvip"':'a="close"'}>${de==='boutique'? $T(582): $T(257)}</button>`)}
const btn=(a,t,s,c='',off)=>`<button class="bt ${c}" data-b="${a}"${off?' disabled':''}><b>${t}</b>${s?`<small>${s}</small>`:''}</button>`;
const achat=(a,n)=>btn(a,bAsk===a? $T(233):g100(n),bAsk===a?g100(n):'',bAsk===a?'ask':'');
// Grande fenêtre de la boutique et du pass : image, onglets, contenu qui défile
function ecran(img,titre,tete,onglets,corps,msg,cle){
 const o=$('mbox').querySelector('.co'),y=o&&o.dataset.k===cle?o.scrollTop:0;
 modal(`<div class="ech ${img}"><h2>${titre}</h2><button class="fx" ${bRet?'data-g="back" aria-label="Retour"':'data-a="close" aria-label="Fermer"'}>×</button></div>${tete}${onglets}<div class="co" data-k="${cle}"><p id="gmsg" class="ct" role="status">${msg||''}</p>${corps}</div>`,'plein');
 $('mbox').querySelector('.co').scrollTop=msg?0:y;skinAnim()}
const ong=(l,t,p)=>`<div class="ong n${l.length}">${l.map(([k,n,i])=>`<button data-b="t${k}" class="${k===t?'a':''}${p(k)?' pt':''}">${bk(i,30)}<b>${n}</b></button>`).join('')}</div>`;
const objet=(k,i,n,ic,u)=>{const ok=i<0||mo[k].includes(i);return`<button class="car ce${u===i?' sel':''}${ok?'':' lock'}" data-b="${ok?`u${k}${i}`:'pass'}">${ic}<b>${n}</b><small>${u===i?$M( $T(1802)):ok? $T(583):$M( $T(1801))}</small></button>`};
const premTours=(tS=0)=>`<div class="g3">${PREMIUM.map((s,i)=>{const u=mayUse(15+i),q=opts.skin===15+i;if(s.sz&&!u&&s.sz!==clSais())return'';const t1=s.sz&&!tS;if(t1)tS=1;return(i===PREM_G? `</div><h3>${$T(584)}</h3><div class="g3">`:t1? `</div><h3>${$T(1735)} <small>${$T(1736)}</small></h3><div class="g3">`:'')+`<button class="car ce tr${i===0||s.niv||s.sz?' roy':''}" data-s="${15+i}">${vt(15+i,78)}<b>${s.n}</b>${u?`<span class="bt ${q?'vert':''}">${q? $T(507): $T(585)}</span>`:s.g?`<span class="bt">${g100(s.g)}</span>`:s.sz? `<small>${$T(1737,[s.sz])}</small>`: `<small>${$T(586,[s.niv])}</small>`}</button>`}).join('')}</div>`;
const stCarte=()=> `<div class="car"><small>${$T(587)}</small><div class="lr${lrC({...moi(),me:1})}">${badge(prog.rr)}<span>${nomJ({...moi(),n:prog.name})}</span><em>${prog.rr} RR</em></div></div>`,stCoul=()=> `<h3>${$T(588)} <small>${$T(537,[PRIX_C,eur(PRIX_C)])}</small></h3><div class="g4">${COUL.map(([n,c],i)=>{const o=coulOk(i),q=moi().c===i,a='ac'+i;return`<button class="car ce${q?' sel':''}${bAsk===a?' ask':''}" data-b="${o?'uc'+i:i===COUL_VIP?'tvip':i===COUL_PASS?'pass':a}">${i===COUL_VIP?'<i class="vipt">VIP</i>':''}<i class="sw" style="background:${c||'#f8eedd'}"></i><b style="color:${c}">${n}</b><small>${q?$M( $T(589)):o? $T(583):i===COUL_VIP? $T(590):i===COUL_PASS?$M( $T(1801)):bAsk===a? $T(310):PRIX_C}</small></button>`}).join('')}</div>`,stTitre=()=> `<h3>${$T(591)} <small>${$T(537,[PRIX_T,eur(PRIX_T)])}</small></h3><div class="g2 tts">${[...new Set([...TITRES.keys(),...mo.ti])].map(i=>{const o=mo.ti.includes(i),q=mo.ut===i,a='at'+i;return`<button class="car${q?' sel':''}${bAsk===a?' ask':''}" data-b="${o?'ut'+i:a}"><b>${titreN(i)|| $T(592)}</b><small>${q?$M( $T(1802)):o? $T(583):bAsk===a? $T(593):PRIX_T}</small></button>`}).join('')}</div>`,stCadre=()=> `<h3>${$T(594)}</h3><div class="g3">${CADRES.map((n,i)=>objet('ca',i,n,bk(16+i,62),mo.uca)).join('')}${objet('ca',-1, $T(592),'<i class="bk" style="--s:62px;background:none"></i>',mo.uca)}</div>`,stCombat=()=> `<h3>${$T(595)}</h3><div class="g3">${EFFETS.map((n,i)=>objet('ef',i,n,bk(21+i,58),mo.uef)).join('')}${objet('ef',-1, $T(592),'<i class="bk" style="--s:58px;background:none"></i>',mo.uef)}</div><h3>${$T(596)}</h3><div class="g3">${CURS.map((n,i)=>objet('cu',i,n[2],bk(26+i,58),mo.ucu)).join('')}${objet('cu',-1, $T(592),'<i class="bk" style="--s:58px;background:none"></i>',mo.ucu)}</div><p class="ct">${$T(597)}</p>`;
// ---- personnalisation : aperçu de ce qui est équipé, puis un onglet par sorte d'objet ----
const PT=[['tours', $T(2),'to'],['auras', $T(598),'Energy Pulse'],['coul', $T(588),'c'],['titre', $T(591),'ti'],['cadre', $T(599),20],['combat', $T(600),23]];
const tourDefi=()=>{const b=prog.best;return `<h3>${$T(601)} <small>${SKINS.filter((s,i)=>mayUse(i)).length} / ${SKINS.length}</small></h3><p class="ct">${$T(602,[clock(b[0]),clock(b[1]),prog.sk.reduce((a,i)=>a+SKINS[i].pt,0)])}</p><div class="g3">${SKINS.map((s,i)=>{const o=mayUse(i),q=opts.skin===i;return`<button class="car ce${q?' sel':''}${o?'':' ferme'}" data-s="${i}">${vt(i,78)}<b>${s.n}</b>${o?`<span class="bt ${q?'vert':''}">${q? $T(507): $T(585)}</span>`:`<small>${s.c}</small>`}</button>`}).join('')}</div>`};
function perso(msg){
 if(!PT.some(q=>q[0]===sTab))sTab=sTab==='pseudo'?'coul':'tours';bTab='sty';mode='boutique';
 const H={tours:()=>tourDefi()+ `<h3>${$T(603)}</h3>`+premTours()+ `<p class="ct">${$T(604)}</p>`,auras:()=>auTab()+saisCarte(),coul:stCoul,titre:stTitre,cadre:stCadre,combat:stCombat};
 const ap=(t,k,l,q)=>`<span>${q>=0?bk(k+q,30):''}<small>${t}<br><b>${q>=0?l[q]:$M( $T(146))}</b></small></span>`;
 ecran('pe', $T(605), `<div class="per"><canvas class="gt" width="220" height="230" data-au="${auOk(mo.uau)?mo.uau:-1}"></canvas><div><div class="lr${lrC({...moi(),me:1})}"><span>${nomJ({...moi(),n:prog.name})}</span></div><div class="pap">${ap( $T(607),21,EFFETS,mo.uef)}${ap( $T(608),26,CURS.map(c=>c[2]),mo.ucu)}</div><small class="pge">${$T(606,[bk('gem',22),gSolde()])}</small><button class="lien" data-b="Cnch">${$T(159)}</button></div></div>`,
  `<div class="ong n6">${PT.map(([k,n,i])=>`<button data-b="s${k}" class="${k===sTab?'a':''}">${i==='to'?pic('Tower Armor'):k==='auras'?pic(i):bk(i,30)}<b>${n}</b></button>`).join('')}</div>`,H[sTab](),msg,'pe'+sTab);
 document.querySelectorAll('#mbox .co canvas[data-i]').forEach(c=>{const i=+c.dataset.i;if(i<15)drawTower(c.getContext('2d'),i,c.width/2,c.height-6,c.height*.86)})
}
function boutq(t,msg){
 if(t!=='sty')pers=0;if(pers){perso(msg);return}
 if(!['tours','pseudo','auras','combat'].includes(sTab))sTab=sTab==='tours'?sTab:'pseudo';
 if(t!==bTab)bAsk='';bTab=t;mode='boutique';const ok=boutique()||NET.dev||test(),d=jour(),v=vip(),e=energie();
 const AV=[['meta', $T(13), $T(609,[MN])],['gu', $T(515), $T(610)],['vite', $T(611), $T(612)],['en', $T(613),''],['g3', $T(614,[VIP_GEM]),''],['ticket', $T(1705), $T(1706)],['gem', $T(1707), $T(615)],['nopub', $T(616), $T(617)],['', $T(618),'']];
 const H={
  vip:()=> `${etat()}${offres()}<div class="car roy"><div class="hd">${bk('vip',84)}<div><h3>VIP</h3><small>${v? $T(213,[new Date(v).toLocaleDateString(LG.loc)]): $T(621,[esc(prixR('vip_mois')||VIP_PRIX)])}</small></div></div>${AV.map(([i,a,b])=>`<div class="av">${i==='meta'?pic('Orb of Power'):i==='gu'?pic('Command Aura'):i?gIc([i],34):'<i class="vipt">VIP</i>'}<span><b>${a}</b>${b?`<small>${b}</small>`:''}</span></div>`).join('')}${btn('vip',v? $T(622):test()? $T(782): $T(623),v?'':test()?'gratuit': $T(624,[esc(prixR('vip_mois')||VIP_PRIX)]),'',!ok||v)}${boutique()||NET.dev? `<p class="ct"><a class="lien" href="${ABO_LIEN}">${$T(625)}</a></p>`:''}</div><div class="car li">${bk('nopub',46)}<span><b>${$T(619)}</b><small>${$T(620)}</small></span>${sansPub()? `<em class="recu">${$T(626)}</em>`:btn('sp',esc(prixR('sans_pub')||NOAD_PRIX), $T(627),'',!ok)}</div>${cgvB()}`,
  cof:()=> `<div class="g2"><div class="car ce">${bk('cb',104)}<h3>${$T(542)}</h3><small>${v? $T(1708): $T(1709)}</small>${btn('ocb', $T(632), $T(633,[mo.cb]),'',!mo.cb)}</div><div class="car ce roy">${bk('co',104)}<h3>${$T(543)}</h3><small>${$T(628,[PITIE-mo.pit])}</small>${mo.co?btn('oco', $T(632), $T(633,[mo.co])):btn('', $T(592), $T(634),'',1)}</div></div><div class="car li">${bk('cadeau',40)}<span><b>${$T(629)}</b><small>${$T(630)}</small></span>${btn('tsty', $T(9))}</div>${['co','cb'].map(k=> `<div class="car"><h3>${$T(635,[LG.bas(COFFRES[k].n)])}</h3><div class="ch">${COFFRES[k].l.map(g=>`<div>${gIc(g[1]==='to'?['to',2]:g.slice(1),28)}<span>${gTx(g[1]==='to'?['to']:g.slice(1))}</span><b>${g[0]} %</b></div>`).join('')}</div></div>`).join('')}<p class="ct">${$T(631,[PITIE])}</p>`,
  gem:()=>etat()+ `<div class="gpk">${GEMS.map(([id,n,p],i)=>`<button class="car ce${i===5?' roy':''}" data-g="${id}"${ok?'':' disabled'}>${bk(PACK[i],i?74:54)}<h3>${nb(n)}</h3><span class="bt">${esc(prixR(id)||p)}</span></button>`).join('')}</div><p class="ct">${$T(636)}</p>${cgvB()}`,
  sty:()=>saisCarte()+`<div class="ss">${[['tours', $T(637)],['pseudo', $T(157)],['auras', $T(638)],['combat', $T(600)]].map(([k,n])=>`<button data-b="s${k}" class="${k===sTab?'a':''}">${n}</button>`).join('')}</div>`+({
   tours:()=>premTours()+ `<button class="bt alt" data-b="defi"><b>${$T(601)}</b><small>${$T(639)}</small></button><p class="ct">${$T(640)}</p>`,
   pseudo:()=>stCarte()+stCoul()+stTitre()+stCadre(),
   auras:auTab,
   combat:stCombat})[sTab](),
  gratuit:()=>`${Object.keys(PUBS).map(pubCarte).join('')}${v? `<div class="car rc roy">${bk('vip',66)}<div><h3>${$T(409,[VIP_GEM])}</h3><small>${$T(641)}</small></div>${btn('gvip',d.vip? $T(643): $T(644),'','',d.vip)}</div><p class="ct">${$T(642)}</p>`: `<p class="ct">${$T(645,[demain()])}</p><div class="car rc roy">${bk('vip',60)}<div><h3>${$T(646)}</h3><small>${$T(647)}</small></div>${btn('tvip', $T(193))}</div>`}${NET.dev? `${suiviVue()}<h3>${$T(648)}</h3><div class="two"><button data-b="tpub">${$T(649,[mo.tp?$M( $T(145)):$M( $T(144))])}</button><button data-b="xp">${$T(650)}</button><button data-b="g500">${$T(651)}</button><button data-b="raz">${$T(652)}</button></div>`:''}`};
 ecran('sh', $T(0), `<div class="sol">${bk('gem',30)}<b>${gSolde()}</b><button data-b="tgem" aria-label="${$T(653)}">+</button><span></span>${enPic()}<b>${e.n}/${EN_MAX}</b><button data-g="energie" aria-label="${$T(654)}">+</button></div>`,ong(BT,t,k=>k==='gratuit'&&v&&(!d.vip||Object.keys(PUBS).some(q=>d[q]<PUBS[q][0]))||k==='cof'&&(mo.cb||mo.co)),H[t](),msg,t+(t==='sty'?sTab:''))
}
function payer(n,a,o,f){ // dépense de gemmes, toujours en deux touches
 if(!gOk(n)){snd('refus');bAsk='';boutq('gem', $T(655,[nb(n-prog.gem),n-prog.gem>1?'s':'']));return}
 if(bAsk!==a){bAsk=a;mode==='pass'?passe():boutq(bTab);return}bAsk='';if(bq.on){bqDir(o).then(g=>{if(g){snd('achat-gemmes');bqFait(f)}});return}gPaie(n);sauve();snd('achat-gemmes');gratis(f)}
// ---- saison classée : récompenses, puis écran de fin ----
const clGain=(l,s)=>`<div class="clg">${l.filter(g=>g[0]!=='to').map(([k,v])=>`<span>${gIc([k,v],28)}${k==='vip'? $T(1738):k==='ti'?gui(titreN(v<10?400+s*10+v:v)):k==='cb'? $T(667,[v,v>1?'s':'']):gTx([k,v])}</span>`).join('')}</div>`;
const clReste=()=>{const h=Math.max(1,Math.ceil((clFin(clSais())-Date.now())/36e5));return h>47? $T(1803,[Math.floor(h/24)]):enDuree(h*3600)};
const clCarte=()=>{const s=prog.sr.s,t=clTour(s);return `<button class="car li roy clc" data-b="rsa">${t<0?bk('vip',60):vt(15+t,62)}<span><b>${$T(1739,[s])}</b><small>${$T(1740,[clReste()])}</small><small class="gold2">${$T(1741)}</small></span></button>`};
function clEcran(){const s=prog.sr.s,t=clTour(s),r=clRang(prog.rr),g=prog.sr.g;
 ecran('gu', $T(985), `<p class="ct cls"><b class="gold2">${$T(1742,[s,clReste()])}</b></p>`,'', `<div class="car roy cl1">${t<0?'': `<button data-b="rst" aria-label="${$T(1748)}">${vt(15+t,112)}</button>`}<div><b class="gold2">${$T(1743)}<small>${$T(1744)}</small></b>${clGain(clUn(s),s)}${t<0?'': `<b>${PREMIUM[t].n}<small>${$T(1749)}</small></b>`}</div></div><p class="ct">${$T(1745)}</p>${[6,5,4,3,2,1,0].map(i=>`<div class="car clr${i===r?' sel':''}">${badge(i*330)}<div><b style="color:${TIERS[i][1]}">${TIERS[i][0]}${i===r? `<small class="gold2">${$T(1750)}</small>`:''}</b>${clGain(CL_GAIN[i],s)}</div></div>`).join('')}<p class="ct">${$T(1746,[g>=CL_MIN? $T(1751,[g]): $T(1752,[CL_MIN,g])])}</p><button class="big alt" data-a="rank">${$T(1747)}</button>`)}
// Place finale, calculée avec les fiches de tous les joueurs ; undefined tant que le classement n'est pas arrivé
const clFi=()=>NET.fiches.filter(r=>r.id!==NET.uid).concat({id:NET.uid,...rowOf()}),clPlace=s=>!NET.fiches?NET.off||!bq.on&&NET.late?0:undefined:clFinal(clFi(),s).findIndex(r=>r.id===NET.uid)+1;
let clN=0;
function clOuvre(){if(!demo||mode||$('menu').hidden||META.on||!prog.sr.du.length)return;const s=prog.sr.du[0],pl=clPlace(s);if(pl===undefined){if(clN++<20)setTimeout(clOuvre,1500);return}
 const[rr]=prog.sr.h[s]||[0],r=clRang(rr),t=clTour(s),l=clTout(r,s,pl),q=prog.sr;if(pl===1&&s===q.s-1&&q.aj!==s){q.aj=s;prog.rr=Math.max(0,prog.rr+clDepart(clFi(),s)[1]-clRep(rr,1));sauve();rankLine();NET.save(rowOf())}mode='cls';snd('recompense');
 modal( `<h2>${$T(1753,[s])}</h2><div class="clf">${pl?`<b class="clp">${nth(pl,1)}</b>`:''}<div class="clb">${badge(rr)}<b>${rname(rr)}</b></div>${pl===1&&t>=0?`${vt(15+t,170)}<b class="clt">${PREMIUM[t].n}</b>`:''}${clGain(l,s)}<p class="ct">${$T(1754,[prog.sr.s,prog.rr,pl===1? $T(1755):''])}</p></div><button class="big" data-b="rsp">${$T(986)}</button>`)}
function clActs(a){if(a==='rsa'){clEcran();return}if(a==='rst'){preview(15+clTour(prog.sr.s));return}
 if(a==='rsp'){const q=prog.sr,s=q.du[0];if(!s)return;const fin=l=>{q.du.shift();sauve();snd('recompense');if(l.some(g=>g[0]==='vip'||g[0]==='ti'))envoi();closeM();avis( $T(1756));menu()};
  if(bq.on)bqDir({o:'saison',s}).then(l=>l&&fin(l));else{const l=clTout(clRang(q.h[s]?.[0]||0),s,clPlace(s));l.forEach(donner);fin(l)}}}
function achTour(i){const s=PREMIUM[i];if(s.sz){clEcran();return}if(!s.g){pTab='rec';passe();return}if(!gOk(s.g)){snd('refus');bRet=0;boutq('gem', $T(656,[nb(s.g-prog.gem)]));return}
 const a='to'+i,b=document.querySelector('#mbox [data-a=equip]');if(bAsk!==a){bAsk=a;b.textContent= $T(657);return}bAsk='';const f=()=>{opts.skin=15+i;store.set('opts',opts);snd('achat-gemmes');preview(15+i);pub()};if(bq.on){bqDir({o:'achat',a:'to',n:i}).then(g=>g&&f());return}gPaie(s.g);gratis(()=>donner(['to',i]));f()}
function ouvrir(k){if(!mo[k])return;if(bq.on){bqDir({o:'coffre',k}).then(r=>r&&coffreVu(k,r.b,r.g));return}mo[k]--;let g=tirage(COFFRES[k].l).slice(1);if(k==='co'&&++mo.pit>=PITIE)g=['to'];if(g[0]==='to'&&k==='co')mo.pit=0;coffreVu(k,g[0],donner(g))}
function coffreVu(k,b,q){mode='coffre';snd('coffre');
 modal( `<h2>${COFFRES[k].n}</h2><div class="ouv">${bk(k,150)}<div>${gIc(q,110)}</div></div><p class="ct gain"><b>${gTx(q)}</b></p>${b!==q[0]&&b!=='cos'? `<p class="ct">${$T(658)}</p>`:''}${mo[k]? `<button class="big" data-b="o${k}">${$T(659)}<small>${$T(660,[mo[k]])}</small></button>`:''}<button class="big alt" data-b="tcof">${$T(12)}</button>`);skinAnim()}
function boutActs(a){
 if(a==='majok'){window.TSRelance?TSRelance():location.href='/relancer';return}if(a==='cgv'){cgv();return}if(a==='rgpd'){TSAds.privacy();return}if(a==='tsty')pers=0;
 if(a[0]==='t'&&BT.some(q=>q[0]===a.slice(1))){bAsk='';boutq(a.slice(1),'');return}
 if(a==='trec'||a==='tmis'){bAsk='';pTab=a.slice(1);passe('');return}
 if(a==='spseudo'||PT.some(q=>'s'+q[0]===a)){bAsk='';sTab=a.slice(1);boutq('sty','');return}
 const d=jour(),dev=(NET.dev||test())&&!boutique(),n=+a.slice(2);
 if(a==='defi'){skins('tours');return}if(a==='pass'){bRet=0;pTab='rec';passe('');return}
 if(a==='vip'){if(vip())return;if(boutique())TSStore.buy('vip_mois');else if(dev){gratis(()=>donner(['vip',VIP_J]));envoi();boutq('vip', `<b class="pos">${$T(661)}</b>`)}return}
 if(a==='sp'){if(boutique())TSStore.buy('sans_pub');else if(dev){gratis(()=>{mo.sp=1});boutq('vip', `<b class="pos">${$T(662)}</b>`)}return}
 if(a==='ocb'||a==='oco'){ouvrir(a.slice(1));return}
 if(a==='Kp'){bRet=0;closeM();menu();pTab='rec';passe('');return}
 if(a==='rsa'||a==='rsc'||a==='rsp'||a==='rst'){clActs(a);return}
 if(a==='ess'){essai();return}if(a==='pdp'){packD();return}if(a==='sai'){saisAch();return}
 if(a==='gvip'){if(vip()&&!d.vip){d.vip=1;donner(['gem',VIP_GEM]);bqF({o:'jour',k:d.k,q:'vip',n:1});snd('gemmes-recues');boutq('gratuit', `<b class="pos">${$T(409,[VIP_GEM])}</b>`)}return}
 if(a[0]==='p'&&PUBS[a.slice(1)]){annonce(a.slice(1));return}
 if(NET.dev){
  if(a==='tpub'){mo.tp=mo.tp?0:1;sauve();boutq('gratuit');return}if(a==='xp'){passe0().xp+=800;sauve();boutq('gratuit','+800 XP');return}if(a==='g500'){gemAdd(500);boutq('gratuit', $T(651));return}
  if(a==='raz'){const t=mo.tp;for(const k in mo)delete mo[k];Object.assign(mo,MO0(),{tp:t});guEnvoi();Object.assign(bd,{l:[{n: $T(663),k:[]}],a:0});prog.gem=0;if(opts.skin>14){opts.skin=0;store.set('opts',opts)}sauve();envoi();boutq('gratuit', $T(664));return}}
 if(a==='ppr'){if(!passe0().pr)payer(PRIX_PASS,a,{o:'achat',a:'pass',n:passe0().s},()=>{passe0().pr=1;if(mo.tst&&test())mo.tst.pr=passe0().s;sauve();passe( `<b class="pos">${$T(665)}</b>`)});return}
 if(a==='pall'||a.startsWith('pg')){const q=a.slice(2).split('_').map(Number),l=passDu().filter(x=>a==='pall'||x[0]===q[0]&&x[1]===q[1]).map(([n,p])=>passPrend(n,p));if(l.length){snd('recompense');envoi();passe( $T(666,[resume(l)]))}return}
 if(a[0]==='m'&&/^m[012]$/.test(a)){const i=+a[1],[t,c]=missions(d.k)[i];if(d.r[i]||d.m[t]<c||i===2&&!vip())return;d.r[i]=1;const nv=passNiv(passe0());passe0().xp+=MIS_XP[i];sauve();snd(passNiv(passe0())>nv?'niveau-pass':'recompense');passe(`<b class="pos">+${MIS_XP[i]} XP</b>`);return}
 const u=/^u(ca|ef|cu)(-?\d)$/.exec(a);if(u){const i=+u[2];if(i<0||mo[u[1]].includes(i)){mo['u'+u[1]]=i;snd('equiper');sauve();if(u[1]==='ca')envoi();boutq('sty')}return}
 const k=a.slice(0,2);
 if(k==='uc'&&coulOk(n)||k==='ut'&&mo.ti.includes(n)){mo[k]=n;sauve();envoi();boutq('sty');return}
 if(k==='ac'&&COUL[n]&&n!==COUL_VIP&&n!==COUL_PASS&&!mo.c.includes(n))payer(PRIX_C,a,{o:'achat',a:'c',n},()=>{donner(['c',n]);mo.uc=n;sauve();envoi();boutq('sty')});
 if(k==='at'&&TITRES[n]&&!mo.ti.includes(n))payer(PRIX_T,a,{o:'achat',a:'ti',n},()=>{donner(['ti',n]);mo.ut=n;sauve();envoi();boutq('sty')})
}
// « 3 × 10 énergies » devient « 30 énergies » dans la liste des gains
const resume=l=>{const s={en:0,gem:0,cb:0,co:0,vip:0},r=[];for(const g of l)g[0]in s?s[g[0]]+=g[1]:r.push(gTx(g));return[...Object.entries(s).filter(q=>q[1]).map(([k,v])=>k==='cb'? $T(667,[v,v>1?'s':'']):k==='co'? $T(668,[v,v>1?'s':'']):gTx([k,v])),...r].join(', ')};
// ---- publicités ----
// L'application Android devra fournir window.TSAds :
//   rewarded(id)    pub récompensée, puis window.tsAd(id,r) : r = 1 vue en entier, 0 fermée avant la fin, 2 aucune pub disponible
//   interstitial()  pub de fin de partie, que le joueur peut fermer
//   ready()         vrai seulement quand le choix du joueur sur les pubs est enregistré (fenêtre de consentement de Google, à montrer avant la première pub)
//   privacy()       rouvre cette fenêtre pour changer d'avis
// Obligatoire : pubs non personnalisées pour tout le monde, car le jeu s'adresse aussi aux mineurs, et contenu adapté aux 13 ans.
// Sans TSAds, rien n'est proposé ; le créateur (NET.dev) voit de fausses pubs de 5 s.
const pubOk=()=>window.TSAds?!!TSAds.ready?.():NET.dev&&!mo.tp;
const pubCarte=k=>{const[m,,t,x]=PUBS[k],n=Math.min(m,jour()[k]),v=vip(),ok=v||pubOk()||NET.dev;return`<div class="car rc">${k==='en'?gIc(['en'],60):bk(k==='gem'?'g3':k,60)}<div><h3>${t}</h3><small>${v? $T(669,[m]):x}</small><div class="pi">${Array.from({length:m},(_,i)=>`<i class="${i<n?'f':''}">${i<n?'✓':i+1}</i>`).join('')}<small>${n<m? $T(1804,[m-n]):''}</small></div></div>${btn('p'+k,n>=m? $T(643):v? $T(644):ok? $T(670,[bk('tv',24)]): $T(671),'','',n>=m||!ok)}</div>`};
let pubK='',pubF=null;
// Montre une pub puis appelle f(r). Le VIP passe tout de suite.
function regarder(k,f){if(pubK)return;if(vip())return f(1);pubK=k;pubF=f;if(window.TSAds&&pubOk())TSAds.rewarded(k);else if(pubOk()||NET.dev&&PUBS[k])fausse(r=>tsAd(k,r?1:0));else tsAd(k,2)}
window.tsAd=(k,r)=>{if(pubK!==k)return;const f=pubF;pubK='';pubF=null;f?.(Number(r)||0)};
function annonce(k){if(!PUBS[k]||jour()[k]>=PUBS[k][0]||!(vip()||pubOk()||NET.dev))return;
 regarder(k,r=>{const d=jour(),t=mode,[m,g,n]=PUBS[k];if(r!==1||d[k]>=m){if(r===2&&t==='boutique')boutq(bTab, $T(672));return}d[k]++;donner(g);bqF({o:'jour',k:d.k,q:k,n:d[k]});snd('recompense');const x=`<b class="pos">${k==='cb'? $T(673):n+'</b>'}`;if(t==='energie'){enInfo();$('gmsg').innerHTML=x;$('gmsg').className='ct'}else if(t==='boutique')boutq(bTab,x)})}
function fausse(fin,imp){let s=5;const e=document.createElement('div');e.id='adv';document.body.append(e);const f=ok=>{clearInterval(iv);e.remove();fin(ok)},h=()=>{e.innerHTML= `${bk('tv',110)}<p>${$T(674)}<small>${$T(675)}</small></p><b>${s||''}</b><button${s?' class="alt"':''}>${s&&!imp? $T(676): $T(257)}</button>`;e.lastChild.onclick=()=>f(!s)};h();const iv=setInterval(()=>{if(s>0){s--;h()}},1000)}
// Parties qui comptent pour le pass, les missions et les pubs
const compte=s=>!(['tuto','try','sim','gb'].includes(s.kind)||NET.sim||s.co&&co?.train||!(s.time>0));
// Une pub après chaque partie, sauf VIP, « Sans publicité », ou si la pub de la seconde chance a été regardée
function pubFin(){if(S.pubV||!compte(S)||sansPub()||!pubOk())return;S.pubV=1;if(window.TSAds)TSAds.interstitial?.();else fausse(()=>{},1)}
// ---- énergie d'une nouvelle partie : toutes les 3 parties, une partie gratuite contre une pub ----
let apres=null;
const offreOk=()=>mo.np>=PUB_TOUS&&(!!vip()||pubOk()),peut=()=>mo.gr||offreOk()||energie().ok,depense=()=>{if(mo.gr){mo.gr=0;sauve()}else{energie(1);perte()}};
// montre l'énergie prise au lancement
function perte(){const e=document.createElement('div');e.className='perte';e.setAttribute('role','status');e.innerHTML= `${enPic()}<b>−${EN_C}</b><small>${$T(103,[energie().n])}</small>`;document.body.append(e);setTimeout(()=>e.remove(),2600)}
function offre(f){
 if(mo.gr)return f();
 const suite=()=>energie().ok?f():enInfo();if(!offreOk())return suite();
 if(vip()){mo.np=0;mo.gr=1;sauve();f();if(!demo)banner( $T(677), $T(678),3);return}
 mode='offre';apres={f,suite};modal( `<h2>${$T(679)}</h2><div class="ouv sm">${bk('ticket',130)}</div><p class="ct">${$T(680)}</p><p id="gmsg" class="ct" role="status"></p><button class="big" data-b="ofp">${$T(681)}<small>${$T(682)}</small></button><button class="big alt" data-b="ofn"${energie().ok?'':' disabled'}>${$T(683)}<small>${$T(684,[EN_C,energie().n])}</small></button><button class="lien" data-a="close">${$T(166)}</button>`)}
function offreActs(a){const q=apres;if(!q)return;
 if(a==='ofn'){apres=null;mo.np=0;sauve();closeM();q.suite()}
 else regarder('partie',r=>{if(mode!=='offre')return;if(r===0){$('gmsg').textContent= $T(685);return}if(r===2){$('gmsg').textContent= $T(672);return}apres=null;mo.np=0;mo.gr=1;sauve();closeM();q.f()})}
// ---- seconde chance : une fois par partie, jamais en classée ni dans le tutoriel ----
let chT=0;
const chOk=()=>S.over===1&&S.clear>0&&!S.co&&!['rank','tuto','gb'].includes(S.kind);
function chance(){
 mode='chance';chT=10;const v=vip(),g=v||S.kind==='try'||!pubOk(),C=S.co;
 modal( `<div class="car roy pop"><div class="tt"><i class="rond" id="chR"><b id="chN">10</b></i><h2>${$T(686)}</h2></div><div class="g2"><div>${$T(687,[pic('_purge')])}</div><div>${bk('coeur',58)}<b>${C? $T(690): $T(691)}</b></div></div><p id="gmsg" class="ct" role="status"></p><button class="big" data-b="chp">${g? $T(692): $T(693)}<small>${v? $T(694):g?'gratuit': $T(1710)}</small></button><button class="big alt" data-b="chn">${$T(688)}<small>${$T(689,[vg(S),fmt(S.kills)])}</small></button><small>${C? $T(1711): $T(1712)}</small></div>`,'bas');if(C)paused=0}
const chFin=()=>{chT=0;S.clear=0;closeM();finish()},chVu=()=>{S.pubV=1};
function chanceActs(a){
 const C=S.co;if(a==='chn'){if(pubK)return;if(C){co.L.cmd('n');$('gmsg').textContent= $T(695,[co.name])}else chFin();return}
 const free=vip()||S.kind==='try'||!pubOk(),ok=()=>{if(C){co.L.cmd('v');return}if(mode!=='chance')return;closeM();if(revit(S)){snd('seconde-chance');banner( $T(696), $T(697));tick();save()}};
 if(free)return ok();if(C)co.L.cmd('w');
 regarder('chance',r=>{if(r){if(r===1)chVu();ok()}else if(C)co.L.cmd('n');else if(mode==='chance'){chT=10;$('gmsg').textContent= $T(685)}})}
function chTick(dt){if(mode!=='chance')return;const C=S.co;if(C)chT=C.choix/(C.v||1);else if(!pubK)chT-=dt;const n=Math.max(0,Math.ceil(chT)),e=$('chN');if(e&&e.textContent!==String(n)){e.textContent=n;$('chR').style.setProperty('--p',Math.min(1,n/10))}if(!C&&chT<=0)chFin()}
// ======== débuts simplifiés : le menu s'ouvre petit à petit, selon les parties finies ========
function nJ(){return prog.nj??(prog.solo.g+prog.g+prog.duo.g+(META.data()?.g||0))}
const ETAPES=[[1,['bPass','bShop','bSkins','bRap'], $T(698)],[2,['bPlay','bRank'], $T(349)],[3,['bMeta','bBuild'], $T(699)],[4,['bMulti','bCoop'], $T(700)],[5,['bGuild'], $T(515)]];
const toutVu=()=>!!store.get('tout',0);
function etapes(){prog.nj??=nJ();const n=nJ(),t=toutVu()||test(),x=ETAPES.find(e=>e[0]>n);for(const[k,l]of ETAPES)for(const i of l)$(i).classList.toggle('pas',!t&&k>n);
 for(const e of document.querySelectorAll('.home .t3,.home .am,.nav5')){const l=[...e.children],v=l.filter(b=>!b.classList.contains('pas')).length;e.classList.toggle('pas',!v);e.style.gridTemplateColumns=v<l.length&&v?`repeat(${v},${e.classList.contains('nav5')?'auto':'1fr'})`:''}
 const s=$('suite');s.hidden=t||!x;if(!s.hidden){const r=x[0]-n;s.innerHTML= `<span>${$T(701,[r,r>1?'s':'',x[2]])}</span><button>${$T(702)}</button>`;s.lastChild.onclick=()=>{store.set('tout',1);etapes()}}}
const ouvert=()=>{const e=ETAPES.find(e=>e[0]===nJ());return e&&!toutVu()? `<p class="nou">${$T(703,[e[2]])}</p>`:''};
// ======== fin de partie : ce qui manquait, et pourquoi la tour est tombée ========
function bilan(){
 if(S.co||['race','sim'].includes(S.kind)||S.over===2)return'';const r=[],m=S.kind==='meta',d=m?META.data():S.rap?prog.rap:S.kind==='rank'?null:prog.solo,w=vg(S);
 if(d&&d.t>S.time+1&&!S.nwr){const k=Math.ceil(d.t-S.time);r.push(k<=90? $T(704,[k]):d.bw>w? $T(705,[d.bw-w,d.bw-w>1?'s':'']):'')}
 const q=Object.entries(S.qui||{}).sort((a,b)=>b[1]-a[1])[0];if(q){const A=armor(S),n=q[0]==='b'?'Bidibula':q[0]==='m'? $T(706):WAVES[q[0]]?.[0],nbA=S.w.reduce((a,x)=>a+(x.n||1),0);
  const c=S.gold>4000? $T(707,[fmt(S.gold)]):nbA<4? $T(708,[nbA,nbA>1?'s':'']):A<15? $T(709):maxHp(S)<4000? $T(710):regen(S)<50? $T(711): $T(712);
  if(n)r.push( $T(713,[q[0]==='b'||q[0]==='m'?n:n,c]))}
 const l=r.filter(Boolean);return l.length?`<div class="car bil">${l.map(x=>`<p>${x}</p>`).join('')}</div>`:''}
const premium=q=>{if(q.pr)return'';const n=passNiv(q);return n>=3?btn('Kp', $T(714,[bk('ticket',24),n]), $T(715,[PRIX_PASS,eur(PRIX_PASS)]),'alt'):''};
// ======== tout récupérer en une touche ========
const gCad=()=>{const q=gu();if(!q.g)return 0;const v=Math.max(q.cv||0,q.jr||0,Date.now()-7*864e5);return Math.min(3,guM().filter(p=>!p.me).reduce((a,p)=>a+p.ev.filter(e=>e[1]==='c'&&e[0]>v&&e[0]<=Date.now()+6e4).length,0))};
const gOffre=()=>{if(gu().g){gEv('c');guEnvoi()}};
function gDuL(){const q=gu();if(!vip()||!q.g||!guF())return[];guJour();const l=[],ok=gHh().pt>0||q.pr!==q.k;if(q.pr!==q.k)l.push('Gy');if(gCad())l.push('cad');
 if(ok){const m=gMis(),n=m.filter(x=>x.ok).length;for(const x of m)if(x.ok&&!x.pr)l.push('Gn'+x.i);if(n>=3&&q.cg<1)l.push('Gx1');if(n>=6&&q.cg<2)l.push('Gx2')}
 if(q.bd>0){for(let i=q.bp||0;i<gVu();i++)l.push('Gg'+i);if(gbPv().r<=0&&!q.cl)l.push('Gr')}if(gLigGain())l.push('Gl');return l}
const vipDu=()=>{if(!vip())return 0;const d=jour();return(d.vip?0:1)+Object.keys(PUBS).reduce((a,k)=>a+Math.max(0,PUBS[k][0]-d[k]),0)};
const nDu=()=>passDu().length+misDu()+vipDu()+gDuL().length;
function toutPrendre(){if(!demo)return;const A={gem:prog.gem,en:energie().n,cb:mo.cb,co:mo.co,vip:mo.vip},ge=gu().ge||0,d=jour(),obj=[];let xp=0;
 const g=gDuL();if(g.length){muet=1;try{for(const a of g)if(a==='cad'){const n=gCad();gu().cv=Date.now();donner(['cb',n]);bqCad(n)}else guildeActs(a)}finally{muet=0}}
 if(vip()){if(!d.vip){d.vip=1;donner(['gem',VIP_GEM]);bqF({o:'jour',k:d.k,q:'vip',n:1})}for(const k in PUBS)while(d[k]<PUBS[k][0]){d[k]++;donner(PUBS[k][1]);bqF({o:'jour',k:d.k,q:k,n:d[k]})}}
 missions(d.k).forEach(([t,c],i)=>{if(d.r[i]||d.m[t]<c||i===2&&!vip())return;d.r[i]=1;passe0().xp+=MIS_XP[i];xp+=MIS_XP[i]});
 for(const[n,p]of passDu()){const x=passPrend(n,p);if(!['gem','en','cb','co','vip'].includes(x[0]))obj.push(gTx(x))}
 sauve();envoi();if(gu().g)guEnvoi();
 const l=[];for(const[k,n]of[['gem',prog.gem-A.gem],['en',energie().n-A.en],['cb',mo.cb-A.cb],['co',mo.co-A.co]])if(n>0)l.push([gIc([k,n],44),k==='cb'? $T(667,[n,n>1?'s':'']):k==='co'? $T(668,[n,n>1?'s':'']):gTx([k,n])]);
 if(mo.vip>A.vip)l.push([bk('vip',44), $T(716,[Math.max(1,Math.round((mo.vip-Math.max(A.vip,Date.now()-1e3))/864e5))])]);
 const e=(gu().ge||0)-ge;if(e>0)l.push([shG, $T(717,[e])]);if(xp)l.push([bk('ticket',44), $T(718,[xp])]);for(const o of obj)l.push([bk('cadeau',44),o]);
 mode='tout';snd('recompense');modal( `<h2>${l.length? $T(719): $T(720)}</h2><div class="g3 tou">${l.map(([i,t])=>`<div class="car ce">${i}<b>${t}</b></div>`).join('')}</div>${mo.cb||mo.co? `<button class="big" data-b="tcof">${$T(721)}</button>`:''}<button class="big${mo.cb||mo.co?' alt':''}" data-a="close">${$T(184)}</button>`);enLine()}
// ======== offres : essai du VIP et pack de départ, proposés une seule fois ========
const essOk=()=>!test()&&!mo.es&&!vip(),pkOk=()=>!test()&&!mo.pd&&nJ()>=3;
const essTx= $T(722,[ESSAI_J]),packTx=()=> $T(723,[PACK_D.gem,mo.au.includes(PACK_D.au)? $T(724,[AURAS[PACK_D.au][1]]): $T(725,[AURAS[PACK_D.au][0]]),PACK_D.vip]);
const offres=()=>`${essOk()&&nJ()>=3? `<div class="car rc roy">${bk('vip',60)}<div><h3>${essTx}</h3><small>${$T(726)}</small></div>${btn('ess', $T(727))}</div>`:''}${pkOk()? `<div class="car rc roy">${bk('tresor',60)}<div><h3>${$T(728)}</h3><small>${$T(729,[packTx()])}</small></div>${btn('pdp',esc(prixR(PACK_D.id)||PACK_D.p),'','',!(boutique()||NET.dev||test()))}</div>`:''}`;
function essai(){if(!essOk())return;mo.es=1;donner(['vip',ESSAI_J]);bqF({o:'essai'});envoi();snd('recompense');boutq('vip', `<b class="pos">${$T(730,[ESSAI_J])}</b>`)}
function packOk(){const d=mo.au.includes(PACK_D.au);mo.pd=1;gemAdd(PACK_D.gem+(d?AURAS[PACK_D.au][1]:0));if(!d){mo.au.push(PACK_D.au);mo.uau=PACK_D.au}donner(['vip',PACK_D.vip]);envoi()}
function packD(){if(!pkOk())return;if(boutique())TSStore.buy(PACK_D.id);else if(NET.dev){packOk();gOffre();snd('recompense');boutq('vip', `<b class="pos">${$T(731)}</b>`)}}
// Une seule fenêtre à la fois, au retour au menu, jamais deux fois la même
// Application : une nouvelle version est prête. Proposée au menu seulement ; sinon elle se lance à la prochaine ouverture.
let majN='';window.tsMaj=n=>{majN=String(n);majVue()};
function majVue(){if(!majN||!demo||mode||$('menu').hidden||META.on)return;const n=majN;majN='';mode='help';modal( `<h2>${$T(732)}</h2><p class="ct">${$T(733,[esc(n)])}</p><button class="big" data-b="majok">${$T(734)}</button><button class="big alt" data-a="close">${$T(540)}</button><p class="ct"><small>${$T(735)}</small></p>`)}
function invite(){if(debut())return;if(coRet()){setTimeout(()=>{if(demo&&!mode&&!$('menu').hidden&&!META.on)coRetVue()},300);return}if(prog.sr.du.length){setTimeout(clOuvre,500);return}if(majN){setTimeout(majVue,300);return}if(cpt.choix){setTimeout(svChoix,300);return}if(window.TSCompte&&!cpt.mail&&NET.room&&nJ()>=3&&!mo.cpv){setTimeout(()=>{if(!demo||mode||$('menu').hidden||META.on)return;mo.cpv=1;sauve();cptEc('creer', $T(736),1)},700);return}const n=nJ(),e=n>=3&&essOk()&&!mo.esv,p=!e&&n>=5&&pkOk()&&!mo.pdv&&(boutique()||NET.dev);if(!e&&!p||toutVu()&&!n)return;
 setTimeout(()=>{if(!demo||mode||$('menu').hidden||META.on)return;mo[e?'esv':'pdv']=1;sauve();mode='offreV';modal( `<h2>${e?essTx: $T(728)}</h2><div class="ouv sm">${bk(e?'vip':'tresor',120)}</div><p class="ct">${e? $T(737):`${packTx()}.`}</p><p class="ct"><small>${e? $T(738): $T(739)}</small></p><button class="big" data-b="${e?'ess':'pdp'}">${e? $T(740):esc(prixR(PACK_D.id)||PACK_D.p)}</button><button class="big alt" data-a="close">${$T(540)}</button>`)},700)}
// ======== objets du mois ========
const mois=()=>new Date().getMonth();
const saisCarte=()=>{const m=mois(),s=SAIS[m],i=AU_S+m,a=mo.au.includes(i),t=mo.ti.includes(300+m),j=saison().j;return `<div class="car li roy sai"><canvas class="gt" width="156" height="170" style="width:70px;height:76px" data-au="${i}"></canvas><span><b>${$T(741)}</b><small>${$T(742,[s[0],s[3],j,j>1?'s':''])}</small></span>${a&&t? `<em class="recu">${$T(585)}</em>`:btn('sai',bAsk==='sai'? $T(233):g100(PRIX_S),'',bAsk==='sai'?'ask':'')}</div>`};
function saisAch(){const m=mois(),i=AU_S+m;if(mo.au.includes(i))return;payer(PRIX_S,'sai',{o:'achat',a:'sai',n:m},()=>{if(!mo.au.includes(i))mo.au.push(i);if(!mo.ti.includes(300+m))mo.ti.push(300+m);mo.uau=i;mo.ut=300+m;sauve();envoi();boutq('sty', `<b class="pos">${$T(743)}</b>`)})}
// ======== suivi des joueurs : des compteurs, sans pseudo, lus par le créateur seul ========
function suivi(fin){const s=prog.sv||(prog.sv={j:0,k:0,c:{}}),k=jour().k;if(s.k!==k){s.k=k;s.j++}if(fin){const t=S.co?'duo':S.rap?'rap':S.kind||'solo';s.c[t]=(s.c[t]||0)+1;s.l=Math.floor(S.wave);s.w=Math.max(s.w||0,s.l)}sauve();if(!NET.sim)NET.saveSt({n:nJ(),j:s.j,tu:prog.tu?1:0,w:s.w||0,l:s.l||0,...s.c})}
function suiviVue(){const l=NET.suivi;if(!l?.length)return `<h3>${$T(744)}</h3><p class="ct">${$T(745)}</p>`;const N=l.length,p=f=>{const n=l.filter(f).length;return`<b>${n}</b> <small>${Math.round(n/N*100)} %</small>`},L=(t,f)=>`<div><span>${t}</span><span>${p(f)}</span></div>`,w=l.map(x=>x.w).filter(Boolean).sort((a,b)=>a-b),T=k=>l.reduce((a,x)=>a+x[k],0);
 return `<h3>${$T(744)} <small>${$T(675)}</small></h3><div class="st suv"><div><span>${$T(746)}</span><b>${N}</b></div>${L( $T(749),x=>x.tu)}${[1,2,3,5,10].map(n=>L( $T(750,[n,n>1?'s':'']),x=>x.n>=n)).join('')}${L( $T(751),x=>x.j>1)}<div><span>${$T(747)}</span><b>${w[w.length>>1]||'–'}</b></div><div><span>${$T(748)}</span><small>${[['solo','solo'],['rap','rapides'],['rank', $T(752)],['meta','META'],['duo','coop'],['race', $T(753)]].map(([k,t])=>`${T(k)} ${t}`).join(', ')}</small></div></div>`}
// ======== reliques (partie solo, hors classée) ========
function relique(){
 mode='relique';snd('relique');const l=relOffre(S),v=vip();save();
 modal( `<div class="car roy pop rel"><h2>${$T(754)}</h2><small>${$T(755,[MINI_N[S.relw]|| $T(756)])}</small>${l.map(i=>{const r=RELS[i];return`<button class="car rl" data-b="Rp${i}">${pic(r[1])}<span><b>${r[0]}</b><small>${r[2]}</small></span></button>`}).join('')}<p id="gmsg" class="ct" role="status"></p>${S.relr||!(v||pubOk())?'':btn('Rr', $T(757,[v?'':bk('tv',24)]),v? $T(1713): $T(1714),'alt')}</div>`,'bas')}
function relActs(a){
 if(mode!=='relique')return;
 if(a==='Rr'){if(S.relr)return;regarder('relique',r=>{if(mode!=='relique')return;if(r!==1){$('gmsg').textContent=r? $T(758): $T(685);return}S.relr=1;const vu=S.relo;S.relo=null;const g=S.rel;S.rel=[...(g||[]),...vu];relOffre(S);if(S.relo.length<3)S.relo=vu;S.rel=g;relique()});return}
 const i=+a.slice(2);if(!relPrend(S,i))return;S.relr=0;snd('equiper');closeM();banner(RELS[i][0],RELS[i][2],4);renderShop();tick();save()}
// ======== publicités pendant la partie : toujours en solo ou en META, où le combat peut s'arrêter ========
const pubPartie=()=>!demo&&!S.over&&!S.co&&(S.cas||S.kind==='meta');
const CAD=[['or', $T(759),()=> $T(760,[fmt(cadOr())]),'Magic Treasure'],['roll', $T(761),()=> $T(762),'Black Market'],['soin', $T(763),()=> $T(764),'Healing Hand'],['fur', $T(765),()=> $T(766),'Critical Strike']];
const cadOr=()=>Math.round((500+orV(S))/100)*100,cadK=()=>CAD[S.wave%CAD.length];
const cadOk=()=>pubPartie()&&S.time>=0&&S.wave>1&&S.cadW!==S.wave&&!S.boss&&(!!vip()||pubOk());
function cadeau(){if(!cadOk()||mode)return;mode='cadeau';const c=cadK(),v=vip();modal( `<div class="car roy pop"><h2>${c[1]}</h2>${pic(c[3])}<p class="ct gain"><b>${c[2]()}</b></p><p id="gmsg" class="ct" role="status"></p><button class="big" data-b="Ag">${v? $T(644): $T(767)}<small>${v? $T(768): $T(769)}</small></button><button class="big alt" data-a="close">${$T(540)}</button></div>`,'bas')}
function donneCad(k){S.cadW=S.wave;if(k==='or')S.gold+=cadOr();if(k==='roll'){S.rrFree+=3;S.rrG=(S.rrG||0)+3}if(k==='soin'){S.hp=maxHp(S);S.mana=maxMana(S);S.broken=0}if(k==='fur')S.fur=S.clock+30}
function adActs(a){
 if(a==='Ag'){const c=cadK();regarder('jeu',r=>{if(mode!=='cadeau')return;if(r!==1){$('gmsg').textContent=r? $T(758): $T(685);return}const t=c[2]();donneCad(c[0]);snd('recompense');closeM();banner(c[1],t,3);tick()});return}
 if(a==='Av'){save();closeM();menu();boutq('vip');return}
 if(a==='Ax'||a==='Ae'){const b=document.querySelector(`[data-b="${a}"]`);if(!b||b.disabled)return;regarder('fin',r=>{if(mode!=='end'||r!==1||b.disabled)return;b.disabled=true;snd('recompense');if(a==='Ax'){passe0().xp+=S.xpf||0;sauve();b.innerHTML= `<b>${$T(770,[S.xpf])}</b>`}else{META.add(S.ecf||0);b.innerHTML= `<b>${$T(771,[S.ecf])}</b>`}})}}
const doubler=(a,t)=>vip()||pubOk()?btn(a,`${vip()?'':bk('tv',24)} ${t}`,vip()? $T(768): $T(1710),'alt dbl'):'';
// ======== auras de tour (apparence seulement) ========
// Petites formes des auras de saison, dessinées dans un carré de -1 à 1
const GLY={
 flocon(g){g.strokeStyle='#eefaff';g.lineWidth=.22;g.lineCap='round';for(let i=0;i<3;i++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(-1.1,0);g.lineTo(1.1,0);for(const s of[-1,1])for(const q of[-1,1]){g.moveTo(s*.6,0);g.lineTo(s*.95,q*.35)}g.stroke()}},
 coeur(g,c){g.beginPath();g.moveTo(0,1);g.bezierCurveTo(-1.7,-.2,-.8,-1.4,0,-.5);g.bezierCurveTo(.8,-1.4,1.7,-.2,0,1);g.fillStyle=c;g.fill();g.stroke()},
 fleur(g,c){g.fillStyle=c;for(let i=0;i<5;i++){g.rotate(TAU/5);g.beginPath();g.ellipse(0,-.68,.38,.5,0,0,TAU);g.fill();g.stroke()}g.fillStyle=c==='#f2b632'?'#6b3a14':'#ffe27a';g.beginPath();g.arc(0,0,.4,0,TAU);g.fill();g.stroke()},
 goutte(g,c){g.beginPath();g.moveTo(0,-1.2);g.bezierCurveTo(.3,-.5,.8,0,.75,.45);g.arc(0,.45,.75,0,Math.PI);g.bezierCurveTo(-.8,0,-.3,-.5,0,-1.2);g.fillStyle=c;g.fill();g.stroke()},
 etoile(g,c){g.beginPath();for(let j=0;j<10;j++){const r=j%2?.5:1.2,b=j*TAU/10-Math.PI/2;g.lineTo(Math.cos(b)*r,Math.sin(b)*r)}g.closePath();g.fillStyle=c;g.fill();g.stroke()},
 citrouille(g,c){g.fillStyle='#4a7a2a';g.fillRect(-.13,-1.05,.26,.45);g.fillStyle=c;for(const x of[-.55,.55,0]){g.beginPath();g.ellipse(x,.05,.55,.75,0,0,TAU);g.fill();g.stroke()}g.fillStyle='#4a1c06';g.beginPath();g.moveTo(-.45,-.1);g.lineTo(-.2,-.35);g.lineTo(-.1,-.05);g.moveTo(.45,-.1);g.lineTo(.2,-.35);g.lineTo(.1,-.05);g.fill();g.beginPath();g.arc(0,.2,.38,0,Math.PI);g.fill()}};
const auOk=i=>i<0||(i===AU_VIP?!!vip():i===AU_G?guB().aura:mo.au.includes(i)),auMoi=q=>q===S&&!q.co||q.co&&q===S?(auOk(mo.uau)?mo.uau:-1):-1;
function aura(g,k,x,y,h,T,av){const a=AURAS[k];if(!a)return;const c=a[2],t=a[3],rx=h*.62,ry=h*.27,cy=y-h*.1,L=(x,y,r,o)=>{g.globalAlpha=o;g.drawImage(halo(c),x-r,y-r,r*2,r*2)},el=(r,o,w,a0=0,a1=7)=>{g.globalAlpha=o;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,cy,rx*r,ry*r,0,a0,a1);g.stroke()};
 g.save();
 if(!av){g.globalCompositeOperation='lighter';g.globalAlpha=.62+.12*Math.sin(T*2);g.drawImage(halo(c),x-rx*1.5,cy-ry*1.7,rx*3,ry*3.4);el(1.06,.95,h*.026);el(1.06,.4,h*.08);
  if(t==='rune'||t==='royal'||t==='guilde'){el(.84,.5,h*.012);for(let i=0;i<12;i++){const q=i*TAU/12+T*(t==='rune'?.35:-.25),x1=x+Math.cos(q)*rx*.86,y1=cy+Math.sin(q)*ry*.86,x2=x+Math.cos(q)*rx*1.04,y2=cy+Math.sin(q)*ry*1.04;g.globalAlpha=.7;g.lineWidth=h*.014;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();if(i%3===0)L(x2,y2,h*.05,.9)}}
  if(t==='brume')for(let i=0;i<7;i++){const q=i*TAU/7+T*.25;L(x+Math.cos(q)*rx*.9,cy+Math.sin(q)*ry*.9,h*(.17+.04*Math.sin(T*1.6+i)),.4)}}
 // ce qui tourne autour : derrière la tour puis devant
 const n={feuille:9,feu:12,cristal:6,rune:5,brume:5,foudre:6,royal:8,guilde:6}[t]||7;
 for(let i=0;i<n;i++){const q=i*TAU/n+T*(t==='foudre'?1.6:.7),s=Math.sin(q);if(s>=0!==!!av)continue;let px=x+Math.cos(q)*rx*1.08,py=cy+s*ry*1.08;
  if(t==='feu'||t==='brume'){const u=(T*.55+i*.37)%1;g.globalCompositeOperation='lighter';L(px+Math.sin(T*3+i)*h*.02,py-u*h*.7,h*.085*(1.3-u),(1-u));continue}
  if(t==='feuille'){py-=h*(.16+.14*Math.sin(T*1.3+i*1.9));g.globalAlpha=.95;g.globalCompositeOperation='source-over';g.save();g.translate(px,py);g.rotate(T*2+i);g.fillStyle=['#ff9a3a','#e8622a','#ffc04a'][i%3];g.strokeStyle='#5a220c';g.lineWidth=h*.006;g.beginPath();g.moveTo(-h*.075,0);g.quadraticCurveTo(0,-h*.07,h*.075,0);g.quadraticCurveTo(0,h*.07,-h*.075,0);g.fill();g.stroke();g.restore();continue}
  if(t==='cristal'){py-=h*(.13+.05*Math.sin(T*1.7+i));g.globalCompositeOperation='lighter';L(px,py,h*.14,.8);g.globalCompositeOperation='source-over';g.globalAlpha=1;const w=h*.042,z=h*.1,q2=g.createLinearGradient(px-w,py,px+w,py);q2.addColorStop(0,'#eafaff');q2.addColorStop(.5,c);q2.addColorStop(1,'#2a6fb0');g.fillStyle=q2;g.strokeStyle='#123a5c';g.lineWidth=h*.006;g.beginPath();g.moveTo(px,py-z);g.lineTo(px+w,py-z*.2);g.lineTo(px,py+z*.7);g.lineTo(px-w,py-z*.2);g.closePath();g.fill();g.stroke();continue}
  g.globalCompositeOperation='lighter';
  if(t==='foudre'){py-=h*.2;L(px,py,h*.11,1);if(Math.sin(T*9+i*2.1)>.2){const q3=q+TAU/n,x2=x+Math.cos(q3)*rx*1.08,y2=cy+Math.sin(q3)*ry*1.08-h*.2;g.globalAlpha=.8;g.strokeStyle='#e8f6ff';g.lineWidth=h*.018;g.beginPath();g.moveTo(px,py);for(let j=1;j<5;j++)g.lineTo(px+(x2-px)*j/5+(Math.random()-.5)*h*.07,py+(y2-py)*j/5+(Math.random()-.5)*h*.07);g.lineTo(x2,y2);g.stroke()}continue}
  py-=h*(t==='rune'?.22:.3)+h*.04*Math.sin(T*2+i);L(px,py,h*.12,1);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle=c;g.strokeStyle='#3a1c06';g.lineWidth=h*.006;g.save();g.translate(px,py);if(t==='rune')g.rotate(T+i);const z=h*.05;g.beginPath();if(t==='guilde'){g.moveTo(-z*.7,-z*1.4);g.lineTo(z*.7,-z*1.4);g.lineTo(z*.7,z*1.2);g.lineTo(0,z*.5);g.lineTo(-z*.7,z*1.2)}else if(GLY[t]){g.scale(z*1.25,z*1.25);g.lineWidth=.12;GLY[t](g,c);g.restore();continue}else for(let j=0;j<8;j++){const r=j%2?z*.45:z*1.15,b=j*TAU/8;g.lineTo(Math.cos(b)*r,Math.sin(b)*r)}g.closePath();g.fill();g.stroke();g.restore()}
 g.restore()}
const auCarte=i=>{const A=AURAS[i],ok=auOk(i),u=mo.uau===i&&ok,a='Uau'+i;return`<button class="car ce${u?' sel':''}${bAsk===a?' ask':''}" data-b="${ok?'Uu'+i:i===AU_VIP?'tvip':i===AU_G?'Ug':i>AU_G?'Uh':a}"><canvas class="gt" width="156" height="170" style="width:78px;height:85px" data-au="${i}"></canvas><b>${A[0]}</b>${u? `<span class="bt vert">${$T(507)}</span>`:ok? `<span class="bt">${$T(585)}</span>`:i===AU_VIP? `<small>${$T(590)}</small>`:i===AU_G? `<small>${$T(772)}</small>`:i>AU_G? `<small>${$T(773)}</small>`:`<span class="bt">${bAsk===a? $T(233):g100(A[1])}</span>`}</button>`};
const auTab=()=> `<p class="ct">${$T(774)}</p><div class="g3">${AURAS.map((_,i)=>i<AU_S||mo.au.includes(i)?auCarte(i):'').join('')}</div>${mo.uau>=0? `<button class="bt alt" data-b="Uu-1"><b>${$T(775)}</b></button>`:''}`;
function auActs(a){const n=+a.slice(a[1]==='u'?2:3);if(a==='Ug'){gV.lig='ran';guilde('lig','');return}if(a==='Uh'){gV.ups='bo';guilde('ups','');return}if(a[1]==='u'){if(auOk(n)){mo.uau=n;sauve();boutq('sty')}return}if(AURAS[n]?.[1]&&!mo.au.includes(n))payer(AURAS[n][1],a,{o:'achat',a:'au',n},()=>{if(!mo.au.includes(n))mo.au.push(n);mo.uau=n;sauve();boutq('sty')})}
// ======== builds : 10 cartes mises en lumière dans la boutique ========
const BD_MAX=10,BD_PRIX=150,BD_ACH=3,bd=prog.bd=Object.assign({l:[{n: $T(663),k:[]}],a:0},prog.bd);
const bdPl=()=>1+(vip()?2:0)+mo.bd,bdCle=c=>c.u?'u:'+c.u:'w:'+WEAPONS[c.w].n,bdActif=()=>bd.a>=0&&bd.a<bdPl()?bd.l[bd.a]:null,bdOk=c=>!!bdActif()?.k.includes(bdCle(c));
const bdC=k=>k[0]==='u'?UP[k.slice(2)]&&{u:k.slice(2)}:WI(k.slice(2))>=0?{w:WI(k.slice(2))}:null;
let bdE=-1,bdT='P';
function builds(msg){
 bdE=-1;mode='builds';const n=bdPl();while(bd.l.length<n&&bd.l.length<6)bd.l.push({n: `${$T(776)} `+(bd.l.length+1),k:[]});
 modal( `<h2>${$T(10)}</h2><p>${$T(777,[BD_MAX])}</p><p id="gmsg" class="ct" role="status">${msg||''}</p>${bd.l.map((b,i)=>{const ok=i<n;return`<div class="car bdl${bd.a===i&&ok?' roy':''}"><div><b>${esc(b.n)}</b><small>${ok? $T(1805,[b.k.length,BD_MAX]): $T(779)}</small></div><div class="bdi">${b.k.map(k=>{const c=bdC(k);return c?info(c).i:''}).join('')|| `<small>${$T(780)}</small>`}</div>${ok? `<div class="two"><button data-b="Ba${i}" class="${bd.a===i?'on':''}">${bd.a===i? $T(626): $T(782)}</button><button data-b="Be${i}">${$T(781)}</button></div>`:''}</div>`}).join('')}\n <div class="car"><h3>${$T(778)}</h3>${vip()?'': `<div class="car li">${bk('vip',40)}<span><b>${$T(783)}</b><small>${$T(590)}</small></span>${btn('tvip', $T(193))}</div>`}${mo.bd<BD_ACH? `<div class="car li">${bk('gem',40)}<span><b>${$T(784)}</b><small>${$T(785,[BD_ACH-mo.bd])}</small></span>${achat('Bp',BD_PRIX)}</div>`: `<p class="ct">${$T(786)}</p>`}</div><button class="big alt" data-a="close">${$T(257)}</button>`);prog.bd=bd;sauve()}
function buildEd(i){
 const b=bd.l[i];if(!b||i>=bdPl())return builds();const y=mode==='buildEd'?$('mbox').scrollTop:0;bdE=i;mode='buildEd';const t=bdT,f=c=>{const k=bdCle(c),q=info(c),on=b.k.includes(k);return`<button class="wk bdk${on?' on':''}" data-b="Bk${k}" aria-pressed="${on}">${q.i}<b class="${RC[q.r]}">${q.n}<i>${on?'✓':'+'}</i></b><small>${q.d}</small></button>`};
 const ar=WEAPONS.map((w,i)=>[w,i]).filter(([w])=>t==='Q'?w.co:w.t===t&&!w.co).sort((a,b)=>a[0].r-b[0].r).map(([,i])=>({w:i})),up=Object.keys(UP).filter(u=>upCat(u)===t).sort((a,b)=>UP[a][1]-UP[b][1]).map(u=>({u}));
 modal( `<h2>${$T(787)}</h2><div class="code"><input id="bdn" maxlength="14" value="${esc(b.n)}" aria-label="${$T(788)}"><button data-b="Bn">${$T(789)}</button></div><div class="bdi gr">${Array.from({length:BD_MAX},(_,j)=>{const c=b.k[j]&&bdC(b.k[j]);return c? `<button data-b="Bk${esc(b.k[j])}" aria-label="${$T(791,[esc(info(c).n)])}">${info(c).i}</button>`:'<i></i>'}).join('')}</div><p class="ct"><b class="gold2">${b.k.length} / ${BD_MAX}</b> <span id="gmsg">${b.k.length? $T(792): $T(793)}</span></p><div class="tabs">${WK.filter(([k])=>k!=='W'&&k!=='R').map(([k,n])=>`<button data-b="Bt${k}" class="${k===t?'on':''}">${n}</button>`).join('')}</div>${[...ar,...up].map(f).join('')}<button class="big colle" data-b="Bf">${$T(790)}</button>`);$('mbox').scrollTop=y;const o=document.querySelector('.tabs .on[data-b^=Bt]');if(o)o.parentNode.scrollLeft=o.offsetLeft-90}
function buildActs(a){
 const k=a[1],x=a.slice(2),b=bd.l[bdE];
 if(k==='a'){bd.a=bd.a===+x?-1:+x;builds()}else if(k==='e')buildEd(+x);else if(k==='f'||k==='n'){if(b)b.n=$('bdn').value.trim().slice(0,14)|| `${$T(776)} `+(bdE+1);k==='f'?builds():buildEd(bdE)}
 else if(k==='t'){bdT=x;mode='';buildEd(bdE)}
 else if(k==='k'&&b&&bdC(x)){const i=b.k.indexOf(x);if(i>=0)b.k.splice(i,1);else if(b.k.length>=BD_MAX){snd('refus');$('gmsg').textContent= $T(794);return}else b.k.push(x);b.n=$('bdn').value.trim().slice(0,14)||b.n;if(bd.a<0)bd.a=bdE;buildEd(bdE)}
 else if(k==='p'&&mo.bd<BD_ACH){if(!gOk(BD_PRIX)){snd('refus');bRet=0;boutq('gem', $T(795,[nb(BD_PRIX-prog.gem)]));return}if(bAsk!=='Bp'){bAsk='Bp';builds();return}bAsk='';const f=()=>{snd('achat-gemmes');builds( `<b class="pos">${$T(796)}</b>`)};if(bq.on){bqDir({o:'achat',a:'bd'}).then(g=>g?f():builds());return}gPaie(BD_PRIX);gratis(()=>mo.bd++);f()}
 sauve()}
// ======== guildes ========
const gu=()=>mo.gu;
const gMoi=()=>NET.uid||'moi',gH0=()=>({v:0,k:0,g:0,a:0,d:0,p:0,pt:0}),gHh=()=>gu().h||(gu().h=gH0());
const guF=()=>gu().g?(NET.guilds||[]).find(x=>x.id===gu().g)||(gu().g===gMoi()?{...gReg0(),id:gu().g,n:gu().nom,e:gu().emb,bl:gu().bl,...gu().reg}:null):null;
const guM=()=>{const q=gu(),f=guF(),me=q.g?[{...moi(),me:true,id:gMoi(),g:q.g,n:prog.name,rr:prog.rr,pt:q.pt,d:q.d,w:q.w,bd:q.bd,h:gHh(),w2:q.w2||0,h2:q.h2||0,ev:q.ev||[],ms:q.ms||[],ac:q.ac||[],jr:q.jr||0}]:[];return me.concat((NET.gmem||[]).filter(p=>!p.me&&p.g===q.g&&!f?.ex.includes(p.id))).sort((a,b)=>b.pt-a.pt)};
const guPts=()=>guM().reduce((a,p)=>a+p.pt,0),guR=()=>gu().g?gRang(guPts()):0,guB=()=>gu().g?gBonus(guR()):{places:0,ecl:0,xp:0,att:0,gem:0,aura:false};
const guDon=()=>{const d={};for(const u of G_UP)d[u[0]]=guM().reduce((a,p)=>a+(Number(p.d[u[0]])||0),0);return d};
const gChef=()=>gu().g===gMoi(),gOff=()=>gChef()||!!guF()?.of.includes(gMoi()),gRole=(p,f=guF())=>p.id===gu().g? $T(797):f?.of.includes(p.id)? $T(798): $T(799);
// Semaine et jour remis à zéro ; la semaine passée est gardée pour la ligue
function guJour(){const q=gu(),s=semaine(),k=jour().k;if(s>q.w){q.w2=q.w;q.h2=gHh().pt;q.h=gH0();q.w=s;q.bd=0;q.cl=0;q.mi=[];q.cg=0;q.bp=0;q.aj={}}if(q.k!==k){q.k=k;q.na=0;q.ba=0}q.mi=q.mi||[];q.aj=q.aj||{};gHh();return q}
const gbPv=()=>{const s=semaine(),t=G_PV[guR()],f=guM().filter(p=>p.w===s).reduce((a,p)=>a+p.bd,0);return{t,f:Math.min(t,f),r:Math.max(0,t-f)}};
const guEnvoi=()=>{sauve();const q=gu();NET.saveGm({...moi(),n:prog.name,rr:prog.rr,g:q.g,ge:q.ge||0,pt:q.pt,d:q.d,w:q.w,bd:Math.round(q.bd),h:gHh(),w2:q.w2||0,h2:q.h2||0,ev:(q.ev||[]).map(([t,k,v])=>({t,k,v})),ms:(q.ms||[]).map(([t,x])=>({t,x})),ac:q.ac||[],dm:q.dm||'',jr:q.jr||0,z:{cl:q.cl||0,mi:q.mi||[],cg:q.cg||0,bp:q.bp||0,lp:q.lp||0,pr:q.pr||0,st:q.st||0,aj:q.aj||{},k:q.k||0,na:q.na||0,ba:q.ba||0}});pub()};
const shG=`<span class="shg">${META.sh}</span>`;
// Éclats de guilde : monnaie à part, le mode META garde les siens
function geGain(n){if(!gu().g||!n)return 0;const x=Math.round(n*(100+guB().ecl+2*gNiv(guDon().s).l)/100);gu().ge=(gu().ge||0)+x;return x}
const gPts=n=>{gu().pt+=n;gHh().pt+=n},gEv=(k,v=0)=>{const q=gu();q.ev=[[Date.now(),k,v],...(q.ev||[])].slice(0,8)};
function guPt(n,s,k){if(!gu().g||!n)return;guJour();gPts(n);gHh().v+=n;gHh().k+=k;s.gex=(s.gex||0)+geGain(n*GE_VAG);guEnvoi()}
function guFin(w){if(!gu().g)return;guJour();gHh().g++;if(w>(gu().rv||0)){gu().rv=w;if(w>=10)gEv('r',w)}guEnvoi()}
function guTake(v){const q=gu(),n=x=>Math.max(0,Number(x)||0);if(v&&v.g&&!q.g){q.g=String(v.g).slice(0,64);q.pt=n(v.pt);q.ge=Math.max(q.ge||0,n(v.ge));q.w=n(v.w);q.bd=n(v.bd);q.w2=n(v.w2);q.h2=n(v.h2);q.jr=n(v.jr);for(const u of G_UP)q.d[u[0]]=n(v.d?.[u[0]]);q.h=gH0();for(const k in q.h)q.h[k]=n(v.h?.[k]);const z=v.z||{};for(const k of['cl','cg','bp','lp','pr','st','k','na','ba'])q[k]=n(z[k]);q.mi=Array.isArray(z.mi)?[...z.mi]:[];q.aj={...z.aj};q.cv=Date.now();q.ev=(v.ev||[]).map(e=>[e.t,e.k,e.v]);q.ms=(v.ms||[]).map(e=>[e.t,String(e.x??G_PHR[e.i]??'')]);sauve()}else if(q.g&&(!v||v.g!==q.g||v.pt!==q.pt))guEnvoi()}
// Réglages du chef : gardés sur son téléphone et dans la fiche de la guilde
function gRegle(o){const q=gu(),f=guF();if(!gChef()||!f)return;const r={...gReg0()};for(const k in r)r[k]=f[k];q.reg=Object.assign(r,o);if(o.n)q.nom=o.n;if(o.bl)q.bl=o.bl;q.bl=blOk(q.bl)||blDe(f);delete q.reg.bl;const row={...q.reg,n:q.nom,e:q.emb||0,bl:q.bl};delete row.id;NET.saveG(row);if(NET.guilds)NET.guilds=NET.guilds.filter(g=>g.id!==gMoi()).concat({id:gMoi(),...row});sauve()}
function gEntrer(id,nom='',bl=''){const q=guJour(),re=q.sw===semaine();Object.assign(q,GU0(),{g:id,nom,emb:0,bl,ge:q.ge||0,k:q.k,na:q.na,w:semaine(),h:gH0(),w2:0,h2:0,ev:[],ms:[],ac:[],dm:'',reg:null,jr:Date.now(),...(re?{cl:1}:{mi:[],cg:0,bp:0,cl:0})});gEv(nom?'n':'j');guJour();guEnvoi()}
function gSortir(){const q=gu();Object.assign(q,GU0(),{ge:q.ge||0,k:q.k,na:q.na,w:q.w,cl:1,mi:[0,1,2,3,4,5],cg:2,bp:3,lp:semaine(),pr:q.pr,st:q.st,aj:q.aj,h:gH0(),h2:0,ev:[],ms:[],ac:[],reg:null,sw:semaine()});guEnvoi()}
// ma demande a été acceptée, ou j'ai été exclu
function gSuivi(){const q=gu();if(q.g){const f=(NET.guilds||[]).find(g=>g.id===q.g);if(f?.ex.includes(gMoi())){gSortir();q.av= $T(800);sauve()}return}
 if(!q.dm||!NET.guilds)return;const f=NET.guilds.find(g=>g.id===q.dm);if(!f){q.dm='';guEnvoi();return}if(f.ok.includes(gMoi())||(NET.gmem||[]).some(p=>p.g===f.id&&f.of.includes(p.id)&&p.ac.includes(gMoi()))){gEntrer(f.id);snd('recompense');if(demo)banner( $T(7), $T(801),3)}}
const gDem=()=>{const f=guF();return f&&gOff()?(NET.gmem||[]).filter(p=>!p.g&&p.dm===f.id&&!f.ok.includes(p.id)&&!(gu().ac||[]).includes(p.id)):[]};
// Ligue : toutes les guildes comparées sur les points gagnés dans la semaine
const wk=(p,s)=>p.w===s?p.h.pt:p.w2===s?p.h2:0;
const gLigue=s=>{const l=(NET.guilds||[]).map(x=>{const m=x.id===gu().g?guM():(NET.gmem||[]).filter(p=>p.g===x.id&&!x.ex.includes(p.id));return{...x,m:m.length,pt:m.reduce((a,p)=>a+p.pt,0),s:m.reduce((a,p)=>a+wk(p,s),0)}});if(gu().g&&!l.some(x=>x.id===gu().g))l.push({...guF(),id:gu().g,n:guF()?.n||gu().nom,m:guM().length,pt:guPts(),s:guM().reduce((a,p)=>a+wk(p,s),0)});return l.filter(x=>x.m).sort((a,b)=>b.s-a.s||b.pt-a.pt)};
const gLigGain=()=>{const q=guJour(),s=semaine()-1;if(!q.g||q.lp>=semaine()||q.w2!==s||!(q.h2>0))return null;const l=gLigue(s).filter(x=>x.s>0),i=l.findIndex(x=>x.id===q.g);return i<0?null:{i:i+1,n:l.length,g:i===0&&l.length>1?G_LIG[0]:i<3&&l.length>3?G_LIG[1]:G_LIG[2]}};
const gNom=r=>TIERS[r][0],gLot=l=>l.map(([k,v])=>k==='ge'? $T(717,[v]):k==='gem'? $T(187,[v]):k==='en'? $T(541,[v]):k==='cb'? $T(667,[v,v>1?'s':'']): $T(668,[v,v>1?'s':''])).join(', ');
// Cadeaux d'arrivée des membres : le serveur les compte par semaine
function bqCad(n){const w=semaine(),c=mo.bqc?.w===w?mo.bqc:mo.bqc={w,n:0};while(n-->0)bqF({o:'guilde',q:'cad',n:++c.n})}
const bqG=(q,n=1,x)=>bqF({o:'guilde',q,n,x});
const gDonne=l=>{for(const[k,v]of l)k==='ge'?gu().ge=(gu().ge||0)+v:donner([k,v])};
// Missions de la semaine : le total de tous les membres
const gMis=()=>{const s=semaine(),l=guM(),n=Math.max(1,l.length);return G_MIS.map(([k,b,ic],i)=>{const t=b*n,f=l.filter(p=>p.w===s).reduce((a,p)=>a+(p.h[k]||0),0);return{i,k,ic,t,f:Math.min(t,f),ok:f>=t,pr:gu().mi.includes(i)}})};
const gVu=()=>{const q=guJour(),p=gbPv();return Math.min(3,Math.floor(p.f/p.t*4))};
// Discussion : muets, joueurs masqués par moi et joueurs bloqués par le créateur du jeu ne sont plus lus
const gCache=p=>!p.me&&((mo.mq||[]).includes(p.id)||!!guF()?.mu.includes(p.id)||(NET.bloq||[]).includes(p.id)),gMuet=()=>!!guF()?.mu.includes(gMoi())||(NET.bloq||[]).includes(gMoi());
const gNeuf=()=>Math.max(0,...guM().filter(p=>!p.me&&!gCache(p)).flatMap(p=>p.ms.map(e=>e[0])));
let gMs='';
function gFil(){const fl=[],q=gu();for(const p of guM()){if(!gCache(p))for(const e of p.ms)fl.push([e[0],p,typeof e[1]==='number'?G_PHR[e[1]]:e[1],1]);for(const e of p.ev)fl.push([e[0],p,gEvT(e),0])}
 fl.sort((a,b)=>b[0]-a[0]);const n=gNeuf();if(n>(q.lu||0)){q.lu=n;sauve()}
 return fl.slice(0,40).map(([h,p,x,m])=>{const c=p.id+'|'+h,o=m&&!p.me&&gMs===c,s=(mo.sg||[]).some(e=>e.id===p.id&&e.t===h);return`<p class="${m?'ms':'ev'}${p.me?' me':''}">${m&&!p.me? `<button class="pts" data-b="G!${esc(c)}" aria-label="${$T(802)}">⋯</button>`:''}<b>${nomC(p)}</b> ${m?esc(x):x}<small>${gIlya(h)}</small></p>${o? `<div class="two msa"><button data-b="GX${esc(c)}"${s?' disabled':''}>${s? $T(804): $T(805)}</button><button data-b="GH${esc(p.id)}">${$T(803)}</button></div>`:''}`}).join('')|| `<p class="ct">${$T(806)}</p>`}
// Vu par le créateur du jeu seulement : messages signalés
const gSig=()=>{if(!NET.dev||!NET.sig?.length)return'';const g={};for(const e of NET.sig){const c=e.id+'|'+e.t;(g[c]||(g[c]={...e,c:new Set})).c.add(e.de)}const l=Object.values(g).sort((a,b)=>b.t-a.t).slice(0,20);return `<h3>${$T(807)} <small>${$T(675)}</small></h3>${l.map(e=>{const b=(NET.bloq||[]).includes(e.id);return `<div class="car li"><span><b>${esc(e.n)}</b><small>${gui(esc(e.x))}</small><small>${$T(808,[e.c.size,e.c.size>1?'s':''])}</small></span>${btn('GV'+esc(e.id),b? $T(809): $T(810),'discussion',b?'alt':'')}</div>`}).join('')}`};
function gEnvoyer(x){const q=gu();x=gFiltre(x);if(!x||gMuet())return 0;if(q.ms?.[0]&&Date.now()-q.ms[0][0]<3000){snd('refus');const e=$('gmsg');if(e)e.textContent= $T(811);return 0}q.ms=[[Date.now(),x],...(q.ms||[])].slice(0,8);guEnvoi();return 1}
const guPts2=()=>{const q=guJour(),m=gMis(),n=m.filter(x=>x.ok).length,b=gbPv(),moiOk=gHh().pt>0;return{acc:q.pr!==q.k||gDem().length>0||gNeuf()>(q.lu||0),boss:b.r>0&&q.na<guB().att+(q.ba||0)||b.r<=0&&q.bd>0&&!q.cl||q.bd>0&&gVu()>(q.bp||0),mis:moiOk&&(m.some(x=>x.ok&&!x.pr)||n>=3&&q.cg<1||n>=6&&q.cg<2),lig:!!gLigGain()}};
const guDot=()=>vip()&&gu().g?Object.values(guPts2()).some(Boolean):0;
let gT='acc',gA='',bE=null,gS='',gR=0,gV={ups:'am',lig:'sem'};
const gListe=l=>l.map(x=>{const q=gu(),b=gBonus(gRang(x.pt)),pl=x.m>=b.places,bas=prog.rr<x.rr,dm=q.dm===x.id,vi=x.mo===1||x.ex.includes(gMoi()),no=pl||bas||x.mo===2&&!dm;return `<div class="car li">${bla(x)}<span><b>${esc(x.n)}</b><small>${$T(812,[gNom(gRang(x.pt)),x.m,b.places,x.rr? $T(813,[rname(x.rr)]):''])}</small>${x.x?`<small class="dv">${gui(esc(x.x))}</small>`:''}</span>${btn((dm?'Gz':'Gj')+esc(x.id),dm? $T(166):pl? $T(814):x.mo===2? $T(815):bas? $T(816):vi? $T(817): $T(471),dm? $T(818):'',dm?'alt':'',no&&!dm)}</div>`}).join('');
// ---- blason : créer sa guilde, ou changer le blason. bE = { x: blason en cours, av: blason actuel, n: nom, t: onglet, c: famille d'emblèmes }
const bQ=()=>bE.x.split('.').map(Number),bMq=(q=bQ())=>[...(q[0]>=B_FL&&!mo.bf.includes(q[0])?[['bf',q[0],PRIX_BF, $T(1757)]]:[]),...(q[2]>=B_ML&&!mo.bm.includes(q[2])?[['bm',q[2],PRIX_BM, $T(1758)]]:[])];
function blEdit(msg){
 const q=bQ(),neuf=!bE.av,M=bMq(q),base=neuf?PRIX_G:PRIX_BL,tot=base+M.reduce((a,x)=>a+x[2],0),pareil=bE.x===bE.av,V=(i,p,a)=>{const l=q.slice();l[i]=p;return bla(l.join('.'),a)};
 const T=(i,n,on,pr,prix,vis,nom)=>`<button class="car ce bt1${on?' sel':''}${pr?' roy':''}" data-b="G%v${i}_${n}" aria-label="${nom} ${n+1}" aria-pressed="${on}">${vis}${pr?(prix?`<small class="pri">${bk('gem',18)}${prix}</small>`: `<small>${$T(583)}</small>`):''}</button>`;
 const P=(i,t)=>`<h3>${t}</h3><div class="bpal">${B_COL.map((c,n)=>`<button data-b="G%v${i}_${n}" style="--c:${c}" class="${q[i]===n?'on':''}" aria-label="${t} ${n+1}"></button>`).join('')}</div>`;
 const H={
  f:()=>{const g=(a,b,pr)=>Array.from({length:b-a},(_,k)=>k+a).map(n=>T(0,n,q[0]===n,pr,pr&&!mo.bf.includes(n)&&PRIX_BF,V(0,n,62), $T(1759))).join('');return `<div class="g4">${g(0,B_FL)}</div><h3>${$T(1760)} <small>${$T(1761)}</small></h3><div class="g4">${g(B_FL,B_NF,1)}</div>`},
  b:()=>`<div class="g4">${B_FOND.map((_,n)=>T(1,n,q[1]===n,0,0,V(1,n,62), $T(1762))).join('')}</div>`,
  m:()=>{const[a,b]=[[0,16],[16,32],[32,48]][bE.c],pr=bE.c===2;return`<div class="ss s3">${[ $T(1763), $T(1764), $T(1765)].map((n,i)=>`<button data-b="G%c${i}" class="${bE.c===i?'a':''}">${n}</button>`).join('')}</div>${pr? `<p class="ct"><small>${$T(1766)}</small></p>`:''}<div class="g4">${Array.from({length:b-a},(_,k)=>k+a).map(n=>T(2,n,q[2]===n,pr,pr&&!mo.bm.includes(n)&&PRIX_BM,blm(n,58,B_COL[q[5]]), $T(1767))).join('')}</div>`},
  c:()=>P(3, $T(1762))+P(4, $T(1768))+(q[2]<B_ML?P(5, $T(1767)):'')+(q[0]<B_FL? `<h3>${$T(1769)}</h3><div class="g5">${B_MET.map((m,n)=>`<button class="car ce bt1${q[6]===n?' sel':''}" data-b="G%v6_${n}">${V(6,n,46)}<small>${m[0]}</small></button>`).join('')}</div>`:'')+(q[0]>=B_FL||q[2]>=B_ML? `<p class="ct"><small>${$T(1770)}</small></p>`:'')};
 const v=$('gnom')?.value;if(v!==undefined&&neuf)bE.n=v;
 ecran('gu',neuf? $T(819): $T(1771), `<div class="bvue">${neuf?bla(bE.x,104):`${bla(bE.av,76)}<i>➜</i>${bla(bE.x,104)}`}<div>${neuf? `<input id="gnom" maxlength="18" placeholder="${$T(820)}" aria-label="${$T(820)}">`:''}<button class="bt alt" data-b="G%h"><b>${$T(1772)}</b></button></div></div>`,
  `<div class="ong n4 on3">${[['f', $T(1759)],['b', $T(1762)],['m', $T(1767)],['c', $T(1773)]].map(([k,n])=>`<button data-b="G%t${k}" class="${bE.t===k?'a':''}"><b>${n}</b></button>`).join('')}</div>`,H[bE.t](),msg,'bl'+bE.t+bE.c);
 if(neuf)$('gnom').value=bE.n;
 $('mbox').insertAdjacentHTML('beforeend', `<p class="bdt">${[[neuf? $T(1775): $T(1776),base],...M.map(x=>[x[3],x[2]])].map(([t,p])=>`${t} : <b>${nb(p)}</b>`).join('<br>')}<br><span class="gold2">${$T(1774,[gSolde()])}</span></p><div class="pbas">${btn('G%x', $T(12),'','alt')}${btn('G%o',gA==='%'? $T(233):neuf? $T(823): $T(186),g100(tot),gA==='%'?'ask':'',pareil)}</div>`)}
async function blActs(a){
 const k=a[0],x=a.slice(1);if(k==='n'){gA='';const f=guF(),g=gu().g&&gChef()&&f;bE=g?{x:blDe(f),av:blDe(f),t:'f',c:0,n:''}:{x:blHas(mo),t:'f',c:0,n:''};guilde();return}
 if(!bE)return;if(k!=='o')gA='';if(k==='x'){bE=null;guilde();return}
 if(k==='t')bE.t=x;else if(k==='c')bE.c=+x;else if(k==='h')bE.x=blHas(mo);else if(k==='v'){const[i,n]=x.split('_').map(Number),q=bQ();q[i]=n;bE.x=blOk(q.join('.'))||bE.x}
 else if(k==='o'){
  const neuf=!bE.av,base=neuf?PRIX_G:PRIX_BL,M=bMq(),tot=base+M.reduce((s,q)=>s+q[2],0);if(neuf)bE.n=$('gnom').value;const nom=gFiltre(bE.n.slice(0,18));
  if(neuf&&nom.length<3){snd('refus');guilde(gT, $T(944));return}if(!gOk(tot)){snd('refus');guilde(gT, $T(795,[nb(tot-prog.gem)]));return}
  if(gA!=='%'){gA='%';guilde();return}gA='';const bl=bE.x; // payé seulement après la deuxième touche
  for(const[t,n,p]of M){if(bq.on){if(!await bqDir({o:'achat',a:t,n})){if(mode==='guilde')guilde();return}}else{gPaie(p);sauve()}gratis(()=>{if(!mo[t].includes(n))mo[t].push(n)})}
  if(bq.on){if(!await bqDir({o:'achat',a:neuf?'guilde':'blason'})){if(mode==='guilde')guilde();return}}else{gPaie(base);sauve()}
  bE=null;snd('recompense');if(neuf){gEntrer(gMoi(),nom,bl);gRegle({...gReg0(),n:nom,bl});guilde('acc', `<b class="pos">${$T(945)}</b>`)}else{gR=0;gRegle({bl});guilde('acc', `<b class="pos">${$T(1777)}</b>`)}return}
 guilde()}
function guilde(t=gT,msg){
 if(!vip()){metaVip(1);return}
 gSuivi();gT=t;mode='guilde';bRet=0;const q=guJour(),f=guF(),tous=guM(),r=guR(),B=guB();if(q.av){msg=`<b class="gold2">${q.av}</b>`;q.av='';sauve()}
 if(!q.g||!f&&NET.guilds){const l=(NET.guilds||[]).map(x=>{const m=(NET.gmem||[]).filter(p=>p.g===x.id&&!x.ex.includes(p.id));return{...x,m:m.length,pt:m.reduce((a,p)=>a+p.pt,0)}}).filter(x=>x.m).sort((a,b)=>b.pt-a.pt);
  if(bE){blEdit(msg);return}
  ecran('gu', $T(515),'','', `${q.g? `<p class="ct"><b class="gold2">${$T(822)}</b></p>`:''}<button class="big" data-b="G%n">${$T(819)}<small>${g100(PRIX_G)}</small></button><p class="ct"><small>${$T(1778)}</small></p><h3>${$T(821)}</h3>${gListe(l)||`<p class="ct">${NET.off? $T(824):NET.guilds? $T(825): $T(826)}</p>`}`,msg,'gu0');return}
 if(bE&&gChef()){blEdit(msg);return}bE=null;
 const pt=guPts(),nx=G_SEUIL[r+1],pv=gbPv(),d=guDon(),on=NET.lobby().filter(p=>!p.me&&p.gi===q.g),s=semaine(),bs=gBoss(s),P=guPts2(),enL=p=>p.me||on.some(o=>o.n===p.n),sous=(k,l)=>`<div class="ss s2">${l.map(([v,n])=>`<button data-b="G=${k}${v}" class="${gV[k]===v?'a':''}">${n}</button>`).join('')}</div>`,fin= `<p class="ct">${$T(827,[gJours()])}</p>`;
 const H={
  acc:()=>{
   if(gR&&gChef())return `<div class="car"><h3>${$T(192)}</h3><div class="li">${bla(f,64)}<span><b>${$T(1779)}</b><small>${$T(1780)}</small></span>${btn('G%n', $T(186),g100(PRIX_BL))}</div><small>${$T(828)}</small><div class="code"><input id="gnom" maxlength="18" value="${esc(f.n)}" aria-label="${$T(828)}"></div><small>${$T(829)}</small><div class="code"><input id="gdev" class="lib" maxlength="80" value="${esc(f.x)}" placeholder="${$T(830)}" aria-label="${$T(829)}"></div><small>${$T(831)}</small><div class="ss">${[ $T(834), $T(835), $T(815)].map((n,i)=>`<button data-b="Go${i}" class="${f.mo===i?'a':''}">${n}</button>`).join('')}</div><small>${$T(832)}</small><div class="ss">${G_MIN.map(([v,n])=>`<button data-b="Gm${v}" class="${f.rr===v?'a':''}">${n}</button>`).join('')}</div><button class="big" data-b="Gw">${$T(833)}</button></div>`;
   const inv=on.filter(p=>p.gc),dem=gDem(),g=q.pr===q.k;
   return `${f.x||gChef()? `<div class="car dvc"><small>${$T(829)}</small><p>${f.x?esc(f.x): $T(840)}</p>${gChef()?btn('Gp', $T(192),'','alt'):''}</div>`:''}${dem.map(p=> `<div class="car li roy"><span><b>${$T(841,[nomC(p)])}</b><small>${rname(p.rr)}</small></span>${btn('Ga'+esc(p.id), $T(842),'','',tous.length>=B.places)}</div>`).join('')}${inv.map(p=> `<div class="car li roy">${bk('coeur',40)}<span><b>${$T(843,[nomC(p)])}</b></span>${btn('Gi'+p.gc, $T(471))}</div>`).join('')}\n   <div class="car li">${bk('cadeau',40)}<span><b>${$T(836)}</b><small>${g? $T(844,[q.st,q.st>1?'s':'']): $T(845,[gPres(gSerie(q))])}</small></span>${btn('Gy',g? $T(846): $T(847),'','',g)}</div><button class="big alt" data-b="Gh">${$T(837)}<small>${$T(838)}</small></button>\n   <h3>${$T(839)}</h3>${gMuet()? `<p class="ct"><b class="gold2">${$T(848)}</b></p>`: `<div class="code"><input id="gtx" class="lib" maxlength="${G_TXT}" autocomplete="off" enterkeyhint="send" placeholder="${$T(849)}" aria-label="${$T(850)}"><button data-b="GM">${$T(851)}</button></div><div class="phr">${G_PHR.map((x,i)=>`<button data-b="Gs${i}">${x}</button>`).join('')}</div>${q.ms?.length?'': `<p class="ct"><small>${$T(852)}</small></p>`}`}<div class="fil">${gFil()}</div>${gSig()}`},
  membres:()=> `<h3>${$T(853)} <small>${$T(854,[tous.length,B.places,on.length+1])}</small></h3>${tous.map((p,i)=>{const o=gS===p.id,don=G_UP.reduce((a,u)=>a+(p.d[u[0]]||0),0),h=p.w===s?p.h:gH0();return `<button class="lr gmb${lrC(p)}" data-b="Gu${esc(p.id)}" aria-expanded="${o}"><b>${i+1}</b>${badge(p.rr)}<span>${nomJ(p)}<small>${gRole(p,f)}, ${enL(p)? `<b class="pos">${$T(857)}</b>`: $T(858)}</small></span><em><b>${nb(p.pt)}</b><small>${$T(856)}</small></em></button>${o? `<div class="car det"><div class="g3"><span><b>${nb(h.pt)}</b><small>${$T(859)}</small></span><span><b>${nb(h.v)}</b><small>${$T(860)}</small></span><span><b>${fmt(don)}</b><small>${$T(861)}</small></span></div>${p.me?'':`<div class="two"><button data-b="GH${esc(p.id)}">${(mo.mq||[]).includes(p.id)? $T(862): $T(863)}</button>${gChef()?`<button data-b="GU${esc(p.id)}">${f.mu.includes(p.id)? $T(864): $T(865)}</button>`:''}</div>`}${gChef()&&!p.me?`<div class="two"><button data-b="Gf${esc(p.id)}"${!f.of.includes(p.id)&&f.of.length>=4?' disabled':''}>${f.of.includes(p.id)? $T(866): $T(867)}</button><button data-b="Gk${esc(p.id)}">${gA==='k'+p.id? $T(310): $T(868)}</button></div>`:''}</div>`:''}`}).join('')}<p class="ct"><small>${$T(855)}</small></p><button class="bt alt" data-b="Gq"><b>${gA==='q'?gChef()? $T(869): $T(870):gChef()? $T(871): $T(872)}</b>${gA==='q'? `<small>${$T(873)}</small>`:''}</button>`,
  boss:()=>{const a=B.att+(q.ba||0)-q.na,v=gVu(),t=bs[2];return `<div class="car roy bos" style="--k:${bs[1]}"><h3>${bs[0]}</h3><canvas id="gbc" width="300" height="220"></canvas><i class="pg"><i style="width:${pv.r/pv.t*100}%;background:#e0452f"></i></i><small>${$T(874,[fmt(pv.r),fmt(pv.t),gJours()])}</small><p class="fai"><b class="t${t}">${$T(875,[TN[t]])}</b><br><small>${$T(876,[bs[3]])}</small></p>${pv.r>0?btn('Gb', $T(881),a>0? $T(882,[a,a>1?'s':'']): $T(883,[demain()]),'',a<1):q.bd>0?btn('Gr',q.cl? $T(884): $T(885),gLot([['ge',B.ge],['gem',B.gem],['cb',B.cb],...(B.co?[['co',1]]:[])]),'',q.cl): `<p class="ct">${$T(886)}</p>`}</div>\n   <div class="car"><b>${$T(877)}</b><div class="g3 pal">${G_PAL.map((x,i)=>btn('Gg'+i,`${25*(i+1)} %`,(q.bp||0)>i?$M( $T(887)): $T(888,[x]),'',!(v>i&&q.bd>0&&(q.bp||0)===i))).join('')}</div><small>${$T(878)}</small></div>\n   <p class="ct">${$T(879,[GB_PREP,GB_T])}</p><h3>${$T(880)}</h3>${tous.filter(p=>p.w===s&&p.bd>0).sort((a,b)=>b.bd-a.bd).map((p,i)=>`<div class="lr${lrC(p)}"><b>${i+1}</b><span>${nomJ(p)}${i?'': `<small class="gold2">${$T(889)}</small>`}</span><em><b>${fmt(p.bd)}</b></em></div>`).join('')|| `<p class="ct">${$T(890)}</p>`}`},
  mis:()=>{const m=gMis(),n=m.filter(x=>x.ok).length,act=gHh().pt>0;return `<p class="ct">${$T(891,[act?'': `<b class="gold2">${$T(894)}</b>`])}</p><div class="car roy"><b>${$T(892)}</b><i class="pg"><i style="width:${n/6*100}%"></i></i><small>${$T(893,[n])}</small><div class="two">${btn('Gx1',q.cg>=1? $T(895): $T(1715),gLot(G_COF[0]),'',!(act&&n>=3&&q.cg<1))}${btn('Gx2',q.cg>=2? $T(895): $T(1716),gLot(G_COF[1]),'',!(act&&n>=6&&q.cg===1))}</div></div>${m.map(x=> `<div class="car li gmi">${pic(x.ic)}<span><b>${gMisT(x.k,nb(x.t))}</b><i class="pg"><i style="width:${x.f/x.t*100}%"></i></i><small>${$T(896,[nb(x.f),nb(x.t),nb(gHh()[x.k]||0)])}</small></span>${btn('Gn'+x.i,x.pr? $T(895):`+${G_MISG}`,x.pr?'':$M( $T(897)),'',!(x.ok&&!x.pr&&act))}</div>`).join('')}${fin}`},
  ups:()=> `${sous('ups',[['am', $T(899)],['bo', $T(0)]])}<div class="car li">${shG}<span><b>${$T(717,[nb(q.ge||0)])}</b><small>${$T(898)}</small></span></div>${gV.ups==='bo'?`${G_BOU.map((o,i)=>{const[n,ic,pr,g,rg,mx,tx]=o,ach=q.aj[i]||0,a=g[0]==='au'?mo.au.includes(g[1]):g[0]==='ti'&&mo.ti.includes(g[1]),eq=a&&(g[0]==='au'?mo.uau===g[1]:mo.ut===g[1]),lk=r<rg,out=!a&&mx&&ach>=mx;return`<div class="car li">${g[0]==='au'?`<canvas class="gt" width="156" height="170" style="width:58px;height:63px" data-au="${g[1]}"></canvas>`:bk(ic,44)}<span><b>${n}</b><small>${tx}${mx? $T(900,[mx-ach,mx-ach>1?'s':'',g[0]==='att'? $T(901): $T(902)]):''}</small></span>${btn((a?'GE':'GB')+i,eq? $T(903):a? $T(508):lk?gNom(rg):out? $T(904):gA==='b'+i? $T(233):nb(pr),a?'':lk? $T(905):$M( $T(897)),gA==='b'+i?'ask':'',eq||!a&&(lk||out||(q.ge||0)<pr))}</div>`}).join('')}`
   : `<p class="ct">${$T(906)}</p>${G_UP.map(u=>{const n=gNiv(d[u[0]]),lk=r<(u[5]||0);return`<div class="car gup${lk?' ferm':''}"><div class="li">${pic(u[2])}<span><b>${u[1]} <i>${lk? $T(907,[gNom(u[5])]): $T(908,[n.l,G_MAX])}</i></b><small>${n.l?u[3](n.l): $T(909)}${n.l<G_MAX? $T(910,[u[3](n.l+1)]):''}</small></span></div>${lk?'':`${n.c? `<i class="pg"><i style="width:${n.d/n.c*100}%"></i></i><small>${$T(911,[nb(n.d),nb(n.c)])}</small>`:''}<div class="g3">${n.c?G_DON.map(x=>btn(`Gd${u[0]}${x}`,`+${nb(x)}`,'','',(q.ge||0)<x)).join(''): `<b class="pos">${$T(912)}</b>`}</div>`}</div>`}).join('')}`}`,
  lig:()=>{const G=gLigGain(),l=gLigue(s);return`${sous('lig',[['sem', $T(913)],['ran', $T(914)]])}${gV.lig==='ran'? `<p class="ct">${$T(915)}</p>${G_SEUIL.map((x,i)=>{const b=gBonus(i),up=G_UP.filter(u=>i&&u[5]===i).map(u=>u[1]);return `<div class="car rgg${i===r?' roy':''}"><b style="color:${TIERS[i][1]}">${gNom(i)}</b><small>${$T(916,[nb(x)])}</small><span>${$T(917,[b.places,b.ecl? $T(918,[b.ecl]):'',b.xp? $T(919,[b.xp]):'',b.att,gLot([['ge',b.ge],['gem',b.gem],['cb',b.cb],...(b.co?[['co',1]]:[])]),up.length? ` ${$T(920,[up.join(' et ')])}`:'',i===3? ` ${$T(921)}`:''])}</span></div>`}).join('')}`
   : `${G? `<div class="car roy">${$T(924,[G.i===1?'1re':G.i+'e',G.n,btn('Gl', $T(885),gLot(G.g))])}</div>`:''}<p class="ct">${$T(922)}</p>${l.slice(0,50).map((x,i)=> `<div class="lr${x.id===q.g?' me':''}"><b>${i+1}</b><i class="gee">${bla(x)}</i><span>${esc(x.n)}<small>${$T(925,[gNom(gRang(x.pt)),x.m,x.m>1?'s':''])}</small></span><em><b>${nb(x.s)}</b><small>${$T(856)}</small></em></div>`).join('')}<div class="car"><small>${$T(923,[gLot(G_LIG[0]),gLot(G_LIG[1]),gLot(G_LIG[2])])}</small></div>${fin}`}`}};
 ecran('gu',esc(f?.n|| $T(204)), `<div class="sol gs">${bla(f||{},48)}<span><b style="color:${TIERS[r][1]}">${gNom(r)}</b><i class="pg"><i style="width:${nx?(pt-G_SEUIL[r])/(nx-G_SEUIL[r])*100:100}%"></i></i><small>${$T(926,[nb(pt),nx?` / ${nb(nx)}`:'',tous.length,tous.length>1?'s':''])}</small></span></div>`,`<div class="ong n6">${[['acc', $T(927),'tresor'],['membres', $T(853),'ti'],['boss', $T(99),'coeur'],['mis', $T(928),'cadeau'],['ups', $T(929),'g3'],['lig', $T(930),'vip']].map(([k,n,i])=>`<button data-b="Gt${k}" class="${k===t?'a':''}${P[k]?' pt':''}">${bk(i,28)}<b>${n}</b></button>`).join('')}</div>`,(H[t]||H.acc)(),msg,'gu'+t+(gV[t]||''));
 const c=$('gbc');if(c){const x=c.getContext('2d');x.globalAlpha=.55;x.drawImage(halo(bs[1]),0,20,300,200);x.globalAlpha=pv.r>0?1:.4;foe(x,15,4,1,150,205,180)}}
const gSerie=q=>{const d=new Date();d.setDate(d.getDate()-1);return q.pr===d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()?(q.st||0)+1:1};
const gJours=()=>{const h=Math.ceil(finSem()/36e5);return h>47? $T(1803,[Math.floor(h/24)]):enDuree(finSem()/1000)};
const gIlya=t=>{const m=Math.max(0,Math.floor((Date.now()-t)/6e4));return m<1? $T(931):m<60? $T(932,[m]):m<1440? $T(933,[Math.floor(m/60)]): $T(934,[Math.floor(m/1440)])};
const gEvT=([,k,v])=>({n: $T(935),j: $T(936),d: $T(937,[nb(v)]),a: $T(938,[fmt(v)]),t: $T(939),r: $T(940,[v]),p: $T(941),c: $T(942)})[k]||'';
async function guildeActs(a){
 const k=a[1],x=a.slice(2),q=guJour(),mien=gMoi(),f=guF(),plein=e=>{snd('refus');guilde(gT,e)},gagne=(l,t)=>{gDonne(l);guEnvoi();snd('recompense');guilde(gT,`<b class="pos">${t|| `${$T(943)} `+gLot(l)}</b>`)};if(k!=='q'&&k!=='k'&&k!=='B'&&k!=='%')gA='';
 if(k==='t'){gR=0;gS='';guilde(x,'');return}
 if(k==='='){const s=x.startsWith('ups')?'ups':'lig';gV[s]=x.slice(3);guilde(s,'');return}
 if(k==='%'){blActs(x);return}
 if(k==='j'){const g=(NET.guilds||[]).find(g=>g.id===x);if(!g||prog.rr<g.rr||g.mo===2)return;if(g.mo===1||g.ex.includes(mien)){q.dm=x;guEnvoi();guilde(gT, $T(946));gSuivi();if(q.g)guilde('acc','');return}gEntrer(x);snd('recompense');guilde('acc', `<b class="pos">${$T(947)}</b>`);return}
 if(k==='z'){q.dm='';guEnvoi();guilde(gT,'');return}
 if(k==='q'){if(gA!=='q'){gA='q';guilde();return}gA='';if(gChef()){NET.delG();if(NET.guilds)NET.guilds=NET.guilds.filter(g=>g.id!==mien)}gSortir();guilde('acc','');return}
 if(!q.g||!f)return;
 if(k==='p'){gR=!gR;guilde('acc','');return}
 if(k==='o'||k==='m'||k==='w'){const n=gFiltre($('gnom').value.slice(0,18)),o={x:gFiltre($('gdev').value.slice(0,80))};if(n.length>2)o.n=n;if(k==='o')o.mo=+x;if(k==='m')o.rr=+x;gRegle(o);if(k==='w'){gR=0;snd('clic')}guilde('acc',k==='w'? `<b class="pos">${$T(948)}</b>`:'');return}
 if(k==='a'){if(guM().length>=guB().places||!gOff())return;if(gChef())gRegle({ok:[...f.ok.filter(i=>i!==x),x].slice(-40),ex:f.ex.filter(i=>i!==x)});else{q.ac=[...(q.ac||[]),x].slice(-20);guEnvoi()}snd('clic');guilde('acc', `<b class="pos">${$T(949)}</b>`);return}
 if(k==='y'){if(q.pr===q.k)return;q.st=gSerie(q);q.pr=q.k;gPts(2);gHh().p++;gEv('p');gagne([['ge',gPres(q.st)]]);return}
 if(k==='s'||k==='M'){const e=$('gtx'),v=e?.value||'';if(gEnvoyer(k==='s'?G_PHRF[+x]:v)){if(k==='M'&&e){e.value='';$('gmsg').textContent=''}const l=document.querySelector('.fil');if(l)l.innerHTML=gFil()}return}
 if(k==='!'){gMs=gMs===x?'':x;const l=document.querySelector('.fil');if(l)l.innerHTML=gFil();return}
 if(k==='X'){const i=x.lastIndexOf('|'),id=x.slice(0,i),t=+x.slice(i+1),p=guM().find(p=>p.id===id),m=p?.ms.find(e=>e[0]===t);if(!m||(mo.sg||[]).some(e=>e.id===id&&e.t===t))return;mo.sg=[{id,n:p.n,x:m[1],t},...(mo.sg||[])].slice(0,20);sauve();NET.saveSg({l:mo.sg});gMs='';guilde(gT, $T(950));return}
 if(k==='H'){const a=mo.mq||[];mo.mq=a.includes(x)?a.filter(i=>i!==x):[...a,x].slice(-200);sauve();gMs='';guilde(gT,a.includes(x)? $T(951): $T(952));return}
 if(k==='U'){if(!gChef()||x===mien)return;gRegle({mu:f.mu.includes(x)?f.mu.filter(i=>i!==x):[...f.mu,x].slice(-40)});guilde('membres','');return}
 if(k==='V'){if(!NET.dev)return;const a=NET.bloq||[];NET.bloq=a.includes(x)?a.filter(i=>i!==x):[...a,x].slice(-500);NET.saveMod(NET.bloq);guilde(gT,'');return}
 if(k==='u'){gS=gS===x?'':x;guilde('membres','');return}
 if(k==='f'){if(!gChef())return;gRegle({of:f.of.includes(x)?f.of.filter(i=>i!==x):[...f.of,x].slice(0,4)});guilde('membres','');return}
 if(k==='k'){if(!gChef()||x===mien)return;if(gA!=='k'+x){gA='k'+x;guilde();return}gA='';gS='';gRegle({ex:[...f.ex,x].slice(-60),of:f.of.filter(i=>i!==x),ok:f.ok.filter(i=>i!==x)});guilde('membres', $T(953));return}
 if(k==='d'){const u=x[0],n=+x.slice(1),U=G_UP.find(y=>y[0]===u);if(!U||guR()<(U[5]||0)||!G_DON.includes(n)||(q.ge||0)<n||gNiv(guDon()[u]).l>=G_MAX)return;const l=gNiv(guDon()[u]).l;q.ge-=n;q.d[u]=(q.d[u]||0)+n;gHh().d+=n;if(q.ev?.[0]?.[1]==='d'&&Date.now()-q.ev[0][0]<36e5)q.ev[0]=[Date.now(),'d',q.ev[0][2]+n];else gEv('d',n);guEnvoi();const m=gNiv(guDon()[u]).l;snd(m>l?'niveau-pass':'achat-gemmes');guilde('ups',`<b class="pos">${m>l? `${$T(954)} `+m+ ` ${$T(955)}`: $T(956,[nb(n)])}</b>`);return}
 if(k==='B'){const i=+x,o=G_BOU[i];if(!o)return;const[,,pr,g,rg,mx]=o;if(guR()<rg||mx&&(q.aj[i]||0)>=mx||(q.ge||0)<pr)return;if(gA!=='b'+i){gA='b'+i;guilde();return}gA='';if(g[0]==='att'){if((q.ba||0)>=1)return plein( $T(957));q.ba=(q.ba||0)+1}else if(g[0]==='au'){mo.au.push(g[1]);mo.uau=g[1]}else if(g[0]==='ti'){mo.ti.push(g[1]);mo.ut=g[1];envoi()}else donner(g);if(g[0]!=='att')bqG('b'+i,(q.aj[i]||0)+1);q.ge-=pr;if(mx&&g[0]!=='att')q.aj[i]=(q.aj[i]||0)+1;guEnvoi();snd('achat-gemmes');guilde('ups', `<b class="pos">${$T(958,[o[0]])}</b>`);return}
 if(k==='E'){const g=G_BOU[+x]?.[3];if(g?.[0]==='au'&&mo.au.includes(g[1]))mo.uau=g[1];else if(g?.[0]==='ti'&&mo.ti.includes(g[1])){mo.ut=g[1];envoi()}guEnvoi();guilde('ups','');return}
 if(k==='n'){const m=gMis()[+x];if(!m?.ok||m.pr||!(gHh().pt>0))return;q.mi.push(+x);gagne([['ge',G_MISG]]);return}
 if(k==='x'){const n=+x;if(gMis().filter(y=>y.ok).length<n*3||q.cg!==n-1||!(gHh().pt>0))return;q.cg=n;bqG('x'+n);gagne(G_COF[n-1]);return}
 if(k==='g'){const i=+x;if(!(gVu()>i&&q.bd>0&&(q.bp||0)===i))return;q.bp=i+1;gagne([['ge',G_PAL[i]]]);return}
 if(k==='l'){const G=gLigGain();if(!G)return;q.lp=semaine();bqG('l',1,G_LIG.indexOf(G.g));gagne(G.g);return}
 if(k==='b'){const pv=gbPv();if(q.na>=guB().att+(q.ba||0)||!(pv.r>0))return;q.na++;gPts(10);gHh().a++;guEnvoi();const s=metaGame(metaK(),META.data().lv);closeM();start(gbGame(s,guDon(),pv.r,pv.t,semaine()));const b=gBoss(semaine());banner(b[0], $T(959,[TN[b[2]]]),4);return}
 if(k==='r'){if(q.cl||!(q.bd>0)||gbPv().r>0)return;q.cl=1;const B=guB();bqG('r',1,guR());gagne([['ge',B.ge],['gem',B.gem],['cb',B.cb],...(B.co?[['co',1]]:[])], $T(960));return}
 if(k==='h'){duo();const c=Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join('');duoEnter(c,1).then(()=>{if(NET.duo)NET.pub({gc:c})});return}
 if(k==='i'){duo();duoEnter(x,0)}
 if(k==='v'){closeM();menu();guilde('boss','')}}
function gbFin(){const q=guJour(),b=S.gb,ok=b.sem===q.w;if(S.over===2)b.fait=b.reste;const f=Math.max(0,Math.round(b.fait||0));mode='end';snd(S.over===2?'victoire':'defaite');let gx=0;if(ok){q.bd+=f;gx=geGain(GE_ATT);if(f)gEv('a',f);if(S.over===2)gEv('t');guEnvoi()}const pv=gbPv(),top=Object.entries(S.dealt).sort((x,y)=>y[1]-x[1]).slice(0,3);
 modal( `<h2>${S.over===2||!(pv.r>0)? $T(964): $T(965)}</h2><p class="ct gain"><b>${$T(961,[fmt(f)])}</b></p>${gx? `<p class="ecl">${$T(966,[shG,gx])}</p>`:''}<p>${$T(962,[ok?S.over===1? $T(967,[Math.ceil(b.t)]): $T(968): $T(969),fmt(pv.r)])}</p>${top.length? `<p>${$T(970,[top.map(([k,v])=>`<b>${nm(k)}</b> (${fmt(v)})`).join(', ')])}</p>`:''}<button class="big alt" data-b="Gv">${$T(963)}</button>`)}
let gVuN=-1;NET.onGuilde=()=>{{const n=gNeuf();if(gVuN>=0&&n>gVuN)snd('message');gVuN=n}if(NET.guilds&&NET.gmem)gSuivi();if(mode!=='guilde')return;const e=document.activeElement;if(e?.id==='gtx'&&!gMuet()){const l=document.querySelector('.fil');if(l)l.innerHTML=gFil()}else if(gMuet()||e?.tagName!=='INPUT'&&!$('gtx')?.value)guilde()};NET.onGm=guTake;
addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.id==='gtx'){e.preventDefault();guildeActs('GM')}});
// ---- pass de combat ----
function passe0(){const q=mo.pass,s=saison().n;if(!(q.s>=s)){if(q.s)for(const [n,p] of passDu(q))passPrend(n,p,q);mo.pass={s,xp:0,pr:0,f:[],p:[],b:0};sauve()}return mo.pass} // nouvelle saison : ce qui restait à prendre est donné
const passNiv=q=>Math.min(P_NIV,Math.floor(q.xp/P_XP)),passBon=q=>Math.max(0,Math.floor((q.xp-P_NIV*P_XP)/P_BON)-(q.b||0));
function passDu(q=passe0()){const l=[];for(let n=1;n<=passNiv(q);n++){if(!q.f.includes(n))l.push([n,0]);if(q.pr&&!q.p.includes(n))l.push([n,1])}for(let i=passBon(q);i-->0;)l.push([P_NIV+1,0]);return l}
// Pass premium prêté pendant la phase de test : ses cadeaux sont montrés mais pas donnés (tout est déjà débloqué)
function passPrend(n,p,q=passe0()){const dit=i=>bqF({o:'pass',s:q.s,xp:q.xp,l:[[n,p?1:0,i]]});if(n>P_NIV){q.b=(q.b||0)+1;dit(q.b);return donner(['cb',1])}(p?q.p:q.f).push(n);const w=passGain(n,p,q.s);if(p&&test()&&mo.tst?.pr===q.s){sauve();return w}const g=donner(w);dit(w[1]===undefined&&g[0]===w[0]?g[1]:undefined);return g}
const misDu=()=>{const d=jour();return missions(d.k).filter(([t,c],i)=>!d.r[i]&&d.m[t]>=c&&(i<2||vip())).length};
// XP des vagues tenues et missions, mises à jour à chaque vague puis à la fin. px, ms : ce qui est déjà compté pour cette partie.
let nivP=0;
function passXp(s,fini=1){if(!compte(s))return 0;const w=Math.floor(vg(s))-(fini?0:1),x=Math.max(0,w-(s.px||0)),q=s.ms||(s.ms={k:0,a:0}),m=jour().m;
 if(x){s.px=w;const g=Math.round(x*10*(1+guB().xp/100)),nv=passNiv(passe0());passe0().xp+=g;if(passNiv(passe0())>nv)nivP=1;s.pxx=(s.pxx||0)+g;m.w+=x;guPt(x,s,Math.max(0,s.kills-q.k))}m.k+=Math.max(0,s.kills-q.k);q.k=s.kills;m.a+=Math.max(0,(s.ach||0)-q.a);q.a=s.ach||0;m.m=Math.max(m.m,Math.floor(vg(s)));sauve();return s.pxx??(s.px||0)*10}
function passFin(){if(mode!=='end'||!compte(S))return;const x=passXp(S);let av=0;if(nivP){nivP=0;setTimeout(()=>mode==='end'&&snd('niveau-pass'),5200)}if(!S.fini){S.fini=1;av=1;prog.nj=nJ()+1;suivi(1);jour().m.g++;guFin(Math.floor(vg(S)));if(!isRace()||S.kind==='rank')mo.np++}sauve();
 const q=passe0(),n=passNiv(q),b=document.querySelector('#mbox .big'),r=passDu().length+misDu();b?.insertAdjacentHTML('beforebegin', `${bilan()}<p class="pxp">${$T(971,[bk('ticket',26),x,n,r? ` <b class="gold2">${$T(972)}</b>`: $T(973,[P_XP-q.xp%P_XP,n<P_NIV?LG.bas(gTx(passGain(n+1,0,q.s))): $T(974)])])}</p>`+premium(q)+(av?ouvert():'')+(S.gex? `<p class="ecl">${$T(966,[shG,S.gex])}</p>`:'')+(x&&!S.dbl?doubler('Ax', $T(975,[x])):''));S.xpf=x;S.dbl=1}
function passe(msg){
 const q=passe0(),n=passNiv(q),s=saison(),du=passDu(),v=vip(),d=jour();mode='pass';
 const c=(i,p)=>{const g=passGain(i,p,q.s),pris=(p?q.p:q.f).includes(i),ok=i<=n&&(!p||q.pr)&&!pris;return`<button class="car li s${p?' p':''}${pris?' pris':ok?' ok':''}" data-b="pg${i}_${p}"${ok?'':' tabindex="-1"'}>${gIc(g,g[0]==='en'||g[0]==='gem'?34:42)}<b>${pris? $T(895):gTx(g)}</b></button>`};
 const xp=q.xp-P_NIV*P_XP,jg=n>=P_NIV?[xp%P_BON,P_BON]:[q.xp%P_XP,P_XP];
 const niv= `<div class="nv"><u>${n}</u><i class="pg"><i style="width:${jg[0]/jg[1]*100}%"></i></i><small>${$T(976,[jg[0],jg[1],s.j,s.j>1?'s':''])}</small></div>`;
 const R=()=> `<div class="ent"><b>${$T(80)}</b><span></span><b class="p">${$T(977,[bk('ticket',26)])}</b></div>${Array.from({length:P_NIV},(_,i)=>`<div class="ni${i+1<=n?' at':''}" id="pn${i+1}">${c(i+1,0)}<u>${i+1}</u>${c(i+1,1)}</div>`).join('')}<p class="ct">${$T(978,[P_NIV])}</p>`;
 const M=()=>{const IM={k:()=>pic('Chaos Skulls'),w:()=>pic('Improved Masonry'),g:()=>bk('ti',44),a:()=>pic('Magic Coin'),m:()=>pic('Tower Armor')};
  return missions(d.k).map(([t,c],i)=>{const a=Math.min(c,d.m[t]),x=MIS_XP[i],vp=i===2,ok=a>=c&&!d.r[i],lk=vp&&!v;return`<div class="car li mi${ok&&!lk?' roy':''}${lk?' ver':''}"><i class="mic">${IM[t]()}</i><span><b>${vp&&!lk?'<i class="vipt">VIP</i>':''}${misTx([t,c])}</b>${lk? `<small>${$T(979)}</small>`:`<i class="pg"><i style="width:${a/c*100}%"></i></i><small>${a} / ${c}</small>`}</span>${d.r[i]? `<em class="recu">${$T(895)}</em>`:ok&&!lk?btn('m'+i,`+${x} XP`):`<b class="xp">+${x} XP</b>`}${lk? `<svg class="cdn" viewBox="0 0 24 28" aria-label="${$T(980)}"><path d="M6 12V8a6 6 0 0 1 12 0v4" fill="none" stroke="#c9a24a" stroke-width="3"/><rect x="2" y="12" width="20" height="14" rx="3" fill="#c98418"/><circle cx="12" cy="19" r="2.5" fill="#221404"/></svg>`:''}</div>`}).join('')+ `${v?'':btn('tvip', $T(983), $T(590))}<p class="ct">${$T(981,[demain()])}</p><p class="ct">${$T(982)}</p>`};
 ecran('pa', $T(984,[q.s]),'',ong([['rec', $T(985),'co'],['mis', $T(928),'ticket']],pTab,k=>k==='rec'?du.length:misDu())+niv,pTab==='mis'?M():R(),msg,pTab);
 if(pTab==='rec'){$('mbox').insertAdjacentHTML('beforeend',`<div class="pbas">${du.length?btn('pall', $T(986), $T(987,[du.length,du.length>1?'s':''])):''}${q.pr?'':btn('ppr',bAsk==='ppr'? $T(233): $T(988),g100(PRIX_PASS),du.length?'alt':'')}</div>`);
  const o=$('mbox').querySelector('.co');if(msg===''||msg===undefined&&bAsk!=='ppr')o.scrollTop=Math.max(0,$('pn'+Math.max(1,n)).offsetTop-o.offsetTop-60);else if(pY)o.scrollTop=pY}
}
let pY=0;$('mbox').addEventListener('scroll',e=>{if(mode==='pass'&&pTab==='rec'&&e.target.scrollTop)pY=e.target.scrollTop},true);
// ---- couleur du curseur : une traînée suit le doigt ou la souris, dans les menus et en jeu ----
const cu=document.createElement('canvas'),cg=cu.getContext('2d'),cp=[];cu.id='curs';cu.setAttribute('aria-hidden','true');document.body.append(cu);let cuOn=0,cuA=-.7,cuS=0;
const cuPt=e=>{if(mo.ucu<0)return;const l=cp[cp.length-1],x=e.clientX,y=e.clientY;if(l&&Math.hypot(x-l.x,y-l.y)>6){const a=Math.atan2(y-l.y,x-l.x);cuA+=Math.atan2(Math.sin(a-cuA),Math.cos(a-cuA))*.5;cuS=1}cp.push({x,y,t:animT});if(cp.length>28)cp.shift();cuOn=1};
for(const k of['pointerdown','pointermove'])window.addEventListener(k,cuPt,{passive:true,capture:true});
function cursDraw(){
 if(!cuOn)return;const r=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;if(cu.width!==Math.round(W*r)||cu.height!==Math.round(H*r)){cu.width=Math.round(W*r);cu.height=Math.round(H*r)}
 cg.setTransform(r,0,0,r,0,0);cg.clearRect(0,0,W,H);while(cp.length&&animT-cp[0].t>.38)cp.shift();if(!cp.length||mo.ucu<0){cuOn=0;cuS=0;cp.length=0;return}
 const c=CURS[mo.ucu][1];for(const p of cp){const k=1-(animT-p.t)/.38,z=4+13*k;cg.globalAlpha=k*.55;cg.drawImage(halo(c),p.x-z,p.y-z,z*2,z*2)}
 const l=cp[cp.length-1],k=1-(animT-l.t)/.38,n=26+mo.ucu;cg.globalAlpha=Math.min(1,k*1.6);if(!cuS){cg.drawImage(halo(c),l.x-26,l.y-26,52,52);return}cg.save();cg.translate(l.x,l.y);cg.rotate(cuA+.5);cg.drawImage(IMG.boutik,n%6*192,Math.floor(n/6)*192,192,192,-46,-22,64,64);cg.restore()}
// ---- gemmes : achetées avec de l'argent réel, 1 gemme = 1 énergie ; elles paient aussi coffres, pass et style ----
// Le paiement passe uniquement par l'application Android (Google Play), qui devra fournir window.TSStore :
//   buy(id)        ouvre le paiement Google Play (packs de gemmes, 'vip_mois' abonnement, 'sans_pub')
//   owned()        achats définitifs, liste JSON d'identifiants ('sans_pub')
//   vip()          date de fin de l'abonnement VIP, en millisecondes (0 sans abonnement)
//   price(id)      prix affiché par Google Play (facultatif)
//   gems()         achats payés pas encore consommés, liste JSON [{id,token}]
//   consume(token) à appeler une fois les gemmes données ; puis l'application appelle window.tsPurchased()
// Sans TSStore, rien ne peut être acheté. Le créateur de la page (NET.dev) peut essayer les packs gratuitement.
prog.gem=Math.max(0,Math.floor(Number(prog.gem)||0));
const GEMS=[['gem80',80,'0,99 €'],['gem500',500,'4,99 €'],['gem1200',1200,'9,99 €'],['gem2500',2500,'19,99 €'],['gem6500',6500,'49,99 €'],['gem14000',14000,'99,99 €']],RECH=[25,100];
const gPic=()=>pic('Multiplication Gems'),nb=LG.nb,boutique=()=>!!window.TSStore?.gems&&venteOk();
let gAsk='';
function gemAdd(n){prog.gem+=n;store.set('prog',prog)}
const prixR=id=>{try{return boutique()&&TSStore.price?.(id)||''}catch{return''}};
const gemShop=msg=>boutq('gem',msg);
function gemActs(a){
 if(a==='energie'){gAsk='';enInfo();return}if(a==='shop'||a==='back'){gAsk='';bRet=a==='shop';a==='shop'?gemShop():enInfo();return}
 const k=a[0]==='r'?+a.slice(1):0;
 if(k){if(!RECH.includes(k))return;if(!gOk(k)){snd('refus');gAsk='';bRet=1;gemShop( $T(989,[nb(k-prog.gem),k-prog.gem>1?'s':'']));return}
  if(gAsk!==a){gAsk=a;document.querySelectorAll('.gr button').forEach(b=>{const q=+b.dataset.g.slice(1);b.innerHTML=b.dataset.g===a? `${$T(233)}<small>${$T(990,[q,eur(q)])}</small>`: `+${q} ${enPic()}<small>${$T(537,[q,eur(q)])}</small>`});return}
  gAsk='';const f=()=>{snd('achat-gemmes');enInfo();$('gmsg').textContent= $T(991,[k]);$('gmsg').className='ct pos'};if(bq.on){bqDir({o:'achat',a:'en',n:k}).then(g=>g?f():mode==='energie'&&enInfo());return}if(!test())gemAdd(-k);else if(mo.tst){mo.tst.en=(mo.tst.en||0)+k;sauve()}energie(0,k);f();return}
 const g=GEMS.find(q=>q[0]===a);if(!g)return;if(boutique()){TSStore.buy(g[0]);return}if(test()){snd('gemmes-recues');gemShop( `<b class="pos">${$T(1810)}</b>`);return}if(NET.dev){gemAdd(g[1]);gOffre();snd('gemmes-recues');gemShop( `<b class="pos">${$T(409,[nb(g[1])])}</b>`)}
}
// Chaque achat payé n'est crédité qu'une fois, même si le jeu est fermé avant la fin
function gemTake(){if(bq.on||!boutique())return 0;let n=0;try{const vus=store.get('gtok',[]);for(const q of JSON.parse(TSStore.gems()||'[]')){const pk=q.id===PACK_D.id,g=pk?[q.id,0]:GEMS.find(x=>x[0]===q.id);if(!g||!q.token)continue;if(!vus.includes(q.token)){vus.push(q.token);store.set('gtok',vus.slice(-200));if(pk){packOk();n+=PACK_D.gem}else{gemAdd(g[1]);n+=g[1]}gOffre()}TSStore.consume(q.token)}}catch{}return n}
function metaPlay(){offre(()=>lance('meta',metaPlay1))}
function metaPlay1(){depense();META.close();start(metaGame(metaK(),META.data().lv));save()}
$('bMeta').onclick=()=>metaOk()?openMeta(1):metaVip();$('mBack').onclick=closeMeta;$('mGo').onclick=()=>{if(!metaOk()){metaVip();return}const r=store.get('mrun',null);if(r){META.close();start(r)}else if(!peut())enInfo();else if(META.warned()||!META.warn())metaPlay()};$('mEn').onclick=$('hEn').onclick=()=>{gAsk='';enInfo()};
$('mList').onclick=()=>{mode='mlist';modal( `<h2>${$T(15)}</h2>${META.list()}<button class="big alt" data-a="close">${$T(257)}</button>`)};
$('mReset').onclick=()=>{mode='mlist';modal( `<h2>${$T(992)}</h2><p>${$T(993)}</p><div class="two"><button data-a="close">${$T(166)}</button><button data-a="mreset">${$T(16)}</button></div>`)};
$('mLad').onclick=()=>{mode='mlad';modal( `<h2>${$T(994)}</h2><p>${$T(448)}</p><div id="mlad">${metaRows()}</div><button class="big alt" data-a="close">${$T(257)}</button>`)};
function metaRows(){
 const m=META.data(),l=NET.mrows,me={me:1,n:prog.name,bw:m.bw,t:m.t,g:m.g,a:m.k.length},k=(l||[]).map(p=>p.me?me:p);if(!k.some(p=>p.me)&&m.g)k.push(me);
 k.sort((a,b)=>b.bw-a.bw||b.t-a.t);
 const msg=NET.off&&!l? $T(451):!l?(NET.late? $T(441): $T(442)):NET.ro? $T(443):m.g?'': $T(995);
 return k.map((p,i)=> `<div class="lr${lrC(p)}"><b>${l?i+1:'–'}</b><span>${nomJ(p)}<small>${$T(996,[p.a,p.a>1?'s':'',p.g,p.g>1?'s':''])}</small></span><em><b>${$T(101,[p.bw])}</b><small>${clock(p.t)}</small></em></div>`).join('')+(msg?`<p>${msg}</p>`:'')}
// ---- mode Coop à deux : un seul combat partagé (voir coop.js) ----
let co=null;prog.duo=Object.assign({rr:0,g:0,bw:0,t:0,p:''},prog.duo);
// Vitesse de la partie : choisie par l'hôte avant de lancer, puis fixe pour les deux joueurs
const vit=()=>[1,2,3].includes(opts.cv)?opts.cv:1,vitRow=()=> `<p class="vt">${$T(997)}</p><div class="three vit">${[1,2,3].map(v=>`<button data-d="v${v}" class="${vit()===v?'on':''}" aria-pressed="${vit()===v}">×${v}</button>`).join('')}</div>`;
const duoRow=()=>({...moi(),n:prog.name,...prog.duo}),mySkin=()=>mayUse(opts.skin)?opts.skin:0;
function duoTake(v){const d=prog.duo;if(v&&(Number(v.g)||0)>d.g){for(const k of['rr','g','bw','t'])d[k]=Math.max(0,Number(v[k])||0);d.p=String(v.p||'').slice(0,16);store.set('prog',prog)}else if(d.g&&(!v||v.g!==d.g||v.rr!==d.rr||v.n!==prog.name))NET.saveDuo(duoRow())}
function duo(){
 mode='duo';const r=prog.duo,cP=mo.gr? `<span class="cout gr">${$T(513)}</span>`:`<span class="cout${energie().ok?'':' non'}">${enPic()}−${EN_C}</span>`;
 modal( `<img class="pont" src="img/pont.webp" alt="" width="462" height="300"><h2>${$T(998)} <claude-share></claude-share></h2><p>${$T(999)}</p>\n <button class="du1" data-d="lad">${badge(r.rr)}<span>${$T(1000,[rname(r.rr)])}<small>${$T(1001,[r.rr,r.bw])}</small></span></button>\n <button class="big" data-d="find">${$T(1002,[NET.cqueued().length? `<small>${$T(1005,[NET.cqueued().length])}</small>`:'',cP])}</button><p class="vt">${$T(1003)}</p><button class="big alt" data-d="create">${$T(1004,[cP])}</button><div class="code"><input id="code" maxlength="4" placeholder="${$T(469)}" autocapitalize="characters" autocomplete="off" aria-label="${$T(470)}"><button data-d="join">${$T(471)}</button></div><p id="merr" class="err"></p>${botOk()? `<button class="big alt" data-d="bot">${$T(1834)}<small>${$T(1831)}</small></button>`:''}\n <p class="ct"><small>${mo.gr? $T(1006): $T(1007,[EN_C])}</small></p><button class="big alt" data-a="close">${$T(257)}</button>`,'cow')
}
function duoLad(){mode='duolad';const r=rank(prog.duo.rr);modal( `<h2>${$T(1008)}</h2><div class="rk">${badge(prog.duo.rr,1)}<span>${rname(prog.duo.rr)}<small>${prog.duo.rr} RR${r.next? $T(446,[r.next]):''}</small><i class="pg"><i style="width:${r.p*100}%;background:${r.c}"></i></i></span></div><div id="dlad">${duoRows()}</div><p>${$T(1009)}</p><button class="big alt" data-d="back">${$T(12)}</button>`)}
function duoRows(){
 const d=prog.duo,me={me:1,...duoRow()},l=NET.drows,k=(l||[]).map(p=>p.me?me:p);if(!k.some(p=>p.me)&&d.g)k.push(me);k.sort((a,b)=>b.rr-a.rr||b.bw-a.bw||b.t-a.t);
 const msg=NET.off&&!l? $T(1010):!l?(NET.late? $T(441): $T(442)):NET.ro? $T(443):d.g?'': $T(1011);
 return k.map((p,i)=> `<div class="lr${lrC(p)}"><b>${l?i+1:'–'}</b>${badge(p.rr)}<span>${nomJ(p)}<small>${$T(1012,[p.bw,clock(p.t),p.p? $T(1013,[esc(p.p)]):''])}</small></span><em>${rname(p.rr)}<small>${p.rr} RR</small></em></div>`).join('')+(msg?`<p>${msg}</p>`:'')}
async function duoEnter(code,host){
 const er=t=>{const e=$('merr');if(e)e.textContent=t};if(!NET.room)return er(NET.off? $T(1014): $T(1015));er( $T(475));
 try{await NET.duoJoin(code,host,coMoi());if(mode!=='duo'){NET.duoLeave();return}duoSalon()}catch(e){er(e?.full? $T(1016): $T(476))}
}
// Recherche d'un partenaire au hasard
const coMoi=()=>({...moi(),n:prog.name,rr:prog.duo.rr,sk:mySkin(),v:vit()});
function duoFind(){mode='cfile';modal('');cfUI();NET.duoLeave().then(()=>{if(mode==='cfile')NET.cqJoin(coMoi)})}
function cfUI(){
 const st=NET.cqState(),l=NET.cqueued().filter(p=>!p.me),no=!NET.room,at=st?Math.floor((Date.now()-st.q)/1000):0;if(st?.m&&!cfUI.m)snd('partie-trouvee');cfUI.m=st?.m;
 const html= `<h2>${$T(1017)}</h2>${no?`<p><b class="gold2">${NET.off? $T(1018):cnx()}</b></p>`:`<div class="qn"><b>${st?.m?2:1}</b> / 2<small>${st?.m? $T(1019):at<CO_T? $T(1020): $T(1021)}</small><i class="pg"><i style="width:${st?.m?100:50}%;background:#ffd76a"></i></i></div>`}\n ${st?.m||no?'': `${at>=30&&!l.length? `<p>${$T(1024)}</p>`:''}<p>${$T(1022)}</p>${vitRow()}<p>${$T(1023)}</p>${at>=30? `<button class="big alt" data-d="inv">${$T(1025)}</button>`:''}`}<button class="big alt" data-d="unq">${no? $T(257): $T(1026)}</button>`;
 if($('mbox')._h!==html){$('mbox').innerHTML=html;$('mbox')._h=html}
}
function duoSalon(soft){
 if(!NET.duo){if(mode==='duosalon')duo();return}mode='duosalon';const d=NET.duo,l=NET.duoPeers().slice(0,2),o=l.find(p=>!p.me),ok=o&&o.st==='salon';
 const html= `<h2>${$T(1027)}</h2>${d.auto?'':`<div class="cd">${esc(d.code)}</div>`}<p>${o? $T(1028):d.auto? $T(1029):d.host? $T(1030): $T(1031)}</p><div>${l.map(p=>`<div class="lr${lrC(p)}">${badge(p.rr)}<span>${nomJ(p)}${p.host? `<small>${$T(481)}</small>`:''}</span><em>${p.st==='salon'||p.me?rname(p.rr): $T(1032)}</em></div>`).join('')}</div>${d.host?vitRow()+ `<p>${$T(1033)}</p>`:o? `<p>${$T(1034,[o.v])}</p>`:''}${d.host?`<button class="big" data-d="go"${ok?'':' disabled'}>${ok? $T(482):d.auto? $T(1035): $T(1036)}</button>`:o? `<p>${$T(487)}</p>`:''}${d.auto&&!o? `<button class="big" data-d="find">${$T(1037)}</button>`:''}<button class="big alt" data-d="leave">${$T(478)}</button>`;
 if(soft){if($('mbox')._h!==html)$('mbox').innerHTML=html}else modal(html);$('mbox')._h=html
}
// Salon changé, lancement (go) ou ordre reçu de l'ami
function duoNet(go){
 if(co?.C&&!demo&&!S.over)coSert();if(coR)coRecoit();
 if(go){if(mode==='duosalon'||mode==='cfile'){NET.duo.pris=1;NET.cqDone();coStart(go)}return}
 if(mode==='duosalon')duoSalon(1);
 if(co&&!co.L.solo){const p=NET.duoPeers().find(p=>p.id===co.oid);if(p){co.seen=animT;if(p.s&&p.s.g===co.gid)co.L.recv(p.s)}}
}
function coStart(go){
 const l=NET.duoPeers(),o=l.find(p=>!p.me),me=go.me;if(!o)return;closeM();coOubli();depense();const names=me?[o.n,prog.name]:[prog.name,o.n];
 const C=newCoop(go.seed,names);C.v=go.v;co={C,v:go.v,gid:go.id,base:go.id,oid:go.pair[1-me],name:o.n,seen:animT,w:0,lagT:0};
 co.L=coopLink(C,me,d=>NET.duoPub({s:{g:go.id,...d}}),go.v);co.run={code:NET.duo.code,host:NET.duo.host?1:0,auto:NET.duo.auto?1:0,g:go.id,seed:go.seed,v:go.v,me,n:names,sk:skinOf(o.sk)?o.sk:0,nv:window.TS_VER,t:Date.now()};coRun(me,skinOf(o.sk)?o.sk:0,[{me:1,n:prog.name,rr:prog.duo.rr,sk:mySkin()},o]);NET.duoPub({st:'duo'})
}
// Coop avec un bot : même combat, tout se passe sur l'appareil et rien n'est compté
function coBot(){
 NET.duoLeave();const v=vit(),n='Lyra',C=newCoop(1+Math.floor(Math.random()*2e9),[prog.name,n]);C.v=v;co={C,v,gid:'bot',base:'bot',oid:null,name:n,seen:animT,w:0,lagT:0,train:1};co.L=coopLink(C,0,()=>{},v);
 coRun(0,15,[{me:1,...moi(),n:prog.name,rr:prog.duo.rr,sk:mySkin()},{id:'b0',bot:1,n,rr:prog.duo.rr,sk:15}]);co.L.solo=1;co.L.pk=Infinity;co.L.lag=0;co.solo0=0;coopDir(C,1,'bot')
}
function coRun(me,sk,l){
 const C=co.C;C.t[me].skin=mySkin();C.t[1-me].skin=sk;if(l)for(const q of C.t)q.time-=VS*co.v;co.solo0=-1;
 co.count=()=>!co.train&&(co.solo0<0||co.solo0>=5); // quitté par son ami avant la vague 5 : la partie ne compte pas
 coLien(me);closeM();start(C.t[me]);cibMet();save();coBar();if(l)vsOpen(l,2)
}
function coLien(me){
 const C=co.C;co.L.onCmd=coCmd;co.L.onSolo=()=>{co.solo0=C.t[me].wave;co.L.lag=0;$('wait').hidden=true;banner( $T(1038,[esc(co.name)]), $T(1039),4)}
}
// ---- revenir dans une partie coop : celui qui est resté envoie tous les ordres passés, celui qui revient rejoue le combat en accéléré ----
const CO_RET=36e5,coRet=()=>{const c=store.get('corun',null);if(c&&Date.now()-c.t<CO_RET&&c.nv===window.TS_VER)return c;if(c)coOubli();return null};
// Partie abandonnée ou trop vieille : elle compte comme elle en était
function coOubli(){const r=store.get('duorun',null),c=store.get('corun',null);store.set('corun',null);if(r)duoGrant(r.time,r.wave,r.p);return c}
// Côté resté : répond à l'ami qui revient. s.re = son numéro de retour, s.i = nombre d'ordres déjà reçus
function coSert(){
 const l=NET.duoPeers(),p=l.find(p=>!p.me&&p.s&&typeof p.s.re==='string'&&p.s.g===co.base&&!co.vus?.[p.s.re]),q=co.sert,C=co.C;
 if(p&&(!q||q.re!==p.s.re)){co.sert={re:p.s.re,id:p.id,t:C.tick,n:C.log.length,i:-1,vu:animT};NET.duoPub({s:{g:co.base,re:p.s.re,t:C.tick,n:C.log.length,i:0,l:[]}})}
 if(p?.s.fin){(co.vus=co.vus||{})[p.s.re]=1;co.sert=null;co.L.alone();return}
 const r=co.sert;if(!r)return;const o=l.find(p=>p.id===r.id);if(!o)return;r.vu=animT;
 if(o.s?.g===co.base+'#'+r.re){ // il a tout rejoué : on repart ensemble
  const me=S.id;(co.vus=co.vus||{})[r.re]=1;co.sert=null;co.oid=r.id;co.seen=animT;co.gid=o.s.g;co.L=coopLink(C,me,d=>NET.duoPub({s:{g:co.gid,...d}}),co.v);coLien(me);co.L.hs[C.tick]=coopHash(C);co.solo0=-1;co.w=co.lagT=0;acc=0;
  for(const t of C.t)for(const c of t.shop||[])if(c)c.pend=0;if(!mode)renderShop();co.L.recv(o.s);snd('reprise');banner( $T(1811,[esc(co.name)]), $T(1812),3);return}
 const i=o.s?.re===r.re&&Number.isInteger(o.s.i)?Math.min(r.n,Math.max(0,o.s.i)):r.i;if(i>=0&&i!==r.i){r.i=i;NET.duoPub({s:{g:co.base,re:r.re,t:r.t,n:r.n,i,l:C.log.slice(i,Math.min(r.n,i+60))}})}
}
// Il renonce : on le dit à l'ami qui attend
async function coFui(c){if(!c||!NET.room)return;try{if(!NET.duo)await NET.duoJoin(c.code,c.host,coMoi(),c.g);const d=NET.duo;NET.duoPub({s:{g:c.g,re:Math.random().toString(36).slice(2,10),fin:1}});setTimeout(()=>{if(NET.duo===d)NET.duoLeave()},3000)}catch{}}
// Côté qui revient
let coR=null;
function coRetVue(){const c=coRet();if(!c)return;mode='coret';modal( `<h2>${$T(1813)}</h2><div class="ouv sm">${bk('coeur',110)}</div><p class="ct">${$T(1814,[esc(c.n[1-c.me]),c.w>0? $T(1816,[c.w]):''])}</p><button class="big" data-d="ret">${$T(1815)}</button><button class="big alt" data-d="fui">${$T(3)}</button>`)}
const coRetTx=(t,p)=>{if(mode!=='coret')return;const h= `<h2>${$T(1817)}</h2><p class="ct" role="status">${t}</p>${p===undefined?'':`<i class="pg jg"><i style="width:${Math.round(p*100)}%"></i></i>`}<button class="big alt" data-d="retx">${$T(166)}</button>`;if($('mbox')._h!==h)$('mbox').innerHTML=$('mbox')._h=h};
const coRetNon=t=>{coR=null;NET.duoLeave();if(mode!=='coret')return;modal( `<h2>${$T(1818)}</h2><p class="ct">${t}</p><button class="big" data-d="ret">${$T(1819)}</button><button class="big alt" data-d="fui">${$T(688)}</button>`)};
async function coRevient(){
 const c=coRet();if(!c){closeM();return}mode='coret';const q=coR={c,re:Math.random().toString(36).slice(2,10),log:[],n:-1,t0:Date.now()};modal('');coRetTx( $T(462));
 while(!NET.room&&!NET.off&&!NET.sans&&Date.now()-q.t0<20000&&coR===q)await new Promise(k=>setTimeout(k,300));if(coR!==q)return;if(!NET.room)return coRetNon( $T(171));
 const nom=esc(c.n[1-c.me]);try{await NET.duoJoin(c.code,c.host,coMoi(),c.g)}catch{if(coR===q)coRetNon( $T(171));return}if(coR!==q)return;
 if(c.auto)NET.duo.auto=1;coRetTx( $T(1820,[nom]));NET.duoPub({st:'duo',s:{g:c.g,re:q.re,i:0}});q.t0=Date.now();coRecoit();
 while(coR===q&&q.n<0&&Date.now()-q.t0<15000)await new Promise(k=>setTimeout(k,300));if(coR===q&&q.n<0)coRetNon( $T(1821,[nom]))
}
function coRecoit(){
 const q=coR,p=NET.duoPeers().find(p=>!p.me&&p.s?.re===q.re&&p.s.g===q.c.g),s=p?.s;if(!s||q.fin||!Array.isArray(s.l))return;
 if(q.n<0){if(!Number.isInteger(s.n)||!Number.isInteger(s.t)||s.t>1e7||s.n>2e5)return;q.n=s.n;q.T=s.t;q.id=p.id;q.o=p}
 if(s.i===q.log.length&&s.l.length){q.log.push(...s.l.filter(Array.isArray));NET.duoPub({s:{g:q.c.g,re:q.re,i:q.log.length}})}
 if(q.log.length>=q.n){q.fin=1;coRejoue(q)}
}
async function coRejoue(q){
 const c=q.c,me=c.me,C=newCoop(c.seed,c.n),p={i:0},k=c.x||{};C.v=c.v;for(const t of C.t)t.time-=VS*c.v;
 while(!coopRejoue(C,q.log,q.T,p)){coRetTx( $T(1822),C.tick/q.T);await new Promise(k=>setTimeout(k,0));if(coR!==q)return}
 if(coR!==q)return;if(C.t[0].over){coRetNon( $T(1823));return}coR=null;const gid=c.g+'#'+q.re;for(const t of C.t){t.newRound=0;t.note=t.note2=0;t.F=[]}Object.assign(C.t[me],k);
 co={C,v:c.v,gid,base:c.g,oid:q.id,name:c.n[1-me],seen:animT,w:0,lagT:0,run:c};co.L=coopLink(C,me,d=>NET.duoPub({s:{g:gid,...d}}),c.v);co.L.h=[C.tick,coopHash(C)];co.L.hs[C.tick]=co.L.h[1];coRun(me,c.sk,null);acc=0;snd('reprise');banner( $T(1824), $T(1812),3);co.L.pump(performance.now()+1e3)
}
function coBuy(i){const c=S.shop[i];if(!c||c.done||c.pend||S.gold<price(c))return snd('refus');c.pend=1;co.L.cmd('b',[i,shopKey(S)]);snd('achat-boutique');sel=-1;renderShop()}
function coCmd(id,op,x,ok){
 const me=id===S.id;if(op==='b'&&!ok){const c=C0(id).shop[x?.[0]];if(c)c.pend=0;if(me)snd('refus')}
 if(me&&op==='b'&&ok)S.ach=(S.ach||0)+1;if(me&&(op==='b'||op==='r'||op==='m')){if(op==='r')sel=-1;renderShop();if(ok&&S.market&&!mode)market()}
 if(op==='v'&&ok){closeM();snd('seconde-chance');banner( $T(696),me? $T(1040): $T(1041,[esc(co.name)]),4)}
 if(op==='w'&&ok&&!me&&mode==='chance')$('gmsg').textContent= $T(1042,[co.name]);
 if(op==='g'&&ok){snd('or-gagne');banner(me? $T(1043,[GIFT]): $T(760,[GIFT]),me? $T(1044,[esc(co.name)]): $T(1045,[esc(co.name)]))}
}
const C0=id=>co.C.t[id];
function coFrame(dt){
 const L=co.L;if(S.over){if(mode!=='end')finish();return}
 if(co.sert){const e=$('wait'),h= `<p>${$T(1825,[esc(co.name)])}</p>`;e.hidden=false;if(e._h!==h)e.innerHTML=e._h=h;if(NET.duo&&NET.duoPeers().some(p=>p.id===co.sert.id))co.sert.vu=animT;else if(animT-co.sert.vu>8)co.sert=null;return}
 if(L.solo&&paused)return;
 acc+=dt*co.v;let n=Math.min(12,Math.floor(acc*30));if(!L.solo&&L.pk-co.C.tick>L.lag*2+4)n++; // en retard sur l'ami : on accélère un peu
 const d=L.step(n);acc=Math.max(0,acc-d/30);
 if(d<n&&!L.solo&&!S.over){acc=Math.min(acc,.07*co.v);co.w+=dt;if(co.w>.1&&animT-co.lagT>.6){co.lagT=animT;L.lag=Math.min(40*co.v,L.lag+3*co.v)}}else if(d)co.w=0;
 L.pump(performance.now());
 if(!L.solo){const here=NET.duo&&NET.duoPeers().some(p=>p.id===co.oid);if(here)co.seen=animT;else if(animT-co.seen>3)co.w=Math.max(co.w,5)}
 const e=$('wait'),v=co.w>1.2&&!L.solo;if(e.hidden===v)e.hidden=!v;if(v){$('vs').hidden=true;const h= `<p>${$T(1826,[esc(co.name),co.w>4? $T(1827): $T(1828)])}</p>${co.w>4? `<button data-d="solo">${$T(1047)}</button><button class="alt" data-d="quit">${co.q? $T(310): $T(3)}</button>`:''}`;if(e._h!==h)e.innerHTML=e._h=h}else co.q=0
 if(L.bad&&!co.bad){co.bad=1;banner( $T(1048), $T(1049),4)}
 const a=S.al;if(co.C.choix>0){if(mode!=='chance')chance();if(L.solo&&co.C.non[S.id])coopDir(co.C,a.id,'n')}if(a.newRound){a.newRound=0;if(L.solo)coopDir(co.C,a.id,'bot')}
 if(S.newRound){S.newRound=0;roundUI()}
 if(S.over&&mode!=='end')finish()
}
function coTick(){
 const a=S.al,n=esc(co.name),q=S.note,p=a.note;
 if(q==='terre'){S.note=0;snd('chute-tour');banner( $T(1050), $T(1051,[n]),4)}else if(q==='releve'){S.note=0;banner( $T(1052), $T(1053),3)}else if(q==='main'){S.note=0;banner('Main tendue', $T(1054,[n]),2.5)}
 if(p){a.note=0;if(p==='terre'){snd('adversaire-tombe');banner( $T(1055,[n]), $T(1056),4)}else if(p==='releve')banner( $T(1057,[n]),'',2.5)}
 const b=$('bGift');b.hidden=S.time<0&&!S.time;b.disabled=S.gold<GIFT;set('bGift',pic('_or')+ ` <span>${$T(1058)} </span>`+GIFT);coBar()
}
function coBar(){const a=S.al,e=$('race');e.hidden=false;e.className='co';e.innerHTML=`<div${a.down?' class="off"':''}><span>${esc(co.name)}</span><b>${a.down? $T(1059): $T(1799,[fmt(a.gold)])}</b><i><i style="width:${Math.max(0,a.hp/maxHp(a))*100}%"></i></i></div>`}
// Fiche de l'ami : ce qu'il a acheté, pour se compléter
function coAmi(){
 if(mode)return;mode='ami';const a=S.al,bon=T5.split('').map(t=>`<div><span>${TN[t]}</span><b>+${Math.round((a.bon[t]*glob(a)-1)*100)} %</b></div>`).join('');
 modal( `<h2>${esc(co.name)}</h2><div class="st"><div><span>${$T(381)}</span><b>${fmt(a.hp)} / ${fmt(maxHp(a))}</b></div><div><span>${$T(380)}</span><b>${fmt(a.gold)}</b></div>${bon}<div><span>${$T(124)}</span><b>${fmt(a.kills)}</b></div></div><h3>${$T(1060)}</h3>${a.w.map(w=>{const q=WEAPONS[w.i];return`<div class="wk">${picF(q.n)}<b class="${RC[q.r]}">${nm(q.n)}${w.n>1?` ×${w.n}`:''}</b><small>${TN[q.t]}</small></div>`}).join('')|| `<p>${$T(111)}</p>`}<button class="big alt" data-a="close">${$T(1061)}</button>`)
}
function duoGrant(time,wave,p){const d=prog.duo,b=d.rr,x=time/ROUND*1.25-(10+b/DIV*1.6),n=Math.max(0,b+Math.round(x>=0?Math.min(150,10+x*7):Math.max(-40,x*4)));const nw=wave>d.bw;if(nw||wave===d.bw&&time>d.t){d.bw=wave;d.t=Math.floor(time);d.p=p}d.rr=n;d.g++;store.set('prog',prog);store.set('duorun',null);NET.saveDuo(duoRow());return{b,n,d:n-b,nw}}
function coEnd(){
 const ok=co.count()&&S.time>0,r=ok?duoGrant(S.time,S.wave,co.name):null,sum=q=>Object.values(q.dealt).reduce((a,b)=>a+b,0);store.set('duorun',null);store.set('corun',null);$('race').hidden=$('wait').hidden=true;
 modal( `<h2>${$T(101,[S.wave])}</h2>${r? `<div class="rk">${badge(r.n,1)}<span>${rname(r.n)} <b class="${r.d<0?'neg':'pos'}">${signe(r.d)} RR</b><small>${$T(1067,[r.n])}</small><i class="pg"><i style="width:${rank(r.n).p*100}%;background:${rank(r.n).c}"></i></i></span></div>`:co.train? `<p><b class="gold2">${$T(1835)}</b></p>`: `<p><b class="gold2">${$T(1068)}</b></p>`}<p>${$T(1062,[clock(Math.max(0,S.time)),r?r.nw? ` <b class="gold2">${$T(435)}</b>`: ` ${$T(436,[prog.duo.bw])}`:''])}</p>\n <table class="bd"><tr><th>${$T(454)}</th><th>${$T(455)}</th><th>${$T(1063)}</th><th>${$T(1064)}</th><th>${$T(1065)}</th></tr>${[S,S.al].map(q=>`<tr${q===S?' class="me"':''}><td>${esc(q===S?prog.name:co.name)}</td><td>${fmt(sum(q))}</td><td>${fmt(q.kills)}</td><td>${q.falls}</td><td>${fmt(q.gave||0)}</td></tr>`).join('')}</table>\n ${co.train? `<button class="big" data-d="bot">${$T(431)}</button>`:''}${NET.duo?`<button class="big" data-d="salon">${NET.duo.auto? $T(1069): $T(1070)}</button>${NET.duo.auto? `<button class="big alt" data-d="find">${$T(1037)}</button>`:''}`:''}<div class="two"><button data-d="endlad">${$T(1066)}</button><button data-d="leave">${$T(141)}</button></div>`)
}
function coQuit(){passXp(S);if(co.count()&&S.time>0&&!S.over)duoGrant(S.time,S.wave,co.name);co.L.solo||NET.duoPub({s:{g:co.gid,solo:1}});store.set('duorun',null);store.set('corun',null);S.over=1;closeM();menu();const r=NET.duo;setTimeout(()=>{if(NET.duo===r)NET.duoLeave()},400)}
// Chaque joueur paie sa partie au lancement : on vérifie ici qu'il a de quoi, avant d'entrer dans un salon ou de chercher
const coPaye=f=>offre(()=>{if(mode!=='duo')duo();f()});
function duoActs(a){
 if(a==='create')coPaye(()=>duoEnter(Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join(''),1));
 if(a==='join'){const c=$('code').value.toUpperCase().replace(/[^A-Z]/g,'');c.length===4?coPaye(()=>duoEnter(c,0)):$('merr').textContent= $T(512)}
 if(a==='find'){if(mode==='end'){NET.duoLeave();closeM();menu()}if(mode==='duosalon'){duoFind();return}coPaye(duoFind)}if(a==='unq'||a==='inv'){snd('quitter-file');NET.cqLeave();closeM();a==='inv'?duoActs('create'):duo()}
 if(a==='bot'){closeM();menu();closeM();coBot();return}
 if(a==='lad')duoLad();if(a==='back')duo();if(a==='go')NET.duoGo(vit());if(/^v[123]$/.test(a)){opts.cv=+a[1];store.set('opts',opts);if(mode==='duosalon'){NET.duoPub({v:vit()});duoSalon(1)}else if(mode==='cfile')cfUI()}if(a==='solo')co.L.alone();if(a==='quit'){if(!co.q){co.q=1;return}co.q=0;coQuit()}
 if(a==='ret')coRevient();if(a==='retx'){coR=null;NET.duoLeave();closeM();menu()}if(a==='fui'){coR=null;coFui(coOubli());closeM();menu();duoLad()}
 if(a==='salon'){closeM();menu();if(!mo.gr&&!energie().ok){NET.duoLeave();enInfo();return}NET.duoPub({st:'salon',s:null,rr:prog.duo.rr,sk:mySkin()});duoSalon()}
 if(a==='leave'||a==='endlad'){NET.duoLeave();closeM();menu();if(a==='endlad')duoLad()}
}
$('wait').onclick=e=>{const d=e.target.closest('[data-d]');if(d)duoActs(d.dataset.d)};
$('bGift').onclick=()=>{if(S.co&&S.gold>=GIFT&&!S.over)co.L.cmd('g');else snd('refus')};
function metaEnd(){
 const o=META.data().bw,n=META.grant(S),m=META.data(),top=Object.entries(S.dealt).sort((x,y)=>y[1]-x[1]).slice(0,3);store.set('mrun',null);S.ecf=n;
 modal( `<h2>${$T(101,[S.wave])}</h2><p>${$T(1071,[clock(Math.max(0,S.time)),S.wave>o? ` <b class="gold2">${$T(435)}</b>`: ` ${$T(436,[m.bw])}`])}</p><p class="ecl">${$T(1072,[META.sh,n])}</p>${n?doubler('Ae', $T(1074,[n])):''}${top.length? `<p>${$T(1075,[fmt(S.kills),top.map(([k,v])=>`<b>${nm(k)}</b> (${fmt(v)})`).join(', ')])}</p>`:''}<button class="big" data-a="arbre">${$T(1073)}</button><button class="big alt" id="enR" data-a="again">${$T(431)}</button>`);enLine()
}
function finish(){const n=mode!=='end';finir();passFin();if(n)pubFin()}
function finir(){
 if(S.co){mode='end';snd('defaite');coEnd();return}
 if(S.kind==='meta'){mode='end';snd('defaite');metaEnd();return}if(S.kind==='gb'){gbFin();return}
 if(S.kind==='rank'){rkEnd();return}if(S.rap){rapEnd();return}
 const win=S.over===2,t=Math.max(0,S.time),race=isRace(),sim=S.kind==='sim';mode='end';save(1);snd(win?'victoire':'defaite');
 if(S.kind==='tuto'){if(win)prog.tu=1;sauve();suivi();tuShow();const run=store.get('crun',null);modal(`<h2>${win? $T(1076): $T(1077)}</h2><p>${win? $T(1078): $T(1079)}</p>${deb()<4? `<button class="big" data-a="menu">${$T(1080)}</button>`:''}${win?(run||deb()<4?'': `<button class="big" data-a="again">${$T(1081)}</button>`): `<button class="big${deb()<4?' alt':''}" data-a="tuto">${$T(1082)}</button>`}${deb()<4?'': `<button class="big${win&&run?'':' alt'}" data-a="menu">${$T(141)}</button>`}`);return}
 if(S.kind==='try'){modal( `<h2>${$T(1083)}</h2><p>${$T(1084)}</p><button class="big" data-a="try">${$T(1085)}</button><button class="big alt" data-a="menu">${$T(141)}</button>`);return}
 if(!sim){prog.best[S.diff]=Math.max(prog.best[S.diff],Math.floor(t));checkSkins();store.set('prog',prog)}
 pub('fin');$('race').hidden=true;const top=Object.entries(S.dealt).sort((x,y)=>y[1]-x[1]).slice(0,3),nw=!race&&soloGrant(S),pl=race?0:soloPlace();
 modal(`<h2>${win? $T(432): $T(101,[S.wave])}</h2><p>${win? $T(1086): $T(434,[clock(t)])} <b class="gold2">${sim? $T(1087):race? $T(1088):nw? $T(435):''}</b>${race?'':` ${nw?'': `${$T(436,[prog.solo.bw])} `}${pl? $T(1089,[nth(pl)]):''}`}</p>`+(race? `<div id="res">${board(NET.racers())}</div><button class="big" data-a="salon">${$T(1070)}</button><button class="big alt" data-a="leave">${$T(141)}</button>`: `${top.length? `<p>${$T(1075,[fmt(S.kills),top.map(([k,v])=>`<b>${nm(k)}</b> (${fmt(v)})`).join(', ')])}</p>`:''}${win? `<button class="big" data-a="endless">${$T(1090)}</button>`:''}<button class="big${win?' alt':''}" id="enR" data-a="again">${$T(431)}</button><div class="two"><button data-a="lsolo">${$T(14)}</button><button data-a="menu">${$T(141)}</button></div>`));enLine()
}
// ---- partie classée : file d'attente, 8 joueurs, la place décide des RR ----
let rk=null;
const rrTab=()=>`<div class="rrt">${RRP.map((v,i)=>`<span>${nth(i+1,1)}<b class="${v<0?'neg':'pos'}">${signe(v)}</b></span>`).join('')}</div>`;
function ranked(){offre(()=>ranked1())}
function ranked1(){mode='file';snd('recherche-debut');fileUI.n=99;fileUI.m=0;if(!NET.sim)NET.qJoin(prog.rr);modal('');fileUI()}
function fileUI(){
 if(NET.qState()?.m&&!fileUI.m){fileUI.m=1;snd('partie-trouvee')}{const k=NET.queued().length;if(k>fileUI.n&&!fileUI.m)snd('joueur-rejoint');fileUI.n=k}
 const l=NET.queued(),st=NET.qState(),n=st?.m?PLACES:Math.max(1,Math.min(PLACES,l.length)),no=!NET.room&&!NET.off,at=Math.floor((Date.now()-(l.find(p=>p.me)?.q||Date.now()))/1000);
 const html= `<h2>${$T(349)} <claude-share></claude-share></h2><p>${$T(1091,[EN_C])}</p>${rrTab()}\n ${no?`<p><b class="gold2">${NET.off? $T(1018):cnx()}</b></p>`:`<div class="qn"><b>${n}</b> / ${PLACES}<small>${st?.m? $T(1094):NET.off? $T(1095): $T(1096,[ECART+ECART_S*Math.floor(at/5)*5])}</small><i class="pg"><i style="width:${n/PLACES*100}%;background:#ffd76a"></i></i></div><div>${st?.m?'':l.slice(0,PLACES).map(p=>`<div class="lr${lrC(p)}">${badge(p.rr)}<span>${nomJ(p)}</span><em>${rname(p.rr)}</em></div>`).join('')}</div>`}\n <p>${$T(1092,[ATT_BOT])} <i class="vipt bot">BOT</i>.</p><p>${$T(1093)}</p>${botOk()? `<button class="big alt" data-a="rksim">${$T(1836)}<small>${$T(1831)}</small></button>`:''}<button class="big alt" data-a="unq">${no? $T(257): $T(1099)}</button>`;
 if($('mbox')._h!==html){$('mbox').innerHTML=html;$('mbox')._h=html}
}
function rankGo(g){
 if(!g.r||mode!=='file')return NET.leave();
 if(!fileUI.m)snd('partie-trouvee');NET.qDone();NET.seen={};closeM();barOpen=0;const s=newGame(1,g.seed);s.kind='rank';s.clear=0;s.time-=VS;rk={graine:g.seed,cs:1+Math.floor(Math.random()*2e9),log:[],env:0,cb:{},ids:g.r,bots:NET.sim?[]:NET.bots(g.seed,g.b||0,g.rr||prog.rr),t0:performance.now(),lt:performance.now(),tg:0,k:0,w:{},o:{sim:!!NET.sim},chk:0};s.rg=rng(rk.cs);zoZero();
 if(!NET.sim)depense();start(s);pub('jeu');rkSave();raceBar();vsOpen(rkRows().filter(p=>!p.gone),3)
}
// Temps de jeu tenu : c'est lui qui donne la place. Accélérer ne change donc rien pour les autres.
const rkT=(m=rk)=>m.T??Math.max(0,m.k/30-VS-PREP+(m.hate||0));
// Où en est un bot : il avance à son rythme, plus vite une fois ma partie finie, et tombe au temps prévu
function botRow(b,m){const n=performance.now(),s=((m.fin??n)-m.t0)/1000*b.v+(m.fin?(n-m.fin)/1000*30:0),t=Math.min(b.T,Math.max(0,Math.floor(s-VS-PREP*.7))),w=t?1+Math.floor(t/ROUND):0,x=t/b.T;return{id:b.id,bot:1,n:b.n,rr:b.rr,sk:b.sk,st:t>=b.T?'fin':'jeu',w,t,h:t>=b.T?0:x>.75?Math.max(.06,(1-x)*3.6):.92+.08*b.hx,inc:50+w*(6+Math.round(8*b.hx))+(w>8?(w-8)*25:0),dmg:Math.round(900*w*w*(1+b.hx)*Math.pow(1.13,w))}}
const rkRows=(m=rk)=>{const l=(m.h?m.h.rows():NET.racers()).filter(p=>m.ids.includes(p.id)).map(p=>p.me?{...p,t:rkT(m)}:p);for(const i of m.ids)if(!l.some(p=>p.id===i))l.push({id:i,n: $T(454),rr:0,sk:0,st:'jeu',gone:1,w:0,t:0,h:0,inc:0,dmg:0,...(i==='me'?{me:1,...moi(),n:prog.name,rr:prog.rr,sk:mySkin(),st:m.T===undefined?'jeu':'fin',gone:0,w:m.wave||S.wave,t:rkT(m),h:Math.max(0,S.hp/maxHp(S)),inc:income(S),dmg:Math.round(Object.values(S.dealt).reduce((a,c)=>a+c,0))}:{})});return l.concat((m.bots||[]).map(b=>botRow(b,m)))};
// Éliminé : tour tombée, ou parti depuis 20 s, ou écran figé depuis 2 min
function rkOut(p,m=rk){if(p.st==='fin')return 1;const now=performance.now(),w=m.w[p.id]??={t:-1,at:now,g:0};if(p.t!==w.t){w.t=p.t;w.at=now}w.g=p.gone?w.g||now:0;return p.gone&&(m.o.sim||now-w.g>20000)||now-w.at>120000?1:0}
// Ma place si je m'arrête à ce temps : lo la meilleure possible, hi la pire (ceux qui jouent encore et n'ont pas atteint mon temps), s l'attente maximale
function rkPlace(m=rk){const t=rkT(m);let a=1,u=0,s=0;for(const p of rkRows(m))if(!p.me){if(p.t>t)a++;else if(!rkOut(p,m)){u++;s=Math.max(s,t-p.t)}}return{lo:a,hi:a+u,s}}
let lpM=null; // dernière partie classée terminée, rappelée au menu
const rkSave=()=>{if(!NET.sim)store.set('rankrun',{p:rkPlace().hi,w:S.wave})},nth=LG.ord;
function gui(x){return LG.gui(x)}
const rkWin=()=>{if(S.over===2){checkSkins();endless(S);snd('boss-vaincu');banner( $T(1100), $T(1101),4)}};
function rkFrame(){
 rkWin(); if(S.over){if(mode!=='end'&&!chute())finish();return}
 const now=performance.now(),dt=(now-rk.lt)/1000;rk.lt=now;rk.tg+=dt*30*speed;let n=Math.min(20,Math.floor(rk.tg)-rk.k);
 while(n-->0){cbPas(S);rk.k++;rk.hate=S.hate;if(S.newRound){S.newRound=0;roundUI()}rkWin();if(S.over)break}
 if(NET.sim)NET.simStep(dt);else zoJoue(dt);
 if(!S.over&&now-rk.chk>500){rk.chk=now;rkSave();const t=rkT(),l=rkRows().filter(p=>!p.me);if(l.every(p=>rkOut(p)&&p.t<=t))S.over=3}
 if(S.over&&mode!=='end'&&!chute())finish()
}
function rkEnd(){
 mode='end';$('vs').hidden=true;rk.hate=S.hate;rk.T=rkT();rk.fin=performance.now();rk.wave=S.wave;lpM=rk;const sim=NET.sim;pub('fin');
 if(!sim){prog.best[1]=Math.max(prog.best[1],Math.floor(Math.max(0,S.time)));checkSkins()}
 rk.nw=!sim&&S.wave>prog.bw;rkSettle(rk);snd(rk.pl<5?'victoire':'defaite');$('race').hidden=true;
 modal( `<div id="rkt"></div><p id="rkw"></p><div id="rkb"></div><button class="big" id="enR" data-a="requeue">${$T(431)}</button><div class="two"><button data-a="rank">${$T(14)}</button><button data-a="leave">${$T(141)}</button></div>`);rkEndUI();enLine()
}
// Met à jour la place ; renvoie true quand elle est définitive
function rkSettle(m){
 const q=rkPlace(m),old=m.pl;if(!m.pl||q.hi<m.pl){m.pl=q.hi;grant(q.hi,m.wave,m.o)}m.lo=Math.min(q.lo,m.pl);m.s=q.s;m.done=m.lo===m.pl;
 if(!m.o.sim&&m===lpM){const lp={p:m.pl,lo:m.lo,d:m.o.d};if(JSON.stringify(prog.lp)!==JSON.stringify(lp)){prog.lp=lp;store.set('prog',prog)}}
 return m.done}
function rkEndUI(){
 if(!$('rkt'))return;rkSettle(rk);
 const r=rk.o,a=rank(r.b),b=rank(r.n),pl=rk.pl;if(rk.done&&!rk.sn){const m=rk;m.sn=1;if(a.n!==b.n)setTimeout(()=>{if(mode==='end'&&rk===m)snd(r.n>r.b?'rang-monte':'rang-baisse')},Math.max(0,m.fin+4800-performance.now()))}
 const set=(id,h)=>{const e=$(id);if(e._h!==h)e.innerHTML=e._h=h};
 set('rkt', `<h2>${!rk.done&&rk.s<4? $T(1077):!rk.done? $T(1103,[nth(rk.lo),nth(pl)]):pl===1? $T(432): $T(1104,[nth(pl),PLACES])}</h2><div class="rk">${badge(r.n,1)}<span><b style="color:${b.c}">${b.n}</b> <b class="${r.d<0?'neg':'pos'}">${signe(r.d)} RR</b><small>${b.n!==a.n?(r.n>r.b? $T(1105): $T(1106)):b.next? $T(1107,[r.n,b.next]):`${r.n} RR`}</small><i class="pg"><i style="width:${b.p*100}%;background:${b.c}"></i></i></span></div>\n ${NET.sim? `<p><b class="gold2">${$T(1087)}</b></p>`:''}<p>${$T(1102,[clock(rk.T),S.wave,rk.nw? ` <b class="gold2">${$T(1108)}</b>`:''])}</p>`);
 set('rkw',rk.done?'':rk.s<4? $T(1109): $T(1110,[r.d<0?'neg':'pos',signe(r.d),signe(Math.max(0,r.b+RRP[rk.lo-1])-r.b),clock(rk.T),clock(Math.ceil(rk.s))]));
 set('rkb',board(rkRows()))
}
// Parties quittées avant que la place soit définitive : suivies en arrière-plan
const late=[];
setInterval(()=>{for(let i=late.length-1;i>=0;i--){const m=late[i],p=m.pl,lo=m.lo,ok=rkSettle(m);if(demo&&(lo!==m.lo||p!==m.pl||ok))rankLine();if(ok){late.splice(i,1);m.h.close()}if(m.pl!==p||ok){if(!demo)banner(ok? $T(1806,[nth(m.pl)]): $T(1111,[nth(m.pl)]), $T(1112,[signe(m.o.d)]),3);pub()}}},1000);
function rkLeave(){if(S.kind==='rank'&&S.over&&rk&&!rk.h&&!rk.done){const h=NET.detach();if(h){rk.h=h;late.push(rk)}}return NET.leave()}
function checkSkins(){if(['try','sim','meta','tuto','coop','gb','rap'].includes(S.kind)||NET.sim)return;SKINS.forEach((s,i)=>{if(!prog.sk.includes(i)&&(s.win?S.won:s.at&&S.time>=s.at)&&s.ok(S)){prog.sk.push(i);store.set('prog',prog);if(!S.over)banner( $T(1113), $T(1114,[s.n]),3.5)}})}
function snap(){return Object.assign({},S,{E:[],P:[],F:[],N:[],boss:0,time:S.boss?(FINAL-1)*ROUND-3:S.time,wave:S.boss?FINAL-1:S.wave})}
function save(del){if(demo)return;if(S.co){if(co.run&&!S.over){const q=co.run;q.t=Date.now();q.w=S.time>0?S.wave:0;q.x={px:S.px,pxx:S.pxx,ms:S.ms,ach:S.ach,gex:S.gex};store.set('corun',q)}if(co.count())store.set('duorun',del||S.over||S.time<=0?null:{time:S.time,wave:S.wave,p:co.name});return}if(S.kind==='meta'){store.set('mrun',del||S.over?null:snap());return}if(S.kind)return;store.set('crun',del||S.over?null:snap())}
function start(s){S=s;$('race').className='';s.ox??=0;$('wait').hidden=$('bGift').hidden=true;$('bSpeed').disabled=!!s.co;if(s.dealt.Pointes){s.dealt['Épines']=s.dealt.Pointes;delete s.dealt.Pointes} // parties d'avant la 1.17
 S.G=1;demo=0;paused=0;mode='';sel=-1;speed=1;$('bSpeed').textContent='×'+(s.co?co.v:1);$('menu').hidden=true;$('panel').hidden=false;$('hud').hidden=false;if(!s.co)cibMet();cibMenu(0);renderShop();tuShow();arret(0);resize();document.querySelector('nav [data-t=shop]').click();if(S.time<0)banner( $T(1115), $T(1116))}
function menu(){
 demo=1;paused=1;mode='';S=newGame(0);arret(0);clTourne();
 $('menu').hidden=false;$('hud').hidden=$('panel').hidden=true;$('banner').classList.remove('on');
 const c=store.get('crun',null);$('bResumeC').hidden=$('bAband').hidden=!c;if(c)$('bResumeC').innerHTML= `${$T(136)}<small>${$T(1117,[Number(c.wave)||1])}</small>`;
 qLine();$('bMeta').innerHTML=`META${store.get('mrun',null)? `<small>${$T(1118)}</small>`:''}`;$('bMeta')._k=0;rankLine();enLine();pub('menu');$('race').hidden=true;etapes();tick();invite()
}
const qLine=()=>{const n=NET.queued().length,h= `<span><b>${$T(349)}</b><small>${n?`${Math.min(n,PLACES)}/${PLACES} en attente`: $T(1119)}</small></span>`;if($('bPlay')._h!==h){$('bPlay').innerHTML=$('bPlay')._h=h;$('bPlay')._k=0;cout()}const c=NET.cqueued().filter(p=>!p.me).length,k= `<span>${$T(1120,[c? `<small>${$T(1005,[c])}</small>`:''])}</span>`;if($('bCoop')._h!==k){$('bCoop').innerHTML=$('bCoop')._h=k;$('bCoop')._k=0;cout()}};
$('ver').textContent=window.TS_VER||'';
// En solo, toujours en normal ; la difficulté ne se choisit que dans un salon (opts.d)
for(const [i,h] of[['bShop',bk('tresor',36)+ $T(0)],['bPass',bk('ticket',36)+ $T(8)],['bSkins',pic('Tower Armor')+ $T(9)],['bBuild',mn(1,1,36)+ $T(10)],['bHelp',mn(2,1,36)+ $T(11)]])$(i).innerHTML=h;
$('bAband').onclick=()=>abInfo();$('mAb').onclick=()=>abInfo(1);$('bPlay').onclick=ranked;$('bCasual').onclick=()=>play(1);$('bResumeC').onclick=()=>{const r=store.get('crun',null);if(r)start(r)};$('bSkins').onclick=()=>skins('tours');$('bRank').onclick=()=>ladder('rank');$('bMulti').onclick=multi;$('bHelp').onclick=aide;$('bGem').onclick=()=>{bRet=0;boutq('gem','')};$('bCoop').onclick=duo;$('bCompte').onclick=()=>monC(window.TSCompte&&!cpt.mail?'cpt':'pro');$('bGuild').onclick=()=>guilde('acc','');$('bRap').onclick=rapide;$('bTout').onclick=toutPrendre;$('bBuild').onclick=()=>builds('');$('bPub').onclick=()=>stop?enPause():cadeau();$('bShop').onclick=()=>{bRet=0;boutq(libre()?mo.cb||mo.co?'cof':'gratuit':'vip','')};$('bPass').onclick=()=>{bRet=0;pTab=misDu()&&!passDu().length?'mis':'rec';passe('')};
// Bouton retour d'Android : renvoie true si le jeu l'a traité
window.tsBack=()=>{if(mode==='lance')return true;if(deb()===1||mode==='pseudo'&&!psC)return false;if(mode==='pseudo'){closeM();return true}if(mode==='debut')return true;if(mode==='visite'){if(vN)visVa(-1);return true}if(mode==='chance'||mode==='relique'){return true}if(mode==='buildEd'){builds('');return true}if(mode==='offre'){closeM();return true}if(mode==='cls'){return true}if(mode==='duosalon'){duoActs('leave');return true}if(mode==='file'){multiActs('unq');return true}if(mode==='cfile'){duoActs('unq');return true}if(['duo','duolad','ami'].includes(mode)){closeM();return true}if(mode==='mlist'||mode==='mlad'||mode==='energie'||mode==='boutique'||mode==='pass'||mode==='coffre'){closeM();return true}if(META.on){closeMeta();return true}if(mode==='market'||mode==='end')return true;if(mode==='salon'||mode==='prev'){multiActs(mode==='prev'?'skins':'leave');return true}if(['compte','help','wiki','skins','pause','rank','multi','aband','mvip','builds','guilde','cadeau','pubj','tout','offreV'].includes(mode)){closeM();return true}if(!demo&&S.kind==='rank'&&(ZO.but||ZO.sur)){zoMoi();return true}if(!demo){pause();return true}return false};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('pagehide',()=>{if(!demo&&(mode==='chance'&&!S.co&&!pubK||!mode&&tombe()))finish();else save()});window.addEventListener('resize',()=>{resize();META.resize()});
window.addEventListener('keydown',e=>{if(e.key==='Escape')tsBack();if(!demo&&!mode&&/^[1-8]$/.test(e.key))doBuy(+e.key-1)});
// Alerte du boss : annonce 10 secondes avant, puis grand bandeau rouge, son grave et Bidibula qui surgit. Plus petite pour un mini boss.
let alV='',alT=0;
function alerte(dt){
 if(alT>0&&(alT-=dt)<=0)$('alerte').hidden=true;
 if(demo||S.gb||S.over){if(alT>0){alT=0;$('alerte').hidden=true}if(demo)alV='';return}
 const e=S.E.find(e=>e.boss)||S.E.find(e=>e.mini),k=e?e.boss?'b':'m'+e.mini:'',r=S.endless||S.boss?99:(FINAL-1)/(S.rap?RAP:1)*ROUND-S.time;
 if(!e&&r>0&&r<=10){if(alV!=='a'){alV='a';snd('boss-annonce');banner( $T(1781), $T(1782),3)}return}
 if(!k||k===alV){if(!k&&alV!=='a')alV='';return}
 alV=k;alT=e.boss?4.5:3.2;banT=0;$('banner').classList.remove('on');const d=$('alerte');
 d.innerHTML=`<i class="al"></i><div><canvas width="360" height="320"></canvas><p><small>${e.boss? $T(1122): $T(756)}</small><b>${e.boss? $T(1121):MINI_N[e.mini]}</b><span>${e.boss? $T(1783): $T(1784)}</span></p></div>`;
 d.className=e.boss?'gros':'';d.hidden=true;void d.offsetWidth;d.hidden=false;
 const c=d.querySelector('canvas').getContext('2d');foe(c,e.th,e.boss?4:e.role,3,e.boss?165:180,306,e.boss?278:262);snd(e.boss?'boss-arrive':'mini-boss')}
function roundUI(){S.kgV=(S.killG||0)-(S.kg0||0);S.kg0=S.killG||0;passXp(S,0);sel=-1;renderShop();save();checkSkins();S.boss||banner( `${$T(457)} `+vg(S),S.theme===14? $T(1123):newArmy(S.wave)>0? $T(1124,[WAVES[newArmy(S.wave)][0]]):armies(S.wave)<3?ARMY.slice(0,armies(S.wave)).map(i=>WAVES[i][0]).join(' et '): $T(1125,[armies(S.wave)]));const mi=S.mn?.[0]>S.wave-(S.rap?RAP:1);if(mi)banner('');else if(!S.boss)snd(S.theme===14?'vague-or':newArmy(S.wave)>0?'nouvelle-armee':'nouvelle-vague')}
function frame(t){
 const dt=Math.min(.1,(t-last)/1000||0);last=t;if(!S.over)chuT=-1;else if(chuT>=0)chuT+=dt;
 tuTick();if(S.co&&!demo)coFrame(dt);else if(S.kind==='rank'&&!demo)rkFrame();else if(!paused&&!stop&&!tuHold()){acc+=dt*(demo?1:speed);let n=0;while(acc>=1/30&&n<14){step(S,1/30);acc-=1/30;n++;if(S.newRound){S.newRound=0;if(!demo)roundUI();if(paused)break}if(S.relq)break}
  if(n>=14)acc=0;
  if(S.over&&!demo&&mode!=='end'&&!chute())chOk()?chance():finish()}
 if(S.relq&&!demo&&!S.over&&!mode)relique();
 chTick(dt);if(!paused&&!stop||S.co||S.kind==='rank')alerte(dt);cursDraw();
 if(NET.sim&&(S.kind!=='rank'||S.over))NET.simStep(mode==='end'?dt*6:paused?0:dt*speed);
 if(banT>0&&(banT-=dt)<=0)$('banner').classList.remove('on');
 slow+=dt;if(slow>.15&&!demo){slow=0;tick()}
 pubT+=dt;if(pubT>1){pubT=0;if(demo||mode==='end')enLine();if(mode==='end'&&S.kind==='rank')rkEndUI();if(!demo&&!S.over){pub('jeu');raceBar();if(S.co)save();if(mode==='aband'&&S.kind==='rank'&&$('abl'))$('abl').innerHTML=rkPerte()}}
 animT+=dt;if(['rank','cls','guilde','skins','prev','boutique','pass','coffre'].includes(mode))skinAnim();vsTick();
 zoUI();sonTour(dt);if(META.on)META.draw(dt,mayUse(opts.skin)?opts.skin:0);else draw();requestAnimationFrame(frame)
}
Object.assign(NET,{on:netChange,onRow:netRow,onMeta:metaNet,onDuo:duoNet,onDuoRow:duoTake,onSoloRow:soloTake,onGo:g=>g.r?rankGo(g):raceGo(g)});
store.set('race',null); // avant la 1.25, une partie entre amis interrompue comptait pour le rang
{const r=store.get('rankrun',null);if(r){const p=Math.min(PLACES,Math.max(1,Number(r.p)||PLACES)),o=grant(p,Number(r.w)||1);prog.lp={p,lo:p,d:o.d};store.set('prog',prog)}} // page fermée en pleine partie classée
{const r=store.get('run',null),c=store.get('crun',null);if(r){if(!c||r.time>c.time)store.set('crun',{...r,cas:1,rr0:undefined});store.set('run',null)}} // ancienne partie classée en solo : elle continue en partie solo
finTest();META.finTest();toutTest();if(!coRet())coOubli(); // sinon la partie coop quittée est proposée à l'ouverture
if(lsG('deb')===null)store.set('deb',lsG('prog')===null?1:9);menu();gemTake();NET.init();setTimeout(()=>suivi(),6000);

const hot=window.claude?.hot;hot?.snapshot?.(()=>{if(S.kind==='rank')store.set('rankrun',null);return{run:demo||S.over||S.co||S.kind==='rank'?null:snap()}});hot?.ready?.(d=>{if(d?.run){start(d.run);pause()}});
loadArt().then(()=>{if(!demo)resize();document.body.classList.add('ok');cptInit();requestAnimationFrame(frame)});
window.TS={render:renderShop,get co(){return co},get S(){return S},set speed(v){speed=v},finish};
}
