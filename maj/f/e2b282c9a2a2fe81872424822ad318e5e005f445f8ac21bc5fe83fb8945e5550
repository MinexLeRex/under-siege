// Blasons de guilde : forme, dessin du fond, emblème, 3 couleurs, métal de la bordure. Planches : blform.webp et blemb.webp (art-source/v164).
// Formes 0 à 7 gratuites, 8 à 15 premium. Emblèmes 0 à 31 gratuits (ton ivoire, colorés ici), 32 à 47 premium (déjà en couleurs).
const B_POS=[[0.5,0.6,0.289,0.21,0.239,0.789,0.882],[0.499,0.446,0.27,0.23,0.133,0.77,0.858],[0.496,0.503,0.222,0.128,0.17,0.867,0.776],[0.499,0.498,0.288,0.195,0.23,0.802,0.764],[0.499,0.456,0.261,0.209,0.191,0.789,0.78],[0.497,0.472,0.259,0.236,0.132,0.758,0.855],[0.497,0.563,0.276,0.217,0.11,0.776,0.855],[0.499,0.598,0.224,0.275,0.235,0.725,0.854],[0.5,0.577,0.27,0.189,0.292,0.806,0.843],[0.499,0.573,0.275,0.213,0.268,0.785,0.882],[0.499,0.554,0.277,0.211,0.247,0.784,0.865],[0.502,0.471,0.278,0.205,0.172,0.807,0.829],[0.497,0.551,0.278,0.208,0.258,0.788,0.84],[0.498,0.499,0.292,0.202,0.19,0.791,0.845],[0.5,0.531,0.272,0.225,0.217,0.775,0.843],[0.494,0.582,0.297,0.197,0.263,0.79,0.891]];
// centre, rayon et bords de l'ouverture de chaque forme
const B_FOND=['', 'M50 0H100V110H50Z', 'M0 55H100V110H0Z', 'M0 0H26L100 84V110H74L0 26Z', 'M50 0H100V55H50ZM0 55H50V110H0Z', 'M39 0H61V44H100V66H61V110H39V66H0V44H39Z', 'M0 62L50 24L100 62V86L50 48L0 86Z', 'M14 0H28V110H14ZM43 0H57V110H43ZM72 0H86V110H72Z', 'M50 55L140 55L133 89ZM50 55L114 119L84 138ZM50 55L50 145L16 138ZM50 55L-14 119L-33 89ZM50 55L-40 55L-33 21ZM50 55L-14 -9L16 -28ZM50 55L50 -35L84 -28ZM50 55L114 -9L133 21Z', 'M25 0h25v22h-25ZM75 0h25v22h-25ZM0 22h25v22h-25ZM50 22h25v22h-25ZM25 44h25v22h-25ZM75 44h25v22h-25ZM0 66h25v22h-25ZM50 66h25v22h-25ZM25 88h25v22h-25ZM75 88h25v22h-25Z'];
const B_COL=['#ffffff','#c9ccda','#6c7288','#2a2540','#e8453c','#ff8a2a','#ffd24a','#8a5a2c','#8fd94a','#2f9e5a','#35c7c0','#4aa8ff','#2b4fc7','#7b57dc','#c05bea','#ff7fb6'];
const B_MET=[['Or',''],['Argent','#aab4cc'],['Cuivre','#c8622e'],['Lilas','#8d6fd0'],['Cristal','#3f9fe6']];
// Un blason s'écrit « forme.fond.emblème.couleur.couleur.couleur.métal »
const blOk=x=>{const q=String(x||'').split('.').map(Number),M=[B_NF,B_FOND.length,B_NM,16,16,16,B_MET.length];return q.length===7&&q.every((n,i)=>Number.isInteger(n)&&n>=0&&n<M[i])?q.join('.'):''};
const B_VX=['7.0.19.12.11.6.0','4.8.13.9.8.0.1','1.9.24.13.14.11.3','3.8.12.4.5.6.0','2.2.11.9.8.6.2','0.6.16.12.11.0.1','1.1.5.11.10.0.4','5.5.1.4.5.6.0']; // emblèmes d'avant la 1.64
const blDe=g=>blOk(g?.bl)||B_VX[Math.max(0,Math.min(7,Math.floor(Number(g?.e)||0)))];
const blHas=(mo={})=>{const h=n=>Math.floor(Math.random()*n),t=(n,l,p)=>{const a=[...Array(n).keys(),...(p||[])];return a[h(a.length)]},a=3+h(13),b=h(3)?a+(a%2?1:-1):h(16),c=[0,6,1][h(3)];return[t(B_FL,0,mo.bf),h(B_FOND.length),t(B_ML,0,mo.bm),a,Math.max(0,Math.min(15,b)),c===a?0:c,h(B_MET.length)].join('.')};
const blCache=new Map(),bTmp=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
// Emblème seul, 128 x 128, coloré si c'est un emblème gratuit
function blEmb(m,col){const k='e'+m+(m<B_ML?col:'');if(blCache.has(k))return blCache.get(k);const[c,g]=bTmp(128,128),d=()=>g.drawImage(IMG.blemb,m%8*128,Math.floor(m/8)*128,128,128,0,0,128,128);d();
 if(m<B_ML){g.globalCompositeOperation='multiply';g.fillStyle=col;g.fillRect(0,0,128,128);g.globalCompositeOperation='destination-in';d()}blCache.set(k,c);return c}
function blDess(x){
 if(blCache.has(x))return blCache.get(x);const[f,b,m,c0,c1,c2,r]=x.split('.').map(Number),W=180,H=200,[cx,cy,ry,x0,y0,x1,y1]=B_POS[f],P=f>=B_FL?2:0,[c,g]=bTmp(W,H),F=(q,l)=>q.drawImage(IMG.blform,f%8*W,l*H,W,H,0,0,W,H);
 g.fillStyle=B_COL[c0];g.fillRect(0,0,W,H);const e=Math.max((x1-x0)*W/100,(y1-y0)*H/110);g.save();g.translate((x0+x1)/2*W-50*e,(y0+y1)/2*H-55*e);g.scale(e,e);const p=new Path2D(B_FOND[b]);g.fillStyle=B_COL[c1];g.fill(p);g.strokeStyle='rgba(20,8,40,.28)';g.lineWidth=1.6;g.stroke(p);g.restore();
 g.globalCompositeOperation='multiply';g.drawImage(IMG.blform,0,4*H,W,H,0,0,W,H);const o=g.createRadialGradient(cx*W,cy*H,ry*W*.5,cx*W,cy*H,ry*W*2);o.addColorStop(0,'#fff');o.addColorStop(1,'#7d6f9c');g.fillStyle=o;g.fillRect(0,0,W,H);
 g.globalCompositeOperation='destination-in';F(g,P+1);g.globalCompositeOperation='source-over';
 const[t,u]=bTmp(W,H);F(u,P);if(!P&&r){u.globalCompositeOperation='color';u.fillStyle=B_MET[r][1];u.fillRect(0,0,W,H);if(r===1){u.globalCompositeOperation='soft-light';u.fillStyle='#fff';u.globalAlpha=.55;u.fillRect(0,0,W,H);u.globalAlpha=1}u.globalCompositeOperation='destination-in';F(u,P)}g.drawImage(t,0,0);
 const s=ry*2*W;g.save();g.shadowColor='rgba(12,4,28,.75)';g.shadowBlur=7;g.shadowOffsetY=4;g.drawImage(blEmb(m,B_COL[c2]),cx*W-s/2,cy*H-s/2,s,s);g.restore();
 if(blCache.size>400)blCache.clear();blCache.set(x,c);return c}
// <us-bla x="7.0.19…"> dessine un blason, <us-bla m="19" c="#fff"> un emblème seul
customElements.define('us-bla',class extends HTMLElement{connectedCallback(){if(this.firstChild)return;const x=blOk(this.getAttribute('x')),m=+this.getAttribute('m'),im=()=>IMG.blform?.naturalWidth&&IMG.blemb?.naturalWidth;
 const f=()=>{if(!im()){if(this.isConnected)setTimeout(f,120);return}const s=x?blDess(x):blEmb(m,this.getAttribute('c')||'#fff'),c=document.createElement('canvas');c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0);this.replaceChildren(c)};f()}});
const bla=(g,s=44)=>`<us-bla x="${typeof g==='string'?g:blDe(g)}" style="--s:${s}px"></us-bla>`,blm=(m,s,c)=>`<us-bla m="${m}" c="${c}" style="--s:${s}px"></us-bla>`;
