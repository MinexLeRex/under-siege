// Écran du mode META : l'arbre d'atouts, dessiné sur un canvas qu'on déplace au doigt
const META={on:0};
{
const $=i=>document.getElementById(i);
// Phase de test (META.test) : éclats illimités. m.tst garde l'arbre, le record et les vrais éclats d'avant, remis à la fin du test
const libre=()=>!!META.test?.(),note=()=>{if(libre()&&!m.tst)m.tst={k:m.k.slice(),lv:{...m.lv},bw:m.bw,t:m.t}};
const load=()=>{const m=Object.assign({e:0,lv:{},k:[],bw:0,t:0,g:0},META.store.get('meta',{}));m.lv={...m.lv};m.k=mClean(Array.isArray(m.k)?m.k:[],libre()?Infinity:m.e,m.lv);return m};
let m,own,cam={x:0,y:0,s:.8},selN=null,path=[],need=[],cv,g,W=0,H=0,T=0;
META.data=()=>m;META.lim=()=>1e9;META.init=s=>{META.store=s;m=load();own=new Set(m.k)};
const put=()=>{META.store.set('meta',m);META.onSave?.()};
const reel=()=>{const q=m.tst||m;return m.e-mCost(q.k,q.lv)},left=()=>libre()?Infinity:reel();
META.finTest=()=>{const q=m.tst;if(!q||libre())return;delete m.tst;m.lv={...q.lv};m.k=mClean(q.k,m.e,m.lv);m.bw=q.bw;m.t=q.t;own=new Set(m.k);put()};
// Chemin le moins cher depuis ce qui est déjà débloqué jusqu'à l'atout touché
function way(to){
 if(own.has(to))return[];const d={},p={},Q=[];for(const i in MT)d[i]=1e9;
 for(const i of own)d[i]=0,Q.push(i);if(!own.size){d['cœur']=MT['cœur'].cost;Q.push('cœur')}
 while(Q.length){Q.sort((a,b)=>d[a]-d[b]);const a=Q.shift();for(const b of MT[a].l){if(vis[b]===undefined||own.has(rival(b)))continue;const v=d[a]+MT[b].cost;if(v<d[b]){d[b]=v;p[b]=a;if(!Q.includes(b))Q.push(b)}}}
 const o=[];for(let i=to;i&&!own.has(i);i=p[i])o.unshift(i);return o}
// ---- décor : le milieu du continent ; le reste est caché par le brouillard de guerre, pour les prochaines mises à jour ----
const MAP=8200,VIL=.346*MAP,REG=1230/2048*MAP,WM=42000,VX=.4465,VY=.5575; // WM : taille du monde, VX VY : notre ville dessus
 // le village prolonge exactement le centre de la carte du continent
const SEE=2; // on voit les atouts jusqu'à 2 pas devant ceux qu'on possède ; la suite est dans le brouillard
let fog=null,hole=null,mist=null,plat=null,visFor=null,vis={},far={};function see(){
 if(visFor===own)return;const first=!visFor;visFor=own;const d={},Q=own.size?[...own]:['cœur'];for(const i of Q)d[i]=0;
 for(let k=0;k<Q.length;k++)if(d[Q[k]]<SEE)for(const b of MT[Q[k]].l)if(d[b]===undefined){d[b]=d[Q[k]]+1;Q.push(b)}
 const v={};far={};for(const i in d){v[i]=vis[i]??(first?-9:T);const n=MT[i],r=Math.hypot(n.x,n.y);if(MNAME[n.c])far[n.c]=Math.max(far[n.c]||0,r);far.all=Math.max(far.all||0,r)}vis=v}
const seen=i=>vis[i]===undefined?0:Math.min(1,(T-vis[i])/.9);
function fogMake(){
 const h=hole=document.createElement('canvas');h.width=h.height=128;const g=h.getContext('2d'),e=g.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,'#000');e.addColorStop(.5,'#000');e.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=e;g.fillRect(0,0,128,128);mist=document.createElement('canvas');return IMG.brume}
// Le brouillard est peint en petit puis percé autour des atouts visibles
function drawFog(al=1){if(!al)return;
 fog=fog||fogMake();const k=3,w=Math.ceil(W/k),h=Math.ceil(H/k),s=cam.s/k;if(mist.width!==w||mist.height!==h){mist.width=w;mist.height=h}
 const q=mist.getContext('2d'),N=1500*s,ox=X(T*5)/k,oy=Y(T*2)/k;q.globalCompositeOperation='source-over';q.globalAlpha=1;for(let x=(ox%N+N)%N-N;x<w;x+=N)for(let y=(oy%N+N)%N-N;y<h;y+=N)q.drawImage(fog,x,y,N+1,N+1);
 q.globalCompositeOperation='destination-out';const cut=(x,y,R,a)=>{q.globalAlpha=a;q.drawImage(hole,X(x)/k-R*s,Y(y)/k-R*s,2*R*s,2*R*s)};cut(0,0,380,1);
 for(const i in vis){const n=MT[i],a=seen(i),j=n.x*.01+n.y*.013;cut(n.x,n.y,(n.big?165:140)+8*Math.sin(T*.8+j),a);for(const b of n.l)if(vis[b]!==undefined&&i<b)cut((n.x+MT[b].x)/2,(n.y+MT[b].y)/2,120,Math.min(a,seen(b)))}
 g.globalAlpha=al;g.drawImage(mist,0,0,w*k,h*k);g.globalAlpha=1}
// Chemins pavés : la même dalle répétée, une bande par état (0 fermé, 1 débloqué, 2 à portée)
let pave=null;const PL=36,PN=14;
function paveMake(){const c=document.createElement('canvas');c.width=160*PN;c.height=216;const q=c.getContext('2d');for(let i=0;i<PN;i++)q.drawImage(IMG.cadres,0,512,160,216,i*160-1,0,162,216);return c}
function route(a,b,k,l=1){const s=cam.s,x=X(a.x),y=Y(a.y),L=Math.hypot(b.x-a.x,b.y-a.y)*l,w=PL*.45;if(L<1)return;g.save();g.translate(x,y);g.rotate(Math.atan2(b.y-a.y,b.x-a.x));g.fillStyle='rgba(20,10,4,.5)';g.fillRect(0,(-w/2-2)*s,L*s,(w+6)*s);g.drawImage(pave,0,k*72,Math.min(PN,L/PL)*160,72,0,-w/2*s,L*s,w*s);g.restore()}
// ---- entrée dans le mode : on part de la carte du continent et on plonge sur le village ----
let zin=null;const lis=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
const pop=n=>zin?lis((zin.p-.8)*8-Math.hypot(n.x,n.y)/900):1;
function plonge(){const p=zin.p=lis((T-zin.t-1)/3.1),a=Math.max(W/.96,H/.96)/WM,s=a*Math.pow(zin.s/a,p),k=1-lis(p*2.2);
 // au départ le monde remplit l'écran ; la ville glisse ensuite vers le centre
 const bord=(av,ap,c)=>(Math.max(av/a/WM,Math.min(1-ap/a/WM,c))-c)*WM*a*k/s;cam={x:bord(W/2,W/2,VX),y:bord(H/2+OY,H/2-OY,VY),s};if(T-zin.t>4.1)$('meta').classList.add('zfin');if(T-zin.t>4.65)finZin()}
// un halo doré montre notre ville pendant qu'on regarde le monde
function repere(){const a=Math.min(1,(T-zin.t)*2)*(1-lis((zin.p-.08)/.22));if(a<=0)return;const x=X(0),y=Y(0),k=(T-zin.t)*1.1%1;g.globalAlpha=.55*a;g.drawImage(halo('#ffc23e'),x-30,y-30,60,60);g.globalAlpha=a*(1-k);g.lineWidth=2.5;g.strokeStyle='#8a2f12';g.beginPath();g.arc(x,y,9+k*24,0,TAU);g.stroke();g.globalAlpha=1}
function finZin(){if(!zin)return;cam={x:0,y:0,s:zin.s};zin=null;$('meta').classList.remove('zin','zfin');META.resize()}
function platMake(){const c=document.createElement('canvas'),n=c.width=c.height=480,q=c.getContext('2d'),w=IMG.place.width,R=w*.27;q.drawImage(IMG.place,w*.5-R,w*.488-R,2*R,2*R,0,0,n,n);q.globalCompositeOperation='destination-in';q.translate(n/2,n/2);q.scale(1,.84);const g=q.createRadialGradient(0,0,n*.435,0,0,n*.5);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(-n,-n,2*n,2*n);return c} // la place de la ville, où la tour est posée
let OY=0; // pendant le plongeon la carte occupe tout l'écran, centrée au même endroit qu'ensuite
const X=x=>W/2+(x-cam.x)*cam.s,Y=y=>H/2+(y-cam.y)*cam.s+OY;
const box2=(x,y,w,h,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,h*.3);g.fill()};
// Les étiquettes de palier passent après les cases, pour qu'aucune voisine ne les cache
const tags=[],flush=()=>{while(tags.length)tags.shift()()};
// Un atout reprend les cases de la boutique : fond sombre teinté, bord doré ; un gros atout a le cadre de pierre des fenêtres du jeu
function node(n){
 const x=X(n.x),y=Y(n.y),s=cam.s,r=(n.id==='cœur'?0:n.big?50:30)*s*pop(n);if(!r||vis[n.id]===undefined||x<-90||y<-90||x>W+90||y>H+90)return;
 const has=own.has(n.id),inP=path.includes(n.id),av=!has&&!own.has(rival(n.id))&&n.l.some(i=>own.has(i))&&permis(n.id,b=>own.has(b)),c=MCOL[n.c],on=has||av||inP;
 const box=(R,f,k=.2)=>{g.beginPath();g.roundRect(x-R,y-R,2*R,2*R,R*k);g.fillStyle=f;g.fill()};
 if(has||inP){g.globalAlpha=has?.85:.5+.3*Math.sin(T*5);const h=r*2.3;g.drawImage(halo(has?'#ffb52e':'#ffffff'),x-h,y-h,h*2,h*2);g.globalAlpha=1}
 g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.roundRect(x-r*1.08,y-r*.95,r*2.16,r*2.2,r*.25);g.fill();
 const F=r*1.12,I=F*(n.big?.68:.8);
 const f=g.createRadialGradient(x,y-I*.3,0,x,y,I*1.3);f.addColorStop(0,on?`color-mix(in srgb,${c} 52%,#2a2145)`:'#43376f');f.addColorStop(1,'#150f28');box(I,f,.12);
 const [a,b]=ICO[n.i||MICO[n.e[0]]],z=I*2*1.02;if(!on)g.globalAlpha=n.big?.95:.5;g.drawImage(IMG.icones,b*96,a*96,96,96,x-z/2,y-z/2,z,z);g.globalAlpha=1;
 if(!on&&!n.big)box(I,'rgba(12,15,28,.38)',.12);
 g.drawImage(IMG.cadres,256*(has?2:n.big?permis(n.id,b=>own.has(b))?1:0:on?1:0),n.big?256:0,256,256,x-F,y-F,2*F,2*F);
 const rim=(R,w,col,o=1)=>{g.globalAlpha=o;g.lineWidth=w*s;g.strokeStyle=col;g.beginPath();g.roundRect(x-R,y-R,2*R,2*R,R*.2);g.stroke();g.globalAlpha=1};
 if(av&&!inP)rim(r*(n.big?1.14:1.16),3,c,.5+.45*Math.sin(T*3));if(inP||need.includes(n.id)&&selN)rim(r*1.18,need.length?4:3,'#fff',need.length?.55+.45*Math.sin(T*5):1);
 if(isInf(n.id)||has&&s>.55&&maxLv(n.id)>1){const v=lvOf(n.id,m.lv),M=maxLv(n.id),l=isInf(n.id)?has?String(v):'∞':v+'/'+M,full=!isInf(n.id)&&v===M,h=Math.max(10,13*s),bx=x+r*.9,by=y-r*.95,w0=(g.font=`800 ${h}px Aleg,sans-serif`,g.measureText(l).width),w=Math.max(h*1.3,w0+h*.6);tags.push(()=>{g.font=`800 ${h}px Aleg,sans-serif`;g.textAlign='center';g.textBaseline='middle';box2(bx,by,w+3,h*1.3+3,'#000');box2(bx,by,w,h*1.3,full?'#8fe07a':'#ffd23e');g.fillStyle='#221404';g.fillText(l,bx,by+h*.05);g.textBaseline='alphabetic'})}
 if(selN===n.id)rim(r*1.28,3.5,'#ffd23e')
}
// « ou » entre les deux premiers atouts d'une branche : on n'en prend qu'un
function ou(a,b){if(vis[a.id]===undefined)return;const s=cam.s,x=X((a.x+b.x)/2),y=Y((a.y+b.y)/2),h=Math.max(10,15*s);tags.push(()=>{g.font=`800 ${h}px Aleg,sans-serif`;const t=$M( $T(1838)),w=g.measureText(t).width+h*.7;g.textAlign='center';g.textBaseline='middle';box2(x,y,w+3,h*1.3+3,'#d9a441');box2(x,y,w,h*1.3,'#1a1436');g.fillStyle='#ffe9b0';g.fillText(t,x,y+h*.05);g.textBaseline='alphabetic'})}
META.draw=(dt,skin)=>{
 T+=dt;if(!W||!IMG.icones)return;see();if(zin)plonge();const s=cam.s,d=Math.min(2,devicePixelRatio||1);g.setTransform(d,0,0,d,0,0);g.fillStyle='#0a0c1a';g.fillRect(0,0,W,H);
 g.imageSmoothingQuality='high';if(zin&&s<.16)g.drawImage(IMG.monde,X(-VX*WM),Y(-VY*WM),WM*s,WM*s);else{g.fillStyle='#b89a72';g.fillRect(0,0,W,H)}
 g.globalAlpha=zin?lis((s-.045)/.075):1;g.drawImage(IMG.region,X(-REG/2),Y(-REG/2),REG*s,REG*s);g.globalAlpha=1;
 if(IMG.village){g.globalAlpha=zin?lis((s-.1)/.13):1;g.drawImage(IMG.village,X(-.5*VIL),Y(-.5036*VIL),VIL*s,VIL*s);g.globalAlpha=1}
 // la carte est assombrie vers le bleu nuit du jeu, pour que les cases ressortent
 g.fillStyle=`rgba(16,16,40,${.3*(zin?zin.p:1)})`;g.fillRect(0,0,W,H);pave=pave||paveMake();
 g.lineCap='round';for(const i in MT)for(const j of MT[i].l)if(i<j){if(vis[i]===undefined&&vis[j]===undefined)continue;const a=MT[i],b=MT[j],oi=own.has(i),oj=own.has(j),h=oi&&oj,p=!h&&(oi||path.includes(i))&&(oj||path.includes(j)),half=oi||oj;
  const [u,v]=Math.hypot(a.x,a.y)>Math.hypot(b.x,b.y)?[b,a]:[a,b];route(u,v,h?1:p||half?2:0,pop(v))}
 plat=plat||platMake();const q=zin?lis((zin.p-.66)/.25):1,R=Math.max(.01,178*s*q);g.drawImage(plat,X(0)-R,Y(8)-R,2*R,2*R);
 if(own.size&&!zin){const h=130*s;g.globalAlpha=.5;g.drawImage(halo('#ffb52e'),X(0)-h,Y(0)-h,h*2,h*2);g.globalAlpha=1}
 if(skin>14)towerAnim(g,skin,X(0),Y(50),Math.max(.01,162*s*q),T);else drawTower(g,skin,X(0),Y(50),Math.max(.01,162*s*q));
 if(!own.has('cœur')&&!zin){const r=(106+6*Math.sin(T*4))*s;g.lineWidth=5*s;g.strokeStyle=path.length?'#fff':'#ffd76a';g.beginPath();g.arc(X(0),Y(0),r,0,TAU);g.stroke()}
 for(const i in MT)node(MT[i]);if(!zin)for(const[c]of MBR)ou(MT[c+1],MT[c+2]);flush();
 if(warn){g.fillStyle='rgba(6,7,18,.62)';g.fillRect(0,0,W,H);const k=.5+.5*Math.sin(T*4);for(const i of hot){const n=MT[i],q=(i==='cœur'?130:n.big?96:68)*(1+.12*k)*s;g.globalAlpha=.65+.35*k;g.drawImage(halo('#ffd23e'),X(n.x)-q,Y(n.y)-q,2*q,2*q);g.globalAlpha=1;if(i==='cœur')drawTower(g,skin>14?0:skin,X(0),Y(50),162*s);else node(n)}if(selN&&!hot.has(selN))node(MT[selN]);flush()}
 drawFog(zin?lis((zin.p-.72)/.25):1);if(zin)repere();};
function bounds(){see();const L=far.all||300,mn=Math.min(W,H)/1400;cam.s=Math.max(mn,Math.min(3,cam.s));cam.x=Math.max(-L,Math.min(L,cam.x));cam.y=Math.max(-L,Math.min(L,cam.y))}
META.resize=()=>{if(!META.on)return;const r=cv.parentNode.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;OY=0;cv.style.cssText='';if(zin){H=$('meta').clientHeight;OY=r.top+r.height/2-H/2;cv.style.cssText=`top:${-r.top}px;height:${H}px`}cv.width=W*d;cv.height=H*d;bounds()};
const sh=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l6 8-6 14L6 9z" fill="#7fe3ff"/><path d="M12 1l6 8h-6z" fill="#d8f8ff"/><path d="M6 9h6v14z" fill="#3a9fd8"/></svg>`;META.sh=sh;
// Éclats oubliés avant une partie : tout ce qui est achetable s'allume sur la carte, le reste s'assombrit
let warn=0,hot=new Set;
const can=()=>new Set(Object.keys(MT).filter(i=>!own.has(i)&&m.k.length>=META.lim()?false:own.has(i)?lvOf(i,m.lv)<maxLv(i)&&lvCost(i,lvOf(i,m.lv)+1)<=left():(i==='cœur'||MT[i].l.some(j=>own.has(j)))&&!own.has(rival(i))&&permis(i,b=>own.has(b))&&MT[i].cost<=left()));
META.warn=()=>{if(libre())return false;hot=can();if(!hot.size)return false;warn=1;selN=null;path=[];need=[];const l=[...hot].map(i=>MT[i]),x=l.map(n=>n.x),y=l.map(n=>n.y),a=Math.min(...x),b=Math.max(...x),c=Math.min(...y),e=Math.max(...y);cam={x:(a+b)/2,y:(c+e)/2,s:Math.max(.3,Math.min(1,W/(b-a+150),H/(e-c+150)))};bounds();info();return true};
META.warned=()=>warn;
const prix=n=>n===Infinity?'∞':n>=1e13?LG.dec(n.toExponential(1).replace('+','')):n<1e5?String(n):META.fmt(n);
function info(){
 $('mE').innerHTML=sh+' '+prix(left());$('mN').textContent= $T(1807,[m.k.length,MN]);const r=META.store.get('mrun',null);$('mAb').hidden=!r;if(warn){hot=can();if(!hot.size)warn=0}$('mGo').textContent=warn? $T(1294):r? $T(1295,[r.wave]): $T(17);$('mGo').classList.toggle('alt',!!warn);cout();
 const n=MT[selN],e=$('mInfo');if(!n&&warn){e.innerHTML= `<p class="avert">${$T(1296,[sh,prix(left()),hot.size>1? $T(1297,[hot.size]): $T(1298),hot.size>1? $T(1299):'le'])}</p>`;return}if(!n){e.innerHTML=`<p>${own.size? $T(1300):m.e||libre()? $T(1301): `${$T(1302)} `+sh+ ` ${$T(1303)}`}</p>`;return}
 const riv=own.has(rival(n.id)),has=own.has(n.id),inf=isInf(n.id),lv=has?lvOf(n.id,m.lv):0,M=maxLv(n.id),up=has&&lv<M,c=up?lvCost(n.id,lv+1):riv?n.cost:mCost(path),ok=riv||c<=left();
 e.innerHTML=`${pic(n.i||MICO[n.e[0]],T5.includes(n.c)||n.c==='K'?n.c:'')}<p><b style="color:${MCOL[n.c]}">${n.n||(n.c==='A'? $T(1304):MNAME[n.c])}</b>${has&&n.e?MFX[n.e[0]][0](+(n.e[1]*lv).toFixed(4))+'.':mText(n)}${M>1?`<small>${has? $T(1305,[lv,inf?'':' sur '+M]):inf? $T(1306):M+' paliers'}${n.e&&(has?up:1)?` ; chacun : ${MFX[n.e[0]][0](n.e[1]).split(' ').slice(0,/^\+[\d,]+ %/.test(mText(n))?2:1).join(' ')}`:''}</small>`:''}</p>${has&&!up?`<em>${M>1? $T(814): $T(1307)}</em>`:need.length? `<em class="lk">${$T(1308)}</em>`:`<button id="mBuy" ${ok?'':'disabled'}>${has? $T(1309,[lv+1]):riv? $T(1839):path.length>1? $T(1808,[path.length]): $T(809)}<br>${sh} ${prix(c)}</button>`}`;
 if(need.length){e.querySelector('p small')?.remove();e.querySelector('p').insertAdjacentHTML('beforeend',`<small class="lk">${need.length===2&&rival(need[0])===need[1]? $T(1840): $T(1310,[need.length>1? `${$T(1311)} `+need.length+ ` ${$T(1312)}`: $T(1313)])}</small>`);return}
 if(!has&&rival(n.id))e.querySelector('p').insertAdjacentHTML('beforeend',`<small class="lk">${riv? $T(1841): $T(1842)}</small>`);
 if(!has||up)$('mBuy').onclick=()=>{if(!ok||c>left()&&!riv)return;note();if(riv){const r=rival(n.id);m.k=m.k.map(i=>i===r?n.id:i);delete m.lv[r];own=new Set(m.k);path=[];put();META.snd?.('buy');info();return}if(has){m.lv[n.id]=lv+1;put();META.snd?.('buy');info();return}if(m.k.length+path.length>META.lim()){META.onLim?.();return}m.k.push(...path);own=new Set(m.k);path=[];put();META.snd?.('buy');info()}}
META.pick=i=>{see();if(vis[i]===undefined)return;selN=selN===i?null:i;path=selN?way(selN):[];need=[];const k=path.find(b=>!permis(b,q=>own.has(q)));if(k){need=avant(k).filter(q=>!own.has(q));path=[]}if(own.has(rival(i)))path=[],need=[];info()};
META.reset=()=>{note();need=[];warn=0;m.k=[];m.lv={};own=new Set;selN=null;path=[];put();info()};
// Résumé des atouts actifs
META.list=()=>{const s={};for(const i of m.k){const n=MT[i];if(n.e)s[n.e[0]]=(s[n.e[0]]||0)+n.e[1]*lvOf(i,m.lv)}
 return Object.keys(MFX).filter(k=>s[k]).map(k=>`<div class="wk">${pic(MICO[k])}<b>${MFX[k][0](+s[k].toFixed(4))}</b></div>`).join('')+Object.keys(MT).filter(i=>own.has(i)&&MT[i].d).map(i=>`<div class="wk">${pic(MT[i].i)}<b>${MT[i].n}${maxLv(i)>1? `<i>${$T(1314,[lvOf(i,m.lv),maxLv(i)])}</i>`:''}</b><small>${MT[i].d}</small></div>`).join('')|| `<p>${$T(1315)}</p>`};
META.open=vol=>{zin=null;$('meta').classList.remove('zin','zfin');need=[];META.on=1;warn=0;$('meta').hidden=false;cv=$('mcv');g=cv.getContext('2d');selN=null;path=[];META.resize();cam={x:0,y:0,s:Math.max(.58,Math.min(W,H)/680)};bounds();info();if(vol&&!matchMedia('(prefers-reduced-motion:reduce)').matches){zin={t:T,s:cam.s,p:0};$('meta').classList.add('zin');META.resize()}};
META.take=v=>{const n=x=>Math.max(0,Math.floor(Number(x)||0));m.e=n(v.e);m.bw=n(v.bw);m.t=n(v.t);m.g=n(v.g);m.lv=Object.fromEntries(String(v.l||'').split(',').filter(Boolean).map(q=>{const [i,l]=q.split(':');return[i,+l]}));delete m.tst;const K=String(v.k||'').split(',');if(libre()){const lv={...m.lv};m.tst={k:mClean(K,m.e,lv),lv,bw:m.bw,t:m.t}}m.k=mClean(K,libre()?Infinity:m.e,m.lv);own=new Set(m.k);META.store.set('meta',m)};
// Éclats donnés à la guilde (négatif) ou reçus en bonus
META.add=n=>{const q=m.tst||m;m.e=Math.max(mCost(q.k,q.lv),m.e+n);put()};META.reste=()=>left();
META.close=()=>{zin=null;$('meta').classList.remove('zin','zfin');META.on=0;$('meta').hidden=true};META.info=info;
// Éclats gagnés par une partie ; une même partie ne compte qu'une fois
META.grant=S=>{if(S.mgot)return 0;S.mgot=1;const w=S.time>0?S.wave:0,n=shards(w),t=Math.max(0,Math.floor(S.time));if(w>m.bw||w===m.bw&&t>m.t){note();m.bw=w;m.t=t}m.e+=n;m.g++;put();return n};
// gestes : un doigt déplace, deux doigts zooment, toucher sélectionne
const pt=new Map;let mv=0,pd=0;const f=$('mfield');
f.addEventListener('pointerdown',e=>{if(zin)return finZin();f.setPointerCapture(e.pointerId);if(!pt.size)mv=0;pt.set(e.pointerId,[e.offsetX,e.offsetY]);pd=0});
f.addEventListener('pointermove',e=>{const p=pt.get(e.pointerId);if(!p)return;const q=[e.offsetX,e.offsetY];
 if(pt.size===1){mv+=Math.hypot(q[0]-p[0],q[1]-p[1]);if(mv>8){cam.x-=(q[0]-p[0])/cam.s;cam.y-=(q[1]-p[1])/cam.s}pt.set(e.pointerId,q)}
 else{pt.set(e.pointerId,q);mv=99;const [a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoom(d/pd,(a[0]+b[0])/2,(a[1]+b[1])/2);pd=d}bounds()});
const up=e=>{if(!pt.delete(e.pointerId))return;pd=0;if(e.type==='pointerup'&&mv<=8&&!pt.size){const x=(e.offsetX-W/2)/cam.s+cam.x,y=(e.offsetY-H/2)/cam.s+cam.y;let b=null,d=Math.max(48,26/cam.s);for(const i in vis){const n=MT[i],v=Math.hypot(n.x-x,n.y-y)-(i==='cœur'?66:0);if(v<d){d=v;b=i}}if(b)META.pick(b);else if(selN)META.pick(selN)}};
f.addEventListener('pointerup',up);f.addEventListener('pointercancel',up);
function zoom(k,x,y){const wx=(x-W/2)/cam.s+cam.x,wy=(y-H/2)/cam.s+cam.y;cam.s*=k;bounds();cam.x=wx-(x-W/2)/cam.s;cam.y=wy-(y-H/2)/cam.s;bounds()}
f.addEventListener('wheel',e=>{e.preventDefault();finZin();zoom(e.deltaY<0?1.12:.89,e.offsetX,e.offsetY)},{passive:false});
}
