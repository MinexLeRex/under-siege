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
let ac=null,lastS=0;
let muet=0;function snd(k){if(muet)return;
 if(!opts.snd||demo&&!lanA)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const t=ac.currentTime;
 const n=(f,f2,d,ty,v,w=0)=>{const o=ac.createOscillator(),a=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t+w);o.frequency.exponentialRampToValueAtTime(f2,t+w+d);a.gain.setValueAtTime(v,t+w);a.gain.exponentialRampToValueAtTime(.0008,t+w+d);o.connect(a).connect(ac.destination);o.start(t+w);o.stop(t+w+d)};
 if(k==='hit'){if(t-lastS<.12)return;lastS=t;n(130,50,.1,'triangle',.1)}
 if(k==='buy'){n(660,880,.08,'triangle',.12);n(990,1320,.12,'triangle',.1,.07)}
 if(k==='no')n(170,120,.14,'square',.05);
 if(k==='round'){n(392,392,.14,'triangle',.12);n(523,523,.14,'triangle',.12,.12);n(784,784,.3,'triangle',.12,.24)}
 if(k==='porte'){n(95,38,.5,'triangle',.3);n(60,30,.7,'sine',.3,.04);n(140,90,.8,'sawtooth',.03,.85)}
 if(k==='eclair'){n(1800,90,.35,'sawtooth',.09);n(70,35,.8,'triangle',.22,.1);[0,.25,.5,.75].forEach(w=>n(1200,1100,.05,'square',.02,.35+w))}
 if(k==='portail'){n(110,880,1.300,'sine',.12);n(165,1320,1.300,'triangle',.05,.1)}
 if(k==='alerte'){n(196,185,.4,'sawtooth',.07);n(196,185,.5,'sawtooth',.07,.5)}
 if(k==='boss'){[0,.7,1.4].forEach(w=>{n(98,92,.6,'sawtooth',.12,w);n(147,139,.6,'sawtooth',.06,w);n(70,34,.5,'triangle',.3,w)});n(55,40,1.4,'sawtooth',.12,2.1)}
 if(k==='clear')n(900,60,.7,'sawtooth',.12);
 if(k==='end'){n(300,70,1,'sawtooth',.12)}
 if(k==='win')[523,659,784,1046].forEach((f,i)=>n(f,f,.35,'triangle',.13,i*.15))}catch{}
}
// ---- terrain ----
function resize(){
 const r=$('field').getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;
 const top=$('hud').offsetHeight||0;cx=W/2;// tout le cercle d'arrivée des monstres (SPAWN) reste visible sous la barre du haut, avec la place de leur silhouette
 const hh=SPAWN*KY*1.03,room=H-top-30;sc=Math.min(W/2/(SPAWN*1.07),room/2/hh);cy=top+26+(room-hh*sc*2)/2+hh*sc;
 ville=!demo&&S&&S.kind==='meta'&&IMG.place&&IMG.place.width?1:0;
 // île entière, avec la même marge en haut et en bas (dans l'image, elle va de 37 % au-dessus de la tour à 45,2 % au-dessous)
 if(!ville){sc=Math.min(sc,(H-top-32)/(.822*2560));const h=2560*sc;cy=Math.max(top+18+hh*sc,top+(H-top-.822*h)/2+.37*h)}
 ground=document.createElement('canvas');ground.width=cv.width;ground.height=cv.height;const q=ground.getContext('2d');q.scale(dpr,dpr);
 const s=2560*sc,x=cx-s/2,y=cy-s*(ville?.478:.459);
 if(ville)solVille(q,s,x,y);else solIle(q,s,x,y);
 const v=q.createRadialGradient(cx,cy,Math.min(W,H)*.4,cx,cy,Math.max(W,H)*.75);v.addColorStop(0,'transparent');v.addColorStop(1,'rgba(8,8,30,.5)');q.fillStyle=v;q.fillRect(0,0,W,H)
}
// mode META : la place de la ville détruite, prolongée en miroir au-delà de l'image
let ville=0;
function solVille(q,s,x,y){q.imageSmoothingQuality='high';const im=IMG.place;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const X=x+i*s,Y=y+j*s;if(X>W||Y>H||X+s<0||Y+s<0)continue;q.save();q.translate(X+s/2,Y+s/2);q.scale(i?-1:1,j?-1:1);q.drawImage(im,-s/2-.5,-s/2-.5,s+1,s+1);q.restore()}
 // au-delà de l'image, la ville se perd dans la brume
 const b=IMG.brume,c=document.createElement('canvas'),z=c.getContext('2d'),f=s*.09;if(!b||!b.width)return;c.width=Math.ceil(W);c.height=Math.ceil(H);const n=Math.max(W,H)*1.1;
 for(const [h,x0,y0,x1,y1] of[[y,0,0,0,y+f],[H-y-s,0,H,0,y+s-f],[x,0,0,x+f,0],[W-x-s,W,0,x+s-f,0]]){if(h<2)continue;z.globalCompositeOperation='source-over';z.clearRect(0,0,W,H);z.drawImage(b,0,0,n,n);z.fillStyle='rgba(96,62,92,.35)';z.fillRect(0,0,W,H);z.globalCompositeOperation='destination-in';const d=z.createLinearGradient(x0,y0,x1,y1);d.addColorStop(0,'#000');d.addColorStop(Math.max(.05,(h-s*.03)/(h+f)),'rgba(0,0,0,.95)');d.addColorStop(1,'transparent');z.fillStyle=d;z.fillRect(0,0,W,H);q.drawImage(c,0,0,W,H)}}
function solIle(q,s,x,y){const im=IMG.ile;
 // pleine mer (la bande d'eau en haut de l'image, en miroir), puis l'île aux bords fondus
 q.imageSmoothingQuality='high';const bw=Math.max(W,s)*1.25,bh=bw*.16;for(let k=0;k*bh<H;k++){q.save();q.translate(0,(k+.5)*bh);q.scale(1,k%2?-1:1);q.drawImage(im,0,0,1600,105,(W-bw)/2,-bh/2-.5,bw,bh+1);q.restore()}
 q.fillStyle='rgba(24,52,92,.3)';q.fillRect(0,0,W,H);
 const t=document.createElement('canvas');t.width=t.height=Math.ceil(s*dpr);const z=t.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(im,0,0,t.width,t.height);z.globalCompositeOperation='destination-in';
 z.scale(t.width,t.width);const m=z.createRadialGradient(.5,.497,.455,.5,.497,.5);m.addColorStop(0,'#000');m.addColorStop(1,'transparent');z.fillStyle=m;z.fillRect(0,0,1,1);
 q.drawImage(t,x,y,s,s)
}
const KY=.82,X=x=>cx+x*sc,Y=y=>cy+y*sc*KY;
const disc=(x,y,r,a0=0,a1=7)=>{g.beginPath();g.ellipse(x,y,r,r*KY,0,a0,a1)};
const glow=(x,y,r,c)=>g.drawImage(halo(c),x-r,y-r,r*2,r*2);
function beam(x1,y1,x2,y2,c,w,z){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);if(z){const n=7;for(let i=1;i<n;i++)g.lineTo(x1+(x2-x1)*i/n+(Math.random()-.5)*z,y1+(y2-y1)*i/n+(Math.random()-.5)*z)}g.lineTo(x2,y2);g.stroke()}
function ray(x1,y1,x2,y2,c,w,z){const a=g.globalAlpha;g.globalCompositeOperation='lighter';g.globalAlpha=a*.35;beam(x1,y1,x2,y2,c,w*2.6,z);g.globalAlpha=a*.85;beam(x1,y1,x2,y2,c,w,z);g.globalAlpha=a;beam(x1,y1,x2,y2,'#fff',w*.35,z);glow(x1,y1,w*2.6,c);glow(x2,y2,w*3.6,c);g.globalCompositeOperation='source-over'}
let US=25;const tr=tirsDe(g,{X,Y,KY,us:()=>US,sc:()=>sc,T:()=>S.clock,glow,zig:(a,b,c,d,e,f,h)=>ray(a,b,c,d,e,f,h)});
function draw(){
 if(demo)return;
 g.setTransform(dpr,0,0,dpr,0,0);const sh=S.shake>.02?S.shake*7:0;g.save();if(sh)g.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh);
 g.drawImage(ground,0,0,W,H);g.lineCap='round';g.imageSmoothingQuality='medium';
 const qs=S.co?S.co.t:[S],th=Math.max(60,sc*620)*(S.co?.86:1),tb=cy+th*.17,top=tb-th*.78,us=US=Math.max(25,sc*210),T=S.clock;
 for(const Q of qs)for(const f of Q.F){const k=f.t/f.d,a=1-k,x=X(f.x),y=Y(f.y),r=f.r*sc;g.globalAlpha=a;
  if(f.k==='ring'||f.k==='snow'||f.k==='storm'){
   if(f.n){tr.autour(f,k,a,0);g.globalAlpha=a}
   g.globalAlpha=a*.28;disc(x,y,r);g.fillStyle=f.c;g.fill();g.globalCompositeOperation='lighter';g.globalAlpha=a*.5;g.strokeStyle=f.c;g.lineWidth=9;disc(x,y,r*(.3+.7*Math.sqrt(k)));g.stroke();g.globalAlpha=a;g.lineWidth=2.5;g.stroke();g.globalCompositeOperation='source-over';
   if(f.k!=='ring')for(let i=0;i<22;i++){const an=i*2.4+f.r,d=((i*37)%100)/100*f.r,px=X(f.x+Math.cos(an)*d),py=Y(f.y+Math.sin(an)*d);if(f.k==='snow'){g.fillStyle='#eefaff';g.beginPath();g.arc(px,py-26*((1-k+i*.13)%1),2.2,0,7);g.fill()}else if(i<5)ray(px,py-60,px,py,'#8fc4ff',3,14)}}
  else if(f.k==='wave'){if(tr.onde(f,k,a))continue;const R=r*(.3+.7*k);g.globalCompositeOperation='lighter';g.strokeStyle=f.c;for(const [m,w,o] of[[1,16,.35],[1,6,.9],[.82,4,.5]]){g.globalAlpha=a*o;g.lineWidth=w*a+1;disc(x,y,R*m,f.a-.3,f.a+.3);g.stroke()}g.globalCompositeOperation='source-over'}
 }
 g.globalAlpha=1;
 for(const Q of qs)for(const p of Q.P)if(p.k==='mine'){extra(g,3,X(p.x),Y(p.y)+9,26);if(Math.sin(T*9)>0)glow(X(p.x),Y(p.y)-9,8,'#ff5a4a')}
 const L=S.E.slice().sort((a,b)=>a.y-b.y);let tw=0;
 // épines achetées : couronne de piques au pied et sur les flancs, plus longues avec les dégâts
 const spikes=(front,S,cx)=>{const v=S.spk*(S.spkM+S.spkA);if(!(v>0))return;const len=th*Math.min(.34,.18+.035*Math.log10(1+v/20)),n=Math.min(18,8+2*Math.floor(Math.log2(1+v/40))),u=S.ups,c=u['Molten Spikes']?'#ff7a1e':u['Poisonous Spikes']?'#8fe03a':'';
  for(const [ey,er,el] of[[.1,.36,1],[.36,.2,.62]])for(let i=0;i<n;i++){const a=(i+(ey>.2?.5:0))*TAU/n+.1,f=Math.sin(a)>=0;if(f!==!!front)continue;
   const x=cx+Math.cos(a)*th*er,y=tb-th*ey+Math.sin(a)*th*er*.45,dx=Math.cos(a)*len*el,dy=(Math.sin(a)*.45-.55)*len*el,l=Math.hypot(dx,dy),nx=-dy/l*th*.05,ny=dx/l*th*.05;
   g.beginPath();g.moveTo(x-nx,y-ny);g.lineTo(x+dx,y+dy);g.lineTo(x+nx,y+ny);g.closePath();const q=g.createLinearGradient(x,y,x+dx,y+dy);q.addColorStop(0,'#737b8e');q.addColorStop(.5,c||'#c9d2e0');q.addColorStop(1,'#fff');g.fillStyle=q;g.fill();g.strokeStyle='#14101c';g.lineWidth=.9;g.stroke();
   if(c){g.globalCompositeOperation='lighter';g.globalAlpha=.5;glow(x+dx*.7,y+dy*.7,th*.06,c);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}};
 const tower=()=>{tw=1;if(S.co&&!qs[0].down&&!qs[1].down){g.globalAlpha=.5+.2*Math.sin(T*3);ray(X(qs[0].ox),tb-th*.5,X(qs[1].ox),tb-th*.5,'#c49bff',3,5);g.globalAlpha=1}for(const q of qs)tour1(q,X(q.ox||0))},tour1=(S,cx)=>{if(S.down){g.save();g.translate(cx,tb);g.rotate((S.id?1:-1)*.2);g.globalAlpha=.55;towerAnim(g,S.skin??0,0,th*.12,th*.9,0);g.restore();nomTour(S,cx,tb-th*.95);return}g.fillStyle='rgba(20,10,35,.35)';g.beginPath();g.ellipse(cx,tb-th*.1,th*.44,th*.2,0,0,7);g.fill();const au=auMoi(S);if(au>=0)aura(g,au,cx,tb,th,T,0);spikes(0,S,cx);towerAnim(g,S.skin??(mayUse(opts.skin)?opts.skin:0),cx,tb,th,T);spikes(1,S,cx);if(au>=0)aura(g,au,cx,tb,th,T,1);if(S.co)nomTour(S,cx,tb-th*1.04);
  if(isRace()){const r=rank(prog.rr);g.textAlign='center';g.font='800 15px Aleg,sans-serif';g.lineWidth=4;g.lineJoin='round';g.strokeStyle='rgba(12,8,20,.9)';g.strokeText(r.n,cx,tb-th*1.04);g.fillStyle=r.c;g.fillText(r.n,cx,tb-th*1.04)}
  if(S.hurtT>0){g.globalCompositeOperation='lighter';g.globalAlpha=.55;glow(cx,cy-th*.2,th*.6,'#ff4a3a');g.globalCompositeOperation='source-over';g.globalAlpha=1}
  if(S.mana>0&&!S.broken){const q=g.createRadialGradient(cx,cy-th*.24,th*.2,cx,cy-th*.24,th*.6);q.addColorStop(0,'rgba(90,170,255,0)');q.addColorStop(.75,'rgba(90,170,255,.38)');q.addColorStop(1,'rgba(205,236,255,.95)');g.globalAlpha=.55+.45*S.mana/S.manaG;g.fillStyle=q;g.beginPath();g.ellipse(cx,cy-th*.24,th*.52,th*.6,0,0,7);g.fill();g.strokeStyle='#d8f0ff';g.lineWidth=1.6;g.stroke();g.globalAlpha=1}
  if(S.egg>0)glow(cx+th*.35,cy,16+Math.sin(T*6)*3,'#ff9d2e')},nomTour=(q,x,y)=>{const me=q===S,t=q.down?'À terre':me?'Toi':q.co.names[q.id],w=th*.62;g.textAlign='center';g.font='800 14px Aleg,sans-serif';g.lineWidth=4;g.lineJoin='round';g.strokeStyle='rgba(12,8,20,.9)';x+=(q.id?1:-1)*th*.06;g.strokeText(t,x,y-10);g.fillStyle=q.down?'#ff8a6a':me?'#ffe08a':'#cfe4ff';g.fillText(t,x,y-10);const k=Math.max(0,q.hp/maxHp(q));g.fillStyle='#0b0910';g.fillRect(x-w/2-1.5,y-5.5,w+3,7);g.fillStyle=k>.5?'#2fc22f':k>.25?'#e0b020':'#e04a28';g.fillRect(x-w/2,y-4,w*k,4)};
 for(const e of L){
  if(!tw&&e.y>0)tower();
  const x=X(e.x),y=Y(e.y);if(x<-90||x>W+90||y<-60||y>H+120)continue;
  const s=e.boss?us*3.4:(e.mini?2.1:1)*us*[1,.95,1.16,1.1][e.role]*(e.th===14?1.1:1),st=stunned(e),l=Math.hypot(e.x,e.y)||1,w=T*(e.role===2?9:6.5)+e.ph*3,go=e.mv&&!st;
  const bob=go?Math.abs(Math.sin(w))*s*.055:0,rock=e.role===3||e.th===14?(go?Math.sin(w*2)*.012:0):go?Math.sin(w)*.055:0,ak=e.at>0?Math.sin(Math.min(1,e.at/(e.boss?.5:.32))*Math.PI):0,at=ak*s*.16,fr=e.at>0?3:go?[0,1,2,1][Math.floor(w/1.5708)&3]:1,in_=Math.min(1,Math.max(.5,(SPAWN+40-l)/40));
  g.globalAlpha=in_*.4;g.fillStyle='#140a20';g.beginPath();g.ellipse(x,y,s*.33,s*.12,0,0,7);g.fill();
  if(e.mini){const c='#ffb03a';g.globalCompositeOperation='lighter';g.globalAlpha=in_*(.5+.15*Math.sin(T*4));glow(x,y,s*.62,c);g.globalCompositeOperation='source-over';g.globalAlpha=in_;g.strokeStyle=c;g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,s*.4,s*.16,0,0,7);g.stroke()}if(!e.boss&&e.arm!=='d'&&opts.cer!==0){g.globalAlpha=in_*.85;g.strokeStyle=COL[{m:'N',s:'P',l:'M',h:'S'}[e.arm]];g.lineWidth=2;g.beginPath();g.ellipse(x,y,s*.36,s*.14,0,0,7);g.stroke()}
  g.globalAlpha=in_;g.save();g.translate(x-e.x/l*at,y+s*.06-bob-e.y/l*at);if(e.x>0)g.scale(-1,1);g.rotate(rock+ak*.1);if(go&&e.role!==3)g.scale(1-.025*Math.sin(w*2),1+.025*Math.sin(w*2));
  const put=v=>foe(g,e.th,e.boss?4:e.role,fr,0,0,s,v);
  put(IMG);if(e.frz>0||e.fr>8){g.globalAlpha=e.frz>0?.72:.34;put(TINT.ice)}else if(e.pois>0){g.globalAlpha=.25;put(TINT.pois)}if(e.fl>0){g.globalAlpha=.55;put(TINT.white)}
  g.restore();g.globalAlpha=1;
  if(e.fire+e.fire2>e.max*.002){g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const q=(T*1.7+i*.25+e.ph)%1;g.globalAlpha=(1-q)*.8;glow(x+Math.sin(i*2.6+T*4)*s*.16,y-s*.15-q*s*.6,s*.16*(1.1-q),i%2?'#ff7a1e':'#ffc23a')}g.globalCompositeOperation='source-over';g.globalAlpha=1}
  if(e.pois>0){g.fillStyle='#a4ee4c';for(let i=0;i<3;i++){const q=(T*.9+i*.33+e.ph)%1;g.globalAlpha=1-q;g.beginPath();g.arc(x+Math.sin(i*3+e.ph)*s*.2,y-s*.25-q*s*.5,2.6,0,7);g.fill()}g.globalAlpha=1}
  if(e.stun>0)for(let i=0;i<3;i++){const a=T*5+i*2.1;glow(x+Math.cos(a)*s*.2,y-s*.93+Math.sin(a)*s*.06,5.5,'#ffe14a')}
  if(e.hp<e.max&&!e.boss&&!e.mini){const w=s*.6,yy=y-s*1.02;g.fillStyle='#0b0910';g.fillRect(x-w/2-1.5,yy-1.5,w+3,7);const q=e.hp/e.max;g.fillStyle=q>.5?'#2fc22f':q>.25?'#e0b020':'#e04a28';g.fillRect(x-w/2,yy,w*Math.max(0,q),4);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-w/2,yy,w*Math.max(0,q),1.3)}
 }
 if(!tw)tower();
 for(const Q of qs)for(const p of Q.P){const x=X(p.x),y=Y(p.y);
  if(p.k==='s')tr.vol(p,WEAPONS[p.W].n,x,y-Math.max(.12,1-Math.hypot(p.x-(p.ox||0),p.y)/620)*th*.55,y);
  else if(p.k==='inf'){g.globalAlpha=.3;disc(x,y,300*sc);g.fillStyle='#3ee05a';g.fill();g.globalAlpha=1;extra(g,1,x,y+6+Math.sin(T*5)*2,us*1.25)}
  else if(p.k==='mage')extra(g,2,x,y+4+Math.sin(T*4+p.x)*1.5,us*.8)
 }
 for(const Q of qs)if(!Q.down)for(const A of Q.w){const ox=Q.ox||0,w=WEAPONS[A.i],n=Math.min(A.n,8);
  if(w.n==='Spinning Glaive'&&A.on)for(let k=0;k<n;k++){const a=A.a+k*TAU/n,c=ICO[w.n];for(const r of[170,310,440]){g.save();g.translate(X(ox+Math.cos(a)*r),Y(Math.sin(a)*r)-6);g.scale(1,.75);g.rotate(T*16);g.drawImage(IMG.icones,c[1]*96,c[0]*96,96,96,-17,-17,34,34);g.restore()}}
  if(w.n==='Flamecaster'&&A.on){g.globalCompositeOperation='lighter';for(let k=0;k<n;k++){const a=A.a+k*TAU/n;for(let i=1;i<10;i++){g.globalAlpha=.85-i*.065;glow(X(ox+Math.cos(a)*i*48)+(Math.random()-.5)*5,Y(Math.sin(a)*i*48)-th*.3*(1-i/9)+(Math.random()-.5)*5,7+i*1.9,i%2?'#ff6a1a':'#ffb52e')}}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  if(A.tg2)for(const id of A.tg2){const e=S.E.find(e=>e.id===id);if(e){ray(X(ox),top,X(e.x),Y(e.y)-us*.4,w.t==='C'?'#3ee05a':w.t==='M'?'#4aa4ff':'#9be8ff',6,2);tr.rayon(w.n,X(ox),top,X(e.x),Y(e.y)-us*.4)}}}
 for(const Q of qs)for(const f of Q.F){const k=f.t/f.d,a=1-k,x=X(f.x),y=Y(f.y);g.globalAlpha=a;
  if(f.k==='zap'){const o=f.o,y1=o?top:y-us*.35;if(!(f.n&&tr.eclair(f,k,a,x,y1,X(f.x2),Y(f.y2)-us*.35)))ray(x,y1,X(f.x2),Y(f.y2)-us*.35,f.c,4,13)}
  else if(f.k==='ring'||f.k==='snow'){if(f.n)tr.autour(f,k,a,1)}
  else if(f.k==='imp')tr.choc(f.n,x,y-us*.35,us*(.7+.5*k),a);
  else if(f.k==='boom'){const r=Math.max(16,f.r*sc);if(f.n&&tr.zone(f,k,a,x,y))continue;if(f.n&&tr.choc(f.n,x,y-us*.2,Math.max(us*.9,r*1.7)*(.6+.5*k),a))continue;g.globalCompositeOperation='lighter';glow(x,y-6,r*(.7+.7*k),f.c);g.globalAlpha=a*a;glow(x,y-6,r*.7*(1-k*.4),'#ffe9b0');g.globalAlpha=a*.8;g.strokeStyle=f.c;g.lineWidth=3*a+1;disc(x,y,r*(.4+.7*k));g.stroke();g.fillStyle='#ffd98a';for(let i=0;i<7;i++){const q=i*.9+f.x;g.beginPath();g.arc(x+Math.cos(q)*r*k*1.1,y-8+Math.sin(q)*r*k*.8-Math.sin(k*3.1)*12,2*a+.5,0,7);g.fill()}g.globalCompositeOperation='source-over'}
  else if(f.k==='eshot'){g.globalAlpha=1;glow(X(f.tx+(f.x-f.tx)*a),Y(f.y*a)-us*.4-th*.2*k,9,f.c)}
  else if(f.k==='die'){const s=(f.o===4?us*3.4:(f.z?2.1:1)*us*[1,.95,1.16,1.1][f.o]),m=Math.min(1,k*1.6);g.save();g.translate(x,y+s*.06);if(f.x>0)g.scale(-1,1);g.rotate(-m*m*1.35);g.globalAlpha=Math.min(1,a*1.8);foe(g,f.h,f.o,1,0,0,s);g.restore();g.globalAlpha=a;g.globalCompositeOperation='lighter';g.globalAlpha=a*.8;glow(x,y-us*.35,us*(.3+k*.5),'#ffd98a');g.globalCompositeOperation='source-over';if(mo.uef>=0){const n=21+mo.uef,z=us*(f.o===4?3.4:1)*(.8+1.1*Math.sqrt(k));g.globalAlpha=Math.min(1,a*1.5);g.save();g.translate(x,y-us*.35);g.rotate(k*.5+f.x);g.drawImage(IMG.boutik,n%6*192,Math.floor(n/6)*192,192,192,-z/2,-z/2,z,z);g.restore()}else{g.globalAlpha=a*.55;g.fillStyle='#d9cbb8';for(let i=0;i<7;i++){const q=i*.9+f.x,d=us*(.1+.45*k);g.beginPath();g.arc(x+Math.cos(q)*d,y-us*.12+Math.sin(q)*d*.5-k*10,us*.11*a+1,0,7);g.fill()}}}
  else if(f.k==='hit'){g.globalCompositeOperation='lighter';glow(x,y-us*.35,15*a+4,f.c);g.globalCompositeOperation='source-over'}}
 g.globalAlpha=1;g.textAlign='center';const seen={};for(let ni=S.N.length;ni--;){const n=S.N[ni];if(n.or){const k=n.t/.7,x=X(n.x),y=Y(n.y)-us*.35-k*22,t='+'+fmt(n.v);g.globalAlpha=k<.6?1:Math.max(0,1-(k-.6)/.4);g.font='800 17px Aleg,sans-serif';g.lineWidth=4;g.lineJoin='round';g.strokeStyle='rgba(12,8,20,.95)';g.strokeText(t,x+8,y);g.fillStyle='#ffd23e';g.fillText(t,x+8,y);const q=ICO._or,w=g.measureText(t).width;g.drawImage(IMG.icones,q[1]*96,q[0]*96,96,96,x-w/2-11,y-14,18,18);continue}if(!opts.num)continue;const x=X(n.x),y=Y(n.y)-us*.75-n.t*34,q=Math.round(x/36)+'_'+Math.round(y/16);if(seen[q]&&!n.big)continue;seen[q]=1;g.globalAlpha=n.t<.4?1:1-(n.t-.4)/.3;g.font=`800 ${n.big?21:15}px Aleg,sans-serif`;const t=(n.c==='#ffd23e'?'+':'')+fmt(n.v)+(n.big&&n.c!=='#ffd23e'?' !':'');g.lineWidth=3.5;g.lineJoin='round';g.strokeStyle='rgba(12,8,20,.9)';g.strokeText(t,x,y);g.fillStyle=n.c;g.fillText(t,x,y)}
 g.globalAlpha=1;
 if(S.boss||S.mn?.length){const e=S.E.find(e=>e.boss)||S.E.find(e=>e.mini);if(e){const w=W*.8,x=(W-w)/2,y=H-80;g.fillStyle='#0b0910';g.fillRect(x-3,y-3,w+6,24);g.strokeStyle='#c9a24a';g.lineWidth=2;g.strokeRect(x-3,y-3,w+6,24);const q=g.createLinearGradient(0,y,0,y+18);q.addColorStop(0,e.mini?'#ffb84a':'#ff6a4a');q.addColorStop(1,e.mini?'#9a5410':'#8f1a1a');g.fillStyle=q;g.fillRect(x,y,w*Math.max(0,e.hp/e.max),18);g.fillStyle='#fff6e0';g.font='800 15px Aleg,sans-serif';g.fillText((e.gb?gBoss(S.gb.sem)[0]:e.mini?MINI_N[e.mini]:'Bidibula')+'   '+fmt(e.hp),W/2,y+14)}}
 if(S.time<0){const t=Math.ceil(-S.time),y=Math.min(H-12,tb+58);g.font='700 52px Cinzel,serif';g.lineWidth=8;g.lineJoin='round';g.strokeStyle='#120c1c';g.strokeText(t,cx,y);g.fillStyle='#fff6e0';g.fillText(t,cx,y)}
 g.restore();
}
// ---- textes ----
const MODE={single:()=>' à une cible',splash:w=>` en explosion (rayon ${w.s})`,bounce:w=>`, rebondit sur ${w.k} cibles`,barrage:w=>`, salve de ${w.k} tirs`,wave:()=>' en onde de choc',area:()=>' en zone'};
const SPEC={'Hache fraternelle':'+50 % de dégâts sur les ennemis qui attaquent la tour de ton ami','Flèches jumelles':'une deuxième salve part de la tour de ton ami','Arc de liaison':'profite du meilleur bonus de dégâts magiques de vos deux tours','Canon à deux mèches':'+5 % de dégâts par arme de l’arsenal de ton ami','Pacte du chaos':'chaque ennemi touché rend 40 vie à vos deux tours','Flamecaster':'jet de feu qui tourne autour de la tour','Healthstone':'draine sa cible et te rend 40 vie par seconde','Soulstealer':'chaque coup ajoute 3 bouclier max','Blood Bomb':'chaque coup ajoute 3 vie max','Poison Cloud':'chaque coup ajoute 0,2 régénération de vie','Cluster Rockets':'tire sans arrêt','Immolation':'20 % de chance de doubler sa portée','Poison Spear':'la cible attaque 25 % moins vite','Meatapult':'+1 % de dégâts par tranche de 500 vie max','Crippler':'la cible fait 25 % de dégâts en moins','Ale Launcher':'la cible, ivre, rate 25 % de ses coups','Spell Glaive':'+1 % de dégâts par tranche de 1000 bouclier','Death Generator':'+10 % de dégâts par exemplaire en plus','Manastone':'draine sa cible et te rend 80 bouclier par seconde','Firebreather':'souffle devant, puis derrière','Icebreather':'souffle devant, puis derrière',"Necromancer's Tome":'relève un mage squelette toutes les 10 s','Bouncing Shield':'+1 % de dégâts par point d’armure','Phoenix Claw':'te sauve de la mort une fois toutes les 30 s','Blight Aura':'+1 % de dégâts par tranche de 20 régénération','Inferno Stone':'invoque un infernal pendant 5 s','Impaler':'empale 1 s ; compte pour moitié comme des épines','Knives':'compte pour moitié comme des épines','Goblin Land Mines':'sème des mines autour de la tour','Wind Spear':'repousse la cible de 300','Ice Generator':'blizzard, élargi par chaque exemplaire en plus','Spinning Glaive':'lames qui tournent autour de la tour','Storm Generator':'orage de 15 s à chaque vague','Parasite':'ronge sa cible jusqu’à la mort et te rend 50 vie par seconde','Ice Beam':'rayon continu'};
const wDesc=w=>{const f=[],sec=x=>LG.dec(Math.round(x*100)/100);if(w.stun)f.push(`étourdit ${sec(w.stun)} s`);if(w.frost)f.push('applique du givre');if(w.fire)f.push($M('brûle'));if(w.poison)f.push($M('empoisonne'));if(w.heal)f.push(`chaque coup te rend ${w.heal} vie`);if(w.vuln)f.push(`la cible subit 20 % de dégâts ${{Fire:'de feu',Poison:'de poison'}[w.vuln[0]]||TD[w.vuln[0]]} en plus`);if(SPEC[w.n])f.push(SPEC[w.n]);
 return `${fmt(w.d)} dégâts ${TD[w.t]}${MODE[w.m](w)}${w.c?w.c===1?', chaque seconde':`, toutes les ${sec(w.c)} s`:''}. Portée ${w.g}.${f.map(x=>' '+x[0].toUpperCase()+x.slice(1)+'.').join('')}`};
// Cartes sans prix en or : on affiche ce qu'elles coûtent vraiment
const MALUS={"Philosopher's Stone":'−1000 vie','Cursed Treasure':'−100 vie/s'},prix=c=>price(c)?fmt(price(c)):`<b class="neg">${MALUS[c.u]||'Gratuit'}</b>`;
const bon=c=>{const k=c.done||S.time===undefined?0:copies(S,c);return k?` <b class="gold2">Bonus ×${k} : ${k} copie${k>1?'s':''} gratuite${k>1?'s':''}.</b>`:''};
const info=c=>{if(c.u){const u=UP[c.u];return{n:nm(c.u),r:u[1],i:picF(c.u),d:u[3]+'.'}}const w=WEAPONS[c.w];return{n:nm(w.n),r:w.r,i:picF(w.n),d:wDesc(w)}};
// ---- interface ----
const poss=c=>(c.u?S.ups[c.u]:S.w.find(x=>x.i===c.w)?.n)||0; // exemplaires déjà possédés dans la partie
// Bulle des bonus et reliques affichés en haut à droite : au passage de la souris, ou en touchant l'icône
let blT=0,hudY=0;
function bulle(e,garde){
 const b=e&&e.target.closest('[data-t]'),d=$('bulle');clearTimeout(blT);if(!b||garde&&!d.hidden&&d._t===b.dataset.t){d.hidden=true;return}
 const t=b.dataset.t,r=/^\d+$/.test(t)?RELS[t]:0,f=r?{n:r[0],d:r[2]}:info({u:t});d._t=t;d.innerHTML=`<b>${f.n}</b>${r?'<i>Relique</i>':''}<span>${f.d}</span>`;
 const q=b.getBoundingClientRect(),z=$('field').getBoundingClientRect();d.style.right='';d.style.top=q.bottom-z.top+6+'px';d.hidden=false;if(q.bottom+6+d.offsetHeight>z.bottom){d.style.right=z.right-$('bonus').getBoundingClientRect().left+6+'px';d.style.top=Math.min(q.top-z.top,z.height-d.offsetHeight-6)+'px'}if(garde)blT=setTimeout(()=>d.hidden=true,5000)}
$('bonus').addEventListener('pointerover',e=>{if(e.pointerType==='mouse')bulle(e)});
$('bonus').addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')$('bulle').hidden=true});
let blS=0;$('bonus').addEventListener('pointerdown',e=>{blS=e.pointerType==='mouse'});
$('bonus').addEventListener('click',e=>{if(!blS)bulle(e,1)});
function renderShop(){
 $('grid').innerHTML=S.shop.map((c,i)=>{const f=info(c);return`<button class="card r${f.r}${bdOk(c)?' bld':''}${c.done?' done':''}${sel===i?' sel':''}" id="c${i}" data-i="${i}">${!c.done&&copies(S,c)?`<em class="bx">×${copies(S,c)}</em>`:''}${c.u?DUO[c.u]?'<em class="du">Duo</em>':'':WEAPONS[c.w].co?'<em class="du">Duo</em>':''}${f.i}<em class="nb" id="n${i}" hidden></em><span class="nm">${f.n}</span><span class="pr">${c.done?'Acheté':c.pend?'…':prix(c)}</span></button>`}).join('');renderDet();tick()
}
function renderDet(){
 const c=S.shop[sel];if(!c){$('det').innerHTML=`<p>${stop?'<b class="gold2">Jeu en pause</b>Touche une carte pour la lire. Pour acheter ou relancer, reprends la partie.':S.gems?`<b class="gold2">Bonus ×${S.gems} prêt</b>Ta prochaine amélioration commune sera donnée avec ${S.gems} copies gratuites. Cherche le signe ×${S.gems}.`:S.dup?`<b class="gold2">Bonus ×${S.dup} prêt</b>Ta prochaine arme rare ou amélioration d’épines sera copiée gratuitement.`:S.time<0?S.rrLeft?'<b class="gold2">Relance avant d’acheter</b>Ton premier achat te fait perdre les relances gratuites restantes.':'Achète tes premières armes avant l’arrivée des ennemis. Touche une carte pour la lire, touche-la encore pour l’acheter.':'Touche une carte pour la lire, touche-la encore pour l’acheter.'}</p>`;return}
 const f=info(c);$('det').innerHTML=`<p><b class="${RC[f.r]}">${f.n}</b>${poss(c)?`<b class="gold2 po">Tu en as ${poss(c)}.</b> `:''}${f.d}${bon(c)}</p>${c.done||stop?'':`<button id="bBuy">Acheter<br>${prix(c)}</button>`}`;const D=$('det'),P=D.firstChild;for(let z=14;z>11&&P.offsetHeight>D.clientHeight+4;z--)P.style.fontSize=z+'px';tick()
}
function doBuy(i){
 if(demo||S.over)return;if(stop)return enPause();if(S.co)return coBuy(i);const c=S.shop[i],k=c&&!c.done?copies(S,c):0,G=S.gems,D=S.dup;const h0=S.hate;if(buy(S,i)){S.ach=(S.ach||0)+1;if(S.hate&&!h0)banner('Ça commence plus tôt !',`Première vague dans ${Math.ceil(-S.time)} s`,2.5);if(k)banner(`Bonus ×${k} utilisé !`,`${[G>S.gems&&nm('Multiplication Gems'),D>S.dup&&nm('Duplicator')].filter(Boolean).join(' et ')} : 1 ${info(c).n} + ${k} gratuite${k>1?'s':''}`,4);else if(c.u==='Multiplication Gems')banner(`Bonus ×${S.gems} prêt`,'Pour ta prochaine amélioration commune',3);else if(c.u==='Duplicator')banner(`Bonus ×${S.dup} prêt`,'Pour ta prochaine arme rare ou amélioration d’épines',3);snd('buy');sel=-1;renderShop();if(S.market)market()}else snd('no')
}
$('grid').onclick=e=>{const b=e.target.closest('.card');if(!b)return;const i=+b.dataset.i;if(sel===i&&!S.shop[i].done)doBuy(i);else{sel=i;tuRoll(S.shop[i]);document.querySelectorAll('.card').forEach((c,k)=>c.classList.toggle('sel',k===i));renderDet()}};
$('det').onclick=e=>{if(e.target.closest('#bBuy'))doBuy(sel)};
$('bRoll').onclick=()=>{if(stop)return enPause();if(S.co){if($('bRoll').disabled)return snd('no');co.L.cmd('r',shopKey(S));sel=-1;snd('buy');return}if(reroll(S)){sel=-1;snd('buy');renderShop()}else snd('no')};
document.querySelector('nav').onclick=e=>{const t=e.target.dataset.t;if(!t)return;tab=t;document.querySelectorAll('nav [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===t));for(const k of['shop','arms','stats'])$(k).hidden=k!==t;tick()};
function set(id,v){const e=$(id);if(e._v!==v){e._v=v;e.innerHTML=v}}
const orV=S=>income(S)*ROUND+Math.floor(S.incM*S.deliv); // revenus d'une vague, sans l'or des ennemis
function tick(){
 const mh=maxHp(S),prep=S.time<0;
 set('gold',pic('_or')+fmt(S.gold));set('inc',(prep?'':'+'+fmt(income(S))+'/s')+(S.bty>1?`<small>+${fmt((S.bty-1)*100)} %/ennemi</small>`:'')+(prep?'':`<small class="gv">${fmt(orV(S))}/vague</small>`));
 set('round',S.gb&&!prep?`Boss<u> · </u><span>${clock(Math.max(0,Math.ceil(S.gb.t)))}</span>`:prep?'Préparation':`Vague ${vg(S)}<u> · </u><span>${clock(S.time)}</span>`);
 const b=$('hpb');b.classList.toggle('low',S.hp<mh*.35);b.children[0].style.transform=`scaleX(${Math.max(0,S.hp/mh)})`;const r=regen(S);const flat=v=>v>.05?` (+${v<10?LG.dec(Math.round(v*10)/10):fmt(v)}/s)`:'';b.children[1].innerHTML=`${fmt(S.hp)} / ${fmt(mh)}${r?` <em${r<0?' class="neg"':''}>(${r>0?'+':'-'}${fmt(Math.abs(r))}/s)</em>`:''}${flat(S.hpGrow*S.hpM+hGain)}`;
 const m=$('mpb');if(m.hidden===!!S.manaG){m.hidden=!S.manaG;if(!demo)resize()}if(S.manaG){m.children[0].style.transform=`scaleX(${S.mana/S.manaG})`;m.children[1].innerHTML=`${fmt(S.mana)} / ${fmt(S.manaG)} <em>(+${fmt(shieldRate(S))}/s)</em>${flat(S.manaGrow+mGain)}`}
 $('timer').firstElementChild.style.transform=`scaleX(${prep?Math.min(1,-S.time/PREP):S.boss?0:1-(S.time%ROUND)/ROUND})`;
 S.shop.forEach((c,i)=>{const e=$('c'+i),q=$('n'+i),k=poss(c);if(q&&q._v!==k){q._v=k;q.textContent=k>999?fmt(k):k;q.hidden=!k}if(e)e.classList.toggle('poor',!c.done&&price(c)>S.gold)});const y=$('bBuy');if(y&&S.shop[sel])y.disabled=price(S.shop[sel])>S.gold;
 const first=(prep||S.wave===1)&&!S.gb;set('bRoll',pic('_roll')+(first?(S.rrLeft?` ${S.rrLeft} gratuits`:' '+$M('épuisé')):S.rrFree>0?` <span>${fmt(S.rrCost)}<small>reste ${S.rrFree}</small></span>`:' '+$M('épuisé')));$('bRoll').disabled=stop?true:first?!S.rrLeft:!S.rrFree||S.gold<S.rrCost;
 const ch=$('bChest');ch.hidden=demo||!S.chest;if(S.chest)set('bChest',pic('_coffre')+' '+fmt(S.chest.g));
 dps();
 set('bonus',demo?'':[['Multiplication Gems',S.gems],['Duplicator',S.dup],['Ankh of Reconstruction',S.ankh]].filter(x=>x[1]).map(([n,k])=>`<span data-t="${n}">${pic(n)}×${k}</span>`).join('')+(S.rel?.length?`<span class="rlb">${S.rel.map(i=>`<i data-t="${i}">${pic(RELS[i][1])}</i>`).join('')}</span>`:'')+(S.fur>S.clock?`<span>${pic('Critical Strike')}${Math.ceil(S.fur-S.clock)} s</span>`:''));{const b=$('bPub'),v=cadOk();if(b.hidden===v)b.hidden=!v;if(v)set('bPub',pic(cadK()[3])+(vip()?'':bk('tv',20)))}
 if(S.co)coTick();
 if(S.note){const a=S.note==='ankh';S.note=0;if(!demo)banner(a?'Ankh utilisé !':'Phénix utilisé !',a?`La tour renaît avec toute sa vie. Il t’en reste ${S.ankh}`:'Il sauve ta tour de la mort, puis se recharge',4)}
 if(tab==='arms'){const T=Object.values(S.dealt).reduce((a,b)=>a+b,0)||1,row=(ic,n,c,d,col)=>`<div class="it">${ic}<span>${n}${c>1?` ×${c}`:''}</span><b>${fmt(d)}</b><div class="d"><i style="width:${d/T*100}%;background:${col}"></i></div></div>`;
  const l=S.w.map(a=>{const w=WEAPONS[a.i];return[S.dealt[w.n]||0,row(picF(w.n),`<span class="${RC[w.r]}">${nm(w.n)}</span>`,a.n,S.dealt[w.n]||0,COL[w.t])]});for(const [k,i,c] of[['Épines','Sharpened Spikes',COL.K],['Feu','Ignite',COL.F],['Poison','Potent Poison',COL.T]])if(S.dealt[k])l.push([S.dealt[k],row(picF(i),k,1,S.dealt[k],c)]);
  set('arms',l.sort((a,b)=>b[0]-a[0]).map(x=>x[1]).join('')||'<p>Aucune arme pour l’instant.</p>')}
 {const m=$('mpb').hidden?$('hpb'):$('mpb'),y=m.offsetTop+m.offsetHeight+8;if(y!==hudY&&m.offsetHeight)$('field').style.setProperty('--hb',(hudY=y)+'px')}
 if(tab==='stats'){const pc=v=>'+'+Math.round(v*100)+LG.pc,gs=(n,v)=>v>.05?[[n,'+'+(v<10?LG.dec(Math.round(v*10)/10):fmt(v))]]:[],a=[['Vie max',fmt(mh)],...gs('Vie max par s',S.hpGrow*S.hpM+hGain),['Régénération',fmt(r)+'/s'],...(S.manaG?[['Bouclier max',fmt(S.manaG)],['Recharge bouclier','+'+fmt(shieldRate(S))+'/s'],...gs('Bouclier rendu par s',mExtra),...gs('Bouclier max par s',S.manaGrow+mGain)]:[]),['Armure',Math.round(armor(S)*10)/10],['Esquive',Math.round((1-S.dodge)*100)+LG.pc],...T5.split('').map(t=>[TN[t],pc(S.bon[t]*glob(S)-1)]),...Object.entries(elem(S)).map(([k,v])=>[{F:'Feu',T:'Poison',G:'Givre'}[k],pc(v)]),['Épines',fmt(S.spk*(S.spkM+S.spkA)*glob(S))],["Vitesse d'attaque",pc(S.as)],['Critique',Math.round(S.crit*100)+LG.pc],['Ennemis tués',fmt(S.kills)],['Or par vague','+'+fmt(orV(S))],['Gain par vague','+'+(5+Math.floor(S.incM*S.incGrow))+'/s'],...(S.deliv?[['Or livré','+'+fmt(Math.floor(S.incM*S.deliv))]]:[]),...(S.kgV===undefined?[]:[['Or des ennemis, vague','+'+fmt(S.kgV)]]),...['Or au corps à corps','Or à distance','Or par chariot'].map((n,i)=>[n,fmt(PRIME[i][0]*S.bty)+' à '+fmt(PRIME[i][1]*S.bty)]),['Or des ennemis, total',fmt(S.killG||0)],["Prime d'or",pc(S.bty-1)],['Zone',pc(S.aoe-1)],['Dégâts étourdis',pc(S.bash-1)],['Ankh',S.ankh]];
  set('stats','<div class="st">'+a.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')+'</div>'+(S.rel?.length?S.rel.map(i=>`<div class="wk">${pic(RELS[i][1])}<b class="gold2">${RELS[i][0]}<i>relique</i></b><small>${RELS[i][2]}</small></div>`).join(''):'')+(Object.keys(S.ups).length?'<p>'+Object.entries(S.ups).map(([k,v])=>nm(k)+(v>1?' ×'+v:'')).join(', ')+'</p>':''))}
}
// ---- fenêtre des dégâts par seconde et par type (moyenne des 5 dernières secondes de jeu) ----
const DT=[...T5.split('').map(t=>[t,TN[t]]),['K','Épines'],['F','Feu'],['T','Poison'],['G','Givre']],SRC={Épines:'K',Feu:'F',Poison:'T',Parasite:'C'};for(const w of WEAPONS)SRC[w.n]??=w.frost?'G':w.t; // givre : les coups des armes de givre
const elem=S=>({F:S.fire-1,T:S.pois-1,G:S.cold});
let hist=[],lastC=-9,mExtra=0,mGain=0,hGain=0;
function dps(){
 const c=S.clock;if(c<lastC||c-lastC>=.5){if(c<lastC||c-lastC>3)hist=[];lastC=c;const t={X:S.taken||0,Y:S.mx||0,Z:S.mg||0,H:S.hg||0};for(const k in S.dealt){const q=SRC[k]||'C';t[q]=(t[q]||0)+S.dealt[k]}hist.push([c,t]);while(hist.length>1&&c-hist[0][0]>5.2)hist.shift()}
 const a=hist[0],b=hist[hist.length-1],s=b[0]-a[0],v=DT.map(([k])=>s>0?Math.max(0,((b[1][k]||0)-(a[1][k]||0))/s):0),sum=v.reduce((x,y)=>x+y,0),rec=s>0?Math.max(0,(b[1].X-a[1].X)/s):0,own={};[mExtra,mGain,hGain]=['Y','Z','H'].map(k=>s>0?Math.max(0,(b[1][k]-a[1][k])/s):0);for(const a of S.w){const w=WEAPONS[a.i];own[w.frost?'G':w.t]=1;if(w.fire)own.F=1;if(w.poison)own.T=1}if(S.spk)own.K=1;if(S.spkPois)own.T=1;if(S.molten)own.F=1;const el=elem(S);
 const pc=x=>'+'+Math.round(x*100)+LG.pc,G=glob(S),bo=k=>k==='K'?`<small>${pc((S.spkM+S.spkA)*G-1)}</small>`:k in el?`<small>${pc(el[k])}</small>`:`<small>${pc(S.bon[k]*G-1)}</small>`+(S.grow[k]?`<small>${pc(S.grow[k]*G)}/vague</small>`:'');
 $('bDps').hidden=$('dps').hidden=demo||S.time<0;if(!opts.dps)$('dps').hidden=true;$('dps').classList.toggle('up',!!(S.boss||S.mn?.length));
 set('bDps',`${fmt(sum)}<small>dégâts/s</small>`);
 $('dps').dataset.size=opts.dz;
 if(opts.dps)set('dps','<section>'+DT.map(([k,n],i)=>k in el||own[k]||b[1][k]||S.bon[k]>1?`<div style="--k:${COL[k]}"><span style="color:${COL[k]}">${n}</span><b>${fmt(v[i])}/s</b>${bo(k)}</div>`:'').join('')+`<div style="--k:#ff8a70"><span class="neg">Reçus</span><b>${fmt(rec)}/s</b></div></section>`)
}
// Toucher la bande : petite (sans bonus), normale, grande, puis de nouveau petite. « dégâts/s » la cache ou la rouvre.
$('bDps').onclick=()=>{opts.dps=opts.dps?0:1;store.set('opts',opts);tick()};
if(!opts.dv){opts.dv=1;opts.dz=1;store.set('opts',opts)} // trois tailles : petite (d'office), moyenne, grande
$('dps').onclick=()=>{opts.dz=opts.dz%3+1;store.set('opts',opts);tick()};
function banner(t,s,d=2.4){$('banner').innerHTML=t+(s?`<small>${s}</small>`:'');$('banner').classList.add('on');banT=d}
$('bChest').onclick=()=>{if(stop)return enPause();if(S.co){co.L.cmd('c');snd('buy');return}if(openChest(S)){snd('buy');tick()}};
$('bSpeed').onclick=()=>{if(S.co)return;speed=speed%(vip()?4:2)+1;$('bSpeed').textContent='×'+speed};
$('bPause').innerHTML=icon('roue');$('bPause').onclick=()=>pause();
// Pause sans menu, pour lire tranquillement : seulement en solo et en META
let stop=0;const stopOk=()=>!demo&&!S.co&&(S.kind==='meta'||!!S.cas&&!S.rap&&S.kind!=='rank');
function arret(v){stop=v&&stopOk()?1:0;const b=$('bStop');b.hidden=!stopOk();b.innerHTML=icon(stop?'jouer':'pause');b.setAttribute('aria-label',stop?'Reprendre':'Pause');b.classList.toggle('on',!!stop);$('enp').hidden=!stop;$('game').classList.toggle('arr',!!stop)}
function enPause(){snd('no');banner('Jeu en pause','Reprends la partie pour acheter ou relancer',2)}
$('bStop').onclick=()=>{if(S.over)return;snd('tap');arret(!stop);renderDet();tick();if(stop)save()};
function modal(h,c=''){$('modal').className='over '+c;$('mbox').innerHTML=h;$('mbox')._h=0;$('modal').hidden=false;$('mbox').scrollTop=0;paused=1}
function closeM(){$('modal').hidden=true;mode='';if(!demo)paused=0}
function pause(){
 if(demo||S.over||mode)return;save();mode='pause';
 modal(`<h2>Options</h2>${S.co&&!co.L.solo?'<p>Ton ami joue toujours : le combat continue pendant ce temps.</p>':S.kind==='rank'?`<p><b class="gold2">Le combat continue.</b> Si tu quittes, ta tour s’arrête là : ${signe(RRP[rkPlace().hi-1])} RR au minimum pour l’instant.</p>`:''}<button class="big" data-a="close">Reprendre</button><div class="two" style="margin-top:8px"><button data-a="snd">${icon(opts.snd?'snd':'mute')} Son ${opts.snd?$M('oui'):$M('non')}</button><button data-a="num">Dégâts affichés : ${opts.num?$M('oui'):$M('non')}</button><button data-a="cer">Cercles sous les monstres : ${opts.cer!==0?$M('oui'):$M('non')}</button><button data-a="bld">Build : ${bdActif()?esc(bdActif().n):$M('aucun')}</button><button data-a="help">Aide</button><button data-a="quit">Menu principal</button></div>${S.kind==='sim'?'<button class="big alt" data-a="simend">Voir l’écran de fin (dev)</button>':''}`)
}
function market(){
 let k='N';mode='market';
 const L=()=>k==='K'?POOL.spk[1].map(u=>({u})):WTIER[1].filter(i=>WEAPONS[i].t===k).map(w=>({w}));
 const dr=()=>modal(`<h2>Marché noir</h2><p>Choisis une arme ou des épines.</p><div class="tabs">${[...T5,'K'].map(t=>`<button data-k="${t}" class="${t===k?'on':''}">${t==='K'?'Épines':TN[t]}</button>`).join('')}</div>${L().map((c,i)=>{const f=info(c);return`<button class="pick" data-p="${i}">${f.i}<b class="${RC[f.r]}">${f.n}</b><small>${poss(c)?`<b class="gold2">Tu en as ${poss(c)}.</b> `:''}${f.d}</small></button>`}).join('')}`);
 dr();$('mbox').onclick=e=>{const t=e.target.closest('[data-k]'),p=e.target.closest('[data-p]');if(t){k=t.dataset.k;dr()}else if(p){const c=L()[+p.dataset.p];snd('buy');$('mbox').onclick=acts;if(S.co){co.L.cmd('m',c.u||c.w);closeM();return}marketBuy(S,c);if(S.market)market();else closeM();tick()}}
}
// Application reliée au serveur : code du joueur, règles de confidentialité, et effacement de tout ce qui a été envoyé (deux touches)
function supprCompte(b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Tout sera perdu. Touche encore pour effacer';return}b.disabled=true;b.textContent='Effacement…';NET.ro=true;TSCompte.effacer().then(()=>{store.gel=1;try{localStorage.clear()}catch{}location.reload()}).catch(()=>{NET.ro=false;b.disabled=false;delete b.dataset.ok;b.textContent='Pas de connexion. Réessaie plus tard'})}
// ---- compte avec e-mail : la progression est gardée en ligne. Dans l'application seulement (window.TSCompte) ----
const cpt={mail:'',ok:0,msg:'',etat:''},SVK=['prog','meta','gtok','en','opts','crun','mrun'];
const lsG=k=>{try{return localStorage.getItem('ts_'+k)}catch{return null}},lsS=(k,v)=>{try{v===null?localStorage.removeItem('ts_'+k):localStorage.setItem('ts_'+k,v)}catch{}};
const svData=()=>{const o={};for(const k of SVK){const v=lsG(k);if(v!==null)o[k]=v}return JSON.stringify(o)};
const svH=()=>{let h=5381;for(const c of SVK.slice(0,3).map(k=>lsG(k)||'').join('|'))h=Math.imul(h,33)^c.charCodeAt(0);return h>>>0}; // ce qui compte vraiment : progression, META, achats
const svE=()=>store.get('sv',{}),svA=()=>{let a=store.get('app','');if(!a){a=Math.random().toString(36).slice(2,12);store.set('app',a)}return a};
// Remplace la progression de ce téléphone par une sauvegarde en ligne, puis relance le jeu
function svMettre(d){let o;try{o=JSON.parse(d.j);JSON.parse(o.prog)}catch{return false}store.gel=1;for(const k of SVK)lsS(k,typeof o[k]==='string'?o[k]:null);for(const k of['run','race','rankrun','duorun'])lsS(k,null);lsS('tout',"1");lsS('deb','9');lsS('sv',JSON.stringify({n:d.n,h:svH(),t:d.t}));location.reload();return true}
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
const nomMal=n=>!n?'Écris un pseudo.':n.length>16?'16 caractères au plus.':!NOMR.test(n)&&n.length>2?'Lettres, chiffres, espace et tiret seulement.':nomK(n).length<3?'3 lettres ou chiffres au moins.':/^(joueur\d*|player\d*|admin\w*|moderat\w*|modérat\w*)$/.test(nomK(n))||gFiltre(n)!==n||gFiltre(n.replace(/[_-]/g,' ').replace(/\d+$/,''))!==n.replace(/[_-]/g,' ').replace(/\d+$/,'').trim()?'Ce pseudo n’est pas autorisé.':'';
// true libre, false pris, null impossible à savoir (pas de connexion)
async function nomLibre(n){if(window.TSCompte)try{return await TSCompte.libre(n)}catch{return null}const k=nomK(n);return![NET.rows,NET.mrows,NET.srows,NET.drows,NET.gmem].some(l=>(l||[]).some(p=>!p.me&&nomK(String(p.n||''))===k))}
// Tirage au hasard : nom + adjectif accordé
const NH=(LG.fr?String.raw`Mage Dragon Archer Gardien Golem Corbeau Loup Griffon Titan Veilleur Forgeron Baron Renard Chevalier|Flamme Foudre Lame Louve Comète Rune Chouette Archère Sorcière Reine Tempête Lune`:String.raw`Mage Dragon Archer Warden Golem Raven Wolf Griffin Titan Watcher Smith Baron Fox Knight|Flame Thunder Blade Comet Rune Owl Huntress Witch Queen Storm Moon Falcon`).split('|').map(x=>x.split(' ')),AH=(LG.fr?String.raw`Doré Givré Brave Furieux Rusé Royal Agile Sombre Violet Rapide Farouche Ardent Discret Joyeux|Dorée Givrée Brave Furieuse Rusée Royale Agile Sombre Violette Rapide Farouche Ardente Discrète Joyeuse`:String.raw`Golden Frosty Brave Furious Clever Royal Nimble Dark Violet Swift Wild Blazing Silent Happy|Golden Frosty Brave Furious Clever Royal Nimble Dark Violet Swift Wild Blazing Silent Happy`).split('|').map(x=>x.split(' ')),hz=l=>l[Math.floor(Math.random()*l.length)];
function nomHasard(c){const g=Math.random()<.5?0:1;let n;do n=LG.fr?hz(NH[g])+' '+hz(AH[g]):hz(AH[g])+' '+hz(NH[g]);while(n.length>(c?13:16));return c?n+' '+(10+Math.floor(Math.random()*90)):n}
const nomVar=b=>{const r=()=>10+Math.floor(Math.random()*90),c=(x,s)=>x.slice(0,16-s.length).trim()+s;return[c(b,''+r()),c(b,'_'+r()),b.length<=12?String.raw`Sir `+b:c(b,' '+r()),b.length<=10?b+String.raw` Royal`:c(b,'-'+r()),c(b,''+(100+Math.floor(Math.random()*900)))].filter(x=>x.length<=16)};
let psT=0,psN=0,psC=0; // psC = changement payant
function pseudoEc(chg,msg){
 psC=chg?1:0;mode='pseudo';const v=chg||!NOMD.test(prog.name)?prog.name:'';
 modal(`${chg?'':lgBt()}<h2>${chg?'Changer de pseudo':'Choisis ton pseudo'}</h2><p class="ct">${chg?`Un changement coûte <b>${PRIX_N} gemmes</b>. Tu en as ${nb(prog.gem)}. Ton ancien pseudo sera libre pour les autres.`:cpt.nomQ?`« ${esc(prog.name)} » est déjà pris ou n’est plus permis. Choisis-en un autre, c’est gratuit.`:'Les autres joueurs te verront avec ce nom. Le premier choix est gratuit.'}</p><div class="cpt"><label>Pseudo<span class="mdp"><input id="psI" type="text" maxlength="16" autocomplete="off" autocapitalize="words" spellcheck="false" value="${esc(v)}"><button type="button" data-b="Cnal">Au hasard</button></span></label></div><p id="psM" class="ct" role="status">${msg||''}</p><div id="psV" class="psv"></div><button class="big" data-b="Cnok">${chg?`Changer pour ${PRIX_N} gemmes`:'Choisir ce pseudo'}</button>${chg?'<button class="big alt" data-a="close">Annuler</button>':''}`);
 $('psI').oninput=()=>{clearTimeout(psT);psN++;psReset();$('psM').textContent='';$('psV').innerHTML='';psT=setTimeout(psVoir,450)};if(!v)psHasard();else if(!chg)psVoir()
}
const psDit=(t,c)=>{const m=$('psM');if(m){m.textContent=t;m.className='ct '+(c||'')}},psReset=()=>{const b=document.querySelector('[data-b=Cnok]');if(b&&b.dataset.ok){delete b.dataset.ok;b.textContent=`Changer pour ${PRIX_N} gemmes`}};
async function psHasard(){const k=++psN;clearTimeout(psT);psReset();$('psV').innerHTML='';for(let i=0;i<6;i++){const n=nomHasard(i>1);$('psI').value=n;const l=await nomLibre(n);if(k!==psN||mode!=='pseudo')return;if(l!==false){psDit(l?`« ${n} » est disponible.`:'Pas de connexion : le pseudo sera vérifié plus tard.',l?'pos':'');return}}}
async function psVoir(){ // disponible ? Sinon, propose des variantes libres
 const k=++psN,n=nomNet($('psI').value),e=nomMal(n);if(e){psDit(e,'err');return}if(psC&&n===prog.name){psDit('C’est déjà ton pseudo.');return}psDit('Vérification…');const l=await nomLibre(n);if(k!==psN||mode!=='pseudo')return;
 if(l===null){psDit(psC?'Pas de connexion. Réessaie dans un instant.':'Pas de connexion : le pseudo sera vérifié plus tard.');return}if(l){psDit(`« ${n} » est disponible.`,'pos');return}psPris(n,k)
}
async function psPris(n,k=++psN){psDit(`« ${n} » est déjà pris. Essaie une variante :`,'err');const c=[...new Set(nomVar(n))].filter(x=>!nomMal(x)),o=await Promise.all(c.map(nomLibre));if(k!==psN||mode!=='pseudo')return;$('psV').innerHTML=c.filter((x,i)=>o[i]).slice(0,4).map(x=>`<button data-b="Cnva" data-n="${esc(x)}">${esc(x)}</button>`).join('')}
async function pseudoActs(a,b){
 if(a==='Cnch'){pseudoEc(1);return}if(mode!=='pseudo'||cpt.occ)return;
 if(a==='Cnal'){psHasard();return}if(a==='Cnva'){$('psI').value=b.dataset.n;$('psV').innerHTML='';psReset();psVoir();return}
 clearTimeout(psT);const n=nomNet($('psI').value),e=nomMal(n);psN++;if(e){psDit(e,'err');snd('no');return}
 if(psC){if(n===prog.name){psDit('C’est déjà ton pseudo.');return}if(prog.gem<PRIX_N){psDit(`Il te manque ${nb(PRIX_N-prog.gem)} gemmes. Tu en gagnes avec les coffres, le pass et les cadeaux.`,'err');snd('no');return}if(!b.dataset.ok){b.dataset.ok=1;b.textContent=`Confirmer : ${PRIX_N} gemmes`;return}}
 cpt.occ=1;b.disabled=true;psDit('Un instant…');let r;try{r=window.TSCompte?await TSCompte.prendre(n):await nomLibre(n)}catch{r=null}cpt.occ=0;b.disabled=false;psReset();if(mode!=='pseudo')return;
 if(r===false){psPris(n);return}if(r===null&&psC){psDit('Pas de connexion. Aucune gemme n’a été dépensée.','err');return}
 if(psC){if(bq.on)await bqDir({o:'achat',a:'nom'});else prog.gem-=PRIX_N}prog.name=n;cpt.nomQ=0;sauve();envoi();snd(psC?'buy':'win');
 if(deb()===2){mode='debut';modal(`<h2>Bienvenue !</h2><p class="ct">Salut <b class="gold2">${esc(n)}</b>.</p>${cpt.bv?'<p class="ct">Un message t’a été envoyé pour confirmer ton adresse e-mail.</p>':''}<p class="ct">Maintenant, apprends à jouer dans une courte partie de test.</p><button class="big" data-b="Cdeb">Commencer le tutoriel</button>`);return}
 mode='debut';modal(`<h2>C’est fait !</h2><p class="ct">Ton pseudo est maintenant <b class="gold2">${esc(n)}</b>.</p><button class="big" data-a="close">Continuer</button>`)
}
// Le serveur fait foi : reprend le pseudo réservé, ou réserve celui choisi avant (ou hors connexion)
async function nomSync(){
 let s;try{s=await TSCompte.pseudo();if(!s&&nomOk()){const n=nomNet(prog.name);if(NOMR.test(n)&&nomK(n).length>2&&await TSCompte.prendre(n)){if(n!==prog.name){prog.name=n;sauve();envoi()}return}cpt.nomQ=1;if(demo&&!mode&&!$('menu').hidden&&!META.on)debut();return}}catch{return}
 if(!s||store.gel||s===prog.name)return;prog.name=s;cpt.nomQ=0;sauve();envoi();if(mode==='pseudo'&&!psC){closeM();debut()}
}
const nomLig=()=>`<div class="nick"><span>Ton pseudo<br><b class="gold2">${esc(prog.name)}</b></span><button data-b="Cnch">Changer<small> ${PRIX_N} gemmes</small></button></div>`;
// ---- mon compte : profil, compte, réglages ----
const avat=(w,c='')=>`<span class="avt ${c}"><canvas data-av width="${w*2}" height="${w*2}"></canvas><em>${passNiv(passe0())}</em></span>`;
function avDraw(){for(const c of document.querySelectorAll('[data-av]')){const q=c.getContext('2d'),i=mySkin(),w=c.width;if(!w)continue;q.clearRect(0,0,w,w);try{i<15?drawTower(q,i,w/2,w*.97,w*.92):towerAnim(q,i,w/2,w*.95,w*.84,0)}catch{}}}
const cptB=()=>{const s=window.TSCompte&&!cpt.mail?'Se connecter':'Mon compte',h=`${avat(44)}<span class="tx"><b${prog.name.length>10?' class="long"':''}>${esc(prog.name)}</b><small>${s}</small></span>`;if($('bCompte')._h!==h){$('bCompte').innerHTML=$('bCompte')._h=h;avDraw()}};
let mTab='pro';const MT=[['pro','Profil'],['cpt','Compte'],['reg','Réglages']];
const IC_G='<i class="gl"><svg width="24" height="24" viewBox="0 0 48 48"><path fill="#4285F4" d="M46 24.500c0-1.600-.1-3.100-.4-4.500H24v8.600h12.400c-.5 2.900-2.200 5.300-4.600 7v5.800h7.400C43.500 37.300 46 31.500 46 24.500z"/><path fill="#34A853" d="M24 47c6.200 0 11.400-2.100 15.200-5.600l-7.400-5.800c-2.100 1.400-4.700 2.200-7.800 2.200-6 0-11-4-12.800-9.500H3.600v5.900C7.400 41.800 15.100 47 24 47z"/><path fill="#FBBC05" d="M11.200 28.300c-.5-1.400-.7-2.800-.7-4.300s.3-2.900.7-4.300v-5.900H3.600C2 16.900 1.100 20.300 1.100 24s.9 7.100 2.500 10.200z"/><path fill="#EA4335" d="M24 10.200c3.400 0 6.400 1.200 8.800 3.400l6.600-6.600C35.400 3.300 30.200 1 24 1 15.100 1 7.400 6.200 3.600 13.800l7.600 5.900C13 14.200 18 10.200 24 10.200z"/></svg></i>',
 IC_M='<i class="em"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffe08a" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/></svg></i>',
 IC_N='<i class="em"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7fe06a" stroke-width="2"><path d="M7 18a5 5 0 1 1 1-9.900A6 6 0 0 1 19.500 10 4 4 0 0 1 18 18z"/></svg></i>',
 IC_L='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#ffe08a" stroke-width="1.800" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.500 9h17M3.500 15h17"/></svg>',
 IC_C='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffe08a" stroke-width="2.400" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z"/></svg>';
function monC(t,msg,bon){
 if(t)mTab=t;if(mTab==='cpt'&&!window.TSCompte)mTab='pro';mode='compte';bRet=0;if(cV!=='entrer')cV='moi';
 const ln=(i,b,s,f='')=>`<div class="car ln">${i}<span><b>${b}</b>${s?`<small>${s}</small>`:''}</span>${f}</div>`,voir=a=>`<button data-b="${a}">Voir</button>`,bb=(a,n)=>`<button data-b="${a}">${n}</button>`,id=window.TSCompte&&TSCompte.id();
 const H={
  pro:()=>{const q=passe0(),n=passNiv(q),mx=n>=P_NIV,x=mx?P_XP:q.xp%P_XP,g=guF(),l=NET.rows,k=l?l.findIndex(p=>p.me):-1,m=META.data(),C=(v,s)=>`<div class="car"><b>${v||'–'}</b><small>${s}</small></div>`;
   return`<div class="car idj">${avat(88,'g')}<div><h3><span>${nomC({...moi(),n:prog.name})}</span><button class="cr" data-b="Cnch" aria-label="Changer de pseudo, ${PRIX_N} gemmes">${IC_C}</button></h3><small>${titreN(mo.ut)||'Aucun titre'}</small>${id?`<div class="cod"><span>Code ${esc(id.slice(0,8))}…</span><button data-b="Mcop" aria-label="Copier le code joueur">Copier</button></div>`:''}</div></div>
   <div class="car"><div class="lni"><b>Pass, niveau ${n}</b><small>${mx?'niveau maximum':`${x} / ${P_XP} XP`}</small></div><i class="pg"><i style="width:${x/P_XP*100}%"></i></i></div>
   ${ln(badge(prog.rr),rname(prog.rr),`${prog.rr} RR${k>=0?`, ${nth(k+1)} du classement`:''}`,voir('Mlad'))}${g?ln(`<span class="bl">${bla(g)}</span>`,esc(g.n),'Ma guilde',voir('Mgu')):ln(`<span class="bl">${mn(0,1,44)}</span>`,'Aucune guilde','Rejoins une équipe',voir('Mgu'))}
   <h3>Mes chiffres</h3><div class="mst">${C(nJ(),$M('parties'))}${C(prog.wins,'classées gagnées')}${C(prog.solo.bw,'record solo')}${C(m.bw,'record META')}${C(prog.duo.bw,'record coop')}${C(prog.sk.length+mo.to.length,'tours')}</div>
   <button class="big" data-b="Mper">Personnaliser mon profil</button>`},
  cpt:()=>{const e=svE(),v=vip(),A=`<h3>Mes achats</h3>${ln(bk('vip',44),'VIP',v?`actif jusqu’au ${new Date(v).toLocaleDateString(LG.loc)}`:'pas encore actif',voir('Mvip'))}`;
   if(!cpt.mail)return`<div class="car ce"><h3>Garde ta progression</h3><p>Avec un compte, tu retrouves tes tours, tes gemmes et ton rang sur un autre téléphone.</p></div><button class="big" data-b="Vcreer">Créer un compte</button><button class="big alt" data-b="Ventrer">Se connecter</button>${A}<h3>Mes données</h3><button class="rge" data-a="suppr">Effacer mon compte et ma progression</button>`;
   return`${ln(IC_N,'Progression en ligne',cpt.etat?'Sauvegarde en attente : pas de connexion.':e.t?`Sauvegardée le ${new Date(e.t).toLocaleString(LG.loc,{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}`:'Sauvegarde en cours…',bb('Csauve','Sauver'))}
   <h3>Connexion</h3>${cpt.g?ln(IC_G,'Google','pour te connecter en une touche','<em class="oki">Relié</em>'):ggB('Ajouter Google')}${ln(IC_M,'E-mail',`<span class="ml">${esc(cpt.mail)}</span>`,cpt.ok?'<em class="oki">Confirmé</em>':bb('Cverif','Confirmer'))}${cpt.ok?'':'<p class="ct"><small>Ton e-mail n’est pas encore confirmé. Ouvre le message reçu et touche le lien (regarde aussi dans les indésirables), ou touche « Confirmer » pour en recevoir un autre.</small></p>'}${cpt.p?bb('Cmdp','Changer de mot de passe'):''}
   ${A}<h3>Sortir</h3><div class="lg">${bb('Csortir','Se déconnecter')}<button class="rge" data-b="Vsuppr">Effacer le compte</button></div>`},
  reg:()=>{const S1=(k,n,s,v)=>`<button class="car ln" role="switch" aria-checked="${!!v}" data-b="Mo${k}"><span><b>${n}</b><small>${s}</small></span><i class="itr${v?'':' n'}"></i></button>`;
   return`<h3>Langue</h3>${ln(IC_L,LG.NOMS[LG.c],LG.choix?'':'celle du téléphone',bb('Mlg','Changer'))}<h3>Jeu</h3>${S1('snd','Son','effets du jeu',opts.snd)}${S1('num','Dégâts affichés','les chiffres sur les monstres',opts.num)}${S1('cer','Cercle sous les monstres','montre leur point faible',opts.cer!==0)}
   <h3>Aide</h3><div class="lg">${bb('Mtut','Refaire le tutoriel')}${bb('Mvis','Visite du menu')}${bb('Mreg','Règles du jeu')}${bb('Mwik','Wiki')}</div>
   <h3>Informations</h3><div class="lg">${window.TS_LIENS?.conf?`<a class="btl" href="${TS_LIENS.conf}">Confidentialité</a>`:''}${bb('cgv','Conditions de vente')}${window.TSAds?.privacy?bb('rgpd','Choix des publicités'):''}</div>${window.TS_VER?`<p class="ct"><small>Under Siege, version ${TS_VER}</small></p>`:''}`}};
 const T=MT.filter(x=>x[0]!=='cpt'||window.TSCompte);
 ecran('en2','Mon compte','',`<div class="ong n${T.length} on3">${T.map(([k,n])=>`<button data-b="Mt${k}" class="${k===mTab?'a':''}">${n}</button>`).join('')}</div>`,H[mTab](),msg,'mc'+mTab);
 if(msg)$('gmsg').className='ct '+(bon?'pos':'err');avDraw()
}
function monActs(a,b){
 if(a.startsWith('Mt')&&a!=='Mtut'){monC(a.slice(2));return}
 if(a.startsWith('Mo')){const k=a.slice(2);opts[k]=(k==='cer'?opts.cer!==0:opts[k])?0:1;store.set('opts',opts);monC('reg');return}
 if(a==='Mcop'){const t=TSCompte.id()||'',ok=()=>{b.textContent='Copié'},non=()=>{b.previousElementSibling.textContent=t;b.previousElementSibling.className='tou';b.remove()};try{navigator.clipboard.writeText(t).then(ok,non)}catch{non()}return}
 if(a==='Mlg'){langueEc();return}
 const F={lad:()=>ladder('rank'),gu:()=>guilde('acc',''),per:()=>skins('tours'),vip:()=>{bRet=0;boutq('vip','')},tut:()=>{closeM();tuto()},vis:()=>{closeM();visite()},reg:help,wik:wiki};F[a.slice(1)]?.()
}
// ---- langue : celle du téléphone, ou celle choisie ici. Le jeu se relance aussitôt dans la nouvelle langue ----
const lgBt=()=>LG.dispo.length>1?`<button class="lgb" data-lg="?">${IC_L}<span>${LG.NOMS[LG.c]}</span></button>`:''; // premiers écrans
function langueEc(){const d=document.createElement('div');d.id='lgs';d.className='over';d.innerHTML=`<div class="sheet"><h2>Langue</h2><div class="lgl"><button data-lg="" class="${LG.choix?'':'a'} t">Comme le téléphone<small>${LG.NOMS[LG.tel()]}</small></button>${LG.dispo.map(l=>`<button data-lg="${l}" lang="${l}" class="${LG.choix===l?'a':''}">${LG.NOMS[l]}</button>`).join('')}</div><button class="big alt" data-lg="x">Retour</button></div>`;document.body.append(d)}
addEventListener('click',e=>{const b=e.target.closest?.('[data-lg]');if(!b)return;e.stopPropagation();const l=b.dataset.lg;snd('tap');if(l==='?')langueEc();else if(l==='x'||l===LG.choix)$('lgs')?.remove();else LG.mettre(l)},true);
addEventListener('languagechange',()=>{if(demo&&!LG.choix&&LG.tel()!==LG.c)location.reload()}); // langue du téléphone changée pendant que le jeu est au menu
// ---- aide : quatre entrées, décor de bibliothèque ----
function aide(){mode='help';const c=(x,y,a,t,s)=>`<button class="car" data-b="M${a}">${mn(x,y,58)}<span><b>${t}</b><small>${s}</small></span><em>›</em></button>`;
 modal(`<div class="ech ai"><h2>Aide</h2><button class="fx" data-a="close" aria-label="Fermer">×</button></div><div class="co ai">${c(3,1,'tut','Tutoriel','une courte partie de test, pas à pas')}${c(2,1,'wik','Wiki','armes, améliorations, monstres et reliques')}${c(1,1,'reg','Règles du jeu','comment jouer, mode par mode')}${c(0,0,'vis','Visite du menu','à quoi sert chaque bouton')}</div>`,'plein aide')}
// Deux progressions différentes : le joueur choisit, en deux touches
const svRes=j=>{try{const o=JSON.parse(j),p=JSON.parse(o.prog);return`${rname(Number(p.rr)||0)}, ${Number(p.rr)||0} RR<br>Record solo : vague ${Number(p.solo?.bw)||0}<br>${nb(Math.floor(Number(p.gem)||0))} gemmes`}catch{return'Illisible'}};
let svF=null;
function svChoix(f){
 if(f)svF=f;if(!cpt.choix||!demo||META.on||!f&&mode&&mode!=='compte')return;mode='compte';const d=cpt.choix;
 modal(`<h2>Quelle progression garder ?</h2><p class="ct">Il y en a une sur ce téléphone et une autre sur ton compte. Celle que tu ne gardes pas sera effacée.</p><div class="g2"><div class="car ce"><h3>Ce téléphone</h3><small>${svRes(svData())}</small><button class="bt" data-b="Cici"><b>Garder</b></button></div><div class="car ce"><h3>Ton compte</h3><small>${svRes(d.j)}<br>${d.t?new Date(d.t).toLocaleDateString(LG.loc):''}</small><button class="bt" data-b="Cligne"><b>Garder</b></button></div></div><p id="gmsg" class="ct err" role="status"></p>`)
}
const CERR={'auth/email-already-in-use':'Cet e-mail a déjà un compte. Touche « J’ai déjà un compte ».','auth/credential-already-in-use':'Cet e-mail a déjà un compte. Touche « J’ai déjà un compte ».','auth/invalid-email':'Cette adresse e-mail n’est pas correcte.','auth/weak-password':'Mot de passe trop simple. Prends-en un plus long.','auth/password-does-not-meet-requirements':'Mot de passe trop simple. Prends-en un plus long.','auth/invalid-credential':'E-mail ou mot de passe incorrect.','auth/wrong-password':'E-mail ou mot de passe incorrect.','auth/user-not-found':'E-mail ou mot de passe incorrect.','auth/too-many-requests':'Trop d’essais. Attends quelques minutes.','auth/operation-not-allowed':'Les comptes ne sont pas encore ouverts.','auth/user-disabled':'Ce compte est bloqué.'};
const cErr=e=>CERR[e?.code]||'Pas de connexion. Réessaie dans un instant.';
let cV='creer',cMail='';
// ---- connexion Google : la page de Google s'ouvre (navigateur sur Android), puis google.html renvoie le jeton au jeu ----
const GR='https://minexlerex.github.io/under-siege/google.html',ggApk=()=>location.host==='appassets.androidplatform.net',ggOk=()=>!!window.TSCompte?.google&&(!ggApk()||/UnderSiege\/[2-9]/.test(navigator.userAgent));
const ggB=(t,b='Cgg')=>ggOk()?`<button class="ggl" data-b="${b}"><svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>${t}</button>`:'',hex=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
function ggVa(but){
 const e={e:(ggApk()?'a':'w')+hex(),n:hex(),but,t:Date.now()};store.set('gg',e);mode='compte';
 modal('<h2>Connexion Google</h2><p class="ct">Choisis ton compte Google dans la page qui s’ouvre, puis reviens au jeu.</p><p id="gmsg" class="ct" role="status"></p><button class="big" data-b="Crgg">Ouvrir à nouveau</button><button class="big alt" data-b="Cagg">Annuler</button>');
 location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:TSCompte.google,redirect_uri:window.TS_GR||GR,response_type:'id_token',scope:'openid email',nonce:e.n,state:e.e,prompt:'select_account'})
}
// Réponse de Google. Refusée si elle ne correspond pas à la demande faite sur ce téléphone il y a moins de 15 minutes
async function ggFin(brut){
 const e=store.get('gg',null),q=new URLSearchParams(String(brut).slice(0,8000));if(!e||q.get('state')!==e.e||!demo)return;store.set('gg',null);
 const rate=t=>{cptEc(cpt.mail?'moi':'creer',t)},g=q.get('id_token');if(!g){rate(q.get('error')==='access_denied'?'Connexion Google annulée.':'Google n’a pas répondu. Réessaie.');return}
 let j;try{j=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(g.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))))}catch{}
 if(!j||j.nonce!==e.n||Date.now()-e.t>9e5){rate('La demande a expiré. Réessaie.');return}
 mode='compte';modal('<h2>Connexion Google</h2><p id="gmsg" class="ct" role="status">Un instant…</p>');cpt.occ=1;
 try{
  if(e.but==='suppr'){NET.ro=true;await TSCompte.effacer({g});store.gel=1;localStorage.clear();location.reload();return}
  try{await TSCompte.creer({g});const q=await TSCompte.etat();cpt.occ=0;await cptNeuf(q.mail||j.email,1);return}
  catch(x){if(cpt.mail||!/(credential|email)-already-in-use/.test(x?.code))throw x}
  await cptRejoint({g},j.email)
 }catch(x){if(!store.gel)NET.ro=false;cpt.occ=0;rate(/already-in-use/.test(x?.code)?'Ce compte Google est déjà utilisé par un autre joueur.':x?.code==='auth/user-mismatch'?'Ce n’est pas le compte Google de ce joueur.':cErr(x));if(!cpt.mail)cSans()}
}
window.tsGoogle=ggFin;
// Le compte vient d'être créé, ou Google vient d'être ajouté à un compte
async function cptNeuf(mail,g){
 const deja=!!cpt.mail;cpt.mail=mail;if(g){cpt.g=1;cpt.ok=1}else{cpt.p=1;cpt.ok=0}cptB();const prem=deb()===1;if(prem)store.set('deb',2);const k=await svEnvoi(1);snd('win');
 if(prem){cpt.bv=!g;closeM();if(nomOk()){mode='debut';modal('<h2>Compte créé !</h2><p class="ct">Maintenant, apprends à jouer dans une courte partie de test.</p><button class="big" data-b="Cdeb">Commencer le tutoriel</button>')}else debut();return}
 cptEc('moi',deja?'Google est ajouté à ton compte.':k?`Compte créé !${g?'':' Un message t’a été envoyé pour confirmer ton e-mail.'}`:'Compte créé. La sauvegarde se fera dès que possible.',1)
}
// Connexion à un compte qui existe déjà : sa sauvegarde est lue d'abord, et le joueur choisit s'il y a deux progressions
async function cptRejoint(c,mail){
 const d=await TSCompte.regarder(c),go=async ligne=>{NET.ro=true;await TSCompte.entrer(c);if(ligne){if(!svMettre(d))throw{};return}cpt.mail=mail;store.set('sv',{});cpt.choix=null;if(!await svEnvoi(1))store.set('sv',{n:d?.n||0});if(deb()===1)store.set('deb',2);store.gel=1;location.reload()};
 if(!d||!nJ()&&!prog.g){await go(!!d);return}cpt.occ=0;cpt.choix=d;svChoix(go)
}
function cptEc(v,msg,bon){
 if(v)cV=v;mode='compte';const e=svE(),champ=(n)=>`<label>Mot de passe<span class="mdp"><input id="cMdp" type="password" autocomplete="${n?'new-password':'current-password'}" maxlength="64"><button type="button" data-b="Cvoir" aria-label="Voir le mot de passe">Voir</button></span></label>`,mail=`<label>E-mail<input id="cMail" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="100" value="${esc(cMail)}"></label>`,m=`<p id="gmsg" class="ct ${bon?'pos':'err'}" role="status">${msg||''}</p>`,conf=window.TS_LIENS?.conf?`<p class="ct"><small>Moins de 15 ans ? Demande l’accord d’un parent. <a href="${TS_LIENS.conf}" style="color:var(--gold)">Règles de confidentialité</a></small></p>`:'';
 if(cpt.mail&&cV!=='suppr'){monC(v||msg?'cpt':0,msg,bon);return}
 const H={creer:()=>`<h2>${deb()===1?'Bienvenue':'Créer un compte'}</h2><p class="ct">${deb()===1?'Crée ton compte pour commencer. ':''}Ta progression est gardée en ligne. Tu la retrouves sur un autre téléphone.</p>${ggB('Continuer avec Google')}<div class="cpt">${mail}${champ(1)}<small>8 caractères au moins. Prends un mot de passe que tu n’utilises nulle part ailleurs.</small></div>${m}<button class="big" data-b="Ccreer">Créer mon compte</button><button class="big alt" data-b="Ventrer">J’ai déjà un compte</button>${conf}`,
  entrer:()=>`<h2>Se connecter</h2>${ggB('Continuer avec Google')}<div class="cpt">${mail}${champ(0)}</div>${m}<button class="big" data-b="Centrer">Se connecter</button><button class="lien" data-b="Coubli">Mot de passe oublié ?</button><button class="big alt" data-b="Vcreer">Créer un compte</button>`,
  suppr:()=>`<h2>Effacer le compte</h2><p class="ct">Ton compte, tes scores et toute ta progression seront perdus pour toujours.</p>${cpt.p?`<div class="cpt">${champ(0)}</div>${m}<button class="big" data-b="Csuppr">Effacer pour toujours</button>`:`<p class="ct">Choisis ton compte Google pour confirmer.</p>${m}${ggB('Confirmer et tout effacer','Csgg')}`}`};
 modal((deb()===1?lgBt():'')+H[cV]()+(deb()===1&&!cpt.mail?'<div id="cSans"></div>':`<button class="big alt" data-a="close">${cpt.mail?'Annuler':'Jouer sans compte'}</button>`));if(cpt.sans||navigator.onLine===false)cSans()
}
// Secours : sans connexion, ou si les comptes ne sont pas ouverts, on peut quand même commencer
function cSans(){cpt.sans=1;const e=$('cSans');if(e&&!e.innerHTML)e.innerHTML='<button class="big alt" data-b="Csans">Continuer sans compte</button><p class="ct"><small>Tu pourras en créer un plus tard, avec « Mon compte » en haut du menu.</small></p>'}
async function cptActs(a,b){
 if(a.startsWith('Cn')){pseudoActs(a,b);return}
 if(a==='Csans'||a==='Cdeb'){if(cpt.occ)return;store.set('deb',2);closeM();debut();return}
 const dit=(t,bon)=>{const m=$('gmsg');if(m&&mode==='compte'){m.textContent=t;m.className='ct '+(bon?'pos':'err')}},mdp=()=>$('cMdp')?.value||'';
 if(a==='Cgg'||a==='Csgg'){if(!cpt.occ)ggVa(a==='Csgg'?'suppr':'in');return}if(a==='Crgg'){ggVa(store.get('gg',{}).but||'in');return}if(a==='Cagg'){store.set('gg',null);cptEc(cpt.mail?'moi':'creer');return}if(a==='Cvoir'){const i=$('cMdp'),v=i.type==='password';i.type=v?'text':'password';b.textContent=v?'Cacher':'Voir';return}
 if($('cMail'))cMail=$('cMail').value.trim();
 if(a==='Vcreer'||a==='Ventrer'||a==='Vsuppr'){cptEc(a.slice(1));return}
 if((a==='Cici'||a==='Cligne'||a==='Csortir')&&!b.dataset.ok){document.querySelectorAll('#mbox [data-ok]').forEach(x=>{delete x.dataset.ok;x.textContent='Garder'});b.dataset.ok=1;b.textContent='Confirmer ?';if(a==='Csortir')dit('Ta progression reste en ligne, mais ce téléphone repart de zéro.',1);return}
 if(cpt.occ)return;const l=[...document.querySelectorAll('#mbox button')];
 if((a==='Ccreer'||a==='Centrer'||a==='Coubli')&&!/^\S+@\S+\.\S+$/.test(cMail)){dit('Écris ton adresse e-mail.');return}
 if(a==='Ccreer'&&mdp().length<8){dit('Le mot de passe doit faire 8 caractères au moins.');return}if((a==='Centrer'||a==='Csuppr')&&!mdp()){dit('Écris ton mot de passe.');return}
 cpt.occ=1;l.forEach(x=>x.disabled=true);dit('Un instant…',1);const fin=()=>{cpt.occ=0;l.forEach(x=>x.disabled=false)};
 try{
  if(a==='Ccreer'){await TSCompte.creer({mail:cMail,mdp:mdp()});fin();await cptNeuf(cMail);return}
  if(a==='Centrer'){await cptRejoint({mail:cMail,mdp:mdp()},cMail);return}
  if(a==='Cici'||a==='Cligne'){const d=cpt.choix;if(svF)await svF(a==='Cligne');else if(a==='Cligne'){if(!svMettre(d))throw{}}else{if(!await svEnvoi(1))throw{};cpt.choix=null;fin();cptEc('moi','Progression de ce téléphone gardée.',1)}return}
  if(a==='Coubli'){await TSCompte.oubli(cMail);dit('Si un compte existe avec cet e-mail, un message vient de partir. Regarde aussi dans les indésirables.',1)}
  if(a==='Cmdp'){await TSCompte.oubli(cpt.mail);dit('Un message vient de partir vers ton e-mail. Touche le lien pour choisir un nouveau mot de passe.',1)}
  if(a==='Cverif'){if(await TSCompte.relire()){cpt.ok=1;fin();cptEc('moi','Ton e-mail est confirmé.',1);return}await TSCompte.verifier();dit('Message envoyé.',1)}
  if(a==='Csauve'){fin();const k=await svEnvoi(1);cptEc('moi',k?'Progression sauvegardée.':'Pas de connexion. Réessaie plus tard.',k);return}
  if(a==='Csortir'){fin();if(!await svEnvoi()){dit('Sauvegarde impossible sans connexion. Réessaie plus tard.');b.textContent='Se déconnecter';delete b.dataset.ok;return}store.gel=1;NET.ro=true;await TSCompte.sortir();localStorage.clear();location.reload();return}
  if(a==='Csuppr'){NET.ro=true;await TSCompte.effacer(mdp());store.gel=1;localStorage.clear();location.reload();return}
 }catch(e){if(!store.gel)NET.ro=false;dit(cErr(e));if(!CERR[e?.code]||e.code==='auth/operation-not-allowed')cSans()}fin()
}
function help(){
 const from=mode;mode='help';
 modal(`<h2>Comment jouer</h2><p>Ta tour tire toute seule. Ton rôle : acheter. Une nouvelle boutique arrive toutes les 30 secondes, et les ennemis deviennent plus forts à chaque vague. Tiens 15 minutes, puis bats Bidibula.</p>
 <p><b>Partie classée :</b> 8 joueurs en ligne, chacun sa tour. C’est la seule partie qui change tes RR, selon ta place : les 4 premiers en gagnent, les 4 autres en perdent. Les parties solo et entre amis ne touchent pas à ton rang.</p>
 <p><b>Partie rapide :</b> 10 vagues puis Bidibula, en 5 minutes environ. Les monstres et ton or grandissent 3 fois plus vite.</p>
 <p><b>Mode META :</b> une partie seul et sans fin, à part du classement RR. Chaque vague tenue rapporte des éclats, qui débloquent des atouts gardés pour toutes tes parties META. Réservé au VIP, comme les guildes.</p>
 <p><b>Le cercle sous un ennemi</b> montre le type de dégâts qui lui fait ×2 :</p>
 ${['N','P','M','S'].map(t=>[t,ARM[WEAK[t]]]).map(([t,d])=>`<p><b style="color:${COL[t]}">● ${TN[t]}</b> : ${d}</p>`).join('')}
 <p><b style="color:${COL.C}">● Chaos</b> : jamais de bonus, jamais de malus.</p>
 <p><b>Seconde chance</b> : une fois par partie, quand ta tour tombe, tu peux revenir. Tous les ennemis sont balayés et ta vie est pleine. Elle n’existe pas en partie classée.</p>
 <p><b>Reliques</b> : en solo, bats les mini boss des vagues 10, 20 et 30 pour choisir un pouvoir. <b>Builds</b> : choisis 10 cartes, elles brillent dans la boutique.</p>
 <p><b>Ton premier achat</b> réduit d’un tiers l’attente avant la première vague.</p>
 <p><b>Givre</b> : à 50 charges, l'ennemi gèle. <b>Feu</b> : la brûlure se cumule à chaque coup, et fait mal chaque seconde jusqu’à la mort. Elle grandit avec les dégâts globaux et les dégâts de feu. <b>Épines</b> : blessent les ennemis qui frappent la tour, sauf si le bouclier de mana est actif.</p><button class="big" data-a="${from==='pause'?'back':'close'}">Compris</button>`)
}
// ---- tutoriel : une courte partie classique guidée, hors classement ----
// z = zone entourée, t = consigne, hold = le jeu attend, ok = condition pour passer à la suite (sinon bouton Suivant), fin = effet en quittant l'étape
const TU=[
 {z:'boutique',hold:1,t:()=>'<b>Ta tour tire toute seule</b>Ton rôle : acheter dans la boutique des armes et des améliorations.'},
 {z:'arme',hold:1,ok:()=>S.w.length>0,t:()=>'<b>Achète une arme</b>Touche une arme pour lire sa carte, puis touche « Acheter ».'},
 {z:'amel',hold:1,ok:()=>Object.keys(S.ups).length>0,t:()=>'<b>Achète une amélioration</b>Par exemple la Pièce magique, pour gagner plus d’or chaque seconde.'},
 {z:'temps',hold:1,fin:()=>{S.time=-2},t:()=>'<b>La préparation</b>Dans une vraie partie, tu as 30 secondes avant la première vague. Cette barre montre le temps qui reste.'},
 {ok:()=>S.kills>0||S.time>14,t:()=>'<b>Les ennemis arrivent !</b>Regarde ta tour les repousser.'},
 {hold:1,t:()=>`<b>Le cercle sous un ennemi</b>Sa couleur donne le type de dégâts qui lui fait ×2 : ${Object.keys(WEAK).map(k=>`<b style="color:${COL[k]}">${TN[k]}</b>`).join(', ')}.`},
 {z:'relance',hold:1,t:()=>'<b>La boutique change à chaque vague</b>Une vague dure 30 secondes. Ce bouton change les cartes tout de suite : gratuit avant ton premier achat, payant à partir de la vague 2.'},
 {z:'onglets',hold:1,t:()=>'<b>Les onglets</b>« Arsenal » montre les dégâts de tes armes, « Tour » toutes tes statistiques.'},
 {hold:1,t:()=>'<b>La seconde chance</b>Si ta tour tombe, tu peux revenir une fois par partie : tous les ennemis sont balayés et ta vie est pleine. Sauf en partie classée.'},
 {ok:()=>S.wave>2,t:()=>'<b>À toi de jouer</b>Continue d’acheter et tiens jusqu’à la vague 3. Le bouton ×1 en haut accélère le jeu.'}];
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
const VIS=[['bCompte','Mon compte','Ton profil, ton pseudo, la sauvegarde de ta progression et les réglages.'],
 ['bRank','Classement','Ton rang et tes RR. Touche ici pour voir les meilleurs joueurs du monde.'],
 ['hEn','Énergie',()=>`Une partie solo, classée, rapide, META ou coop coûte ${EN_C} énergies. Elles reviennent toutes seules, même jeu fermé. Entre amis, c’est gratuit.`],
 ['bCasual','Partie solo','Tiens 15 minutes, puis bats Bidibula. Idéal pour t’entraîner : ton rang ne bouge pas.'],
 ['bPlay','Partie classée','8 joueurs, chacun sa tour. Les 4 premiers gagnent des RR, les 4 autres en perdent.'],
 ['bRap','Partie rapide','10 vagues puis Bidibula, en 5 minutes environ.'],
 ['bMeta','Mode META','Une partie seul et sans fin. Tu y gagnes des éclats pour débloquer des atouts gardés pour toujours dans ce mode. Réservé au VIP.'],
 ['bMulti','Entre amis','Crée un salon et donne le code à tes amis. Le dernier debout gagne.'],
 ['bCoop','Coop','À deux dans la même partie, avec un ami ou un joueur trouvé en ligne.'],
 ['bGuild','Guilde','Rejoins une équipe ou crée la tienne, pour discuter et avancer ensemble. Réservé au VIP.'],
 ['bShop','Boutique','Les coffres gagnés en jouant, les gemmes, le VIP et les cadeaux gratuits.'],
 ['bPass','Pass','Joue pour monter de palier et récupérer une récompense à chaque fois.'],
 ['bSkins','Style','Change l’apparence de ta tour, ton cadre, ton titre et tes effets.'],
 ['bBuild','Builds','Choisis 10 cartes à l’avance. En partie, elles brillent dans la boutique.'],
 ['bHelp','Aide','Le tutoriel, le wiki des armes et des monstres, les règles et cette visite.']];
let vN=0,vL=[];
function visite(){store.set('tout',1);etapes();mode='visite';vN=0;vL=VIS.filter(v=>$(v[0]).offsetWidth);let e=$('visite');if(!e){e=document.createElement('div');e.id='visite';e.innerHTML='<i></i><div class="visc" role="dialog" aria-live="polite"></div>';e.onclick=x=>{const b=x.target.closest('button')?.dataset.v;if(b==='p')visFin();else if(b==='r')visVa(-1);else if(b==='n')visVa(1)};document.body.append(e)}visVue()}
function visVa(k){vN=Math.max(0,vN+k);snd('click');vN>=vL.length?visFin():visVue()}
function visVue(){
 const e=$('visite');if(!e||mode!=='visite')return;const[i,n,t]=vL[vN],b=$(i),f=e.firstChild,c=e.lastChild,fin=vN===vL.length-1;b.scrollIntoView({block:'nearest'});
 c.innerHTML=`<b>${n}</b><p>${typeof t==='function'?t():t}</p><div><small>${vN+1} sur ${vL.length}</small>${vN?'<button data-v="r">Retour</button>':'<button data-v="p">Passer</button>'}<button data-v="n" class="bt">${fin?'Terminer':'Suivant'}</button></div>`;
 const r=b.getBoundingClientRect(),W=innerWidth,H=innerHeight,m=6;f.style.cssText=`left:${r.left-m}px;top:${r.top-m}px;width:${r.width+2*m}px;height:${r.height+2*m}px`;
 const w=c.offsetWidth,h=c.offsetHeight,g=16,cl=(v,a,z)=>Math.max(a,Math.min(v,z));let x=cl(r.left+r.width/2-w/2,8,W-w-8),y;
 if(r.bottom+g+h<=H-8)y=r.bottom+g;else if(r.top-g-h>=8)y=r.top-g-h;else{y=cl(r.top+r.height/2-h/2,8,H-h-8);x=r.left-g-w>=8?r.left-g-w:cl(r.right+g,8,W-w-8)}
 c.style.left=x+'px';c.style.top=y+'px'
}
function visFin(){$('visite')?.remove();mode='';const p=deb()===3;store.set('deb',9);if(p){mode='debut';modal('<h2>Tout est prêt !</h2><p class="ct">Commence par une partie solo : ton rang ne risque rien.</p><button class="big" data-a="again">Jouer une partie solo</button><button class="big alt" data-a="close">Voir le menu</button>')}}
addEventListener('resize',()=>{if(mode==='visite')requestAnimationFrame(visVue)});
function tuto(){
 const s=newGame(1);s.kind='tuto';s.clear=0;s.tu=0;s.shop=[...['Bow','Magic Missile','Throwing Axes','Boulder'].map(n=>({w:WI(n)})),...['Magic Coin','Repair Crew','Improved Piercing Attacks','Mana Shield'].map(u=>({u}))];
 start(s);banner('Partie de test','Hors classement',2)
}
const tuStep=()=>S.kind==='tuto'&&!demo&&!S.over?TU[S.tu]:null,tuHold=()=>!!tuStep()?.hold;
function tuShow(){
 const q=tuStep(),e=$('tuto');e.hidden=!q;$('game').dataset.tu=q?.z||'';
 e.innerHTML=q?`<p>${q.t()}</p><div><small>Étape ${S.tu+1} sur ${TU.length}</small><button data-tq>Quitter</button>${q.ok?'':'<button data-tn>Suivant</button>'}</div>`:'';
 $('bonus').style.top=$('race').style.top=q?$('hud').offsetHeight+6+'px':''
}
// Première carte touchée dans le tutoriel : prévient, avant tout achat, que les relances gratuites seront perdues
function tuRoll(c){
 if(!tuStep()||S.rrMsg||!S.rrLeft||c.done)return;S.rrMsg=1;mode='help';
 modal(`<h2>Avant d’acheter</h2><p>Après ce premier achat, tu n’auras plus de relance gratuite.</p><p>Tu en as encore <b class="gold2">${S.rrLeft}</b>. Si les cartes ne te plaisent pas, change-les d’abord avec le bouton ${pic('_roll')}, à droite des onglets.</p><p><b class="gold2">Astuce :</b> n’oublie pas d’augmenter ton or par seconde.</p><button class="big" data-a="close">Compris</button>`)
}
function tuNext(){TU[S.tu].fin?.();S.tu++;if(S.tu>=TU.length)S.over=2;tuShow();resize();tick()}
function tuTick(){const q=tuStep();if(!q||paused)return;if(q.ok?.())tuNext();else if((q.z==='arme'||q.z==='amel')&&S.gold<500)S.gold=500} // toujours de quoi finir l'étape
$('tuto').onclick=e=>{if(!tuStep())return;if(e.target.closest('[data-tn]'))tuNext();else if(e.target.closest('[data-tq]')){S.over=1;tuShow();menu()}};
// Wiki : qui fait mal à qui, puis toutes les cartes rangées par type. Tout est lu dans les tables du jeu.
const WK=[['W','Faiblesses'],['R','Reliques'],...T5.split('').map(t=>[t,TN[t]]),['K','Épines'],['D','Tous dégâts'],['O','Or'],['V','Vie'],['B','Bouclier'],['A','Armure'],['Q','Duo']];
const WKT={Q:'Cartes du mode Coop à deux uniquement. Chaque boutique y propose une amélioration Duo, et parfois une arme Duo.',D:'Bonus qui servent à plusieurs types de dégâts : critique, vitesse, feu, givre, poison, copies…',O:'Pour gagner plus d’or.',V:'Vie max, régénération et soins.',B:'Le bouclier de mana absorbe les coups avant ta vie.',A:'Armure et esquive : tu prends moins de dégâts.',K:'Blessent les ennemis qui frappent ta tour. Aucune armure ne les double ni ne les réduit.',C:'Mêmes dégâts contre tout le monde : jamais doublés, jamais réduits.'};
const ARM={m:'fantassins',s:'tireurs et mages',l:'montures',h:'machines'},AT={};for(const t in WEAK)AT[WEAK[t]]=t;
const CATS={B:["Mana Shield", "Energy Shield", "Maw of Death", "Energy Pulse", "Recharge", "Moonwell", "Arcane Mark"],A:["Tower Armor", "Frost Armor", "Evasion", "Poison Armor", "Blessed Armor", "Spiky Armor", "Reactive Armor", "Unbreakable Armor"],V:["Repair Crew", "Improved Masonry", "Wisp", "Mask of Death", "Imbued Masonry", "Living Wood", "Renew", "Ankh of Reconstruction", "Magic Seeds", "Healing Hand", "Rejuvenating Petal", "Mastercrafted Masonry"],O:["Magic Coin", "Magic Treasure", "Gold Mine", "Bounty Hunter", "Transmute", "Philosopher's Stone", "Cursed Treasure", "Entangled Gold Mine", "Gold Delivery", "Golden Medallion", "Golden Ring"]};
const upCat=u=>DUO[u]?'Q':UP[u][5]||(u==='Cursed Spikeshield'?'K':Object.keys(CATS).find(c=>CATS[c].includes(u))||'D');
let wkTab='W';
function wiki(){
 mode='wiki';const t=wkTab,row=(c,p)=>{const f=info(c);return`<div class="wk">${f.i}<b class="${RC[f.r]}">${f.n}<i>${p?`${fmt(p)} or`:prix(c)}</i></b><small>${f.d}</small></div>`};
 const arms=WEAPONS.map((w,i)=>[w,i]).filter(([w])=>t==='Q'?w.co:w.t===t&&!w.co).sort((a,b)=>a[0].r-b[0].r),ups=Object.keys(UP).filter(u=>upCat(u)===t).sort((a,b)=>UP[a][1]-UP[b][1]);
 modal(`<h2>Wiki</h2><div class="tabs">${WK.map(([k,n])=>`<button data-w="${k}" class="${k===t?'on':''}">${n}</button>`).join('')}</div>`+(t==='R'?`<p>En partie solo, un mini boss arrive aux vagues 10, 20 et 30. Bats-le pour choisir 1 relique sur 3, gardée toute la partie.</p>${RELS.map(r=>`<div class="wk">${pic(r[1])}<b class="gold2">${r[0]}</b><small>${r[2]}</small></div>`).join('')}`:t==='W'?
  `<table class="bd wt"><tr><th>Type</th><th>Fait ×2 sur</th></tr>${Object.keys(WEAK).map(k=>`<tr><td><b style="color:${COL[k]}">● ${TN[k]}</b></td><td>${ARM[WEAK[k]]}</td></tr>`).join('')}<tr><td><b style="color:${COL.C}">● Chaos</b></td><td>personne (×1 partout)</td></tr><tr><td><b style="color:${COL.K}">● Épines</b></td><td>personne (×1 partout)</td></tr></table><p>Sur les autres ennemis, chaque type fait ses dégâts normaux : il n’y a jamais de malus. En jeu, la couleur du cercle sous l’ennemi donne le bon type.</p><h3>Le meilleur type contre chaque ennemi</h3>${ARMY.map((i,n)=>[WAVES[i],i,n]).map(([w,i,n])=>`<div class="wa"><b>${w[0]}<small>${n?`dès la vague ${n*ARMY_EVERY+1+(isGold(n*ARMY_EVERY+1)?1:0)}`:'dès le début'}</small></b><div>${[0,1,2,3].map(r=>{const k=AT[w[r+1][0]];return`<span><canvas width="144" height="132" data-f="${i},${r}"></canvas><em style="color:${COL[k]}">${TN[k]}</em></span>`}).join('')}</div></div>`).join('')}<p>Le boss Bidibula et les chariots d’or n’ont aucune faiblesse. Une nouvelle armée arrive toutes les 3 vagues et se mélange aux autres : avoir plusieurs types aide.</p>`:
  `<p>${WEAK[t]?`<b style="color:${COL[t]}">×2 contre : ${ARM[WEAK[t]]}.</b>`:WKT[t]}</p>${arms.length?`<h3>Armes (${arms.length})</h3>${arms.map(([w,i])=>row({w:i},w.p)).join('')}`:''}<h3>Améliorations (${ups.length})</h3>${ups.map(u=>row({u},UP[u][0])).join('')}`)+'<button class="big alt" data-a="close">Fermer</button>');
 document.querySelectorAll('#mbox [data-f]').forEach(c=>{const [i,r]=c.dataset.f.split(',').map(Number);foe(c.getContext('2d'),i,r,1,72,122,r>1?92:100)})
}
// Tours premium : achetées avec des gemmes, ou gagnées (pass, coffres). L'essai en partie est gratuit pour tous.
const owned=()=>{try{return JSON.parse(window.TSStore?.owned?.()||'[]')}catch{return[]}};
const mayUse=i=>i<15?prog.sk.includes(i):mo.to.includes(i-15)||owned().includes(PREMIUM[i-15].id);
function skins(t){pers=1;sTab=t||sTab;bAsk='';boutq('sty','')} // écran Personnalisation : tous les objets de style
window.tsPurchased=()=>{const n=gemTake();enLine();if(mode==='boutique')boutq(bTab,n?`<b class="pos">+${nb(n)} gemmes</b>`:'');}; // appelé par l'application après un achat
function acts(e){
 const da=e.target.closest('[data-d]')?.dataset.d;if(da){duoActs(da);return}if(S.co&&e.target.closest('[data-a=quit]')){coQuit();return}
 const bt=e.target.closest('[data-b]');if(bt){const b=bt.dataset.b;/^[CV]/.test(b)?cptActs(b,bt):b[0]==='M'?monActs(b,bt):/^[RABGU]/.test(b)?({R:relActs,A:adActs,B:buildActs,G:guildeActs,U:auActs})[b[0]](b):/^of/.test(b)?offreActs(b):/^ch/.test(b)?chanceActs(b):boutActs(b);return}
 const s=e.target.closest('[data-s]');if(s){const i=+s.dataset.s,o=mayUse(i);if(!o&&i<15){snd('no');return}if(i<15||pers&&o&&opts.skin!==i){opts.skin=i;store.set('opts',opts);pub();boutq('sty')}else preview(i);return}
 const gm=e.target.closest('[data-g]');if(gm){gemActs(gm.dataset.g);return}
 const lt=e.target.closest('[data-l]');if(lt){ladder(lt.dataset.l);return}
 const wk=e.target.closest('[data-w]');if(wk){wkTab=wk.dataset.w;wiki();return}
 const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
 if(a==='close')closeM();if(a==='back'){mode='';pause()}
 if(a==='cer'){opts.cer=opts.cer===0?1:0;store.set('opts',opts);mode='';pause()}if(a==='bld'){bd.a=bd.a+1<Math.min(bd.l.length,bdPl())?bd.a+1:-1;prog.bd=bd;sauve();renderShop();mode='';pause()}
 if(a==='snd'||a==='num'){opts[a]=opts[a]?0:1;store.set('opts',opts);mode='';pause()}
 if(a==='tuto'){closeM();tuto();return}if(a==='visite'){closeM();visite();return}if(a==='help')help();if(a==='suppr'){supprCompte(e.target.closest('button'));return}if(a==='quit'&&S.kind==='meta'){save();closeM();menu();openMeta()}else if(a==='quit'){if(S.kind){if(S.kind==='rank'){rkAband();return}if(S.kind==='gb'){closeM();if(S.time<0)S.gb.fait=0;S.over=1;finish();return}if(S.kind==='race'&&S.time>0)pub('fin');save(1);S.over=S.over||1;NET.leave()}else save();closeM();menu()}if(a==='menu'){closeM();menu()}if(a==='again'){closeM();if(S.kind==='meta'){menu();if(!metaOk()){metaVip();return}openMeta();if(!peut())enInfo();else if(!META.warn())metaPlay()}else if(S.rap)rapide();else play(1)}if(a==='enfull'&&NET.dev){energie(-1);enInfo()}if(a==='arbre'){closeM();menu();openMeta()}if(a==='mreset'){META.reset();closeM()}
 if(a==='abr'&&S.kind==='rank'){closeM();S.over=S.over||1;S.clear=0;finish();return}if(a==='abs'||a==='abm')abandon(a==='abm');
 if(a==='devvip'){if(!$('meta').hidden)closeMeta();boutq('vip');return}
 multiActs(a,e);
 if(a==='endless'){endless(S);closeM();banner('Mode infini','Jusqu’où iras-tu ?')}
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
 modal(`<h2>Abandonner la partie ?</h2><p>${meta?'Ta partie META':'Ta partie solo'}, vague ${w}, sera terminée pour de bon. Tu ne pourras plus la reprendre.</p><div class="abl"><div><b class="pos">Tu gardes</b>${meta?`${shards(c.time>0?w:0)} éclats, ton record`:'ton score au classement'} et l’XP de pass</div><div><b class="neg">Tu perds</b>la partie en cours et les ${EN_C} énergies de son lancement</div></div><button class="big" data-a="close">Garder ma partie</button><button class="big alt dang" data-a="ab${meta?'m':'s'}">Abandonner</button>`)}
function abandon(meta){const k=meta?'mrun':'crun',c=store.get(k,null);closeM();if(!c)return;const n=meta?META.grant(c):0;if(!meta)soloGrant(c);passXp(c);store.set(k,null);snd('end');menu();if(meta){openMeta();mode='mlist';modal(`<h2>Partie abandonnée</h2><p class="ecl">${META.sh} <b>+${n}</b> éclats</p><button class="big" data-a="close">Continuer</button>`)}}
// Quitter une partie classée : ce que ça coûte, mis à jour pendant que le combat continue
const rkPerte=()=>{const q=rkPlace(),d=Math.max(0,prog.rr+RRP[q.hi-1])-prog.rr;return`<div><b class="${d<0?'neg':'pos'}">${signe(d)} RR</b>${nth(q.hi)} place au pire, si tu pars maintenant</div><div><b class="neg">−${EN_C} énergies</b>déjà payées, non rendues</div><div><b class="neg">Pas de retour</b>impossible de la reprendre</div>`};
function rkAband(){mode='aband';modal(`<h2>Abandonner la partie classée ?</h2><p class="gold2">Le combat continue derrière ce message.</p><div class="abl" id="abl">${rkPerte()}</div><button class="big" data-a="close">Continuer à jouer</button><button class="big alt dang" data-a="abr">Abandonner</button>`)}
// ---- animations de lancement : portes de pierre (solo), éclair et sablier (rapide), portail (META). Une touche les passe.
let lanA=0;
function lance(k,f){
 if(lanA)return;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return f();
 mode='lance';lanA=1;const e=document.createElement('div'),c=META.on?$('meta'):$('menu'),T=[];let fait=0;e.id='lance';e.className=k;
 e.innerHTML={solo:'<div class="pte g"><i></i></div><div class="pte d"><i></i></div><div class="lu"></div><div class="fla"></div><b>Défends ta tour !</b>',rap:'<div class="ecl"></div><div class="ecl b"></div><div class="sab"></div><div class="fla"></div><b>5 minutes !</b>',meta:'<div class="ptl"></div><div class="ptl b"></div><div class="fla"></div><b>Mode META</b>'}[k];
 document.body.append(e);if(k==='meta')c.classList.add('aspire');
 const go=()=>{if(fait)return;fait=1;c.classList.remove('aspire');mode='';f()},fin=()=>{T.forEach(clearTimeout);go();lanA=0;e.remove()},D={solo:[1250,2050,420],rap:[1500,2000,150],meta:[1500,2050,100]}[k];
 T.push(setTimeout(()=>snd(k==='solo'?'porte':k==='rap'?'eclair':'portail'),D[2]),setTimeout(()=>{go();e.classList.add('fin')},D[0]),setTimeout(fin,D[1]));e.onclick=fin
}
function play(d){if(!demo)menu();offre(()=>lance('solo',()=>play1(d)))}
function play1(d){depense();const c=store.get('crun',null);if(c){soloGrant(c);passXp(c)}const s=newGame(d);s.cas=1;start(s);save()}
function rapide(){if(!demo)menu();offre(()=>lance('rap',()=>{depense();const s=newGame(1);s.kind='rap';s.rap=1;s.cas=1;s.gold+=2000;start(s)}))}
function rapEnd(){const win=S.over===2,d=prog.rap||(prog.rap={bw:0,t:0,g:0}),w=vg(S),t=Math.max(0,Math.floor(S.time))+(win?1:0),nw=w>d.bw||w===d.bw&&t>d.t;mode='end';snd(win?'win':'end');S.reco=[d.bw,d.t];if(!S.cpt){S.cpt=1;S.nwr=nw;d.g++;if(nw){d.bw=w;d.t=t}sauve()}$('race').hidden=true;
 modal(`<h2>${win?'Victoire !':`Vague ${w}`}</h2><p>${win?'Tu as vaincu Bidibula en partie rapide.':`Tu as tenu ${clock(t)}.`} ${S.nwr?'<b class="gold2">Nouveau record !</b>':`Ton record : vague ${d.bw}.`}</p><button class="big" id="enR" data-a="again">Rejouer</button><button class="big alt" data-a="menu">Menu principal</button>`);enLine()}
function rankLine(){$('bRank').innerHTML=badge(prog.rr)+`<span class="tx"><b>${rname(prog.rr)}</b><small>${prog.rr} RR</small></span>`;cptB()}
const derCl=()=>prog.lp?`<p class="ct"><small>Dernière partie classée : ${prog.lp.lo<prog.lp.p?`entre ${nth(prog.lp.lo)} et `:''}${nth(prog.lp.p)}, <b class="${prog.lp.d<0?'neg':'pos'}">${signe(prog.lp.d)} RR</b></small></p>`:'';
function netRow(v){ // à l'ouverture : on garde la progression la plus avancée, en ligne ou sur l'appareil
 if(v&&(Number(v.g)||0)>prog.g){prog.rr=Math.max(0,Number(v.rr)||0);prog.g=Number(v.g)||0;prog.bw=Number(v.bw)||0;prog.wins=Number(v.w)||0;if(Number(v.s)>=prog.sr.s){const q=prog.sr;q.s=Number(v.s);q.g=Number(v.sg)||0;q.w=Number(v.sw)||0;if(v.h&&typeof v.h==='object')q.h={...v.h,...q.h}}clTourne();if(v.n&&!window.TSCompte)prog.name=String(v.n).slice(0,16);store.set('prog',prog);if(demo)rankLine();pub()}
 else if(prog.g&&(!v||v.g!==prog.g||v.rr!==prog.rr||v.n!==prog.name||v.s!==prog.sr.s))NET.save(rowOf())
}
function netChange(){if(mode==='rank')$('lad').innerHTML=ladList();if(mode==='mlad')$('mlad').innerHTML=metaRows();if(mode==='duolad')$('dlad').innerHTML=duoRows();if(mode==='multi'){$('onl').innerHTML=online();if(!$('dev').firstChild)$('dev').innerHTML=devRow()}if(mode==='salon')salon(1);if(mode==='file')fileUI();if(mode==='cfile')cfUI();if(demo&&!$('menu').hidden)qLine();if(mode==='end'&&S.kind==='rank')rkEndUI();if(mode==='end'&&isRace()&&$('res'))$('res').innerHTML=board(NET.racers());if(!demo)raceBar()}
function ladRows(){
 const l=NET.rows,me={me:1,...rowOf()},row=(p,i)=>`<div class="lr${lrC(p)}"><b>${i}</b>${badge(p.rr)}<span>${nomJ(p)}<small>vague ${p.bw}, ${p.g} partie${p.g>1?'s':''}</small></span><em>${rname(p.rr)}<small>${p.rr} RR</small></em></div>`;
 const msg=NET.off&&!l?'Cette version n’est pas reliée à un serveur : ton rang est gardé sur cet appareil.':!l?(NET.late?'Le classement ne répond pas pour le moment.':'Chargement du classement…'):NET.ro?'Ton score n’est pas envoyé : le créateur doit te donner un accès en modification.':'';
 const k=l?l.slice():[];if(!k.some(p=>p.me))return k.map((p,i)=>row(p,i+1)).join('')+row(me,'–')+(msg?`<p>${msg}</p>`:prog.g?'':'<p>Termine une partie classée pour entrer au classement.</p>');
 return k.map((p,i)=>row(p,i+1)).join('')+(msg?`<p>${msg}</p>`:'')
}
// Classements mondiaux : un par mode. Seule la partie classée a des RR ; solo et META : la vague la plus haute ; coop : son propre rang.
let ladTab='rank';
const LADS=[['rank','Classée'],['solo','Solo'],['meta','META'],['duo','Coop']],ladList=()=>({rank:ladRows,solo:soloRows,meta:metaRows,duo:duoRows})[ladTab]();
const jauge=rr=>{const r=rank(rr);return`<div class="rk">${badge(rr,1)}<span>${rname(rr)}<small>${rr} RR${r.next?`, encore ${r.next} pour monter`:''}</small><i class="pg"><i style="width:${r.p*100}%;background:${r.c}"></i></i></span></div>`};
function ladder(t){
 if(typeof t==='string')ladTab=t;mode='rank';const so=ladTab==='solo'||ladTab==='meta';
 modal(`<h2>Classement mondial</h2><div class="tabs lt">${LADS.map(([k,n])=>`<button data-l="${k}" class="${k===ladTab?'on':''}">${n}</button>`).join('')}</div>${ladTab==='rank'?jauge(prog.rr)+derCl()+clCarte():ladTab==='duo'?jauge(prog.duo.rr):''}
 ${nomLig()}<div id="lad">${ladList()}</div>
 ${so?`<p>La vague la plus haute donne la place. À vague égale, le temps tenu départage.</p>`:ladTab==='duo'?'<p>Ton rang Coop monte avec les vagues tenues à deux. Il est séparé des autres classements.</p>':`<p>Seules les parties classées comptent : 8 joueurs, et ta place décide des RR.</p>${rrTab()}`}<button class="big alt" data-a="close">Fermer</button>`)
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
 const l=NET.srows,msg=NET.off&&!l?'Cette version n’est pas reliée à un serveur : ton record est gardé sur cet appareil.':!l?(NET.late?'Le classement ne répond pas pour le moment.':'Chargement du classement…'):NET.ro?'Ton score n’est pas envoyé : le créateur doit te donner un accès en modification.':prog.solo.g?'':'Termine une partie solo pour entrer au classement.';
 return soloAll().map((p,i)=>`<div class="lr${lrC(p)}"><b>${l?i+1:'–'}</b><span>${nomJ(p)}<small>${p.g} partie${p.g>1?'s':''}</small></span><em><b>Vague ${p.bw}</b><small>${clock(p.t)}</small></em></div>`).join('')+(msg?`<p>${msg}</p>`:'')}
const envoi=()=>{if(prog.g)NET.save(rowOf());if(META.data().g)NET.saveMeta(metaRow());if(prog.duo.g)NET.saveDuo(duoRow());if(prog.solo.g)NET.saveSolo(soloRow());pub()};
// ---- à plusieurs : chacun défend sa tour, tout le monde voit les scores en direct ----
function pub(st){
 const o={...moi(),gi:gu().g,n:prog.name,rr:prog.rr,sk:mayUse(opts.skin)?opts.skin:0};if(['meta','tuto','coop','gb','rap'].includes(S.kind))st='menu';if(st)o.st=st;if(!demo&&(st==='jeu'||st==='fin')){o.w=S.wave;o.t=Math.max(0,Math.floor(S.time));o.h=Math.max(0,Math.round(S.hp/maxHp(S)*50)/50);o.inc=Math.round(income(S));o.dmg=Math.round(Object.values(S.dealt).reduce((a,b)=>a+b,0));if(S.kind==='rank')o.t=st==='fin'?Math.round(rkT()*100)/100:Math.floor(rkT())}NET.pub(o)
}
const byT=(a,b)=>b.t-a.t||b.dmg-a.dmg;
function board(l){return`<table class="bd"><tr><th>Joueur</th><th>Dégâts</th><th>Or/s</th><th>Vague</th><th>Rang</th></tr>${l.sort(byT).map(p=>`<tr class="${p.me?'me':''}${p.st==='jeu'&&!p.gone?'':' off'}"><td>${nomC(p)}</td><td>${fmt(p.dmg)}</td><td>${fmt(p.inc)}</td><td>${p.w||'–'}</td><td>${rname(p.rr)}</td></tr>`).join('')}</table>`}
let barOpen=0;
function raceBar(){
 if(S.co)return coBar();
 const e=$('race');let l=S.kind==='rank'?rkRows():isRace()?NET.racers().filter(p=>p.st!=='salon'):S.kind?[]:NET.lobby().filter(p=>p.st==='jeu');
 if(l.length<2){e.hidden=true;return}l.sort(byT);const n=l.length,up=l.filter(p=>p.st==='jeu'&&!p.gone).length;if(!barOpen)l=l.slice(0,5);e.hidden=false;
 e.innerHTML=barOpen?board(l):l.map(p=>`<div class="${p.me?'me':''}${p.st==='jeu'&&!p.gone?'':' off'}"><span>${nomC(p)}</span><b>${p.w}</b><i><i style="width:${(p.st==='jeu'?p.h:0)*100}%"></i></i></div>`).join('')+(S.kind==='rank'?`<div>${up} tour${up>1?'s':''} debout</div>`:n>5?`<div>et ${n-5} de plus</div>`:'')
}
$('race').onclick=()=>{if(S.co)return coAmi();barOpen=!barOpen;raceBar()};
// Pas de salon en ligne : sur la page de partage, certains visiteurs n'y ont pas droit. Le site du jeu, lui, marche pour tous.
const SITE='https://minexlerex.github.io/under-siege/',cnx=()=>NET.sans?`Le jeu à plusieurs ne marche pas ici.${window.TSCompte?' Vérifie ta connexion, puis rouvre le jeu.':` <small>Ouvre le site du jeu, toi et tes amis : c’est gratuit et sans installation.</small><a class="btl" href="${SITE}" target="_blank" rel="noopener">Ouvrir le site du jeu</a>`}`:'Connexion…';
function online(){const l=NET.lobby();return!NET.room?`<p>${NET.off?'Le jeu à plusieurs a besoin d’un serveur : il n’est pas disponible dans cette version.':cnx()}</p>`:`<p><b>${l.length} en ligne</b></p>`+l.map(p=>`<div class="lr${lrC(p)}">${badge(p.rr)}<span>${nomJ(p)}<small>${{menu:'au menu',salon:'dans un salon',fin:'partie finie',jeu:`vague ${p.w}`}[p.st]}</small></span><em>${rname(p.rr)}</em></div>`).join('')}
function multi(){
 mode='multi';
 modal(`<h2>Entre amis <claude-share></claude-share></h2><p>Chacun défend sa propre tour, avec les mêmes boutiques. Le dernier debout gagne. Ton rang ne change pas.</p><button class="big" data-a="create">Créer un salon</button>
 <div class="code"><input id="code" maxlength="4" placeholder="CODE" autocapitalize="characters" autocomplete="off" aria-label="Code du salon"><button data-a="join">Rejoindre</button></div><p id="merr" class="err"></p><div id="onl">${online()}</div><div id="dev">${devRow()}</div><button class="big alt" data-a="close">Fermer</button>`);
}
const devRow=()=>NET.dev?'<p><b class="gold2">Mode dev</b>, visible par toi seul : joue contre des joueurs simulés, sans rien enregistrer.</p><button class="big alt" data-a="sim">Simuler une partie</button>':'';
async function enter(code,host){
 const er=t=>{const e=$('merr');if(e)e.textContent=t};if(!NET.room)return er('Le jeu à plusieurs n’est pas disponible ici.');er('Connexion au salon…');
 try{pub('salon');await NET.join(code,host);if(mode!=='multi'){NET.leave();return}salon()}catch{pub('menu');er('Impossible d’entrer dans ce salon. Réessaie.')}
}
function salon(soft){
 if(!NET.race){if(mode==='salon')multi();return}mode='salon';const l=NET.racers().filter(p=>!p.gone),h=NET.isHost();
 const html=`<h2>Salon</h2><div class="cd">${esc(NET.code)}</div><p>${NET.sim?'<b class="gold2">Simulation</b> : ces joueurs sont joués par l’ordinateur.':'Donne ce code à tes amis : ils ouvrent le jeu, « Entre amis », puis le tapent.'}</p><div>${l.map(p=>`<div class="lr${lrC(p)}">${badge(p.rr)}<span>${nomJ(p)}${p.host?'<small>hôte</small>':''}</span><em>${p.st==='jeu'?`vague ${p.w}`:rname(p.rr)}</em></div>`).join('')}</div>${h?`<div class="${NET.sim?'two':''}">${NET.sim?`<button data-a="simn">Joueurs : ${NET.sim.n+1}</button>`:''}<button id="sdiff" data-a="rdiff">${NET.sim?'':'Difficulté : '}${opts.d?'Normal':'Facile'}</button></div><button class="big" data-a="launch">Lancer la partie</button>`:'<p>L’hôte va lancer la partie.</p>'}<button class="big alt" data-a="leave">Quitter le salon</button>`;
 if(soft){if($('mbox')._h!==html)$('mbox').innerHTML=html}else modal(html);$('mbox')._h=html
}
function raceGo(g){if(mode!=='salon'&&!(mode==='end'&&isRace()))return;NET.seen={};closeM();barOpen=0;const s=newGame(g.d,g.seed);s.kind=NET.sim?'sim':'race';const l=NET.racers().filter(p=>!p.gone);if(l.length>1)s.time-=VS;start(s);pub('jeu');raceBar();if(l.length>1)vsOpen(l,g.d);else go()}
const go=()=>banner('C’est parti !',S.kind==='rank'?'Celui qui tient le plus longtemps gagne':'Mêmes boutiques pour tous',3);
// ---- présentation des joueurs au lancement : un étendard par joueur (blason du rang, tour, nom). Elle dure tant que S.time < -PREP. ----
const TIPS=['Le cercle sous un ennemi donne le type de dégâts qui lui fait ×2.','Ton premier achat te fait perdre les relances gratuites restantes.','Une nouvelle armée arrive toutes les 3 vagues.','Varie tes types de dégâts : chaque armée a sa faiblesse.','Les épines ne blessent pas quand le bouclier de mana est actif.'];
const skinOf=i=>i>14?PREMIUM[i-15]:SKINS[i];
function vsOpen(l,d){
 const n=Math.min(10,l.length),W=innerWidth,H=innerHeight,cols=W>H||n<4?n:Math.ceil(n/2),rows=Math.ceil(n/cols),w=Math.floor(Math.max(54,Math.min((W-24-8*(cols-1))/cols,(H-126-12*(rows-1))/rows-142,190)));
 l=l.slice().sort((a,b)=>!!b.me-!!a.me).slice(0,n);
 $('vs').innerHTML=`<h2>Aux remparts !<small>${d===2?'Coop à deux, vitesse ×'+co.v:d===3?`Partie classée, ${n} joueurs`:`${n} défenseurs, mode ${d?$M('normal'):$M('facile')}`}</small></h2><div class="vg" style="--w:${w}px;--n:${cols}">${l.map((p,i)=>{const r=rank(p.rr),k=skinOf(p.sk)?p.sk:0;return`<div class="vc${p.me?' me':''}" style="--c:${r.c};--i:${i}"><i class="pole"></i><div class="cloth"><div></div></div>${badge(p.rr)}<canvas width="${w*2}" height="${w*2}" data-i="${k}"></canvas>${w>75?`<small>${skinOf(k).n}</small>`:''}<div class="plq"><b>${nomC(p)}</b><em>${r.n}</em></div></div>`}).join('')}</div><p>${TIPS[Math.floor(Math.random()*TIPS.length)]}</p><i class="vp"><i></i></i>`;
 $('vs').className='';$('vs').hidden=false;snd('round');vsDraw()
}
function vsDraw(){document.querySelectorAll('#vs canvas').forEach(c=>{const q=c.getContext('2d'),w=c.width,h=c.height;q.clearRect(0,0,w,h);q.fillStyle='rgba(0,0,0,.45)';q.beginPath();q.ellipse(w/2,h*.9,w*.34,h*.06,0,0,7);q.fill();towerAnim(q,+c.dataset.i,w/2,h*.97,h*.93,animT)})}
function vsTick(){const e=$('vs');if(e.hidden)return;if(demo||S.time>=-PREP){e.hidden=true;e.innerHTML='';if(!demo)S.co?banner('C’est parti !','Défendez vos deux tours ensemble',3):go();return}
 const k=(-PREP-S.time)/(S.co?co.v:1);e.classList.toggle('out',k<.45);e.querySelector('.vp>i').style.transform=`scaleX(${1-k/VS})`;vsDraw()}
// ---- essai des skins premium ----
let prv=15;
function preview(i){prv=i;mode='prev';const s=PREMIUM[i-15],ok=mayUse(i);
 modal(`<h2>${s.n}</h2><div class="pv"><canvas width="560" height="620" data-i="${i}"></canvas></div><p class="ct">${ok?'Elle est à toi.':s.g?`${bk('gem',22)} ${s.g} gemmes, ${eur(s.g)} (tu en as ${nb(prog.gem)})`:s.sz?`Réservée au 1er du classement à la fin de la saison ${s.sz}. Elle ne reviendra jamais.`:`Se gagne au niveau ${s.niv} du pass premium.`}</p><p id="gmsg" class="err ct"></p><button class="big" data-a="try">Essayer en partie</button><div class="two"><button data-a="equip">${ok?(opts.skin===i?'Équipée':'Équiper'):s.g?'Acheter':s.sz?'Voir la saison':'Voir le pass'}</button><button data-a="skins">Retour</button></div>`)}
function skinAnim(){document.querySelectorAll('#mbox canvas').forEach(c=>{const au=c.dataset.au,i=au?mySkin():+(c.dataset.i||c.parentNode.dataset.s);if(!au&&!(i>=15))return;const q=c.getContext('2d'),b=c.width>300;if(c.width<=300&&c.getBoundingClientRect().bottom<0||c.width<=300&&c.getBoundingClientRect().top>innerHeight)return;q.clearRect(0,0,c.width,c.height);if(au){const h=c.height*.7,y=c.height-26;aura(q,+au,c.width/2,y,h,animT,0);towerAnim(q,i,c.width/2,y,h,animT);aura(q,+au,c.width/2,y,h,animT,1);return}towerAnim(q,i,c.width/2,c.height-(b?30:6),c.height*(b?.76:.82),animT)})}
function tryGame(i){const s=newGame(0);s.kind='try';s.skin=i;s.gold=50000;addUpg(s,'Mana Shield');addUpg(s,'Spiked Barricades');closeM();start(s);banner('Essai libre','50 000 or, hors classement',3)}
function multiActs(a,e){
 if(a==='create')enter(Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join(''),1);
 if(a==='sim')NET.simOpen({n:prog.name,rr:prog.rr}).then(()=>salon());if(a==='simn'){NET.sim.n={1:3,3:7,7:1}[NET.sim.n];salon(1)}if(a==='simend'){closeM();S.over=1;S.clear=0;finish()}
 if(a==='join'){const c=$('code').value.toUpperCase().replace(/[^A-Z]/g,'');c.length===4?enter(c,0):$('merr').textContent='Le code fait 4 lettres.'}
 if(a==='unq'){NET.qLeave();NET.leave();closeM()}if(a==='requeue'){rkLeave().then(()=>{closeM();menu();ranked()})}if(a==='rksim'){NET.qLeave();NET.simOpen({n:prog.name,rr:prog.rr},1).then(()=>{if(mode==='file'){pub('salon');NET.sim.t0=0;NET.launch(1)}})}
 if(a==='rdiff'){opts.d=opts.d?0:1;store.set('opts',opts);salon(1)}if(a==='launch')NET.launch(opts.d);
 if(a==='leave'){rkLeave();closeM();menu()}if(a==='salon'){if(NET.sim)NET.sim.on=0;closeM();menu();pub('salon');salon()}
 if(a==='rank'){if(NET.race)rkLeave();closeM();menu();ladder('rank')}if(a==='lsolo'){closeM();menu();ladder('solo')}if(a==='skins'){sTab='tours';boutq('sty','')}if(a==='try')tryGame(prv);if(a==='equip'){if(mayUse(prv)){opts.skin=prv;store.set('opts',opts);preview(prv)}else achTour(prv-15)}
}
// ---- mode META ----
META.init(store);META.snd=snd;META.onSave=()=>{if(META.data().g)NET.saveMeta(metaRow())};
const metaRow=()=>{const m=META.data();return{...moi(),n:prog.name,bw:m.bw,t:m.t,g:m.g,e:m.e,k:m.k.join(','),l:Object.entries(m.lv).map(q=>q.join(':')).join(',')}};
// À l'ouverture : l'arbre le plus avancé gagne, en ligne ou sur l'appareil
function metaNet(v){const m=META.data();if(v&&(Number(v.g)||0)>m.g){META.take(v);if(META.on)META.open()}else if(m.g&&(!v||v.g!==m.g||v.k!==m.k.join(',')||(v.l||'')!==metaRow().l||v.n!==prog.name))NET.saveMeta(metaRow())}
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
function cout(){const ok=energie().ok,run=!!store.get('mrun',null),p=mo.gr?'<span class="cout gr">gratuit</span>':`<span class="cout${ok?'':' non'}">${enPic()}−${EN_C}</span>`,v='<span class="cout"><i class="vipt">VIP</i></span>';
 for(const [i,h] of[['bCasual',p],['bPlay',p],['bRap',p],['bCoop',p],['bMeta',metaOk()?run?'':p:v],['mGo',metaOk()?run?'':p:v],['bGuild',metaOk()?'':v]]){const b=$(i),c=b.querySelector('.cout');if(b._k===h&&(!h||c))continue;c?.remove();b._k=h;if(h)b.insertAdjacentHTML('beforeend',h)}}
function metaVip(gu){snd('deny');mode='mvip';modal(`<h2>${gu?'Guildes':'Mode META'}</h2><div class="ouv sm">${bk('vip',110)}</div><p class="ct"><b class="gold2">${gu?'Les guildes sont réservées aux joueurs VIP.':'Le mode META est réservé aux joueurs VIP.'}</b></p><p class="ct">${gu?'Rejoins une équipe, discute, et attaquez le boss ensemble chaque semaine.':`Une partie sans fin, et ${MN} atouts à débloquer pour toujours.`}</p>${(gu?gPlus():META.data().k.length||META.data().g)?`<p class="ct"><b class="pos">${gu?'Ta place, tes points et tes éclats de guilde sont gardés.':'Ton arbre, tes éclats et ton record sont gardés.'}</b></p>`:''}<button class="big" data-a="devvip">Voir le VIP</button><button class="big alt" data-a="close">Retour</button>`)}
const gPlus=()=>!!mo.gu?.g;
function enLine(){
 cout();
 const pt=(i,v)=>$(i).classList.toggle('pt',!!v);if(demo){pt('bShop',libre());pt('bPass',passDu().length+misDu());pt('bGuild',guDot());const n=nDu(),b=$('bTout');b.hidden=!n;if(n)b.innerHTML=`${bk('cadeau',26)}<b>À récupérer</b><em>${n}</em>`}
 const e=energie(),set=(i,h)=>{const x=$(i);if(x&&x._h!==h)x.innerHTML=x._h=h};
 set('hEn',`${enPic()}<b${e.ok?'':' class="non"'}>${nb(e.n)}</b>`);$('hEn').setAttribute('aria-label',`Énergie : ${e.n} sur ${EN_MAX}`);set('bGem',`${bk('gem',22)}<b>${nb(prog.gem)}</b>`);$('bGem').setAttribute('aria-label',`Gemmes : ${nb(prog.gem)}`);if(demo&&!$('menu').hidden){cptB();avDraw()}
 for(const i of['mEn'])set(i,`${enPic()}<b>${e.n} / ${EN_MAX}</b><i class="pg"><i style="width:${Math.min(1,e.n/EN_MAX)*100}%"></i></i><small>${e.s?'+1 dans '+clock(e.s):'Pleine'}</small><em>+</em>`);
 set('enT',e.ok?`${e.s?`+1 dans ${clock(e.s)}, pleine dans ${enDuree(e.s+(EN_MAX-e.n-1)*enT()/1000)}.`:'Ton énergie est pleine.'}`:`Il t’en faut ${EN_C} pour jouer. De quoi rejouer dans <b class="gold2">${clock(e.p)}</b>.`);
 if(mode==='end')set('enR',`Rejouer<small>${mo.gr?'partie gratuite':e.ok?`${EN_C} énergies, il t’en reste ${e.n}`:'de quoi rejouer dans '+clock(e.p)}</small>`)}
function enInfo(){mode='energie';const e=energie(),n=e.ok;modal(`<h2>${n?'Énergie':'Plus assez d’énergie'}</h2><img class="cri" src="img/cristal.webp" alt="" width="452" height="300"><p class="enn"><b class="${n?'':'non'}">${e.n}</b> / ${EN_MAX}</p><i class="pg jg"><i style="width:${Math.min(1,e.n/EN_MAX)*100}%"></i></i><p class="ct"><span id="enT"></span></p><div class="two gr">${RECH.map(k=>`<button class="big" data-g="r${k}">+${k} ${enPic()}<small>${k} gemmes, ${eur(k)}</small></button>`).join('')}</div><div class="gsol">${gPic()}<b>${nb(prog.gem)} gemme${prog.gem>1?'s':''}</b><button data-g="shop">Obtenir</button></div>${pubCarte('en')}<p id="gmsg" class="err"></p><p class="ct"><small>Une partie solo, classée, rapide, META ou coop coûte ${EN_C} énergies, prises au lancement. Tu en regagnes 1 toutes les ${enT()/60e3} minutes, même jeu fermé, jusqu’à ${EN_MAX}. Reprendre une partie en cours, jouer entre amis et le tutoriel ne coûtent rien.</small></p>${NET.dev?'<button class="big alt" data-a="enfull">Remplir l’énergie<small>mode dev, visible par toi seul</small></button>':''}<button class="big alt" data-a="close">${n?'Fermer':'Plus tard'}</button>`,'enw');enLine()}
// ---- boutique : VIP, coffres, gemmes, style, gratuit ----
// mo : tout ce que le joueur possède ou a déjà réclamé
const GU0=()=>({v:1,ge:0,g:'',nom:'',emb:0,pt:0,d:{},w:0,bd:0,cl:0,k:0,na:0}),MO0=()=>({au:[],uau:-1,bd:0,gu:GU0(),to:[],c:[0],ti:[0],ca:[],ef:[],cu:[],uc:0,ut:0,uca:-1,uef:-1,ucu:-1,vip:0,np:0,gr:0,cb:0,co:0,pit:0,sp:0,bf:[],bm:[],day:{},pass:{}}),mo=prog.mo=Object.assign(MO0(),prog.mo);{const q=mo.gu;if(!q.v){q.v=1;q.ge=0;q.rb=Object.values(q.d||{}).reduce((a,x)=>a+x,0)}}
const sauve=()=>store.set('prog',prog);
setTimeout(()=>{if(mo.gu.rb){const n=mo.gu.rb;delete mo.gu.rb;sauve();META.add(n)}},0); // 1.41 : les éclats META déjà donnés à la guilde sont rendus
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
const gTx=([k,v])=>({en:`${v} énergies`,gem:`${nb(v||0)} gemmes`,cb:'Coffre en bois',co:'Coffre d’or',c:v?`Pseudo ${COUL[v]?.[0]}`:'Couleur au hasard',ti:v?`Titre « ${titreN(v)} »`:'Titre au hasard',to:PREMIUM[v]?.n||'Tour premium',vip:`${v} jour${v>1?'s':''} de VIP`,cos:'Couleur ou titre',ca:CADRES[v],ef:EFFETS[v],cu:CURS[v]?.[0]})[k];
// ======== banque : avec le serveur des gemmes (window.TS_BANQUE), c'est lui qui tient les comptes. Le téléphone garde une copie. ========
// Dépenser et ouvrir un coffre attendent sa réponse (bqDir). Les gains sont montrés tout de suite puis envoyés (bqF) ; il peut les refuser.
// Sans serveur (artefact, hors application), tout se passe ici comme avant.
const bq={on:!!(window.TS_BANQUE&&window.TSCompte),p:Promise.resolve(),vol:0,t:0,ok:0,rep:0},BQL=['au','to','c','ti','ca','ef','cu','bf','bm'],BQN=['cb','co','pit','bd','sp','es','pd'];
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
let bqE=null;function bqVoile(v){if(v&&!bqE){bqE=document.createElement('div');bqE.id='bqv';bqE.setAttribute('role','status');bqE.innerHTML=`<span>${gPic()} Un instant…</span>`;document.body.append(bqE)}else if(!v&&bqE){bqE.remove();bqE=null}}
function avis(t){document.getElementById('bqm')?.remove();const e=document.createElement('div');e.id='bqm';e.setAttribute('role','alert');e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),4200)}
const BQ_NON={gem:'Il te manque des gemmes : ton compte vient d’être mis à jour.',deja:'Tu l’as déjà : ton compte vient d’être mis à jour.',vide:'Tu n’as plus de coffre : ton compte vient d’être mis à jour.'};
async function bqDir(o){if(bqE)return null;bqVoile(1);try{const r=await bqTour(async()=>{while(mo.bqf?.length)await bqEnv([]);return(await bqEnv([o]))[0]});if(r.e){snd('no');avis(BQ_NON[r.e]||'Ce n’est pas possible pour le moment.');if(mode==='boutique')boutq(bTab);return null}return r.g}
 catch{snd('no');avis('Pas de connexion. Il faut internet pour utiliser tes gemmes et tes coffres. Rien n’a été dépensé.');clearTimeout(bq.t);bq.t=setTimeout(bqSync,4000);return null}finally{bqVoile(0)}}
const bqFait=f=>{bq.rep=1;try{return f()}finally{bq.rep=0}}; // pendant f, donner() ne compte rien : le serveur l'a déjà fait
addEventListener('online',()=>bqSync());
window.tsBqEff=async()=>{if(!bq.on)return;const r=await fetch(TS_BANQUE,{method:'POST',body:JSON.stringify({j:await TSCompte.jeton(),effacer:true})});if(!r.ok&&r.status!==410)throw Error('banque')};
// Donne un gain et renvoie ce qui a été reçu ; un objet déjà possédé devient des gemmes
function donner([k,v]){
 if(bq.rep)return[k,v];
 const pris=(l,i)=>{l.push(i);return[k,i]},hasard=a=>a[Math.floor(Math.random()*a.length)],LC=[...COUL.keys()].filter(i=>i&&i!==COUL_VIP&&i!==COUL_PASS),LT=[...TITRES.keys()].filter(i=>i),LP=[...Array(PREM_G).keys()],dbl=['gem',k==='to'?200:60];let g=[k,v];
 if(k==='cos'){const a=LC.filter(i=>!mo.c.includes(i)).map(i=>['c',i]).concat(LT.filter(i=>!mo.ti.includes(i)).map(i=>['ti',i]));return donner(a.length?hasard(a):dbl)}
 if('c ti to'.split(' ').includes(k)&&v===undefined){const a=(k==='c'?LC:k==='ti'?LT:LP).filter(i=>!mo[k].includes(i));return donner(a.length?[k,hasard(a)]:dbl)}
 if('c ti to ca ef cu'.split(' ').includes(k))g=mo[k].includes(v)||k==='to'&&mayUse(15+v)?donner(dbl):pris(mo[k],v);
 else if(k==='en'){energie(0,v);if(bq.on&&mo.enV!==undefined)mo.enV+=v}else if(k==='gem')prog.gem+=v;else if(k==='vip')mo.vip=Math.max(Date.now(),mo.vip)+v*864e5;else mo[k]+=v;
 sauve();return g}
let bTab='vip',sTab='tours',pTab='rec',bRet=0,bAsk='',pers=0;
const BT=[['vip','VIP','vip'],['cof','Coffres','cb'],['gem','Gemmes','gem'],['sty','Style','c'],['gratuit','Gratuit','cadeau']];
const etat=()=>boutique()?'':NET.dev?'<p class="ct"><b class="gold2">Essai, visible par toi seul : tout est gratuit, aucun paiement.</b></p>':'<p class="ct"><b class="gold2">Les achats ne sont pas encore ouverts.</b></p>';
// Équivalent en euros d'un prix en gemmes, au tarif du plus petit pack (sans remise de quantité), d'après le prix de Google Play s'il est connu
function eur(n){const t=prixR('gem80')||GEMS[0][2],m=/\d+(?:[.,]\d+)?/.exec(t);if(!m)return'';const v=(Number(m[0].replace(',','.'))/GEMS[0][1]*n).toFixed(2).replace('.',/,/.test(m[0])?',':'.');return'≈\u00a0'+t.replace(m[0],v).replace(' ','\u00a0')}
const g100=n=>`<span class="pri">${bk('gem',20)}${nb(n)}<small class="eu">${eur(n)}</small></span>`;
const cgvB=()=>`<p class="ct">Moins de 18 ans ? Demande l’accord d’un parent avant d’acheter.</p><button class="lien" data-b="cgv">Conditions de vente et remboursement</button>`;
// Conditions de vente : texte à faire relire avant d'ouvrir les ventes
function cgv(){const de=mode;mode='help';const V=VENDEUR,L=(t,x)=>`<h3>${t}</h3><p>${x}</p>`;
 modal(`<h2>Conditions de vente</h2>${venteOk()?L('Vendeur',`${esc(V.nom)}<br>${esc(V.adresse)}<br>${esc(V.mail)}<br>SIRET ${esc(V.siret)}`):'<p><b class="gold2">Les ventes ne sont pas encore ouvertes.</b> Aucun achat n’est possible pour le moment.</p>'}
 ${L('Ce qui est vendu','Des gemmes, l’abonnement VIP, le pack de départ et l’option « Sans publicité ». Les coffres au hasard ne sont pas en vente. Le jeu est gratuit, tu peux jouer sans rien acheter.')}
 ${L('Prix et paiement','Les prix sont en euros, taxes comprises. Le paiement passe par Google Play, et le prix exact est affiché avant de confirmer. L’équivalent en euros à côté des gemmes est calculé au tarif du plus petit pack.')}
 ${L('Gemmes',`Elles s’utilisent seulement dans ce jeu. Elles ne s’échangent pas entre joueurs et ne se revendent pas.`)}
 ${L('Abonnement VIP',`${esc(prixR('vip_mois')||VIP_PRIX)} par mois. Il se renouvelle chaque mois tant que tu ne l’arrêtes pas. Tu peux l’arrêter quand tu veux : il reste actif jusqu’à la fin du mois payé.`)}
 ${L('Changer d’avis','Tu as 14 jours après l’achat pour demander un remboursement, sans donner de raison. Les gemmes déjà dépensées ne sont pas remboursées. Pour le VIP, seuls les jours déjà utilisés peuvent rester à payer.')}
 ${L('Un problème ?','Si un achat n’arrive pas ou ne marche pas, tu as droit à une réparation ou à un remboursement : c’est la garantie légale de conformité.')}
 ${L('Comment demander',`Par Google Play, ou en écrivant ${venteOk()?`à ${esc(V.mail)}`:'à l’adresse affichée sur la fiche du jeu'} avec ton code joueur. ${venteOk()?`Si la réponse ne te convient pas, tu peux saisir gratuitement le médiateur : ${esc(V.mediateur)}.`:''}`)}
 ${L('Mineurs','Avant 18 ans, il faut l’accord d’un parent. Un parent peut nous demander le remboursement d’un achat fait sans son accord.')}
 <button class="big" data-${de==='boutique'?'b="tvip"':'a="close"'}>${de==='boutique'?'Retour à la boutique':'Fermer'}</button>`)}
const btn=(a,t,s,c='',off)=>`<button class="bt ${c}" data-b="${a}"${off?' disabled':''}><b>${t}</b>${s?`<small>${s}</small>`:''}</button>`;
const achat=(a,n)=>btn(a,bAsk===a?'Confirmer':g100(n),bAsk===a?g100(n):'',bAsk===a?'ask':'');
// Grande fenêtre de la boutique et du pass : image, onglets, contenu qui défile
function ecran(img,titre,tete,onglets,corps,msg,cle){
 const o=$('mbox').querySelector('.co'),y=o&&o.dataset.k===cle?o.scrollTop:0;
 modal(`<div class="ech ${img}"><h2>${titre}</h2><button class="fx" ${bRet?'data-g="back" aria-label="Retour"':'data-a="close" aria-label="Fermer"'}>×</button></div>${tete}${onglets}<div class="co" data-k="${cle}"><p id="gmsg" class="ct" role="status">${msg||''}</p>${corps}</div>`,'plein');
 $('mbox').querySelector('.co').scrollTop=msg?0:y;skinAnim()}
const ong=(l,t,p)=>`<div class="ong n${l.length}">${l.map(([k,n,i])=>`<button data-b="t${k}" class="${k===t?'a':''}${p(k)?' pt':''}">${bk(i,30)}<b>${n}</b></button>`).join('')}</div>`;
const objet=(k,i,n,ic,u)=>{const ok=i<0||mo[k].includes(i);return`<button class="car ce${u===i?' sel':''}${ok?'':' lock'}" data-b="${ok?`u${k}${i}`:'pass'}">${ic}<b>${n}</b><small>${u===i?'choisi':ok?'à toi':'pass'}</small></button>`};
const premTours=(tS=0)=>`<div class="g3">${PREMIUM.map((s,i)=>{const u=mayUse(15+i),q=opts.skin===15+i;if(s.sz&&!u&&s.sz!==clSais())return'';const t1=s.sz&&!tS;if(t1)tS=1;return(i===PREM_G?'</div><h3>Tours du pass</h3><div class="g3">':t1?'</div><h3>Tours du 1er <small>une par saison classée</small></h3><div class="g3">':'')+`<button class="car ce tr${i===0||s.niv||s.sz?' roy':''}" data-s="${15+i}">${vt(15+i,78)}<b>${s.n}</b>${u?`<span class="bt ${q?'vert':''}">${q?'Équipée':'À toi'}</span>`:s.g?`<span class="bt">${g100(s.g)}</span>`:s.sz?`<small>1er de la saison ${s.sz}</small>`:`<small>niveau ${s.niv}</small>`}</button>`}).join('')}</div>`;
const stCarte=()=>`<div class="car"><small>Les autres te voient comme ça</small><div class="lr${lrC({...moi(),me:1})}">${badge(prog.rr)}<span>${nomJ({...moi(),n:prog.name})}</span><em>${prog.rr} RR</em></div></div>`,stCoul=()=>`<h3>Couleur <small>${PRIX_C} gemmes, ${eur(PRIX_C)}</small></h3><div class="g4">${COUL.map(([n,c],i)=>{const o=coulOk(i),q=moi().c===i,a='ac'+i;return`<button class="car ce${q?' sel':''}${bAsk===a?' ask':''}" data-b="${o?'uc'+i:i===COUL_VIP?'tvip':i===COUL_PASS?'pass':a}">${i===COUL_VIP?'<i class="vipt">VIP</i>':''}<i class="sw" style="background:${c||'#f8eedd'}"></i><b style="color:${c}">${n}</b><small>${q?$M('choisie'):o?'à toi':i===COUL_VIP?'avec le VIP':i===COUL_PASS?'pass':bAsk===a?'Confirmer ?':PRIX_C}</small></button>`}).join('')}</div>`,stTitre=()=>`<h3>Titre <small>${PRIX_T} gemmes, ${eur(PRIX_T)}</small></h3><div class="g2 tts">${[...new Set([...TITRES.keys(),...mo.ti])].map(i=>{const o=mo.ti.includes(i),q=mo.ut===i,a='at'+i;return`<button class="car${q?' sel':''}${bAsk===a?' ask':''}" data-b="${o?'ut'+i:a}"><b>${titreN(i)||'Aucun'}</b><small>${q?'choisi':o?'à toi':bAsk===a?'OK ?':PRIX_T}</small></button>`}).join('')}</div>`,stCadre=()=>`<h3>Cadre du pseudo</h3><div class="g3">${CADRES.map((n,i)=>objet('ca',i,n,bk(16+i,62),mo.uca)).join('')}${objet('ca',-1,'Aucun','<i class="bk" style="--s:62px;background:none"></i>',mo.uca)}</div>`,stCombat=()=>`<h3>Quand un monstre meurt</h3><div class="g3">${EFFETS.map((n,i)=>objet('ef',i,n,bk(21+i,58),mo.uef)).join('')}${objet('ef',-1,'Aucun','<i class="bk" style="--s:58px;background:none"></i>',mo.uef)}</div><h3>Couleur du curseur</h3><div class="g3">${CURS.map((n,i)=>objet('cu',i,n[2],bk(26+i,58),mo.ucu)).join('')}${objet('cu',-1,'Aucun','<i class="bk" style="--s:58px;background:none"></i>',mo.ucu)}</div><p class="ct">Le curseur suit ton doigt sur l’écran. Tout se gagne dans le pass, aucun dégât en plus.</p>`;
// ---- personnalisation : aperçu de ce qui est équipé, puis un onglet par sorte d'objet ----
const PT=[['tours','Tour','to'],['auras','Aura','Energy Pulse'],['coul','Couleur','c'],['titre','Titre','ti'],['cadre','Cadre',20],['combat','Combat',23]];
const tourDefi=()=>{const b=prog.best;return`<h3>Tours des défis <small>${prog.sk.length} / ${SKINS.length}</small></h3><p class="ct">Gratuites, à gagner en jouant. Record : ${clock(b[0])} en facile, ${clock(b[1])} en normal. ${prog.sk.reduce((a,i)=>a+SKINS[i].pt,0)} points.</p><div class="g3">${SKINS.map((s,i)=>{const o=mayUse(i),q=opts.skin===i;return`<button class="car ce${q?' sel':''}${o?'':' ferme'}" data-s="${i}">${vt(i,78)}<b>${s.n}</b>${o?`<span class="bt ${q?'vert':''}">${q?'Équipée':'À toi'}</span>`:`<small>${s.c}</small>`}</button>`}).join('')}</div>`};
function perso(msg){
 if(!PT.some(q=>q[0]===sTab))sTab=sTab==='pseudo'?'coul':'tours';bTab='sty';mode='boutique';
 const H={tours:()=>tourDefi()+`<h3>Tours premium</h3>`+premTours()+'<p class="ct">Touche une tour à toi pour l’équiper, une autre pour l’essayer. Apparence seulement.</p>',auras:()=>auTab()+saisCarte(),coul:stCoul,titre:stTitre,cadre:stCadre,combat:stCombat};
 const ap=(t,k,l,q)=>`<span>${q>=0?bk(k+q,30):''}<small>${t}<br><b>${q>=0?l[q]:$M('aucun')}</b></small></span>`;
 ecran('pe','Personnalisation',`<div class="per"><canvas class="gt" width="220" height="230" data-au="${auOk(mo.uau)?mo.uau:-1}"></canvas><div><div class="lr${lrC({...moi(),me:1})}"><span>${nomJ({...moi(),n:prog.name})}</span></div><div class="pap">${ap('Effet',21,EFFETS,mo.uef)}${ap('Curseur',26,CURS.map(c=>c[2]),mo.ucu)}</div><small class="pge">${bk('gem',22)}${nb(prog.gem)} gemmes</small><button class="lien" data-b="Cnch">Changer de pseudo</button></div></div>`,
  `<div class="ong n6">${PT.map(([k,n,i])=>`<button data-b="s${k}" class="${k===sTab?'a':''}">${i==='to'?pic('Tower Armor'):k==='auras'?pic(i):bk(i,30)}<b>${n}</b></button>`).join('')}</div>`,H[sTab](),msg,'pe'+sTab);
 document.querySelectorAll('#mbox .co canvas[data-i]').forEach(c=>{const i=+c.dataset.i;if(i<15)drawTower(c.getContext('2d'),i,c.width/2,c.height-6,c.height*.86)})
}
function boutq(t,msg){
 if(t!=='sty')pers=0;if(pers){perso(msg);return}
 if(!['tours','pseudo','auras','combat'].includes(sTab))sTab=sTab==='tours'?sTab:'pseudo';
 if(t!==bTab)bAsk='';bTab=t;mode='boutique';const ok=boutique()||NET.dev,d=jour(),v=vip(),e=energie();
 const AV=[['meta','Mode META',`partie sans fin, ${MN} atouts à débloquer`],['gu','Guildes','équipe, discussion et boss de la semaine'],['vite','Vitesses ×3 et ×4','solo, META, classée, entre amis'],['en','Énergie 2 fois plus rapide',''],['g3',`${VIP_GEM} gemmes chaque jour`,''],['ticket','1 mission de plus par jour','100 XP pour le pass, au lieu de 50'],['gem','2 builds de plus','10 cartes mises en lumière dans la boutique'],['nopub','Aucune publicité','récompenses et seconde chance sans pub'],['','Pseudo doré et insigne','']];
 const H={
  vip:()=>`${etat()}${offres()}<div class="car roy"><div class="hd">${bk('vip',84)}<div><h3>VIP</h3><small>${v?`actif jusqu’au ${new Date(v).toLocaleDateString(LG.loc)}`:`${esc(prixR('vip_mois')||VIP_PRIX)} par mois. Se renouvelle chaque mois, tu l’arrêtes quand tu veux.`}</small></div></div>${AV.map(([i,a,b])=>`<div class="av">${i==='meta'?pic('Orb of Power'):i==='gu'?pic('Command Aura'):i?gIc([i],34):'<i class="vipt">VIP</i>'}<span><b>${a}</b>${b?`<small>${b}</small>`:''}</span></div>`).join('')}${btn('vip',v?'Tu es VIP':'S’abonner et payer',v?'':`${esc(prixR('vip_mois')||VIP_PRIX)} par mois`,'',!ok||v)}${boutique()||NET.dev?`<p class="ct"><a class="lien" href="${ABO_LIEN}">Gérer ou arrêter l’abonnement</a></p>`:''}</div><div class="car li">${bk('nopub',46)}<span><b>Sans publicité</b><small>plus de pub en fin de partie</small></span>${sansPub()?'<em class="recu">Actif</em>':btn('sp',esc(prixR('sans_pub')||NOAD_PRIX),'une seule fois','',!ok)}</div>${cgvB()}`,
  cof:()=>`<div class="g2"><div class="car ce">${bk('cb',104)}<h3>Coffre en bois</h3><small>${v?'3 par jour dans Gratuit':'3 par jour avec une pub'}</small>${btn('ocb','Ouvrir',`tu en as ${mo.cb}`,'',!mo.cb)}</div><div class="car ce roy">${bk('co',104)}<h3>Coffre d’or</h3><small>tour garantie dans ${PITIE-mo.pit}</small>${mo.co?btn('oco','Ouvrir',`tu en as ${mo.co}`):btn('','Aucun','à gagner en jouant','',1)}</div></div><div class="car li">${bk('cadeau',40)}<span><b>Les coffres ne se vendent pas</b><small>Ils se gagnent : pass gratuit, missions et boutique de guilde. Dans Style, tu choisis ce que tu achètes.</small></span>${btn('tsty','Style')}</div>${['co','cb'].map(k=>`<div class="car"><h3>Chances du ${LG.bas(COFFRES[k].n)}</h3><div class="ch">${COFFRES[k].l.map(g=>`<div>${gIc(g[1]==='to'?['to',2]:g.slice(1),28)}<span>${gTx(g[1]==='to'?['to']:g.slice(1))}</span><b>${g[0]} %</b></div>`).join('')}</div></div>`).join('')}<p class="ct">Une tour premium est garantie au plus tard au ${PITIE}e coffre d’or. Un objet déjà possédé devient des gemmes. Les tours du pass ne sortent jamais d’un coffre.</p>`,
  gem:()=>etat()+`<div class="gpk">${GEMS.map(([id,n,p],i)=>`<button class="car ce${i===5?' roy':''}" data-g="${id}"${ok?'':' disabled'}>${bk(PACK[i],i?74:54)}<h3>${nb(n)}</h3><span class="bt">${esc(prixR(id)||p)}</span></button>`).join('')}</div><p class="ct">1 gemme recharge 1 énergie. Elles paient aussi le pass et le style, jamais une tour plus forte.</p>${cgvB()}`,
  sty:()=>saisCarte()+`<div class="ss">${[['tours','Tours'],['pseudo','Pseudo'],['auras','Auras'],['combat','Combat']].map(([k,n])=>`<button data-b="s${k}" class="${k===sTab?'a':''}">${n}</button>`).join('')}</div>`+({
   tours:()=>premTours()+`<button class="bt alt" data-b="defi"><b>Tours des défis</b><small>à gagner en jouant, gratuites</small></button><p class="ct">Touche une tour pour l’essayer. Apparence seulement.</p>`,
   pseudo:()=>stCarte()+stCoul()+stTitre()+stCadre(),
   auras:auTab,
   combat:stCombat})[sTab](),
  gratuit:()=>`${Object.keys(PUBS).map(pubCarte).join('')}${v?`<div class="car rc roy">${bk('vip',66)}<div><h3>+${VIP_GEM} gemmes</h3><small>Cadeau VIP du jour</small></div>${btn('gvip',d.vip?'Demain':'Prendre','','',d.vip)}</div><p class="ct">Tu es VIP : tu reçois tout sans regarder de pub.</p>`:`<p class="ct">Nouvelles récompenses dans ${demain()}. Tu choisis de regarder ou non.</p><div class="car rc roy">${bk('vip',60)}<div><h3>Avec le VIP</h3><small>les mêmes récompenses, sans pub</small></div>${btn('tvip','Voir')}</div>`}${NET.dev?`${suiviVue()}<h3>Essais du créateur</h3><div class="two"><button data-b="tpub">Pubs d’essai en partie : ${mo.tp?$M('non'):$M('oui')}</button><button data-b="xp">+800 XP de pass</button><button data-b="g500">+500 gemmes</button><button data-b="raz">Tout remettre à zéro</button></div>`:''}`};
 ecran('sh','Boutique',`<div class="sol">${bk('gem',30)}<b>${nb(prog.gem)}</b><button data-b="tgem" aria-label="Obtenir des gemmes">+</button><span></span>${enPic()}<b>${e.n}/${EN_MAX}</b><button data-g="energie" aria-label="Recharger l’énergie">+</button></div>`,ong(BT,t,k=>k==='gratuit'&&v&&(!d.vip||Object.keys(PUBS).some(q=>d[q]<PUBS[q][0]))||k==='cof'&&(mo.cb||mo.co)),H[t](),msg,t+(t==='sty'?sTab:''))
}
function payer(n,a,o,f){ // dépense de gemmes, toujours en deux touches
 if(prog.gem<n){snd('no');bAsk='';boutq('gem',`Il te manque ${nb(n-prog.gem)} gemme${n-prog.gem>1?'s':''}.`);return}
 if(bAsk!==a){bAsk=a;mode==='pass'?passe():boutq(bTab);return}bAsk='';if(bq.on){bqDir(o).then(g=>{if(g){snd('buy');bqFait(f)}});return}prog.gem-=n;sauve();snd('buy');f()}
// ---- saison classée : récompenses, puis écran de fin ----
const clGain=(l,s)=>`<div class="clg">${l.filter(g=>g[0]!=='to').map(([k,v])=>`<span>${gIc([k,v],28)}${k==='vip'?'VIP offert 1 mois':k==='ti'?`« ${titreN(v<10?400+s*10+v:v)} »`:k==='cb'?`${v} coffre${v>1?'s':''} en bois`:gTx([k,v])}</span>`).join('')}</div>`;
const clReste=()=>{const h=Math.max(1,Math.ceil((clFin(clSais())-Date.now())/36e5));return h>47?`${Math.floor(h/24)} jours`:enDuree(h*3600)};
const clCarte=()=>{const s=prog.sr.s,t=clTour(s);return`<button class="car li roy clc" data-b="rsa">${t<0?bk('vip',60):vt(15+t,62)}<span><b>Saison ${s}</b><small>se termine dans ${clReste()}</small><small class="gold2">Voir les récompenses</small></span></button>`};
function clEcran(){const s=prog.sr.s,t=clTour(s),r=clRang(prog.rr),g=prog.sr.g;
 ecran('gu','Récompenses',`<p class="ct cls"><b class="gold2">Saison ${s}, se termine dans ${clReste()}</b></p>`,'',`<div class="car roy cl1">${t<0?'':`<button data-b="rst" aria-label="Voir la tour">${vt(15+t,112)}</button>`}<div><b class="gold2">1er du classement<small>et lui seul</small></b>${clGain(clUn(s),s)}${t<0?'':`<b>${PREMIUM[t].n}<small>Tour exclusive : elle ne reviendra jamais</small></b>`}</div></div><p class="ct">Tu reçois la récompense de ton rang <b>et toutes celles d’en dessous</b>.</p>${[6,5,4,3,2,1,0].map(i=>`<div class="car clr${i===r?' sel':''}">${badge(i*330)}<div><b style="color:${TIERS[i][1]}">${TIERS[i][0]}${i===r?'<small class="gold2">ton rang</small>':''}</b>${clGain(CL_GAIN[i],s)}</div></div>`).join('')}<p class="ct">${g>=CL_MIN?`Tu as joué ${g} parties classées : tu recevras tes récompenses.`:`Joue ${CL_MIN} parties classées dans la saison pour les recevoir. Tu en as joué ${g}.`} À la saison suivante, chacun repart avec la moitié de ses RR, et le 1er avec la moyenne des places 1 à 5.</p><button class="big alt" data-a="rank">Retour au classement</button>`)}
// Place finale, calculée avec les fiches de tous les joueurs ; undefined tant que le classement n'est pas arrivé
const clFi=()=>NET.fiches.filter(r=>r.id!==NET.uid).concat({id:NET.uid,...rowOf()}),clPlace=s=>!NET.fiches?NET.off||!bq.on&&NET.late?0:undefined:clFinal(clFi(),s).findIndex(r=>r.id===NET.uid)+1;
let clN=0;
function clOuvre(){if(!demo||mode||$('menu').hidden||META.on||!prog.sr.du.length)return;const s=prog.sr.du[0],pl=clPlace(s);if(pl===undefined){if(clN++<20)setTimeout(clOuvre,1500);return}
 const[rr]=prog.sr.h[s]||[0],r=clRang(rr),t=clTour(s),l=clTout(r,s,pl),q=prog.sr;if(pl===1&&s===q.s-1&&q.aj!==s){q.aj=s;prog.rr=Math.max(0,prog.rr+clDepart(clFi(),s)[1]-clRep(rr,1));sauve();rankLine();NET.save(rowOf())}mode='cls';snd('win');
 modal(`<h2>Saison ${s} terminée</h2><div class="clf">${pl?`<b class="clp">${pl===1?'1er':nth(pl)}</b>`:''}<div class="clb">${badge(rr)}<b>${rname(rr)}</b></div>${pl===1&&t>=0?`${vt(15+t,170)}<b class="clt">${PREMIUM[t].n}</b>`:''}${clGain(l,s)}<p class="ct">Saison ${prog.sr.s} : tu repars avec <b>${prog.rr} RR</b>${pl===1?', la moyenne des 5 premiers':''}.</p></div><button class="big" data-b="rsp">Tout récupérer</button>`)}
function clActs(a){if(a==='rsa'){clEcran();return}if(a==='rst'){preview(15+clTour(prog.sr.s));return}
 if(a==='rsp'){const q=prog.sr,s=q.du[0];if(!s)return;const fin=l=>{q.du.shift();sauve();snd('win');if(l.some(g=>g[0]==='vip'||g[0]==='ti'))envoi();closeM();avis('Récompenses de la saison reçues !');menu()};
  if(bq.on)bqDir({o:'saison',s}).then(l=>l&&fin(l));else{const l=clTout(clRang(q.h[s]?.[0]||0),s,clPlace(s));l.forEach(donner);fin(l)}}}
function achTour(i){const s=PREMIUM[i];if(s.sz){clEcran();return}if(!s.g){pTab='rec';passe();return}if(prog.gem<s.g){snd('no');bRet=0;boutq('gem',`Il te manque ${nb(s.g-prog.gem)} gemmes pour cette tour.`);return}
 const a='to'+i,b=document.querySelector('#mbox [data-a=equip]');if(bAsk!==a){bAsk=a;b.textContent='Confirmer l’achat';return}bAsk='';const f=()=>{opts.skin=15+i;store.set('opts',opts);snd('buy');preview(15+i);pub()};if(bq.on){bqDir({o:'achat',a:'to',n:i}).then(g=>g&&f());return}prog.gem-=s.g;donner(['to',i]);f()}
function ouvrir(k){if(!mo[k])return;if(bq.on){bqDir({o:'coffre',k}).then(r=>r&&coffreVu(k,r.b,r.g));return}mo[k]--;let g=tirage(COFFRES[k].l).slice(1);if(k==='co'&&++mo.pit>=PITIE)g=['to'];if(g[0]==='to'&&k==='co')mo.pit=0;coffreVu(k,g[0],donner(g))}
function coffreVu(k,b,q){mode='coffre';snd('win');
 modal(`<h2>${COFFRES[k].n}</h2><div class="ouv">${bk(k,150)}<div>${gIc(q,110)}</div></div><p class="ct gain"><b>${gTx(q)}</b></p>${b!==q[0]&&b!=='cos'?'<p class="ct">Tu avais déjà tout : l’objet est changé en gemmes.</p>':''}${mo[k]?`<button class="big" data-b="o${k}">En ouvrir un autre<small>il t’en reste ${mo[k]}</small></button>`:''}<button class="big alt" data-b="tcof">Retour</button>`);skinAnim()}
function boutActs(a){
 if(a==='majok'){window.TSRelance?TSRelance():location.href='/relancer';return}if(a==='cgv'){cgv();return}if(a==='rgpd'){TSAds.privacy();return}if(a==='tsty')pers=0;
 if(a[0]==='t'&&BT.some(q=>q[0]===a.slice(1))){bAsk='';boutq(a.slice(1),'');return}
 if(a==='trec'||a==='tmis'){bAsk='';pTab=a.slice(1);passe('');return}
 if(a==='spseudo'||PT.some(q=>'s'+q[0]===a)){bAsk='';sTab=a.slice(1);boutq('sty','');return}
 const d=jour(),dev=NET.dev&&!boutique(),n=+a.slice(2);
 if(a==='defi'){skins('tours');return}if(a==='pass'){bRet=0;pTab='rec';passe('');return}
 if(a==='vip'){if(vip())return;if(boutique())TSStore.buy('vip_mois');else if(dev){donner(['vip',VIP_J]);envoi();boutq('vip','<b class="pos">VIP actif (essai)</b>')}return}
 if(a==='sp'){if(boutique())TSStore.buy('sans_pub');else if(dev){mo.sp=1;sauve();boutq('vip','<b class="pos">Publicités retirées (essai)</b>')}return}
 if(a==='ocb'||a==='oco'){ouvrir(a.slice(1));return}
 if(a==='Kp'){bRet=0;closeM();menu();pTab='rec';passe('');return}
 if(a==='rsa'||a==='rsc'||a==='rsp'||a==='rst'){clActs(a);return}
 if(a==='ess'){essai();return}if(a==='pdp'){packD();return}if(a==='sai'){saisAch();return}
 if(a==='gvip'){if(vip()&&!d.vip){d.vip=1;donner(['gem',VIP_GEM]);bqF({o:'jour',k:d.k,q:'vip',n:1});snd('buy');boutq('gratuit',`<b class="pos">+${VIP_GEM} gemmes</b>`)}return}
 if(a[0]==='p'&&PUBS[a.slice(1)]){annonce(a.slice(1));return}
 if(NET.dev){
  if(a==='tpub'){mo.tp=mo.tp?0:1;sauve();boutq('gratuit');return}if(a==='xp'){passe0().xp+=800;sauve();boutq('gratuit','+800 XP');return}if(a==='g500'){gemAdd(500);boutq('gratuit','+500 gemmes');return}
  if(a==='raz'){const t=mo.tp;for(const k in mo)delete mo[k];Object.assign(mo,MO0(),{tp:t});guEnvoi();Object.assign(bd,{l:[{n:'Mon build',k:[]}],a:0});prog.gem=0;if(opts.skin>14){opts.skin=0;store.set('opts',opts)}sauve();envoi();boutq('gratuit','Essais effacés');return}}
 if(a==='ppr'){if(!passe0().pr)payer(PRIX_PASS,a,{o:'achat',a:'pass',n:passe0().s},()=>{passe0().pr=1;sauve();passe('<b class="pos">Pass premium débloqué</b>')});return}
 if(a==='pall'||a.startsWith('pg')){const q=a.slice(2).split('_').map(Number),l=passDu().filter(x=>a==='pall'||x[0]===q[0]&&x[1]===q[1]).map(([n,p])=>passPrend(n,p));if(l.length){snd('win');envoi();passe(`<b class="pos">Reçu :</b> ${resume(l)}`)}return}
 if(a[0]==='m'&&/^m[012]$/.test(a)){const i=+a[1],[t,c]=missions(d.k)[i];if(d.r[i]||d.m[t]<c||i===2&&!vip())return;d.r[i]=1;passe0().xp+=MIS_XP[i];sauve();snd('win');passe(`<b class="pos">+${MIS_XP[i]} XP</b>`);return}
 const u=/^u(ca|ef|cu)(-?\d)$/.exec(a);if(u){const i=+u[2];if(i<0||mo[u[1]].includes(i)){mo['u'+u[1]]=i;sauve();if(u[1]==='ca')envoi();boutq('sty')}return}
 const k=a.slice(0,2);
 if(k==='uc'&&coulOk(n)||k==='ut'&&mo.ti.includes(n)){mo[k]=n;sauve();envoi();boutq('sty');return}
 if(k==='ac'&&COUL[n]&&n!==COUL_VIP&&n!==COUL_PASS&&!mo.c.includes(n))payer(PRIX_C,a,{o:'achat',a:'c',n},()=>{donner(['c',n]);mo.uc=n;sauve();envoi();boutq('sty')});
 if(k==='at'&&TITRES[n]&&!mo.ti.includes(n))payer(PRIX_T,a,{o:'achat',a:'ti',n},()=>{donner(['ti',n]);mo.ut=n;sauve();envoi();boutq('sty')})
}
// « 3 × 10 énergies » devient « 30 énergies » dans la liste des gains
const resume=l=>{const s={en:0,gem:0,cb:0,co:0,vip:0},r=[];for(const g of l)g[0]in s?s[g[0]]+=g[1]:r.push(gTx(g));return[...Object.entries(s).filter(q=>q[1]).map(([k,v])=>k==='cb'?`${v} coffre${v>1?'s':''} en bois`:k==='co'?`${v} coffre${v>1?'s':''} d’or`:gTx([k,v])),...r].join(', ')};
// ---- publicités ----
// L'application Android devra fournir window.TSAds :
//   rewarded(id)    pub récompensée, puis window.tsAd(id,r) : r = 1 vue en entier, 0 fermée avant la fin, 2 aucune pub disponible
//   interstitial()  pub de fin de partie, que le joueur peut fermer
//   ready()         vrai seulement quand le choix du joueur sur les pubs est enregistré (fenêtre de consentement de Google, à montrer avant la première pub)
//   privacy()       rouvre cette fenêtre pour changer d'avis
// Obligatoire : pubs non personnalisées pour tout le monde, car le jeu s'adresse aussi aux mineurs, et contenu adapté aux 13 ans.
// Sans TSAds, rien n'est proposé ; le créateur (NET.dev) voit de fausses pubs de 5 s.
const pubOk=()=>window.TSAds?!!TSAds.ready?.():NET.dev&&!mo.tp;
const pubCarte=k=>{const[m,,t,x]=PUBS[k],n=Math.min(m,jour()[k]),v=vip(),ok=v||pubOk()||NET.dev;return`<div class="car rc">${k==='en'?gIc(['en'],60):bk(k==='gem'?'g3':k,60)}<div><h3>${t}</h3><small>${v?`${m} fois par jour`:x}</small><div class="pi">${Array.from({length:m},(_,i)=>`<i class="${i<n?'f':''}">${i<n?'✓':i+1}</i>`).join('')}<small>${n<m?`encore ${m-n}`:''}</small></div></div>${btn('p'+k,n>=m?'Demain':v?'Prendre':ok?`${bk('tv',24)} Regarder`:'Bientôt','','',n>=m||!ok)}</div>`};
let pubK='',pubF=null;
// Montre une pub puis appelle f(r). Le VIP passe tout de suite.
function regarder(k,f){if(pubK)return;if(vip())return f(1);pubK=k;pubF=f;if(window.TSAds&&pubOk())TSAds.rewarded(k);else if(pubOk()||NET.dev&&PUBS[k])fausse(r=>tsAd(k,r?1:0));else tsAd(k,2)}
window.tsAd=(k,r)=>{if(pubK!==k)return;const f=pubF;pubK='';pubF=null;f?.(Number(r)||0)};
function annonce(k){if(!PUBS[k]||jour()[k]>=PUBS[k][0]||!(vip()||pubOk()||NET.dev))return;
 regarder(k,r=>{const d=jour(),t=mode,[m,g,n]=PUBS[k];if(r!==1||d[k]>=m){if(r===2&&t==='boutique')boutq(bTab,'Aucune publicité disponible pour le moment.');return}d[k]++;donner(g);bqF({o:'jour',k:d.k,q:k,n:d[k]});snd('buy');const x=`<b class="pos">${k==='cb'?'+1 coffre en bois</b>, à ouvrir dans Coffres':n+'</b>'}`;if(t==='energie'){enInfo();$('gmsg').innerHTML=x;$('gmsg').className='ct'}else if(t==='boutique')boutq(bTab,x)})}
function fausse(fin,imp){let s=5;const e=document.createElement('div');e.id='adv';document.body.append(e);const f=ok=>{clearInterval(iv);e.remove();fin(ok)},h=()=>{e.innerHTML=`${bk('tv',110)}<p>Publicité d’essai<small>visible par toi seul</small></p><b>${s||''}</b><button${s?' class="alt"':''}>${s&&!imp?'Fermer sans récompense':'Fermer'}</button>`;e.lastChild.onclick=()=>f(!s)};h();const iv=setInterval(()=>{if(s>0){s--;h()}},1000)}
// Parties qui comptent pour le pass, les missions et les pubs
const compte=s=>!(['tuto','try','sim','gb'].includes(s.kind)||NET.sim||s.co&&co?.train||!(s.time>0));
// Une pub après chaque partie, sauf VIP, « Sans publicité », ou si la pub de la seconde chance a été regardée
function pubFin(){if(S.pubV||!compte(S)||sansPub()||!pubOk())return;S.pubV=1;if(window.TSAds)TSAds.interstitial?.();else fausse(()=>{},1)}
// ---- énergie d'une nouvelle partie : toutes les 3 parties, une partie gratuite contre une pub ----
let apres=null;
const offreOk=()=>mo.np>=PUB_TOUS&&(!!vip()||pubOk()),peut=()=>mo.gr||offreOk()||energie().ok,depense=()=>{if(mo.gr){mo.gr=0;sauve()}else{energie(1);perte()}};
// montre l'énergie prise au lancement
function perte(){const e=document.createElement('div');e.className='perte';e.setAttribute('role','status');e.innerHTML=`${enPic()}<b>−${EN_C}</b><small>reste ${energie().n}</small>`;document.body.append(e);setTimeout(()=>e.remove(),2600)}
function offre(f){
 if(mo.gr)return f();
 const suite=()=>energie().ok?f():enInfo();if(!offreOk())return suite();
 if(vip()){mo.np=0;mo.gr=1;sauve();f();if(!demo)banner('Partie offerte','Ton VIP paie l’énergie de cette partie',3);return}
 mode='offre';apres={f,suite};modal(`<h2>Partie gratuite</h2><div class="ouv sm">${bk('ticket',130)}</div><p class="ct">Regarde une pub et cette partie ne coûte aucune énergie.</p><p id="gmsg" class="ct" role="status"></p><button class="big" data-b="ofp">Regarder et jouer<small>0 énergie</small></button><button class="big alt" data-b="ofn"${energie().ok?'':' disabled'}>Jouer normalement<small>${EN_C} énergies, tu en as ${energie().n}</small></button><button class="lien" data-a="close">Annuler</button>`)}
function offreActs(a){const q=apres;if(!q)return;
 if(a==='ofn'){apres=null;mo.np=0;sauve();closeM();q.suite()}
 else regarder('partie',r=>{if(mode!=='offre')return;if(r===0){$('gmsg').textContent='La pub a été fermée trop tôt.';return}if(r===2){$('gmsg').textContent='Aucune publicité disponible pour le moment.';return}apres=null;mo.np=0;mo.gr=1;sauve();closeM();q.f()})}
// ---- seconde chance : une fois par partie, jamais en classée ni dans le tutoriel ----
let chT=0;
const chOk=()=>S.over===1&&S.clear>0&&!S.co&&!['rank','tuto','gb'].includes(S.kind);
function chance(){
 mode='chance';chT=10;const v=vip(),g=v||S.kind==='try'||!pubOk(),C=S.co;snd('end');
 modal(`<div class="car roy pop"><div class="tt"><i class="rond" id="chR"><b id="chN">10</b></i><h2>Seconde chance</h2></div><div class="g2"><div>${pic('_purge')}<b>Ennemis balayés</b></div><div>${bk('coeur',58)}<b>${C?'Vos 2 vies pleines':'Vie pleine'}</b></div></div><p id="gmsg" class="ct" role="status"></p><button class="big" data-b="chp">${g?'Revenir':`Regarder et revenir`}<small>${v?'VIP : sans pub':g?'gratuit':'1 pub'}</small></button><button class="big alt" data-b="chn">Terminer la partie<small>vague ${vg(S)}, ${fmt(S.kills)} monstres tués</small></button><small>${C?'1 seule fois par partie, une pub suffit pour vous deux':'1 seule fois par partie'}</small></div>`,'bas');if(C)paused=0}
const chFin=()=>{chT=0;S.clear=0;closeM();finish()},chVu=()=>{S.pubV=1};
function chanceActs(a){
 const C=S.co;if(a==='chn'){if(pubK)return;if(C){co.L.cmd('n');$('gmsg').textContent=`En attente de ${co.name}…`}else chFin();return}
 const free=vip()||S.kind==='try'||!pubOk(),ok=()=>{if(C){co.L.cmd('v');return}if(mode!=='chance')return;closeM();if(revit(S)){snd('clear');banner('Seconde chance !','Ennemis balayés, tour réparée');tick();save()}};
 if(free)return ok();if(C)co.L.cmd('w');
 regarder('chance',r=>{if(r){if(r===1)chVu();ok()}else if(C)co.L.cmd('n');else if(mode==='chance'){chT=10;$('gmsg').textContent='La pub a été fermée trop tôt.'}})}
function chTick(dt){if(mode!=='chance')return;const C=S.co;if(C)chT=C.choix/(C.v||1);else if(!pubK)chT-=dt;const n=Math.max(0,Math.ceil(chT)),e=$('chN');if(e&&e.textContent!==String(n)){e.textContent=n;$('chR').style.setProperty('--p',Math.min(1,n/10))}if(!C&&chT<=0)chFin()}
// ======== débuts simplifiés : le menu s'ouvre petit à petit, selon les parties finies ========
function nJ(){return prog.nj??(prog.solo.g+prog.g+prog.duo.g+(META.data()?.g||0))}
const ETAPES=[[1,['bPass','bShop','bSkins','bRap'],'Partie rapide, pass, boutique et style'],[2,['bPlay','bRank'],'Partie classée'],[3,['bMeta','bBuild'],'Mode META et builds'],[4,['bMulti','bCoop'],'Parties entre amis et coop'],[5,['bGuild'],'Guildes']];
const toutVu=()=>!!store.get('tout',0);
function etapes(){prog.nj??=nJ();const n=nJ(),t=toutVu(),x=ETAPES.find(e=>e[0]>n);for(const[k,l]of ETAPES)for(const i of l)$(i).classList.toggle('pas',!t&&k>n);
 for(const e of document.querySelectorAll('.home .t3,.home .am,.nav5')){const l=[...e.children],v=l.filter(b=>!b.classList.contains('pas')).length;e.classList.toggle('pas',!v);e.style.gridTemplateColumns=v<l.length&&v?`repeat(${v},${e.classList.contains('nav5')?'auto':'1fr'})`:''}
 const s=$('suite');s.hidden=t||!x;if(!s.hidden){const r=x[0]-n;s.innerHTML=`<span>Encore ${r} partie${r>1?'s':''} : <b>${x[2]}</b></span><button>Tout afficher</button>`;s.lastChild.onclick=()=>{store.set('tout',1);etapes()}}}
const ouvert=()=>{const e=ETAPES.find(e=>e[0]===nJ());return e&&!toutVu()?`<p class="nou">Nouveau dans le menu : <b>${e[2]}</b></p>`:''};
// ======== fin de partie : ce qui manquait, et pourquoi la tour est tombée ========
function bilan(){
 if(S.co||['race','sim'].includes(S.kind)||S.over===2)return'';const r=[],m=S.kind==='meta',d=m?META.data():S.rap?prog.rap:S.kind==='rank'?null:prog.solo,w=vg(S);
 if(d&&d.t>S.time+1&&!S.nwr){const k=Math.ceil(d.t-S.time);r.push(k<=90?`Il te manquait <b class="gold2">${k} s</b> pour battre ton record.`:d.bw>w?`Ton record est à <b class="gold2">${d.bw-w} vague${d.bw-w>1?'s':''}</b> de plus.`:'')}
 const q=Object.entries(S.qui||{}).sort((a,b)=>b[1]-a[1])[0];if(q){const A=armor(S),n=q[0]==='b'?'Bidibula':q[0]==='m'?'Le mini boss':WAVES[q[0]]?.[0],nbA=S.w.reduce((a,x)=>a+(x.n||1),0);
  const c=S.gold>4000?`Il te restait ${fmt(S.gold)} or : dépense tout avant la fin de chaque vague.`:nbA<4?`Tu avais seulement ${nbA} arme${nbA>1?'s':''} : achètes-en plus dès le début.`:A<15?'Ajoute de l’armure : chaque coup fera moins mal.':maxHp(S)<4000?'Ajoute de la vie max pour encaisser plus longtemps.':regen(S)<50?'Ajoute de la régénération de vie.':'Varie tes types de dégâts pour tuer plus vite.';
  if(n)r.push(`<b>Ce qui t’a fait tomber :</b> ${q[0]==='b'||q[0]==='m'?n:`les ${LG.bas(n)}`}. ${c}`)}
 const l=r.filter(Boolean);return l.length?`<div class="car bil">${l.map(x=>`<p>${x}</p>`).join('')}</div>`:''}
const premium=q=>{if(q.pr)return'';const n=passNiv(q);return n>=3?btn('Kp',`${bk('ticket',24)} ${n} récompenses premium déjà gagnées`,`à toi avec le pass premium, ${PRIX_PASS} gemmes, ${eur(PRIX_PASS)}`,'alt'):''};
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
 const l=[];for(const[k,n]of[['gem',prog.gem-A.gem],['en',energie().n-A.en],['cb',mo.cb-A.cb],['co',mo.co-A.co]])if(n>0)l.push([gIc([k,n],44),k==='cb'?`${n} coffre${n>1?'s':''} en bois`:k==='co'?`${n} coffre${n>1?'s':''} d’or`:gTx([k,n])]);
 if(mo.vip>A.vip)l.push([bk('vip',44),`${Math.max(1,Math.round((mo.vip-Math.max(A.vip,Date.now()-1e3))/864e5))} jour(s) de VIP`]);
 const e=(gu().ge||0)-ge;if(e>0)l.push([shG,`${e} éclats de guilde`]);if(xp)l.push([bk('ticket',44),`${xp} XP de pass`]);for(const o of obj)l.push([bk('cadeau',44),o]);
 mode='tout';snd('win');modal(`<h2>${l.length?'Tout est à toi !':'Rien à récupérer'}</h2><div class="g3 tou">${l.map(([i,t])=>`<div class="car ce">${i}<b>${t}</b></div>`).join('')}</div>${mo.cb||mo.co?'<button class="big" data-b="tcof">Ouvrir mes coffres</button>':''}<button class="big${mo.cb||mo.co?' alt':''}" data-a="close">Continuer</button>`);enLine()}
// ======== offres : essai du VIP et pack de départ, proposés une seule fois ========
const essOk=()=>!mo.es&&!vip(),pkOk=()=>!mo.pd&&nJ()>=3;
const essTx=`VIP gratuit pendant ${ESSAI_J} jours`,packTx=()=>`${PACK_D.gem} gemmes, ${mo.au.includes(PACK_D.au)?`${AURAS[PACK_D.au][1]} gemmes de plus`:`l’aura « ${AURAS[PACK_D.au][0]} »`} et ${PACK_D.vip} jours de VIP`;
const offres=()=>`${essOk()&&nJ()>=3?`<div class="car rc roy">${bk('vip',60)}<div><h3>${essTx}</h3><small>Une seule fois. Aucun paiement, rien ne se renouvelle.</small></div>${btn('ess','Essayer')}</div>`:''}${pkOk()?`<div class="car rc roy">${bk('tresor',60)}<div><h3>Pack de départ</h3><small>${packTx()}. Une seule fois.</small></div>${btn('pdp',esc(prixR(PACK_D.id)||PACK_D.p),'','',!(boutique()||NET.dev))}</div>`:''}`;
function essai(){if(!essOk())return;mo.es=1;donner(['vip',ESSAI_J]);bqF({o:'essai'});envoi();snd('win');boutq('vip',`<b class="pos">VIP actif pendant ${ESSAI_J} jours. Il s’arrête tout seul.</b>`)}
function packOk(){const d=mo.au.includes(PACK_D.au);mo.pd=1;gemAdd(PACK_D.gem+(d?AURAS[PACK_D.au][1]:0));if(!d){mo.au.push(PACK_D.au);mo.uau=PACK_D.au}donner(['vip',PACK_D.vip]);envoi()}
function packD(){if(!pkOk())return;if(boutique())TSStore.buy(PACK_D.id);else if(NET.dev){packOk();gOffre();snd('win');boutq('vip','<b class="pos">Pack de départ reçu (essai)</b>')}}
// Une seule fenêtre à la fois, au retour au menu, jamais deux fois la même
// Application : une nouvelle version est prête. Proposée au menu seulement ; sinon elle se lance à la prochaine ouverture.
let majN='';window.tsMaj=n=>{majN=String(n);majVue()};
function majVue(){if(!majN||!demo||mode||$('menu').hidden||META.on)return;const n=majN;majN='';mode='help';modal(`<h2>Nouvelle version</h2><p class="ct">La version <b class="gold2">${esc(n)}</b> est prête. Ta progression est gardée.</p><button class="big" data-b="majok">Relancer maintenant</button><button class="big alt" data-a="close">Plus tard</button><p class="ct"><small>Plus tard : elle se lancera à la prochaine ouverture du jeu.</small></p>`)}
function invite(){if(debut())return;if(prog.sr.du.length){setTimeout(clOuvre,500);return}if(majN){setTimeout(majVue,300);return}if(cpt.choix){setTimeout(svChoix,300);return}if(window.TSCompte&&!cpt.mail&&NET.room&&nJ()>=3&&!mo.cpv){setTimeout(()=>{if(!demo||mode||$('menu').hidden||META.on)return;mo.cpv=1;sauve();cptEc('creer','Ne perds pas ta progression si tu changes de téléphone.',1)},700);return}const n=nJ(),e=n>=3&&essOk()&&!mo.esv,p=!e&&n>=5&&pkOk()&&!mo.pdv&&(boutique()||NET.dev);if(!e&&!p||toutVu()&&!n)return;
 setTimeout(()=>{if(!demo||mode||$('menu').hidden||META.on)return;mo[e?'esv':'pdv']=1;sauve();mode='offreV';modal(`<h2>${e?essTx:'Pack de départ'}</h2><div class="ouv sm">${bk(e?'vip':'tresor',120)}</div><p class="ct">${e?`Mode META, guildes, vitesses ×3 et ×4, énergie 2 fois plus rapide, aucune pub.`:`${packTx()}.`}</p><p class="ct"><small>${e?'Aucun paiement, rien ne se renouvelle.':'Une seule fois. Tu le retrouves quand tu veux dans la Boutique.'}</small></p><button class="big" data-b="${e?'ess':'pdp'}">${e?'Essayer gratuitement':esc(prixR(PACK_D.id)||PACK_D.p)}</button><button class="big alt" data-a="close">Plus tard</button>`)},700)}
// ======== objets du mois ========
const mois=()=>new Date().getMonth();
const saisCarte=()=>{const m=mois(),s=SAIS[m],i=AU_S+m,a=mo.au.includes(i),t=mo.ti.includes(300+m),j=saison().j;return`<div class="car li roy sai"><canvas class="gt" width="156" height="170" style="width:70px;height:76px" data-au="${i}"></canvas><span><b>Objets du mois</b><small>Aura « ${s[0]} » et titre « ${s[3]} ». Encore ${j} jour${j>1?'s':''}, de retour l’an prochain.</small></span>${a&&t?'<em class="recu">À toi</em>':btn('sai',bAsk==='sai'?'Confirmer':g100(PRIX_S),'',bAsk==='sai'?'ask':'')}</div>`};
function saisAch(){const m=mois(),i=AU_S+m;if(mo.au.includes(i))return;payer(PRIX_S,'sai',{o:'achat',a:'sai',n:m},()=>{if(!mo.au.includes(i))mo.au.push(i);if(!mo.ti.includes(300+m))mo.ti.push(300+m);mo.uau=i;mo.ut=300+m;sauve();envoi();boutq('sty','<b class="pos">Aura et titre du mois équipés</b>')})}
// ======== suivi des joueurs : des compteurs, sans pseudo, lus par le créateur seul ========
function suivi(fin){const s=prog.sv||(prog.sv={j:0,k:0,c:{}}),k=jour().k;if(s.k!==k){s.k=k;s.j++}if(fin){const t=S.co?'duo':S.rap?'rap':S.kind||'solo';s.c[t]=(s.c[t]||0)+1;s.l=Math.floor(S.wave);s.w=Math.max(s.w||0,s.l)}sauve();if(!NET.sim)NET.saveSt({n:nJ(),j:s.j,tu:prog.tu?1:0,w:s.w||0,l:s.l||0,...s.c})}
function suiviVue(){const l=NET.suivi;if(!l?.length)return'<h3>Suivi des joueurs</h3><p class="ct">Rien pour le moment.</p>';const N=l.length,p=f=>{const n=l.filter(f).length;return`<b>${n}</b> <small>${Math.round(n/N*100)} %</small>`},L=(t,f)=>`<div><span>${t}</span><span>${p(f)}</span></div>`,w=l.map(x=>x.w).filter(Boolean).sort((a,b)=>a-b),T=k=>l.reduce((a,x)=>a+x[k],0);
 return`<h3>Suivi des joueurs <small>visible par toi seul</small></h3><div class="st suv"><div><span>Joueurs</span><b>${N}</b></div>${L('Tutoriel fini',x=>x.tu)}${[1,2,3,5,10].map(n=>L(`Au moins ${n} partie${n>1?'s':''}`,x=>x.n>=n)).join('')}${L('Revenus un autre jour',x=>x.j>1)}<div><span>Meilleure vague, joueur du milieu</span><b>${w[w.length>>1]||'–'}</b></div><div><span>Parties jouées</span><small>${[['solo','solo'],['rap','rapides'],['rank','classées'],['meta','META'],['duo','coop'],['race','entre amis']].map(([k,t])=>`${T(k)} ${t}`).join(', ')}</small></div></div>`}
// ======== reliques (partie solo, hors classée) ========
function relique(){
 mode='relique';snd('win');const l=relOffre(S),v=vip();save();
 modal(`<div class="car roy pop rel"><h2>Relique</h2><small>${MINI_N[S.relw]||'Mini boss'} vaincu ! Choisis-en une, elle reste toute la partie.</small>${l.map(i=>{const r=RELS[i];return`<button class="car rl" data-b="Rp${i}">${pic(r[1])}<span><b>${r[0]}</b><small>${r[2]}</small></span></button>`}).join('')}<p id="gmsg" class="ct" role="status"></p>${S.relr||!(v||pubOk())?'':btn('Rr',`${v?'':bk('tv',24)} Changer les 3 reliques`,v?'1 fois, offert par le VIP':'1 fois, contre une pub','alt')}</div>`,'bas')}
function relActs(a){
 if(mode!=='relique')return;
 if(a==='Rr'){if(S.relr)return;regarder('relique',r=>{if(mode!=='relique')return;if(r!==1){$('gmsg').textContent=r?'Aucune publicité disponible.':'La pub a été fermée trop tôt.';return}S.relr=1;const vu=S.relo;S.relo=null;const g=S.rel;S.rel=[...(g||[]),...vu];relOffre(S);if(S.relo.length<3)S.relo=vu;S.rel=g;relique()});return}
 const i=+a.slice(2);if(!relPrend(S,i))return;S.relr=0;snd('buy');closeM();banner(RELS[i][0],RELS[i][2],4);renderShop();tick();save()}
// ======== publicités pendant la partie : toujours en solo ou en META, où le combat peut s'arrêter ========
const pubPartie=()=>!demo&&!S.over&&!S.co&&(S.cas||S.kind==='meta');
const CAD=[['or','Coup de pouce en or',()=>`+${fmt(cadOr())} or`,'Magic Treasure'],['roll','Relances',()=>'+3 relances gratuites','Black Market'],['soin','Réparation',()=>'Vie et bouclier pleins','Healing Hand'],['fur','Furie',()=>'+50 % de dégâts pendant 30 s','Critical Strike']];
const cadOr=()=>Math.round((500+orV(S))/100)*100,cadK=()=>CAD[S.wave%CAD.length];
const cadOk=()=>pubPartie()&&S.time>=0&&S.wave>1&&S.cadW!==S.wave&&!S.boss&&(!!vip()||pubOk());
function cadeau(){if(!cadOk()||mode)return;mode='cadeau';const c=cadK(),v=vip();modal(`<div class="car roy pop"><h2>${c[1]}</h2>${pic(c[3])}<p class="ct gain"><b>${c[2]()}</b></p><p id="gmsg" class="ct" role="status"></p><button class="big" data-b="Ag">${v?'Prendre':'Regarder et recevoir'}<small>${v?'offert par le VIP':'1 pub, un cadeau différent à chaque vague'}</small></button><button class="big alt" data-a="close">Plus tard</button></div>`,'bas')}
function donneCad(k){S.cadW=S.wave;if(k==='or')S.gold+=cadOr();if(k==='roll'){S.rrFree+=3;S.rrG=(S.rrG||0)+3}if(k==='soin'){S.hp=maxHp(S);S.mana=maxMana(S);S.broken=0}if(k==='fur')S.fur=S.clock+30}
function adActs(a){
 if(a==='Ag'){const c=cadK();regarder('jeu',r=>{if(mode!=='cadeau')return;if(r!==1){$('gmsg').textContent=r?'Aucune publicité disponible.':'La pub a été fermée trop tôt.';return}const t=c[2]();donneCad(c[0]);snd('buy');closeM();banner(c[1],t,3);tick()});return}
 if(a==='Av'){save();closeM();menu();boutq('vip');return}
 if(a==='Ax'||a==='Ae'){const b=document.querySelector(`[data-b="${a}"]`);if(!b||b.disabled)return;regarder('fin',r=>{if(mode!=='end'||r!==1||b.disabled)return;b.disabled=true;snd('win');if(a==='Ax'){passe0().xp+=S.xpf||0;sauve();b.innerHTML=`<b>+${S.xpf} XP en plus</b>`}else{META.add(S.ecf||0);b.innerHTML=`<b>+${S.ecf} éclats en plus</b>`}})}}
const doubler=(a,t)=>vip()||pubOk()?btn(a,`${vip()?'':bk('tv',24)} ${t}`,vip()?'offert par le VIP':'1 pub','alt dbl'):'';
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
const auCarte=i=>{const A=AURAS[i],ok=auOk(i),u=mo.uau===i&&ok,a='Uau'+i;return`<button class="car ce${u?' sel':''}${bAsk===a?' ask':''}" data-b="${ok?'Uu'+i:i===AU_VIP?'tvip':i===AU_G?'Ug':i>AU_G?'Uh':a}"><canvas class="gt" width="156" height="170" style="width:78px;height:85px" data-au="${i}"></canvas><b>${A[0]}</b>${u?'<span class="bt vert">Équipée</span>':ok?'<span class="bt">À toi</span>':i===AU_VIP?'<small>avec le VIP</small>':i===AU_G?'<small>guilde Platine</small>':i>AU_G?'<small>boutique de guilde</small>':`<span class="bt">${bAsk===a?'Confirmer':g100(A[1])}</span>`}</button>`};
const auTab=()=>`<p class="ct">L’aura brille autour de ta tour, quelle que soit ta tour. Apparence seulement.</p><div class="g3">${AURAS.map((_,i)=>i<AU_S||mo.au.includes(i)?auCarte(i):'').join('')}</div>${mo.uau>=0?'<button class="bt alt" data-b="Uu-1"><b>Retirer l’aura</b></button>':''}`;
function auActs(a){const n=+a.slice(a[1]==='u'?2:3);if(a==='Ug'){gV.lig='ran';guilde('lig','');return}if(a==='Uh'){gV.ups='bo';guilde('ups','');return}if(a[1]==='u'){if(auOk(n)){mo.uau=n;sauve();boutq('sty')}return}if(AURAS[n]?.[1]&&!mo.au.includes(n))payer(AURAS[n][1],a,{o:'achat',a:'au',n},()=>{if(!mo.au.includes(n))mo.au.push(n);mo.uau=n;sauve();boutq('sty')})}
// ======== builds : 10 cartes mises en lumière dans la boutique ========
const BD_MAX=10,BD_PRIX=150,BD_ACH=3,bd=prog.bd=Object.assign({l:[{n:'Mon build',k:[]}],a:0},prog.bd);
const bdPl=()=>1+(vip()?2:0)+mo.bd,bdCle=c=>c.u?'u:'+c.u:'w:'+WEAPONS[c.w].n,bdActif=()=>bd.a>=0&&bd.a<bdPl()?bd.l[bd.a]:null,bdOk=c=>!!bdActif()?.k.includes(bdCle(c));
const bdC=k=>k[0]==='u'?UP[k.slice(2)]&&{u:k.slice(2)}:WI(k.slice(2))>=0?{w:WI(k.slice(2))}:null;
let bdE=-1,bdT='P';
function builds(msg){
 bdE=-1;mode='builds';const n=bdPl();while(bd.l.length<n&&bd.l.length<6)bd.l.push({n:'Build '+(bd.l.length+1),k:[]});
 modal(`<h2>Builds</h2><p>Choisis jusqu’à ${BD_MAX} armes et améliorations. Pendant la partie, elles brillent dans la boutique.</p><p id="gmsg" class="ct" role="status">${msg||''}</p>${bd.l.map((b,i)=>{const ok=i<n;return`<div class="car bdl${bd.a===i&&ok?' roy':''}"><div><b>${esc(b.n)}</b><small>${ok?`${b.k.length} / ${BD_MAX} cartes`:'place fermée : VIP arrêté, build gardé'}</small></div><div class="bdi">${b.k.map(k=>{const c=bdC(k);return c?info(c).i:''}).join('')||'<small>vide</small>'}</div>${ok?`<div class="two"><button data-b="Ba${i}" class="${bd.a===i?'on':''}">${bd.a===i?'Actif':'Activer'}</button><button data-b="Be${i}">Modifier</button></div>`:''}</div>`}).join('')}
 <div class="car"><h3>Plus de places</h3>${vip()?'':`<div class="car li">${bk('vip',40)}<span><b>+2 places</b><small>avec le VIP</small></span>${btn('tvip','Voir')}</div>`}${mo.bd<BD_ACH?`<div class="car li">${bk('gem',40)}<span><b>+1 place pour toujours</b><small>${BD_ACH-mo.bd} à acheter</small></span>${achat('Bp',BD_PRIX)}</div>`:'<p class="ct">Toutes les places sont achetées.</p>'}</div><button class="big alt" data-a="close">Fermer</button>`);prog.bd=bd;sauve()}
function buildEd(i){
 const b=bd.l[i];if(!b||i>=bdPl())return builds();const y=mode==='buildEd'?$('mbox').scrollTop:0;bdE=i;mode='buildEd';const t=bdT,f=c=>{const k=bdCle(c),q=info(c),on=b.k.includes(k);return`<button class="wk bdk${on?' on':''}" data-b="Bk${k}" aria-pressed="${on}">${q.i}<b class="${RC[q.r]}">${q.n}<i>${on?'✓':'+'}</i></b><small>${q.d}</small></button>`};
 const ar=WEAPONS.map((w,i)=>[w,i]).filter(([w])=>t==='Q'?w.co:w.t===t&&!w.co).sort((a,b)=>a[0].r-b[0].r).map(([,i])=>({w:i})),up=Object.keys(UP).filter(u=>upCat(u)===t).sort((a,b)=>UP[a][1]-UP[b][1]).map(u=>({u}));
 modal(`<h2>Modifier le build</h2><div class="code"><input id="bdn" maxlength="14" value="${esc(b.n)}" aria-label="Nom du build"><button data-b="Bn">OK</button></div><div class="bdi gr">${Array.from({length:BD_MAX},(_,j)=>{const c=b.k[j]&&bdC(b.k[j]);return c?`<button data-b="Bk${esc(b.k[j])}" aria-label="Retirer ${esc(info(c).n)}">${info(c).i}</button>`:'<i></i>'}).join('')}</div><p class="ct"><b class="gold2">${b.k.length} / ${BD_MAX}</b> <span id="gmsg">${b.k.length?'touche une icône pour la retirer':'touche une carte pour l’ajouter'}</span></p><div class="tabs">${WK.filter(([k])=>k!=='W'&&k!=='R').map(([k,n])=>`<button data-b="Bt${k}" class="${k===t?'on':''}">${n}</button>`).join('')}</div>${[...ar,...up].map(f).join('')}<button class="big colle" data-b="Bf">Terminé</button>`);$('mbox').scrollTop=y;const o=document.querySelector('.tabs .on[data-b^=Bt]');if(o)o.parentNode.scrollLeft=o.offsetLeft-90}
function buildActs(a){
 const k=a[1],x=a.slice(2),b=bd.l[bdE];
 if(k==='a'){bd.a=bd.a===+x?-1:+x;builds()}else if(k==='e')buildEd(+x);else if(k==='f'||k==='n'){if(b)b.n=$('bdn').value.trim().slice(0,14)||'Build '+(bdE+1);k==='f'?builds():buildEd(bdE)}
 else if(k==='t'){bdT=x;mode='';buildEd(bdE)}
 else if(k==='k'&&b&&bdC(x)){const i=b.k.indexOf(x);if(i>=0)b.k.splice(i,1);else if(b.k.length>=BD_MAX){snd('no');$('gmsg').textContent='Build complet : retire une carte d’abord';return}else b.k.push(x);b.n=$('bdn').value.trim().slice(0,14)||b.n;if(bd.a<0)bd.a=bdE;buildEd(bdE)}
 else if(k==='p'&&mo.bd<BD_ACH){if(prog.gem<BD_PRIX){snd('no');bRet=0;boutq('gem',`Il te manque ${nb(BD_PRIX-prog.gem)} gemmes.`);return}if(bAsk!=='Bp'){bAsk='Bp';builds();return}bAsk='';const f=()=>{snd('buy');builds('<b class="pos">+1 place</b>')};if(bq.on){bqDir({o:'achat',a:'bd'}).then(g=>g?f():builds());return}prog.gem-=BD_PRIX;mo.bd++;f()}
 sauve()}
// ======== guildes ========
const gu=()=>mo.gu;
const gMoi=()=>NET.uid||'moi',gH0=()=>({v:0,k:0,g:0,a:0,d:0,p:0,pt:0}),gHh=()=>gu().h||(gu().h=gH0());
const guF=()=>gu().g?(NET.guilds||[]).find(x=>x.id===gu().g)||(gu().g===gMoi()?{...gReg0(),id:gu().g,n:gu().nom,e:gu().emb,bl:gu().bl,...gu().reg}:null):null;
const guM=()=>{const q=gu(),f=guF(),me=q.g?[{...moi(),me:true,id:gMoi(),g:q.g,n:prog.name,rr:prog.rr,pt:q.pt,d:q.d,w:q.w,bd:q.bd,h:gHh(),w2:q.w2||0,h2:q.h2||0,ev:q.ev||[],ms:q.ms||[],ac:q.ac||[],jr:q.jr||0}]:[];return me.concat((NET.gmem||[]).filter(p=>!p.me&&p.g===q.g&&!f?.ex.includes(p.id))).sort((a,b)=>b.pt-a.pt)};
const guPts=()=>guM().reduce((a,p)=>a+p.pt,0),guR=()=>gu().g?gRang(guPts()):0,guB=()=>gu().g?gBonus(guR()):{places:0,ecl:0,xp:0,att:0,gem:0,aura:false};
const guDon=()=>{const d={};for(const u of G_UP)d[u[0]]=guM().reduce((a,p)=>a+(Number(p.d[u[0]])||0),0);return d};
const gChef=()=>gu().g===gMoi(),gOff=()=>gChef()||!!guF()?.of.includes(gMoi()),gRole=(p,f=guF())=>p.id===gu().g?'Chef':f?.of.includes(p.id)?'Officier':'Membre';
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
function gSuivi(){const q=gu();if(q.g){const f=(NET.guilds||[]).find(g=>g.id===q.g);if(f?.ex.includes(gMoi())){gSortir();q.av='Le chef t’a retiré de la guilde.';sauve()}return}
 if(!q.dm||!NET.guilds)return;const f=NET.guilds.find(g=>g.id===q.dm);if(!f){q.dm='';guEnvoi();return}if(f.ok.includes(gMoi())||(NET.gmem||[]).some(p=>p.g===f.id&&f.of.includes(p.id)&&p.ac.includes(gMoi()))){gEntrer(f.id);snd('win');if(demo)banner('Guilde','Ta demande est acceptée !',3)}}
const gDem=()=>{const f=guF();return f&&gOff()?(NET.gmem||[]).filter(p=>!p.g&&p.dm===f.id&&!f.ok.includes(p.id)&&!(gu().ac||[]).includes(p.id)):[]};
// Ligue : toutes les guildes comparées sur les points gagnés dans la semaine
const wk=(p,s)=>p.w===s?p.h.pt:p.w2===s?p.h2:0;
const gLigue=s=>{const l=(NET.guilds||[]).map(x=>{const m=x.id===gu().g?guM():(NET.gmem||[]).filter(p=>p.g===x.id&&!x.ex.includes(p.id));return{...x,m:m.length,pt:m.reduce((a,p)=>a+p.pt,0),s:m.reduce((a,p)=>a+wk(p,s),0)}});if(gu().g&&!l.some(x=>x.id===gu().g))l.push({...guF(),id:gu().g,n:guF()?.n||gu().nom,m:guM().length,pt:guPts(),s:guM().reduce((a,p)=>a+wk(p,s),0)});return l.filter(x=>x.m).sort((a,b)=>b.s-a.s||b.pt-a.pt)};
const gLigGain=()=>{const q=guJour(),s=semaine()-1;if(!q.g||q.lp>=semaine()||q.w2!==s||!(q.h2>0))return null;const l=gLigue(s).filter(x=>x.s>0),i=l.findIndex(x=>x.id===q.g);return i<0?null:{i:i+1,n:l.length,g:i===0&&l.length>1?G_LIG[0]:i<3&&l.length>3?G_LIG[1]:G_LIG[2]}};
const gNom=r=>TIERS[r][0],gLot=l=>l.map(([k,v])=>k==='ge'?`${v} éclats de guilde`:k==='gem'?`${v} gemmes`:k==='en'?`${v} énergies`:k==='cb'?`${v} coffre${v>1?'s':''} en bois`:`${v} coffre${v>1?'s':''} d’or`).join(', ');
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
 return fl.slice(0,40).map(([h,p,x,m])=>{const c=p.id+'|'+h,o=m&&!p.me&&gMs===c,s=(mo.sg||[]).some(e=>e.id===p.id&&e.t===h);return`<p class="${m?'ms':'ev'}${p.me?' me':''}">${m&&!p.me?`<button class="pts" data-b="G!${esc(c)}" aria-label="Options du message">⋯</button>`:''}<b>${nomC(p)}</b> ${m?esc(x):x}<small>${gIlya(h)}</small></p>${o?`<div class="two msa"><button data-b="GX${esc(c)}"${s?' disabled':''}>${s?'Signalé, merci':'Signaler'}</button><button data-b="GH${esc(p.id)}">Masquer ce joueur</button></div>`:''}`}).join('')||'<p class="ct">Rien pour le moment. Dis bonjour !</p>'}
// Vu par le créateur du jeu seulement : messages signalés
const gSig=()=>{if(!NET.dev||!NET.sig?.length)return'';const g={};for(const e of NET.sig){const c=e.id+'|'+e.t;(g[c]||(g[c]={...e,c:new Set})).c.add(e.de)}const l=Object.values(g).sort((a,b)=>b.t-a.t).slice(0,20);return`<h3>Messages signalés <small>visible par toi seul</small></h3>${l.map(e=>{const b=(NET.bloq||[]).includes(e.id);return`<div class="car li"><span><b>${esc(e.n)}</b><small>« ${esc(e.x)} »</small><small>${e.c.size} signalement${e.c.size>1?'s':''}</small></span>${btn('GV'+esc(e.id),b?'Débloquer':'Bloquer','discussion',b?'alt':'')}</div>`}).join('')}`};
function gEnvoyer(x){const q=gu();x=gFiltre(x);if(!x||gMuet())return 0;if(q.ms?.[0]&&Date.now()-q.ms[0][0]<3000){snd('no');const e=$('gmsg');if(e)e.textContent='Attends quelques secondes.';return 0}q.ms=[[Date.now(),x],...(q.ms||[])].slice(0,8);guEnvoi();return 1}
const guPts2=()=>{const q=guJour(),m=gMis(),n=m.filter(x=>x.ok).length,b=gbPv(),moiOk=gHh().pt>0;return{acc:q.pr!==q.k||gDem().length>0||gNeuf()>(q.lu||0),boss:b.r>0&&q.na<guB().att+(q.ba||0)||b.r<=0&&q.bd>0&&!q.cl||q.bd>0&&gVu()>(q.bp||0),mis:moiOk&&(m.some(x=>x.ok&&!x.pr)||n>=3&&q.cg<1||n>=6&&q.cg<2),lig:!!gLigGain()}};
const guDot=()=>vip()&&gu().g?Object.values(guPts2()).some(Boolean):0;
let gT='acc',gA='',bE=null,gS='',gR=0,gV={ups:'am',lig:'sem'};
const gListe=l=>l.map(x=>{const q=gu(),b=gBonus(gRang(x.pt)),pl=x.m>=b.places,bas=prog.rr<x.rr,dm=q.dm===x.id,vi=x.mo===1||x.ex.includes(gMoi()),no=pl||bas||x.mo===2&&!dm;return`<div class="car li">${bla(x)}<span><b>${esc(x.n)}</b><small>${gNom(gRang(x.pt))}, ${x.m} / ${b.places} membres${x.rr?`, rang minimum ${rname(x.rr)}`:''}</small>${x.x?`<small class="dv">« ${esc(x.x)} »</small>`:''}</span>${btn((dm?'Gz':'Gj')+esc(x.id),dm?'Annuler':pl?'Complet':x.mo===2?'Fermée':bas?'Rang trop bas':vi?'Demander':'Rejoindre',dm?'demande envoyée':'',dm?'alt':'',no&&!dm)}</div>`}).join('');
// ---- blason : créer sa guilde, ou changer le blason. bE = { x: blason en cours, av: blason actuel, n: nom, t: onglet, c: famille d'emblèmes }
const bQ=()=>bE.x.split('.').map(Number),bMq=(q=bQ())=>[...(q[0]>=B_FL&&!mo.bf.includes(q[0])?[['bf',q[0],PRIX_BF,'Forme premium']]:[]),...(q[2]>=B_ML&&!mo.bm.includes(q[2])?[['bm',q[2],PRIX_BM,'Emblème premium']]:[])];
function blEdit(msg){
 const q=bQ(),neuf=!bE.av,M=bMq(q),base=neuf?PRIX_G:PRIX_BL,tot=base+M.reduce((a,x)=>a+x[2],0),pareil=bE.x===bE.av,V=(i,p,a)=>{const l=q.slice();l[i]=p;return bla(l.join('.'),a)};
 const T=(i,n,on,pr,prix,vis,nom)=>`<button class="car ce bt1${on?' sel':''}${pr?' roy':''}" data-b="G%v${i}_${n}" aria-label="${nom} ${n+1}" aria-pressed="${on}">${vis}${pr?(prix?`<small class="pri">${bk('gem',18)}${prix}</small>`:'<small>à toi</small>'):''}</button>`;
 const P=(i,t)=>`<h3>${t}</h3><div class="bpal">${B_COL.map((c,n)=>`<button data-b="G%v${i}_${n}" style="--c:${c}" class="${q[i]===n?'on':''}" aria-label="${t} ${n+1}"></button>`).join('')}</div>`;
 const H={
  f:()=>{const g=(a,b,pr)=>Array.from({length:b-a},(_,k)=>k+a).map(n=>T(0,n,q[0]===n,pr,pr&&!mo.bf.includes(n)&&PRIX_BF,V(0,n,62),'Forme')).join('');return`<div class="g4">${g(0,B_FL)}</div><h3>Formes premium <small>achetées une fois, gardées pour toujours</small></h3><div class="g4">${g(B_FL,B_NF,1)}</div>`},
  b:()=>`<div class="g4">${B_FOND.map((_,n)=>T(1,n,q[1]===n,0,0,V(1,n,62),'Fond')).join('')}</div>`,
  m:()=>{const[a,b]=[[0,16],[16,32],[32,48]][bE.c],pr=bE.c===2;return`<div class="ss s3">${['Créatures','Siège et trésors','Premium'].map((n,i)=>`<button data-b="G%c${i}" class="${bE.c===i?'a':''}">${n}</button>`).join('')}</div>${pr?'<p class="ct"><small>Achetés une fois, gardés pour toujours.</small></p>':''}<div class="g4">${Array.from({length:b-a},(_,k)=>k+a).map(n=>T(2,n,q[2]===n,pr,pr&&!mo.bm.includes(n)&&PRIX_BM,blm(n,58,B_COL[q[5]]),'Emblème')).join('')}</div>`},
  c:()=>P(3,'Fond')+P(4,'Dessin du fond')+(q[2]<B_ML?P(5,'Emblème'):'')+(q[0]<B_FL?`<h3>Bordure</h3><div class="g5">${B_MET.map((m,n)=>`<button class="car ce bt1${q[6]===n?' sel':''}" data-b="G%v6_${n}">${V(6,n,46)}<small>${m[0]}</small></button>`).join('')}</div>`:'')+(q[0]>=B_FL||q[2]>=B_ML?'<p class="ct"><small>Les pièces premium gardent leurs propres couleurs.</small></p>':'')};
 const v=$('gnom')?.value;if(v!==undefined&&neuf)bE.n=v;
 ecran('gu',neuf?'Créer une guilde':'Changer le blason',`<div class="bvue">${neuf?bla(bE.x,104):`${bla(bE.av,76)}<i>➜</i>${bla(bE.x,104)}`}<div>${neuf?'<input id="gnom" maxlength="18" placeholder="Nom de la guilde" aria-label="Nom de la guilde">':''}<button class="bt alt" data-b="G%h"><b>Blason au hasard</b></button></div></div>`,
  `<div class="ong n4 on3">${[['f','Forme'],['b','Fond'],['m','Emblème'],['c','Couleurs']].map(([k,n])=>`<button data-b="G%t${k}" class="${bE.t===k?'a':''}"><b>${n}</b></button>`).join('')}</div>`,H[bE.t](),msg,'bl'+bE.t+bE.c);
 if(neuf)$('gnom').value=bE.n;
 $('mbox').insertAdjacentHTML('beforeend',`<p class="bdt">${[[neuf?'Guilde et blason':'Nouveau blason',base],...M.map(x=>[x[3],x[2]])].map(([t,p])=>`${t} : <b>${nb(p)}</b>`).join('<br>')}<br><span class="gold2">Tu as ${nb(prog.gem)} gemmes</span></p><div class="pbas">${btn('G%x','Retour','','alt')}${btn('G%o',gA==='%'?'Confirmer':neuf?'Créer':'Changer',g100(tot),gA==='%'?'ask':'',pareil)}</div>`)}
async function blActs(a){
 const k=a[0],x=a.slice(1);if(k==='n'){gA='';const f=guF(),g=gu().g&&gChef()&&f;bE=g?{x:blDe(f),av:blDe(f),t:'f',c:0,n:''}:{x:blHas(mo),t:'f',c:0,n:''};guilde();return}
 if(!bE)return;if(k!=='o')gA='';if(k==='x'){bE=null;guilde();return}
 if(k==='t')bE.t=x;else if(k==='c')bE.c=+x;else if(k==='h')bE.x=blHas(mo);else if(k==='v'){const[i,n]=x.split('_').map(Number),q=bQ();q[i]=n;bE.x=blOk(q.join('.'))||bE.x}
 else if(k==='o'){
  const neuf=!bE.av,base=neuf?PRIX_G:PRIX_BL,M=bMq(),tot=base+M.reduce((s,q)=>s+q[2],0);if(neuf)bE.n=$('gnom').value;const nom=gFiltre(bE.n.slice(0,18));
  if(neuf&&nom.length<3){snd('no');guilde(gT,'Le nom doit faire au moins 3 lettres.');return}if(prog.gem<tot){snd('no');guilde(gT,`Il te manque ${nb(tot-prog.gem)} gemmes.`);return}
  if(gA!=='%'){gA='%';guilde();return}gA='';const bl=bE.x; // payé seulement après la deuxième touche
  for(const[t,n,p]of M){if(bq.on){if(!await bqDir({o:'achat',a:t,n})){if(mode==='guilde')guilde();return}}else{prog.gem-=p;sauve()}if(!mo[t].includes(n))mo[t].push(n)}
  if(bq.on){if(!await bqDir({o:'achat',a:neuf?'guilde':'blason'})){if(mode==='guilde')guilde();return}}else{prog.gem-=base;sauve()}
  bE=null;snd('win');if(neuf){gEntrer(gMoi(),nom,bl);gRegle({...gReg0(),n:nom,bl});guilde('acc','<b class="pos">Guilde créée !</b>')}else{gR=0;gRegle({bl});guilde('acc','<b class="pos">Blason changé !</b>')}return}
 guilde()}
function guilde(t=gT,msg){
 if(!vip()){metaVip(1);return}
 gSuivi();gT=t;mode='guilde';bRet=0;const q=guJour(),f=guF(),tous=guM(),r=guR(),B=guB();if(q.av){msg=`<b class="gold2">${q.av}</b>`;q.av='';sauve()}
 if(!q.g||!f&&NET.guilds){const l=(NET.guilds||[]).map(x=>{const m=(NET.gmem||[]).filter(p=>p.g===x.id&&!x.ex.includes(p.id));return{...x,m:m.length,pt:m.reduce((a,p)=>a+p.pt,0)}}).filter(x=>x.m).sort((a,b)=>b.pt-a.pt);
  if(bE){blEdit(msg);return}
  ecran('gu','Guildes','','',`${q.g?'<p class="ct"><b class="gold2">Ta guilde a été dissoute par son chef.</b></p>':''}<button class="big" data-b="G%n">Créer une guilde<small>${g100(PRIX_G)}</small></button><p class="ct"><small>Rejoindre une guilde ne coûte rien.</small></p><h3>Rejoindre une guilde</h3>${gListe(l)||`<p class="ct">${NET.off?'Hors ligne : tu peux créer ta guilde, mais personne ne peut la rejoindre.':NET.guilds?'Aucune guilde pour le moment. Crée la première !':'Chargement…'}</p>`}`,msg,'gu0');return}
 if(bE&&gChef()){blEdit(msg);return}bE=null;
 const pt=guPts(),nx=G_SEUIL[r+1],pv=gbPv(),d=guDon(),on=NET.lobby().filter(p=>!p.me&&p.gi===q.g),s=semaine(),bs=gBoss(s),P=guPts2(),enL=p=>p.me||on.some(o=>o.n===p.n),sous=(k,l)=>`<div class="ss s2">${l.map(([v,n])=>`<button data-b="G=${k}${v}" class="${gV[k]===v?'a':''}">${n}</button>`).join('')}</div>`,fin=`<p class="ct">Fin de la semaine dans ${gJours()}.</p>`;
 const H={
  acc:()=>{
   if(gR&&gChef())return`<div class="car"><h3>Réglages</h3><div class="li">${bla(f,64)}<span><b>Blason</b><small>forme, fond, emblème et couleurs</small></span>${btn('G%n','Changer',g100(PRIX_BL))}</div><small>Nom</small><div class="code"><input id="gnom" maxlength="18" value="${esc(f.n)}" aria-label="Nom"></div><small>Message du chef</small><div class="code"><input id="gdev" class="lib" maxlength="80" value="${esc(f.x)}" placeholder="Visible par tous" aria-label="Message du chef"></div><small>Qui peut entrer ?</small><div class="ss">${['Ouverte','Sur demande','Fermée'].map((n,i)=>`<button data-b="Go${i}" class="${f.mo===i?'a':''}">${n}</button>`).join('')}</div><small>Rang minimum</small><div class="ss">${G_MIN.map(([v,n])=>`<button data-b="Gm${v}" class="${f.rr===v?'a':''}">${n}</button>`).join('')}</div><button class="big" data-b="Gw">Enregistrer</button></div>`;
   const inv=on.filter(p=>p.gc),dem=gDem(),g=q.pr===q.k;
   return`${f.x||gChef()?`<div class="car dvc"><small>Message du chef</small><p>${f.x?esc(f.x):'Écris un message pour ta guilde.'}</p>${gChef()?btn('Gp','Réglages','','alt'):''}</div>`:''}${dem.map(p=>`<div class="car li roy"><span><b>${nomC(p)} veut entrer</b><small>${rname(p.rr)}</small></span>${btn('Ga'+esc(p.id),'Accepter','','',tous.length>=B.places)}</div>`).join('')}${inv.map(p=>`<div class="car li roy">${bk('coeur',40)}<span><b>${nomC(p)} t’attend en coop</b></span>${btn('Gi'+p.gc,'Rejoindre')}</div>`).join('')}
   <div class="car li">${bk('cadeau',40)}<span><b>Présence du jour</b><small>${g?`Merci ! Série de ${q.st} jour${q.st>1?'s':''}.`:`+${gPres(gSerie(q))} éclats de guilde et 2 points. Plus tu viens, plus ça monte.`}</small></span>${btn('Gy',g?'Fait':'Je suis là','','',g)}</div><button class="big alt" data-b="Gh">Appeler la guilde en coop<small>ouvre un salon que tes membres voient ici</small></button>
   <h3>Discussion</h3>${gMuet()?'<p class="ct"><b class="gold2">Tu ne peux plus écrire dans la discussion.</b></p>':`<div class="code"><input id="gtx" class="lib" maxlength="${G_TXT}" autocomplete="off" enterkeyhint="send" placeholder="Écris à ta guilde" aria-label="Ton message"><button data-b="GM">Envoyer</button></div><div class="phr">${G_PHR.map((x,i)=>`<button data-b="Gs${i}">${x}</button>`).join('')}</div>${q.ms?.length?'':'<p class="ct"><small>Reste poli, et ne donne jamais ton vrai nom, ton adresse ou ton numéro. Touche ⋯ pour signaler un message.</small></p>'}`}<div class="fil">${gFil()}</div>${gSig()}`},
  membres:()=>`<h3>Membres <small>${tous.length} / ${B.places}, ${on.length+1} en ligne</small></h3>${tous.map((p,i)=>{const o=gS===p.id,don=G_UP.reduce((a,u)=>a+(p.d[u[0]]||0),0),h=p.w===s?p.h:gH0();return`<button class="lr gmb${lrC(p)}" data-b="Gu${esc(p.id)}" aria-expanded="${o}"><b>${i+1}</b>${badge(p.rr)}<span>${nomJ(p)}<small>${gRole(p,f)}, ${enL(p)?'<b class="pos">en ligne</b>':'hors ligne'}</small></span><em><b>${nb(p.pt)}</b><small>points</small></em></button>${o?`<div class="car det"><div class="g3"><span><b>${nb(h.pt)}</b><small>points cette semaine</small></span><span><b>${nb(h.v)}</b><small>vagues cette semaine</small></span><span><b>${fmt(don)}</b><small>éclats donnés en tout</small></span></div>${p.me?'':`<div class="two"><button data-b="GH${esc(p.id)}">${(mo.mq||[]).includes(p.id)?'Ne plus masquer':'Masquer ses messages'}</button>${gChef()?`<button data-b="GU${esc(p.id)}">${f.mu.includes(p.id)?'Rendre la parole':'Rendre muet'}</button>`:''}</div>`}${gChef()&&!p.me?`<div class="two"><button data-b="Gf${esc(p.id)}"${!f.of.includes(p.id)&&f.of.length>=4?' disabled':''}>${f.of.includes(p.id)?'Retirer officier':'Nommer officier'}</button><button data-b="Gk${esc(p.id)}">${gA==='k'+p.id?'Confirmer ?':'Retirer de la guilde'}</button></div>`:''}</div>`:''}`}).join('')}<p class="ct"><small>Touche un membre pour voir sa fiche. Le chef nomme jusqu’à 4 officiers, qui acceptent les demandes avec lui.</small></p><button class="bt alt" data-b="Gq"><b>${gA==='q'?gChef()?'Confirmer : dissoudre la guilde':'Confirmer : quitter la guilde':gChef()?'Dissoudre la guilde':'Quitter la guilde'}</b>${gA==='q'?'<small>tes points et tes dons seront perdus</small>':''}</button>`,
  boss:()=>{const a=B.att+(q.ba||0)-q.na,v=gVu(),t=bs[2];return`<div class="car roy bos" style="--k:${bs[1]}"><h3>${bs[0]}</h3><canvas id="gbc" width="300" height="220"></canvas><i class="pg"><i style="width:${pv.r/pv.t*100}%;background:#e0452f"></i></i><small>${fmt(pv.r)} / ${fmt(pv.t)} vie. Nouveau boss dans ${gJours()}.</small><p class="fai"><b class="t${t}">Faiblesse : ${TN[t]} +50 %</b><br><small>Pouvoir : ${bs[3]}</small></p>${pv.r>0?btn('Gb','Attaquer',a>0?`il te reste ${a} attaque${a>1?'s':''} aujourd’hui`:`plus d’attaque, reviens dans ${demain()}`,'',a<1):q.bd>0?btn('Gr',q.cl?'Récompense reçue':'Prendre la récompense',gLot([['ge',B.ge],['gem',B.gem],['cb',B.cb],...(B.co?[['co',1]]:[])]),'',q.cl):'<p class="ct">Vaincu ! Il fallait attaquer au moins une fois pour la récompense.</p>'}</div>
   <div class="car"><b>Paliers de dégâts</b><div class="g3 pal">${G_PAL.map((x,i)=>btn('Gg'+i,`${25*(i+1)} %`,(q.bp||0)>i?$M('reçu'):`${x} éclats`,'',!(v>i&&q.bd>0&&(q.bp||0)===i))).join('')}</div><small>Il faut avoir attaqué au moins une fois.</small></div>
   <p class="ct">30 000 or et ${GB_PREP} s pour t’équiper, puis ${GB_T} s de combat. Les améliorations de guilde comptent. Aucune énergie.</p><h3>Dégâts de la semaine</h3>${tous.filter(p=>p.w===s&&p.bd>0).sort((a,b)=>b.bd-a.bd).map((p,i)=>`<div class="lr${lrC(p)}"><b>${i+1}</b><span>${nomJ(p)}${i?'':'<small class="gold2">meilleur attaquant</small>'}</span><em><b>${fmt(p.bd)}</b></em></div>`).join('')||'<p class="ct">Personne n’a encore attaqué.</p>'}`},
  mis:()=>{const m=gMis(),n=m.filter(x=>x.ok).length,act=gHh().pt>0;return`<p class="ct">Toute la guilde avance ensemble. ${act?'':'<b class="gold2">Gagne au moins 1 point cette semaine pour prendre les récompenses.</b>'}</p><div class="car roy"><b>Coffre de la semaine</b><i class="pg"><i style="width:${n/6*100}%"></i></i><small>${n} / 6 missions finies</small><div class="two">${btn('Gx1',q.cg>=1?'Reçu':'3 missions',gLot(G_COF[0]),'',!(act&&n>=3&&q.cg<1))}${btn('Gx2',q.cg>=2?'Reçu':'6 missions',gLot(G_COF[1]),'',!(act&&n>=6&&q.cg===1))}</div></div>${m.map(x=>`<div class="car li gmi">${pic(x.ic)}<span><b>${gMisT(x.k,nb(x.t))}</b><i class="pg"><i style="width:${x.f/x.t*100}%"></i></i><small>${nb(x.f)} / ${nb(x.t)}, toi : ${nb(gHh()[x.k]||0)}</small></span>${btn('Gn'+x.i,x.pr?'Reçu':`+${G_MISG}`,x.pr?'':$M('éclats'),'',!(x.ok&&!x.pr&&act))}</div>`).join('')}${fin}`},
  ups:()=>`${sous('ups',[['am','Améliorations'],['bo','Boutique']])}<div class="car li">${shG}<span><b>${nb(q.ge||0)} éclats de guilde</b><small>gagnés avec les vagues, le boss, les missions et la présence. Séparés des éclats META.</small></span></div>${gV.ups==='bo'?`${G_BOU.map((o,i)=>{const[n,ic,pr,g,rg,mx,tx]=o,ach=q.aj[i]||0,a=g[0]==='au'?mo.au.includes(g[1]):g[0]==='ti'&&mo.ti.includes(g[1]),eq=a&&(g[0]==='au'?mo.uau===g[1]:mo.ut===g[1]),lk=r<rg,out=!a&&mx&&ach>=mx;return`<div class="car li">${g[0]==='au'?`<canvas class="gt" width="156" height="170" style="width:58px;height:63px" data-au="${g[1]}"></canvas>`:bk(ic,44)}<span><b>${n}</b><small>${tx}${mx?`, ${mx-ach} restant${mx-ach>1?'s':''} ${g[0]==='att'?'aujourd’hui':'cette semaine'}`:''}</small></span>${btn((a?'GE':'GB')+i,eq?'Équipé':a?'Équiper':lk?gNom(rg):out?'Épuisé':gA==='b'+i?'Confirmer':nb(pr),a?'':lk?'rang requis':$M('éclats'),gA==='b'+i?'ask':'',eq||!a&&(lk||out||(q.ge||0)<pr))}</div>`}).join('')}`
   :`<p class="ct">Actives seulement en <b class="gold2">mode META</b> et contre le boss de guilde. Toute la guilde en profite.</p>${G_UP.map(u=>{const n=gNiv(d[u[0]]),lk=r<(u[5]||0);return`<div class="car gup${lk?' ferm':''}"><div class="li">${pic(u[2])}<span><b>${u[1]} <i>${lk?`au rang ${gNom(u[5])}`:`niveau ${n.l} / ${G_MAX}`}</i></b><small>${n.l?u[3](n.l):'pas encore active'}${n.l<G_MAX?`, ensuite ${u[3](n.l+1)}`:''}</small></span></div>${lk?'':`${n.c?`<i class="pg"><i style="width:${n.d/n.c*100}%"></i></i><small>${nb(n.d)} / ${nb(n.c)} éclats de guilde. Donner :</small>`:''}<div class="g3">${n.c?G_DON.map(x=>btn(`Gd${u[0]}${x}`,`+${nb(x)}`,'','',(q.ge||0)<x)).join(''):'<b class="pos">Au maximum</b>'}</div>`}</div>`}).join('')}`}`,
  lig:()=>{const G=gLigGain(),l=gLigue(s);return`${sous('lig',[['sem','Cette semaine'],['ran','Rangs']])}${gV.lig==='ran'?`<p class="ct">Chaque vague tenue par un membre donne 1 point, une attaque du boss 10, une présence 2.</p>${G_SEUIL.map((x,i)=>{const b=gBonus(i),up=G_UP.filter(u=>i&&u[5]===i).map(u=>u[1]);return`<div class="car rgg${i===r?' roy':''}"><b style="color:${TIERS[i][1]}">${gNom(i)}</b><small>${nb(x)} points</small><span>${b.places} membres${b.ecl?`, +${b.ecl} % d’éclats de guilde`:''}${b.xp?`, +${b.xp} % d’XP de pass`:''}, ${b.att} attaques par jour. Boss : ${gLot([['ge',b.ge],['gem',b.gem],['cb',b.cb],...(b.co?[['co',1]]:[])])}.${up.length?` Ouvre : ${up.join(' et ')}.`:''}${i===3?' Aura « Étendard de guilde ».':''}</span></div>`}).join('')}`
   :`${G?`<div class="car roy"><b>Semaine passée : ${G.i===1?'1re':G.i+'e'} guilde sur ${G.n}</b>${btn('Gl','Prendre la récompense',gLot(G.g))}</div>`:''}<p class="ct">Les guildes se battent aux points gagnés dans la semaine.</p>${l.slice(0,50).map((x,i)=>`<div class="lr${x.id===q.g?' me':''}"><b>${i+1}</b><i class="gee">${bla(x)}</i><span>${esc(x.n)}<small>${gNom(gRang(x.pt))}, ${x.m} membre${x.m>1?'s':''}</small></span><em><b>${nb(x.s)}</b><small>points</small></em></div>`).join('')}<div class="car"><small>1re : ${gLot(G_LIG[0])}<br>2e et 3e : ${gLot(G_LIG[1])}<br>Autres : ${gLot(G_LIG[2])}<br>Il faut au moins 2 guildes pour la 1re place et 4 pour les 2e et 3e. Il faut avoir joué dans la semaine.</small></div>${fin}`}`}};
 ecran('gu',esc(f?.n||'Ma guilde'),`<div class="sol gs">${bla(f||{},48)}<span><b style="color:${TIERS[r][1]}">${gNom(r)}</b><i class="pg"><i style="width:${nx?(pt-G_SEUIL[r])/(nx-G_SEUIL[r])*100:100}%"></i></i><small>${nb(pt)}${nx?` / ${nb(nx)}`:''} points, ${tous.length} membre${tous.length>1?'s':''}</small></span></div>`,`<div class="ong n6">${[['acc','Accueil','tresor'],['membres','Membres','ti'],['boss','Boss','coeur'],['mis','Missions','cadeau'],['ups','Atouts','g3'],['lig','Ligue','vip']].map(([k,n,i])=>`<button data-b="Gt${k}" class="${k===t?'a':''}${P[k]?' pt':''}">${bk(i,28)}<b>${n}</b></button>`).join('')}</div>`,(H[t]||H.acc)(),msg,'gu'+t+(gV[t]||''));
 const c=$('gbc');if(c){const x=c.getContext('2d');x.globalAlpha=.55;x.drawImage(halo(bs[1]),0,20,300,200);x.globalAlpha=pv.r>0?1:.4;foe(x,15,4,1,150,205,180)}}
const gSerie=q=>{const d=new Date();d.setDate(d.getDate()-1);return q.pr===d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()?(q.st||0)+1:1};
const gJours=()=>{const h=Math.ceil(finSem()/36e5);return h>47?`${Math.floor(h/24)} jours`:enDuree(finSem()/1000)};
const gIlya=t=>{const m=Math.max(0,Math.floor((Date.now()-t)/6e4));return m<1?'à l’instant':m<60?`il y a ${m} min`:m<1440?`il y a ${Math.floor(m/60)} h`:`il y a ${Math.floor(m/1440)} j`};
const gEvT=([,k,v])=>({n:'a créé la guilde',j:'a rejoint la guilde',d:`a donné ${nb(v)} éclats de guilde`,a:`a fait ${fmt(v)} dégâts au boss`,t:'a achevé le boss !',r:`a tenu jusqu’à la vague ${v}`,p:'a fait sa présence du jour',c:'offre un coffre à toute la guilde !'})[k]||'';
async function guildeActs(a){
 const k=a[1],x=a.slice(2),q=guJour(),mien=gMoi(),f=guF(),plein=e=>{snd('no');guilde(gT,e)},gagne=(l,t)=>{gDonne(l);guEnvoi();snd('win');guilde(gT,`<b class="pos">${t||'Reçu : '+gLot(l)}</b>`)};if(k!=='q'&&k!=='k'&&k!=='B'&&k!=='%')gA='';
 if(k==='t'){gR=0;gS='';guilde(x,'');return}
 if(k==='='){const s=x.startsWith('ups')?'ups':'lig';gV[s]=x.slice(3);guilde(s,'');return}
 if(k==='%'){blActs(x);return}
 if(k==='j'){const g=(NET.guilds||[]).find(g=>g.id===x);if(!g||prog.rr<g.rr||g.mo===2)return;if(g.mo===1||g.ex.includes(mien)){q.dm=x;guEnvoi();guilde(gT,'<b class="pos">Demande envoyée.</b> Le chef ou un officier doit l’accepter.');gSuivi();if(q.g)guilde('acc','');return}gEntrer(x);snd('win');guilde('acc','<b class="pos">Bienvenue dans la guilde !</b>');return}
 if(k==='z'){q.dm='';guEnvoi();guilde(gT,'');return}
 if(k==='q'){if(gA!=='q'){gA='q';guilde();return}gA='';if(gChef()){NET.delG();if(NET.guilds)NET.guilds=NET.guilds.filter(g=>g.id!==mien)}gSortir();guilde('acc','');return}
 if(!q.g||!f)return;
 if(k==='p'){gR=!gR;guilde('acc','');return}
 if(k==='o'||k==='m'||k==='w'){const n=gFiltre($('gnom').value.slice(0,18)),o={x:gFiltre($('gdev').value.slice(0,80))};if(n.length>2)o.n=n;if(k==='o')o.mo=+x;if(k==='m')o.rr=+x;gRegle(o);if(k==='w'){gR=0;snd('buy')}guilde('acc',k==='w'?'<b class="pos">Réglages enregistrés.</b>':'');return}
 if(k==='a'){if(guM().length>=guB().places||!gOff())return;if(gChef())gRegle({ok:[...f.ok.filter(i=>i!==x),x].slice(-40),ex:f.ex.filter(i=>i!==x)});else{q.ac=[...(q.ac||[]),x].slice(-20);guEnvoi()}snd('buy');guilde('acc','<b class="pos">Demande acceptée.</b>');return}
 if(k==='y'){if(q.pr===q.k)return;q.st=gSerie(q);q.pr=q.k;gPts(2);gHh().p++;gEv('p');gagne([['ge',gPres(q.st)]]);return}
 if(k==='s'||k==='M'){const e=$('gtx'),v=e?.value||'';if(gEnvoyer(k==='s'?G_PHRF[+x]:v)){if(k==='M'&&e){e.value='';$('gmsg').textContent=''}const l=document.querySelector('.fil');if(l)l.innerHTML=gFil()}return}
 if(k==='!'){gMs=gMs===x?'':x;const l=document.querySelector('.fil');if(l)l.innerHTML=gFil();return}
 if(k==='X'){const i=x.lastIndexOf('|'),id=x.slice(0,i),t=+x.slice(i+1),p=guM().find(p=>p.id===id),m=p?.ms.find(e=>e[0]===t);if(!m||(mo.sg||[]).some(e=>e.id===id&&e.t===t))return;mo.sg=[{id,n:p.n,x:m[1],t},...(mo.sg||[])].slice(0,20);sauve();NET.saveSg({l:mo.sg});gMs='';guilde(gT,'<b class="pos">Message signalé.</b> Tu peux aussi masquer ce joueur.');return}
 if(k==='H'){const a=mo.mq||[];mo.mq=a.includes(x)?a.filter(i=>i!==x):[...a,x].slice(-200);sauve();gMs='';guilde(gT,a.includes(x)?'Tu revois ses messages.':'Joueur masqué. Pour le revoir : onglet Membres, touche son nom.');return}
 if(k==='U'){if(!gChef()||x===mien)return;gRegle({mu:f.mu.includes(x)?f.mu.filter(i=>i!==x):[...f.mu,x].slice(-40)});guilde('membres','');return}
 if(k==='V'){if(!NET.dev)return;const a=NET.bloq||[];NET.bloq=a.includes(x)?a.filter(i=>i!==x):[...a,x].slice(-500);NET.saveMod(NET.bloq);guilde(gT,'');return}
 if(k==='u'){gS=gS===x?'':x;guilde('membres','');return}
 if(k==='f'){if(!gChef())return;gRegle({of:f.of.includes(x)?f.of.filter(i=>i!==x):[...f.of,x].slice(0,4)});guilde('membres','');return}
 if(k==='k'){if(!gChef()||x===mien)return;if(gA!=='k'+x){gA='k'+x;guilde();return}gA='';gS='';gRegle({ex:[...f.ex,x].slice(-60),of:f.of.filter(i=>i!==x),ok:f.ok.filter(i=>i!==x)});guilde('membres','Membre retiré.');return}
 if(k==='d'){const u=x[0],n=+x.slice(1),U=G_UP.find(y=>y[0]===u);if(!U||guR()<(U[5]||0)||!G_DON.includes(n)||(q.ge||0)<n||gNiv(guDon()[u]).l>=G_MAX)return;const l=gNiv(guDon()[u]).l;q.ge-=n;q.d[u]=(q.d[u]||0)+n;gHh().d+=n;if(q.ev?.[0]?.[1]==='d'&&Date.now()-q.ev[0][0]<36e5)q.ev[0]=[Date.now(),'d',q.ev[0][2]+n];else gEv('d',n);guEnvoi();const m=gNiv(guDon()[u]).l;snd(m>l?'win':'buy');guilde('ups',`<b class="pos">${m>l?'Niveau '+m+' atteint !':`+${nb(n)} éclats de guilde donnés`}</b>`);return}
 if(k==='B'){const i=+x,o=G_BOU[i];if(!o)return;const[,,pr,g,rg,mx]=o;if(guR()<rg||mx&&(q.aj[i]||0)>=mx||(q.ge||0)<pr)return;if(gA!=='b'+i){gA='b'+i;guilde();return}gA='';if(g[0]==='att'){if((q.ba||0)>=1)return plein('Une seule attaque en plus par jour.');q.ba=(q.ba||0)+1}else if(g[0]==='au'){mo.au.push(g[1]);mo.uau=g[1]}else if(g[0]==='ti'){mo.ti.push(g[1]);mo.ut=g[1];envoi()}else donner(g);if(g[0]!=='att')bqG('b'+i,(q.aj[i]||0)+1);q.ge-=pr;if(mx&&g[0]!=='att')q.aj[i]=(q.aj[i]||0)+1;guEnvoi();snd('buy');guilde('ups',`<b class="pos">${o[0]} : c’est à toi !</b>`);return}
 if(k==='E'){const g=G_BOU[+x]?.[3];if(g?.[0]==='au'&&mo.au.includes(g[1]))mo.uau=g[1];else if(g?.[0]==='ti'&&mo.ti.includes(g[1])){mo.ut=g[1];envoi()}guEnvoi();guilde('ups','');return}
 if(k==='n'){const m=gMis()[+x];if(!m?.ok||m.pr||!(gHh().pt>0))return;q.mi.push(+x);gagne([['ge',G_MISG]]);return}
 if(k==='x'){const n=+x;if(gMis().filter(y=>y.ok).length<n*3||q.cg!==n-1||!(gHh().pt>0))return;q.cg=n;bqG('x'+n);gagne(G_COF[n-1]);return}
 if(k==='g'){const i=+x;if(!(gVu()>i&&q.bd>0&&(q.bp||0)===i))return;q.bp=i+1;gagne([['ge',G_PAL[i]]]);return}
 if(k==='l'){const G=gLigGain();if(!G)return;q.lp=semaine();bqG('l',1,G_LIG.indexOf(G.g));gagne(G.g);return}
 if(k==='b'){const pv=gbPv();if(q.na>=guB().att+(q.ba||0)||!(pv.r>0))return;q.na++;gPts(10);gHh().a++;guEnvoi();const s=metaGame(metaK(),META.data().lv);closeM();start(gbGame(s,guDon(),pv.r,pv.t,semaine()));const b=gBoss(semaine());banner(b[0],`Faiblesse : ${TN[b[2]]}. 40 s pour t’équiper, puis 60 s de combat`,4);return}
 if(k==='r'){if(q.cl||!(q.bd>0)||gbPv().r>0)return;q.cl=1;const B=guB();bqG('r',1,guR());gagne([['ge',B.ge],['gem',B.gem],['cb',B.cb],...(B.co?[['co',1]]:[])],'Récompense reçue ! Coffres à ouvrir dans la Boutique.');return}
 if(k==='h'){duo();const c=Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join('');duoEnter(c,1).then(()=>{if(NET.duo)NET.pub({gc:c})});return}
 if(k==='i'){duo();duoEnter(x,0)}
 if(k==='v'){closeM();menu();guilde('boss','')}}
function gbFin(){const q=guJour(),b=S.gb,ok=b.sem===q.w;if(S.over===2)b.fait=b.reste;const f=Math.max(0,Math.round(b.fait||0));mode='end';snd(S.over===2?'win':'end');let gx=0;if(ok){q.bd+=f;gx=geGain(GE_ATT);if(f)gEv('a',f);if(S.over===2)gEv('t');guEnvoi()}const pv=gbPv(),top=Object.entries(S.dealt).sort((x,y)=>y[1]-x[1]).slice(0,3);
 modal(`<h2>${S.over===2||!(pv.r>0)?'Boss vaincu !':'Attaque terminée'}</h2><p class="ct gain"><b>${fmt(f)} dégâts</b></p>${gx?`<p class="ecl">${shG} <b>+${gx}</b> éclats de guilde</p>`:''}<p>${ok?S.over===1?`Ta tour est tombée avec ${Math.ceil(b.t)} s restantes.`:'Tu as tenu jusqu’au bout.':'La semaine a changé : ces dégâts ne comptent pas.'} Il reste ${fmt(pv.r)} vie au boss.</p>${top.length?`<p>Tes meilleures armes : ${top.map(([k,v])=>`<b>${nm(k)}</b> (${fmt(v)})`).join(', ')}.</p>`:''}<button class="big alt" data-b="Gv">Retour à la guilde</button>`)}
NET.onGuilde=()=>{if(NET.guilds&&NET.gmem)gSuivi();if(mode!=='guilde')return;const e=document.activeElement;if(e?.id==='gtx'&&!gMuet()){const l=document.querySelector('.fil');if(l)l.innerHTML=gFil()}else if(gMuet()||e?.tagName!=='INPUT'&&!$('gtx')?.value)guilde()};NET.onGm=guTake;
addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.id==='gtx'){e.preventDefault();guildeActs('GM')}});
// ---- pass de combat ----
function passe0(){const q=mo.pass,s=saison().n;if(!(q.s>=s)){if(q.s)for(const [n,p] of passDu(q))passPrend(n,p,q);mo.pass={s,xp:0,pr:0,f:[],p:[],b:0};sauve()}return mo.pass} // nouvelle saison : ce qui restait à prendre est donné
const passNiv=q=>Math.min(P_NIV,Math.floor(q.xp/P_XP)),passBon=q=>Math.max(0,Math.floor((q.xp-P_NIV*P_XP)/P_BON)-(q.b||0));
function passDu(q=passe0()){const l=[];for(let n=1;n<=passNiv(q);n++){if(!q.f.includes(n))l.push([n,0]);if(q.pr&&!q.p.includes(n))l.push([n,1])}for(let i=passBon(q);i-->0;)l.push([P_NIV+1,0]);return l}
function passPrend(n,p,q=passe0()){const dit=i=>bqF({o:'pass',s:q.s,xp:q.xp,l:[[n,p?1:0,i]]});if(n>P_NIV){q.b=(q.b||0)+1;dit(q.b);return donner(['cb',1])}(p?q.p:q.f).push(n);const w=passGain(n,p,q.s),g=donner(w);dit(w[1]===undefined&&g[0]===w[0]?g[1]:undefined);return g}
const misDu=()=>{const d=jour();return missions(d.k).filter(([t,c],i)=>!d.r[i]&&d.m[t]>=c&&(i<2||vip())).length};
// XP des vagues tenues et missions, mises à jour à chaque vague puis à la fin. px, ms : ce qui est déjà compté pour cette partie.
function passXp(s,fini=1){if(!compte(s))return 0;const w=Math.floor(vg(s))-(fini?0:1),x=Math.max(0,w-(s.px||0)),q=s.ms||(s.ms={k:0,a:0}),m=jour().m;
 if(x){s.px=w;const g=Math.round(x*10*(1+guB().xp/100));passe0().xp+=g;s.pxx=(s.pxx||0)+g;m.w+=x;guPt(x,s,Math.max(0,s.kills-q.k))}m.k+=Math.max(0,s.kills-q.k);q.k=s.kills;m.a+=Math.max(0,(s.ach||0)-q.a);q.a=s.ach||0;m.m=Math.max(m.m,Math.floor(vg(s)));sauve();return s.pxx??(s.px||0)*10}
function passFin(){if(mode!=='end'||!compte(S))return;const x=passXp(S);let av=0;if(!S.fini){S.fini=1;av=1;prog.nj=nJ()+1;suivi(1);jour().m.g++;guFin(Math.floor(vg(S)));if(!isRace()||S.kind==='rank')mo.np++}sauve();
 const q=passe0(),n=passNiv(q),b=document.querySelector('#mbox .big'),r=passDu().length+misDu();b?.insertAdjacentHTML('beforebegin',`${bilan()}<p class="pxp">${bk('ticket',26)} Pass : <b>+${x} XP</b>, niveau ${n}${r?' <b class="gold2">Récompense à prendre !</b>':`, encore ${P_XP-q.xp%P_XP} XP avant ${n<P_NIV?LG.bas(gTx(passGain(n+1,0,q.s))):'le prochain coffre'}`}</p>`+premium(q)+(av?ouvert():'')+(S.gex?`<p class="ecl">${shG} <b>+${S.gex}</b> éclats de guilde</p>`:'')+(x&&!S.dbl?doubler('Ax',`+${x} XP de pass en plus`):''));S.xpf=x;S.dbl=1}
function passe(msg){
 const q=passe0(),n=passNiv(q),s=saison(),du=passDu(),v=vip(),d=jour();mode='pass';
 const c=(i,p)=>{const g=passGain(i,p,q.s),pris=(p?q.p:q.f).includes(i),ok=i<=n&&(!p||q.pr)&&!pris;return`<button class="car li s${p?' p':''}${pris?' pris':ok?' ok':''}" data-b="pg${i}_${p}"${ok?'':' tabindex="-1"'}>${gIc(g,g[0]==='en'||g[0]==='gem'?34:42)}<b>${pris?'Reçu':gTx(g)}</b></button>`};
 const xp=q.xp-P_NIV*P_XP,jg=n>=P_NIV?[xp%P_BON,P_BON]:[q.xp%P_XP,P_XP];
 const niv=`<div class="nv"><u>${n}</u><i class="pg"><i style="width:${jg[0]/jg[1]*100}%"></i></i><small>${jg[0]} / ${jg[1]} XP<br>encore ${s.j} jour${s.j>1?'s':''}</small></div>`;
 const R=()=>`<div class="ent"><b>Gratuit</b><span></span><b class="p">${bk('ticket',26)} Premium</b></div>${Array.from({length:P_NIV},(_,i)=>`<div class="ni${i+1<=n?' at':''}" id="pn${i+1}">${c(i+1,0)}<u>${i+1}</u>${c(i+1,1)}</div>`).join('')}<p class="ct">Après le niveau ${P_NIV} : 1 coffre en bois tous les 5 niveaux, pour tous.</p>`;
 const M=()=>{const IM={k:()=>pic('Chaos Skulls'),w:()=>pic('Improved Masonry'),g:()=>bk('ti',44),a:()=>pic('Magic Coin'),m:()=>pic('Tower Armor')};
  return missions(d.k).map(([t,c],i)=>{const a=Math.min(c,d.m[t]),x=MIS_XP[i],vp=i===2,ok=a>=c&&!d.r[i],lk=vp&&!v;return`<div class="car li mi${ok&&!lk?' roy':''}${lk?' ver':''}"><i class="mic">${IM[t]()}</i><span><b>${vp&&!lk?'<i class="vipt">VIP</i>':''}${misTx([t,c])}</b>${lk?'<small>Mission VIP, XP doublée</small>':`<i class="pg"><i style="width:${a/c*100}%"></i></i><small>${a} / ${c}</small>`}</span>${d.r[i]?'<em class="recu">Reçu</em>':ok&&!lk?btn('m'+i,`+${x} XP`):`<b class="xp">+${x} XP</b>`}${lk?'<svg class="cdn" viewBox="0 0 24 28" aria-label="Réservée au VIP"><path d="M6 12V8a6 6 0 0 1 12 0v4" fill="none" stroke="#c9a24a" stroke-width="3"/><rect x="2" y="12" width="20" height="14" rx="3" fill="#c98418"/><circle cx="12" cy="19" r="2.5" fill="#221404"/></svg>':''}</div>`}).join('')+`${v?'':btn('tvip','Débloquer la mission VIP','avec le VIP')}<p class="ct">Nouvelles missions dans ${demain()}.<br>Elles donnent seulement de l’XP pour le pass.</p><p class="ct">Chaque vague tenue donne aussi 10 XP, dans tous les modes.</p>`};
 ecran('pa',`Pass, saison ${q.s}`,'',ong([['rec','Récompenses','co'],['mis','Missions','ticket']],pTab,k=>k==='rec'?du.length:misDu())+niv,pTab==='mis'?M():R(),msg,pTab);
 if(pTab==='rec'){$('mbox').insertAdjacentHTML('beforeend',`<div class="pbas">${du.length?btn('pall','Tout récupérer',`${du.length} récompense${du.length>1?'s':''}`):''}${q.pr?'':btn('ppr',bAsk==='ppr'?'Confirmer':'Pass premium',g100(PRIX_PASS),du.length?'alt':'')}</div>`);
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
 if(k){if(!RECH.includes(k))return;if(prog.gem<k){snd('no');gAsk='';bRet=1;gemShop(`Il te manque ${nb(k-prog.gem)} gemme${k-prog.gem>1?'s':''} pour cette recharge.`);return}
  if(gAsk!==a){gAsk=a;document.querySelectorAll('.gr button').forEach(b=>{const q=+b.dataset.g.slice(1);b.innerHTML=b.dataset.g===a?`Confirmer<small>dépenser ${q} gemmes, ${eur(q)}</small>`:`+${q} ${enPic()}<small>${q} gemmes, ${eur(q)}</small>`});return}
  gAsk='';const f=()=>{snd('buy');enInfo();$('gmsg').textContent=`+${k} énergies`;$('gmsg').className='ct pos'};if(bq.on){bqDir({o:'achat',a:'en',n:k}).then(g=>g?f():mode==='energie'&&enInfo());return}gemAdd(-k);energie(0,k);f();return}
 const g=GEMS.find(q=>q[0]===a);if(!g)return;if(boutique()){TSStore.buy(g[0]);return}if(NET.dev){gemAdd(g[1]);gOffre();snd('buy');gemShop(`<b class="pos">+${nb(g[1])} gemmes</b>`)}
}
// Chaque achat payé n'est crédité qu'une fois, même si le jeu est fermé avant la fin
function gemTake(){if(bq.on||!boutique())return 0;let n=0;try{const vus=store.get('gtok',[]);for(const q of JSON.parse(TSStore.gems()||'[]')){const pk=q.id===PACK_D.id,g=pk?[q.id,0]:GEMS.find(x=>x[0]===q.id);if(!g||!q.token)continue;if(!vus.includes(q.token)){vus.push(q.token);store.set('gtok',vus.slice(-200));if(pk){packOk();n+=PACK_D.gem}else{gemAdd(g[1]);n+=g[1]}gOffre()}TSStore.consume(q.token)}}catch{}return n}
function metaPlay(){offre(()=>lance('meta',metaPlay1))}
function metaPlay1(){depense();META.close();start(metaGame(metaK(),META.data().lv));save()}
$('bMeta').onclick=()=>metaOk()?openMeta(1):metaVip();$('mBack').onclick=closeMeta;$('mGo').onclick=()=>{if(!metaOk()){metaVip();return}const r=store.get('mrun',null);if(r){META.close();start(r)}else if(!peut())enInfo();else if(META.warned()||!META.warn())metaPlay()};$('mEn').onclick=$('hEn').onclick=()=>{gAsk='';enInfo()};
$('mList').onclick=()=>{mode='mlist';modal(`<h2>Mes atouts</h2>${META.list()}<button class="big alt" data-a="close">Fermer</button>`)};
$('mReset').onclick=()=>{mode='mlist';modal(`<h2>Réinitialiser l’arbre ?</h2><p>Tous tes éclats te sont rendus, sans frais. Tu pourras refaire tes choix.</p><div class="two"><button data-a="close">Annuler</button><button data-a="mreset">Réinitialiser</button></div>`)};
$('mLad').onclick=()=>{mode='mlad';modal(`<h2>Classement mondial META</h2><p>La vague la plus haute donne la place. À vague égale, le temps tenu départage.</p><div id="mlad">${metaRows()}</div><button class="big alt" data-a="close">Fermer</button>`)};
function metaRows(){
 const m=META.data(),l=NET.mrows,me={me:1,n:prog.name,bw:m.bw,t:m.t,g:m.g,a:m.k.length},k=(l||[]).map(p=>p.me?me:p);if(!k.some(p=>p.me)&&m.g)k.push(me);
 k.sort((a,b)=>b.bw-a.bw||b.t-a.t);
 const msg=NET.off&&!l?'Cette version n’est pas reliée à un serveur : ton record est gardé sur cet appareil.':!l?(NET.late?'Le classement ne répond pas pour le moment.':'Chargement du classement…'):NET.ro?'Ton score n’est pas envoyé : le créateur doit te donner un accès en modification.':m.g?'':'Termine une partie META pour entrer au classement.';
 return k.map((p,i)=>`<div class="lr${lrC(p)}"><b>${l?i+1:'–'}</b><span>${nomJ(p)}<small>${p.a} atout${p.a>1?'s':''}, ${p.g} partie${p.g>1?'s':''}</small></span><em><b>Vague ${p.bw}</b><small>${clock(p.t)}</small></em></div>`).join('')+(msg?`<p>${msg}</p>`:'')}
// ---- mode Coop à deux : un seul combat partagé (voir coop.js) ----
let co=null;prog.duo=Object.assign({rr:0,g:0,bw:0,t:0,p:''},prog.duo);
// Vitesse de la partie : choisie par l'hôte avant de lancer, puis fixe pour les deux joueurs
const vit=()=>[1,2,3].includes(opts.cv)?opts.cv:1,vitRow=()=>`<p class="vt">Vitesse de la partie</p><div class="three vit">${[1,2,3].map(v=>`<button data-d="v${v}" class="${vit()===v?'on':''}" aria-pressed="${vit()===v}">×${v}</button>`).join('')}</div>`;
const duoRow=()=>({...moi(),n:prog.name,...prog.duo}),mySkin=()=>mayUse(opts.skin)?opts.skin:0;
function duoTake(v){const d=prog.duo;if(v&&(Number(v.g)||0)>d.g){for(const k of['rr','g','bw','t'])d[k]=Math.max(0,Number(v[k])||0);d.p=String(v.p||'').slice(0,16);store.set('prog',prog)}else if(d.g&&(!v||v.g!==d.g||v.rr!==d.rr||v.n!==prog.name))NET.saveDuo(duoRow())}
function duo(){
 mode='duo';const r=prog.duo,cP=mo.gr?'<span class="cout gr">gratuit</span>':`<span class="cout${energie().ok?'':' non'}">${enPic()}−${EN_C}</span>`;
 modal(`<img class="pont" src="img/pont.webp" alt="" width="462" height="300"><h2>Coop à deux <claude-share></claude-share></h2><p>Deux tours collées, un seul combat sans fin. Chaque ennemi tué paie les deux joueurs. Si une tour tombe, elle se relève à la vague suivante.</p>
 <button class="du1" data-d="lad">${badge(r.rr)}<span>Classement Coop : ${rname(r.rr)}<small>${r.rr} RR, record vague ${r.bw}</small></span></button>
 <button class="big" data-d="find">Trouver un partenaire${NET.cqueued().length?`<small>${NET.cqueued().length} en attente</small>`:''}${cP}</button><p class="vt">Ou jouer avec un ami</p><button class="big alt" data-d="create">Créer un salon${cP}</button><div class="code"><input id="code" maxlength="4" placeholder="CODE" autocapitalize="characters" autocomplete="off" aria-label="Code du salon"><button data-d="join">Rejoindre</button></div><p id="merr" class="err"></p>
 <p class="ct"><small>${mo.gr?'Ta partie est offerte : elle ne te coûte rien.':`Chaque joueur paie ${EN_C} énergies au lancement.`}</small></p><button class="big alt" data-a="close">Fermer</button>`,'cow')
}
function duoLad(){mode='duolad';const r=rank(prog.duo.rr);modal(`<h2>Classement mondial Coop</h2><div class="rk">${badge(prog.duo.rr,1)}<span>${rname(prog.duo.rr)}<small>${prog.duo.rr} RR${r.next?`, encore ${r.next} pour monter`:''}</small><i class="pg"><i style="width:${r.p*100}%;background:${r.c}"></i></i></span></div><div id="dlad">${duoRows()}</div><p>Un rang comme en partie classée, et un record de vagues comme en META. Il est séparé des deux autres classements.</p><button class="big alt" data-d="back">Retour</button>`)}
function duoRows(){
 const d=prog.duo,me={me:1,...duoRow()},l=NET.drows,k=(l||[]).map(p=>p.me?me:p);if(!k.some(p=>p.me)&&d.g)k.push(me);k.sort((a,b)=>b.rr-a.rr||b.bw-a.bw||b.t-a.t);
 const msg=NET.off&&!l?'Cette version n’est pas reliée à un serveur : ton rang Duo est gardé sur cet appareil.':!l?(NET.late?'Le classement ne répond pas pour le moment.':'Chargement du classement…'):NET.ro?'Ton score n’est pas envoyé : le créateur doit te donner un accès en modification.':d.g?'':'Termine une partie à deux pour entrer au classement.';
 return k.map((p,i)=>`<div class="lr${lrC(p)}"><b>${l?i+1:'–'}</b>${badge(p.rr)}<span>${nomJ(p)}<small>Vague ${p.bw} en ${clock(p.t)}${p.p?`, avec ${esc(p.p)}`:''}</small></span><em>${rname(p.rr)}<small>${p.rr} RR</small></em></div>`).join('')+(msg?`<p>${msg}</p>`:'')}
async function duoEnter(code,host){
 const er=t=>{const e=$('merr');if(e)e.textContent=t};if(!NET.room)return er(NET.off?'Le jeu en ligne n’est pas disponible dans cette version.':'Connexion… réessaie dans un instant.');er('Connexion au salon…');
 try{await NET.duoJoin(code,host,coMoi());if(mode!=='duo'){NET.duoLeave();return}duoSalon()}catch(e){er(e?.full?'Ce salon est complet : la coop se joue à deux.':'Impossible d’entrer dans ce salon. Réessaie.')}
}
// Recherche d'un partenaire au hasard
const coMoi=()=>({...moi(),n:prog.name,rr:prog.duo.rr,sk:mySkin(),v:vit()});
function duoFind(){mode='cfile';modal('');cfUI();NET.duoLeave().then(()=>{if(mode==='cfile')NET.cqJoin(coMoi)})}
function cfUI(){
 const st=NET.cqState(),l=NET.cqueued().filter(p=>!p.me),no=!NET.room,at=st?Math.floor((Date.now()-st.q)/1000):0;if(st?.m&&!cfUI.m)snd('clear');cfUI.m=st?.m;
 const html=`<h2>Trouver un partenaire</h2>${no?`<p><b class="gold2">${NET.off?'Il faut être en ligne : cette version n’est pas reliée au serveur.':cnx()}</b></p>`:`<div class="qn"><b>${st?.m?2:1}</b> / 2<small>${st?.m?'Partenaire trouvé, la partie se lance…':at<CO_T?'Recherche d’un joueur proche de ton rang Coop…':'Recherche d’un joueur de n’importe quel rang…'}</small><i class="pg"><i style="width:${st?.m?100:50}%;background:#ffd76a"></i></i></div>`}
 ${st?.m||no?'':`${at>=30&&!l.length?'<p><b class="gold2">Personne ne cherche en ce moment.</b> Reste ici, ou invite un ami avec un code.</p>':''}<p>La partie se lance toute seule dès qu’un joueur est trouvé, et elle compte pour ton rang Coop.</p>${vitRow()}<p>Si vous n’avez pas choisi la même vitesse, la plus lente est gardée.</p>${at>=30?'<button class="big alt" data-d="inv">Inviter un ami</button>':''}`}<button class="big alt" data-d="unq">${no?'Fermer':'Arrêter la recherche'}</button>`;
 if($('mbox')._h!==html){$('mbox').innerHTML=html;$('mbox')._h=html}
}
function duoSalon(soft){
 if(!NET.duo){if(mode==='duosalon')duo();return}mode='duosalon';const d=NET.duo,l=NET.duoPeers().slice(0,2),o=l.find(p=>!p.me),ok=o&&o.st==='salon';
 const html=`<h2>Salon Duo</h2>${d.auto?'':`<div class="cd">${esc(d.code)}</div>`}<p>${o?'Vous êtes au complet.':d.auto?'Ton partenaire est parti.':d.host?'Donne ce code à ton ami : il ouvre le jeu, « Coop à deux », puis le tape.':'Personne ici pour l’instant. Vérifie le code avec ton ami.'}</p><div>${l.map(p=>`<div class="lr${lrC(p)}">${badge(p.rr)}<span>${nomJ(p)}${p.host?'<small>hôte</small>':''}</span><em>${p.st==='salon'||p.me?rname(p.rr):'en partie'}</em></div>`).join('')}</div>${d.host?vitRow()+'<p>Vous ne pourrez plus la changer pendant la partie.</p>':o?`<p>Vitesse choisie par l’hôte : <b class="gold2">×${o.v}</b></p>`:''}${d.host?`<button class="big" data-d="go"${ok?'':' disabled'}>${ok?'Lancer la partie':d.auto?'En attente de ton partenaire…':'En attente de ton ami…'}</button>`:o?'<p>L’hôte va lancer la partie.</p>':''}${d.auto&&!o?'<button class="big" data-d="find">Chercher un autre partenaire</button>':''}<button class="big alt" data-d="leave">Quitter le salon</button>`;
 if(soft){if($('mbox')._h!==html)$('mbox').innerHTML=html}else modal(html);$('mbox')._h=html
}
// Salon changé, lancement (go) ou ordre reçu de l'ami
function duoNet(go){
 if(go){if(mode==='duosalon'||mode==='cfile'){NET.duo.pris=1;NET.cqDone();coStart(go)}return}
 if(mode==='duosalon')duoSalon(1);
 if(co&&!co.L.solo){const p=NET.duoPeers().find(p=>p.id===co.oid);if(p){co.seen=animT;if(p.s&&p.s.g===co.gid)co.L.recv(p.s)}}
}
function coStart(go){
 const l=NET.duoPeers(),o=l.find(p=>!p.me),me=go.me;if(!o)return;closeM();depense();const names=me?[o.n,prog.name]:[prog.name,o.n];
 const C=newCoop(go.seed,names);C.v=go.v;co={C,v:go.v,gid:go.id,oid:go.pair[1-me],name:o.n,seen:animT,w:0,lagT:0};
 co.L=coopLink(C,me,d=>NET.duoPub({s:{g:go.id,...d}}),go.v);coRun(me,skinOf(o.sk)?o.sk:0,[{me:1,n:prog.name,rr:prog.duo.rr,sk:mySkin()},o]);NET.duoPub({st:'duo'})
}
function coRun(me,sk,l){
 const C=co.C;C.t[me].skin=mySkin();C.t[1-me].skin=sk;for(const q of C.t)q.time-=VS*co.v;co.solo0=-1;
 co.count=()=>co.solo0<0||co.solo0>=5; // quitté par son ami avant la vague 5 : la partie ne compte pas
 co.L.onCmd=coCmd;co.L.onSolo=()=>{co.solo0=C.t[me].wave;co.L.lag=0;$('wait').hidden=true;banner(`${esc(co.name)} est parti`,'L’ordinateur joue sa tour. Tu peux continuer',4)};
 closeM();start(C.t[me]);coBar();vsOpen(l,2)
}
function coBuy(i){const c=S.shop[i];if(!c||c.done||c.pend||S.gold<price(c))return snd('no');c.pend=1;co.L.cmd('b',[i,shopKey(S)]);snd('buy');sel=-1;renderShop()}
function coCmd(id,op,x,ok){
 const me=id===S.id;if(op==='b'&&!ok){const c=C0(id).shop[x?.[0]];if(c)c.pend=0;if(me)snd('no')}
 if(me&&op==='b'&&ok)S.ach=(S.ach||0)+1;if(me&&(op==='b'||op==='r'||op==='m')){if(op==='r')sel=-1;renderShop();if(ok&&S.market&&!mode)market()}
 if(op==='v'&&ok){closeM();snd('clear');banner('Seconde chance !',me?'Ennemis balayés, vos deux tours réparées':`${esc(co.name)} vous ramène tous les deux`,4)}
 if(op==='w'&&ok&&!me&&mode==='chance')$('gmsg').textContent=`${co.name} regarde la pub pour vous deux…`;
 if(op==='g'&&ok){snd('buy');banner(me?`${GIFT} or envoyés`:`+${GIFT} or`,me?`Pour ${esc(co.name)}`:`Cadeau de ${esc(co.name)}`)}
}
const C0=id=>co.C.t[id];
function coFrame(dt){
 const L=co.L;if(S.over){if(mode!=='end')finish();return}if(L.solo&&paused)return;
 acc+=dt*co.v;let n=Math.min(12,Math.floor(acc*30));if(!L.solo&&L.pk-co.C.tick>L.lag*2+4)n++; // en retard sur l'ami : on accélère un peu
 const d=L.step(n);acc=Math.max(0,acc-d/30);
 if(d<n&&!L.solo&&!S.over){acc=Math.min(acc,.07*co.v);co.w+=dt;if(co.w>.1&&animT-co.lagT>.6){co.lagT=animT;L.lag=Math.min(40*co.v,L.lag+3*co.v)}}else if(d)co.w=0;
 L.pump(performance.now());
 if(!L.solo){const here=NET.duo&&NET.duoPeers().some(p=>p.id===co.oid);if(here)co.seen=animT;else if(animT-co.seen>6)L.alone()}
 const e=$('wait'),v=co.w>1.2&&!L.solo;if(e.hidden===v)e.hidden=!v;if(v){$('vs').hidden=true;const h=`<p><b>En attente de ${esc(co.name)}…</b>Le combat reprend dès que son téléphone répond.</p>${co.w>12?'<button data-d="solo">Continuer sans attendre</button>':''}`;if(e._h!==h)e.innerHTML=e._h=h}
 if(L.bad&&!co.bad){co.bad=1;banner('Parties décalées','Vos deux écrans peuvent montrer un combat un peu différent',4)}
 const a=S.al;if(co.C.choix>0){if(mode!=='chance')chance();if(L.solo&&co.C.non[S.id])coopCmd(co.C,a.id,'n')}if(a.newRound){a.newRound=0;if(L.solo)coopCmd(co.C,a.id,'bot')}
 if(S.newRound){S.newRound=0;roundUI()}
 if(S.hurtT>0)snd('hit');if(S.over&&mode!=='end')finish()
}
function coTick(){
 const a=S.al,n=esc(co.name),q=S.note,p=a.note;
 if(q==='terre'){S.note=0;snd('end');banner('Ta tour est à terre !',`${n} doit tenir : elle se relève à la prochaine vague`,4)}else if(q==='releve'){S.note=0;banner('Ta tour se relève !','Avec la moitié de sa vie',3)}else if(q==='main'){S.note=0;banner('Main tendue',`${n} te rend de la vie`,2.5)}
 if(p){a.note=0;if(p==='terre'){snd('end');banner(`${n} est à terre !`,'Tiens jusqu’à la prochaine vague pour relever sa tour',4)}else if(p==='releve')banner(`${n} se relève !`,'',2.5)}
 const b=$('bGift');b.hidden=S.time<0&&!S.time;b.disabled=S.gold<GIFT;set('bGift',pic('_or')+' <span>Donner </span>'+GIFT);coBar()
}
function coBar(){const a=S.al,e=$('race');e.hidden=false;e.className='co';e.innerHTML=`<div${a.down?' class="off"':''}><span>${esc(co.name)}</span><b>${a.down?'à terre':`${fmt(a.gold)} or`}</b><i><i style="width:${Math.max(0,a.hp/maxHp(a))*100}%"></i></i></div>`}
// Fiche de l'ami : ce qu'il a acheté, pour se compléter
function coAmi(){
 if(mode)return;mode='ami';const a=S.al,bon=T5.split('').map(t=>`<div><span>${TN[t]}</span><b>+${Math.round((a.bon[t]*glob(a)-1)*100)} %</b></div>`).join('');
 modal(`<h2>${esc(co.name)}</h2><div class="st"><div><span>Vie</span><b>${fmt(a.hp)} / ${fmt(maxHp(a))}</b></div><div><span>Or</span><b>${fmt(a.gold)}</b></div>${bon}<div><span>Ennemis tués</span><b>${fmt(a.kills)}</b></div></div><h3>Son arsenal</h3>${a.w.map(w=>{const q=WEAPONS[w.i];return`<div class="wk">${picF(q.n)}<b class="${RC[q.r]}">${nm(q.n)}${w.n>1?` ×${w.n}`:''}</b><small>${TN[q.t]}</small></div>`}).join('')||'<p>Aucune arme pour l’instant.</p>'}<button class="big alt" data-a="close">Retour au combat</button>`)
}
function duoGrant(time,wave,p){const d=prog.duo,b=d.rr,x=time/ROUND*1.25-(10+b/DIV*1.6),n=Math.max(0,b+Math.round(x>=0?Math.min(150,10+x*7):Math.max(-40,x*4)));const nw=wave>d.bw;if(nw||wave===d.bw&&time>d.t){d.bw=wave;d.t=Math.floor(time);d.p=p}d.rr=n;d.g++;store.set('prog',prog);store.set('duorun',null);NET.saveDuo(duoRow());return{b,n,d:n-b,nw}}
function coEnd(){
 const ok=co.count()&&S.time>0,r=ok?duoGrant(S.time,S.wave,co.name):null,sum=q=>Object.values(q.dealt).reduce((a,b)=>a+b,0);store.set('duorun',null);$('race').hidden=$('wait').hidden=true;
 modal(`<h2>Vague ${S.wave}</h2>${r?`<div class="rk">${badge(r.n,1)}<span>${rname(r.n)} <b class="${r.d<0?'neg':'pos'}">${signe(r.d)} RR</b><small>${r.n} RR Duo</small><i class="pg"><i style="width:${rank(r.n).p*100}%;background:${rank(r.n).c}"></i></i></span></div>`:`<p><b class="gold2">Ton partenaire est parti trop tôt : la partie ne compte pas.</b></p>`}<p>Vos tours ont tenu ${clock(Math.max(0,S.time))}.${r?r.nw?' <b class="gold2">Nouveau record !</b>':` Ton record : vague ${prog.duo.bw}.`:''}</p>
 <table class="bd"><tr><th>Joueur</th><th>Dégâts</th><th>Tués</th><th>Chutes</th><th>Or donné</th></tr>${[S,S.al].map(q=>`<tr${q===S?' class="me"':''}><td>${esc(q===S?prog.name:co.name)}</td><td>${fmt(sum(q))}</td><td>${fmt(q.kills)}</td><td>${q.falls}</td><td>${fmt(q.gave||0)}</td></tr>`).join('')}</table>
 ${NET.duo?`<button class="big" data-d="salon">${NET.duo.auto?'Rejouer ensemble':'Retour au salon'}</button>${NET.duo.auto?'<button class="big alt" data-d="find">Chercher un autre partenaire</button>':''}`:''}<div class="two"><button data-d="endlad">Classement Duo</button><button data-d="leave">Menu principal</button></div>`)
}
function coQuit(){passXp(S);if(co.count()&&S.time>0&&!S.over)duoGrant(S.time,S.wave,co.name);co.L.solo||NET.duoPub({s:{g:co.gid,solo:1}});store.set('duorun',null);S.over=1;closeM();menu();const r=NET.duo;setTimeout(()=>{if(NET.duo===r)NET.duoLeave()},400)}
// Chaque joueur paie sa partie au lancement : on vérifie ici qu'il a de quoi, avant d'entrer dans un salon ou de chercher
const coPaye=f=>offre(()=>{if(mode!=='duo')duo();f()});
function duoActs(a){
 if(a==='create')coPaye(()=>duoEnter(Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join(''),1));
 if(a==='join'){const c=$('code').value.toUpperCase().replace(/[^A-Z]/g,'');c.length===4?coPaye(()=>duoEnter(c,0)):$('merr').textContent='Le code fait 4 lettres.'}
 if(a==='find'){if(mode==='end'){NET.duoLeave();closeM();menu()}if(mode==='duosalon'){duoFind();return}coPaye(duoFind)}if(a==='unq'||a==='inv'){NET.cqLeave();closeM();a==='inv'?duoActs('create'):duo()}
 if(a==='lad')duoLad();if(a==='back')duo();if(a==='go')NET.duoGo(vit());if(/^v[123]$/.test(a)){opts.cv=+a[1];store.set('opts',opts);if(mode==='duosalon'){NET.duoPub({v:vit()});duoSalon(1)}else if(mode==='cfile')cfUI()}if(a==='solo')co.L.alone();
 if(a==='salon'){closeM();menu();if(!mo.gr&&!energie().ok){NET.duoLeave();enInfo();return}NET.duoPub({st:'salon',s:null,rr:prog.duo.rr,sk:mySkin()});duoSalon()}
 if(a==='leave'||a==='endlad'){NET.duoLeave();closeM();menu();if(a==='endlad')duoLad()}
}
$('wait').onclick=e=>{const d=e.target.closest('[data-d]');if(d)duoActs(d.dataset.d)};
$('bGift').onclick=()=>{if(S.co&&S.gold>=GIFT&&!S.over)co.L.cmd('g');else snd('no')};
function metaEnd(){
 const o=META.data().bw,n=META.grant(S),m=META.data(),top=Object.entries(S.dealt).sort((x,y)=>y[1]-x[1]).slice(0,3);store.set('mrun',null);S.ecf=n;
 modal(`<h2>Vague ${S.wave}</h2><p>Tu as tenu ${clock(Math.max(0,S.time))}.${S.wave>o?' <b class="gold2">Nouveau record !</b>':` Ton record : vague ${m.bw}.`}</p><p class="ecl">${META.sh} <b>+${n}</b> éclats META</p>${n?doubler('Ae',`+${n} éclats META en plus`):''}${top.length?`<p>${fmt(S.kills)} ennemis tués. Tes meilleures armes : ${top.map(([k,v])=>`<b>${nm(k)}</b> (${fmt(v)})`).join(', ')}.</p>`:''}<button class="big" data-a="arbre">Améliorer mon arbre</button><button class="big alt" id="enR" data-a="again">Rejouer</button>`);enLine()
}
function finish(){const n=mode!=='end';finir();passFin();if(n)pubFin()}
function finir(){
 if(S.co){mode='end';snd('end');coEnd();return}
 if(S.kind==='meta'){mode='end';snd('end');metaEnd();return}if(S.kind==='gb'){gbFin();return}
 if(S.kind==='rank'){rkEnd();return}if(S.rap){rapEnd();return}
 const win=S.over===2,t=Math.max(0,S.time),race=isRace(),sim=S.kind==='sim';mode='end';save(1);snd(win?'win':'end');
 if(S.kind==='tuto'){if(win)prog.tu=1;sauve();suivi();tuShow();const run=store.get('crun',null);modal(`<h2>${win?'Tutoriel terminé !':'Ta tour est tombée'}</h2><p>${win?'Tu connais l’essentiel. Dans une vraie partie, tiens 15 minutes, puis bats Bidibula.':'Ce n’est qu’un essai : rien n’est compté. Recommence quand tu veux.'}</p>${deb()<4?'<button class="big" data-a="menu">Découvrir le menu</button>':''}${win?(run||deb()<4?'':'<button class="big" data-a="again">Jouer une vraie partie</button>'):`<button class="big${deb()<4?' alt':''}" data-a="tuto">Recommencer</button>`}${deb()<4?'':`<button class="big${win&&run?'':' alt'}" data-a="menu">Menu principal</button>`}`);return}
 if(S.kind==='try'){modal(`<h2>Fin de l’essai</h2><p>Cette partie ne compte pas dans le classement.</p><button class="big" data-a="try">Recommencer l’essai</button><button class="big alt" data-a="menu">Menu principal</button>`);return}
 if(!sim){prog.best[S.diff]=Math.max(prog.best[S.diff],Math.floor(t));checkSkins();store.set('prog',prog)}
 pub('fin');$('race').hidden=true;const top=Object.entries(S.dealt).sort((x,y)=>y[1]-x[1]).slice(0,3),nw=!race&&soloGrant(S),pl=race?0:soloPlace();
 modal(`<h2>${win?'Victoire !':`Vague ${S.wave}`}</h2><p>${win?'Tu as tenu 15 minutes et vaincu Bidibula.':`Tu as tenu ${clock(t)}.`} <b class="gold2">${sim?'Simulation : rien n’est enregistré.':race?'Partie entre amis : ton rang ne change pas.':nw?'Nouveau record !':''}</b>${race?'':` ${nw?'':`Ton record : vague ${prog.solo.bw}. `}${pl?`Classement mondial solo : ${nth(pl)}.`:''}`}</p>`+(race?`<div id="res">${board(NET.racers())}</div><button class="big" data-a="salon">Retour au salon</button><button class="big alt" data-a="leave">Menu principal</button>`:`${top.length?`<p>${fmt(S.kills)} ennemis tués. Tes meilleures armes : ${top.map(([k,v])=>`<b>${nm(k)}</b> (${fmt(v)})`).join(', ')}.</p>`:''}${win?'<button class="big" data-a="endless">Continuer en mode infini</button>':''}<button class="big${win?' alt':''}" id="enR" data-a="again">Rejouer</button><div class="two"><button data-a="lsolo">Classement</button><button data-a="menu">Menu principal</button></div>`));enLine()
}
// ---- partie classée : file d'attente, 8 joueurs, la place décide des RR ----
let rk=null;
const rrTab=()=>`<div class="rrt">${RRP.map((v,i)=>`<span>${i+1}${i?'e':'er'}<b class="${v<0?'neg':'pos'}">${signe(v)}</b></span>`).join('')}</div>`;
function ranked(){offre(()=>ranked1())}
function ranked1(){mode='file';if(!NET.sim)NET.qJoin(prog.rr);modal('');fileUI()}
function fileUI(){
 const l=NET.queued(),st=NET.qState(),n=st?.m?PLACES:Math.max(1,Math.min(PLACES,l.length)),no=!NET.room&&!NET.off,at=Math.floor((Date.now()-(l.find(p=>p.me)?.q||Date.now()))/1000);
 const html=`<h2>Partie classée <claude-share></claude-share></h2><p>8 joueurs, chacun sa tour, mêmes boutiques. Celui qui tient le plus longtemps gagne, et ta place décide de tes RR. La partie coûte ${EN_C} énergies, prises au lancement.</p>${rrTab()}
 ${no?`<p><b class="gold2">${NET.off?'Il faut être en ligne : cette version n’est pas reliée au serveur.':cnx()}</b></p>`:`<div class="qn"><b>${n}</b> / ${PLACES}<small>${st?.m?'Partie trouvée, elle se lance…':NET.off?'Hors ligne : des bots arrivent…':`Recherche de joueurs proches de ton rang, à ${ECART+ECART_S*Math.floor(at/5)*5} RR près…`}</small><i class="pg"><i style="width:${n/PLACES*100}%;background:#ffd76a"></i></i></div><div>${st?.m?'':l.slice(0,PLACES).map(p=>`<div class="lr${lrC(p)}">${badge(p.rr)}<span>${nomJ(p)}</span><em>${rname(p.rr)}</em></div>`).join('')}</div>`}
 <p>Après ${ATT_BOT} secondes, des bots de ton niveau complètent la partie. Ils portent l’insigne <i class="vipt bot">BOT</i>.</p><p>Tu peux accélérer : seul le temps de jeu tenu compte, rien ne change pour les autres. La pause n’arrête pas le combat.</p>${NET.dev?'<button class="big alt" data-a="rksim">Tester contre 7 ordinateurs<small>visible par toi seul, ne compte pas</small></button>':''}<button class="big alt" data-a="unq">${no?'Fermer':'Quitter la file'}</button>`;
 if($('mbox')._h!==html){$('mbox').innerHTML=html;$('mbox')._h=html}
}
function rankGo(g){
 if(!g.r||mode!=='file')return NET.leave();
 NET.qDone();NET.seen={};closeM();barOpen=0;const s=newGame(1,g.seed);s.kind='rank';s.clear=0;s.time-=VS;rk={ids:g.r,bots:NET.sim?[]:NET.bots(g.seed,g.b||0,g.rr||prog.rr),t0:performance.now(),lt:performance.now(),tg:0,k:0,w:{},o:{sim:!!NET.sim},chk:0};
 if(!NET.sim)depense();start(s);pub('jeu');rkSave();raceBar();vsOpen(rkRows().filter(p=>!p.gone),3)
}
// Temps de jeu tenu : c'est lui qui donne la place. Accélérer ne change donc rien pour les autres.
const rkT=(m=rk)=>m.T??Math.max(0,m.k/30-VS-PREP+(m.hate||0));
// Où en est un bot : il avance à son rythme, plus vite une fois ma partie finie, et tombe au temps prévu
function botRow(b,m){const n=performance.now(),s=((m.fin??n)-m.t0)/1000*b.v+(m.fin?(n-m.fin)/1000*30:0),t=Math.min(b.T,Math.max(0,Math.floor(s-VS-PREP*.7))),w=t?1+Math.floor(t/ROUND):0,x=t/b.T;return{id:b.id,bot:1,n:b.n,rr:b.rr,sk:b.sk,st:t>=b.T?'fin':'jeu',w,t,h:t>=b.T?0:x>.75?Math.max(.06,(1-x)*3.6):.92+.08*b.hx,inc:50+w*(6+Math.round(8*b.hx))+(w>8?(w-8)*25:0),dmg:Math.round(900*w*w*(1+b.hx)*Math.pow(1.13,w))}}
const rkRows=(m=rk)=>{const l=(m.h?m.h.rows():NET.racers()).filter(p=>m.ids.includes(p.id)).map(p=>p.me?{...p,t:rkT(m)}:p);for(const i of m.ids)if(!l.some(p=>p.id===i))l.push({id:i,n:'Joueur',rr:0,sk:0,st:'jeu',gone:1,w:0,t:0,h:0,inc:0,dmg:0,...(i==='me'?{me:1,...moi(),n:prog.name,rr:prog.rr,sk:mySkin(),st:m.T===undefined?'jeu':'fin',gone:0,w:m.wave||S.wave,t:rkT(m),h:Math.max(0,S.hp/maxHp(S)),inc:income(S),dmg:Math.round(Object.values(S.dealt).reduce((a,c)=>a+c,0))}:{})});return l.concat((m.bots||[]).map(b=>botRow(b,m)))};
// Éliminé : tour tombée, ou parti depuis 20 s, ou écran figé depuis 2 min
function rkOut(p,m=rk){if(p.st==='fin')return 1;const now=performance.now(),w=m.w[p.id]??={t:-1,at:now,g:0};if(p.t!==w.t){w.t=p.t;w.at=now}w.g=p.gone?w.g||now:0;return p.gone&&(m.o.sim||now-w.g>20000)||now-w.at>120000?1:0}
// Ma place si je m'arrête à ce temps : lo la meilleure possible, hi la pire (ceux qui jouent encore et n'ont pas atteint mon temps), s l'attente maximale
function rkPlace(m=rk){const t=rkT(m);let a=1,u=0,s=0;for(const p of rkRows(m))if(!p.me){if(p.t>t)a++;else if(!rkOut(p,m)){u++;s=Math.max(s,t-p.t)}}return{lo:a,hi:a+u,s}}
let lpM=null; // dernière partie classée terminée, rappelée au menu
const rkSave=()=>{if(!NET.sim)store.set('rankrun',{p:rkPlace().hi,w:S.wave})},nth=LG.ord;
const rkWin=()=>{if(S.over===2){checkSkins();endless(S);snd('win');banner('Bidibula est vaincu !','Le combat continue : celui qui tient le plus longtemps gagne',4)}};
function rkFrame(){
 rkWin(); if(S.over){if(mode!=='end')finish();return}
 const now=performance.now(),dt=(now-rk.lt)/1000;rk.lt=now;rk.tg+=dt*30*speed;let n=Math.min(20,Math.floor(rk.tg)-rk.k);
 while(n-->0){step(S,1/30);rk.k++;rk.hate=S.hate;if(S.newRound){S.newRound=0;roundUI()}rkWin();if(S.over)break}
 if(NET.sim)NET.simStep(dt);if(S.hurtT>0)snd('hit');
 if(!S.over&&now-rk.chk>500){rk.chk=now;rkSave();const t=rkT(),l=rkRows().filter(p=>!p.me);if(l.every(p=>rkOut(p)&&p.t<=t))S.over=3}
 if(S.over&&mode!=='end')finish()
}
function rkEnd(){
 mode='end';$('vs').hidden=true;rk.hate=S.hate;rk.T=rkT();rk.fin=performance.now();rk.wave=S.wave;lpM=rk;const sim=NET.sim;pub('fin');
 if(!sim){prog.best[1]=Math.max(prog.best[1],Math.floor(Math.max(0,S.time)));checkSkins()}
 rk.nw=!sim&&S.wave>prog.bw;rkSettle(rk);snd(rk.pl<5?'win':'end');$('race').hidden=true;
 modal(`<div id="rkt"></div><p id="rkw"></p><div id="rkb"></div><button class="big" id="enR" data-a="requeue">Rejouer</button><div class="two"><button data-a="rank">Classement</button><button data-a="leave">Menu principal</button></div>`);rkEndUI();enLine()
}
// Met à jour la place ; renvoie true quand elle est définitive
function rkSettle(m){
 const q=rkPlace(m),old=m.pl;if(!m.pl||q.hi<m.pl){m.pl=q.hi;grant(q.hi,m.wave,m.o)}m.lo=Math.min(q.lo,m.pl);m.s=q.s;m.done=m.lo===m.pl;
 if(!m.o.sim&&m===lpM){const lp={p:m.pl,lo:m.lo,d:m.o.d};if(JSON.stringify(prog.lp)!==JSON.stringify(lp)){prog.lp=lp;store.set('prog',prog)}}
 return m.done}
function rkEndUI(){
 if(!$('rkt'))return;rkSettle(rk);
 const r=rk.o,a=rank(r.b),b=rank(r.n),pl=rk.pl,set=(id,h)=>{const e=$(id);if(e._h!==h)e.innerHTML=e._h=h};
 set('rkt',`<h2>${!rk.done&&rk.s<4?'Ta tour est tombée':!rk.done?`Entre ${nth(rk.lo)} et ${nth(pl)}`:pl===1?'Victoire !':`${nth(pl)} place sur ${PLACES}`}</h2><div class="rk">${badge(r.n,1)}<span><b style="color:${b.c}">${b.n}</b> <b class="${r.d<0?'neg':'pos'}">${signe(r.d)} RR</b><small>${b.n!==a.n?(r.n>r.b?'Tu montes de rang !':'Tu descends d’un rang.'):b.next?`${r.n} RR, encore ${b.next} pour monter`:`${r.n} RR`}</small><i class="pg"><i style="width:${b.p*100}%;background:${b.c}"></i></i></span></div>
 ${NET.sim?'<p><b class="gold2">Simulation : rien n’est enregistré.</b></p>':''}<p>Tu as tenu ${clock(rk.T)}, vague ${S.wave}.${rk.nw?' <b class="gold2">Nouvelle meilleure vague !</b>':''}</p>`);
 set('rkw',rk.done?'':rk.s<4?'Calcul de ta place…':`Tu as <b class="${r.d<0?'neg':'pos'}">${signe(r.d)} RR</b> au minimum, et jusqu’à <b class="pos">${signe(Math.max(0,r.b+RRP[rk.lo-1])-r.b)} RR</b> si les autres tombent avant ${clock(rk.T)}. Réponse dans ${clock(Math.ceil(rk.s))} environ au plus tard. Tu peux partir : tes RR se mettront à jour.`);
 set('rkb',board(rkRows()))
}
// Parties quittées avant que la place soit définitive : suivies en arrière-plan
const late=[];
setInterval(()=>{for(let i=late.length-1;i>=0;i--){const m=late[i],p=m.pl,lo=m.lo,ok=rkSettle(m);if(demo&&(lo!==m.lo||p!==m.pl||ok))rankLine();if(ok){late.splice(i,1);m.h.close()}if(m.pl!==p||ok){if(!demo)banner(ok?`${nth(m.pl)} place`:`Au moins ${nth(m.pl)}`,`Partie classée précédente : ${signe(m.o.d)} RR`,3);pub()}}},1000);
function rkLeave(){if(S.kind==='rank'&&S.over&&rk&&!rk.h&&!rk.done){const h=NET.detach();if(h){rk.h=h;late.push(rk)}}return NET.leave()}
function checkSkins(){if(['try','sim','meta','tuto','coop','gb','rap'].includes(S.kind)||NET.sim)return;SKINS.forEach((s,i)=>{if(!prog.sk.includes(i)&&(s.win?S.won:s.at&&S.time>=s.at)&&s.ok(S)){prog.sk.push(i);store.set('prog',prog);if(!S.over)banner('Défi réussi !',`${s.n} débloquée`,3.5)}})}
function snap(){return Object.assign({},S,{E:[],P:[],F:[],N:[],boss:0,time:S.boss?(FINAL-1)*ROUND-3:S.time,wave:S.boss?FINAL-1:S.wave})}
function save(del){if(demo)return;if(S.co){if(co.count())store.set('duorun',del||S.over||S.time<=0?null:{time:S.time,wave:S.wave,p:co.name});return}if(S.kind==='meta'){store.set('mrun',del||S.over?null:snap());return}if(S.kind)return;store.set('crun',del||S.over?null:snap())}
function start(s){S=s;$('race').className='';s.ox??=0;$('wait').hidden=$('bGift').hidden=true;$('bSpeed').disabled=!!s.co;if(s.dealt.Pointes){s.dealt['Épines']=s.dealt.Pointes;delete s.dealt.Pointes} // parties d'avant la 1.17
 S.G=1;demo=0;paused=0;mode='';sel=-1;speed=1;$('bSpeed').textContent='×'+(s.co?co.v:1);$('menu').hidden=true;$('panel').hidden=false;$('hud').hidden=false;renderShop();tuShow();arret(0);resize();document.querySelector('nav [data-t=shop]').click();if(S.time<0)banner('Prépare ta défense','Achète tes premières armes')}
function menu(){
 demo=1;paused=1;mode='';S=newGame(0);arret(0);clTourne();
 $('menu').hidden=false;$('hud').hidden=$('panel').hidden=true;$('banner').classList.remove('on');
 const c=store.get('crun',null);$('bResumeC').hidden=$('bAband').hidden=!c;if(c)$('bResumeC').innerHTML=`Reprendre<small>partie solo, vague ${Number(c.wave)||1}</small>`;
 qLine();$('bMeta').innerHTML=`META${store.get('mrun',null)?'<small>en cours</small>':''}`;$('bMeta')._k=0;rankLine();enLine();pub('menu');$('race').hidden=true;etapes();tick();invite()
}
const qLine=()=>{const n=NET.queued().length,h=`<span><b>Partie classée</b><small>${n?`${Math.min(n,PLACES)}/${PLACES} en attente`:'gagne des rangs'}</small></span>`;if($('bPlay')._h!==h){$('bPlay').innerHTML=$('bPlay')._h=h;$('bPlay')._k=0;cout()}const c=NET.cqueued().filter(p=>!p.me).length,k=`<span>Coop${c?`<small>${c} en attente</small>`:''}</span>`;if($('bCoop')._h!==k){$('bCoop').innerHTML=$('bCoop')._h=k;$('bCoop')._k=0;cout()}};
$('ver').textContent=window.TS_VER||'';
// En solo, toujours en normal ; la difficulté ne se choisit que dans un salon (opts.d)
for(const [i,h] of[['bShop',bk('tresor',36)+'Boutique'],['bPass',bk('ticket',36)+'Pass'],['bSkins',pic('Tower Armor')+'Style'],['bBuild',mn(1,1,36)+'Builds'],['bHelp',mn(2,1,36)+'Aide']])$(i).innerHTML=h;
$('bAband').onclick=()=>abInfo();$('mAb').onclick=()=>abInfo(1);$('bPlay').onclick=ranked;$('bCasual').onclick=()=>play(1);$('bResumeC').onclick=()=>{const r=store.get('crun',null);if(r)start(r)};$('bSkins').onclick=()=>skins('tours');$('bRank').onclick=()=>ladder('rank');$('bMulti').onclick=multi;$('bHelp').onclick=aide;$('bGem').onclick=()=>{bRet=0;boutq('gem','')};$('bCoop').onclick=duo;$('bCompte').onclick=()=>monC(window.TSCompte&&!cpt.mail?'cpt':'pro');$('bGuild').onclick=()=>guilde('acc','');$('bRap').onclick=rapide;$('bTout').onclick=toutPrendre;$('bBuild').onclick=()=>builds('');$('bPub').onclick=()=>stop?enPause():cadeau();$('bShop').onclick=()=>{bRet=0;boutq(libre()?mo.cb||mo.co?'cof':'gratuit':'vip','')};$('bPass').onclick=()=>{bRet=0;pTab=misDu()&&!passDu().length?'mis':'rec';passe('')};
// Bouton retour d'Android : renvoie true si le jeu l'a traité
window.tsBack=()=>{if(mode==='lance')return true;if(deb()===1||mode==='pseudo'&&!psC)return false;if(mode==='pseudo'){closeM();return true}if(mode==='debut')return true;if(mode==='visite'){if(vN)visVa(-1);return true}if(mode==='chance'||mode==='relique'){return true}if(mode==='buildEd'){builds('');return true}if(mode==='offre'){closeM();return true}if(mode==='cls'){return true}if(mode==='duosalon'){duoActs('leave');return true}if(mode==='file'){multiActs('unq');return true}if(mode==='cfile'){duoActs('unq');return true}if(['duo','duolad','ami'].includes(mode)){closeM();return true}if(mode==='mlist'||mode==='mlad'||mode==='energie'||mode==='boutique'||mode==='pass'||mode==='coffre'){closeM();return true}if(META.on){closeMeta();return true}if(mode==='market'||mode==='end')return true;if(mode==='salon'||mode==='prev'){multiActs(mode==='prev'?'skins':'leave');return true}if(['compte','help','wiki','skins','pause','rank','multi','aband','mvip','builds','guilde','cadeau','pubj','tout','offreV'].includes(mode)){closeM();return true}if(!demo){pause();return true}return false};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('pagehide',()=>{if(mode==='chance'&&!S.co&&!pubK)finish();else save()});window.addEventListener('resize',()=>{resize();META.resize()});
window.addEventListener('keydown',e=>{if(e.key==='Escape')tsBack();if(!demo&&!mode&&/^[1-8]$/.test(e.key))doBuy(+e.key-1)});
// Alerte du boss : annonce 10 secondes avant, puis grand bandeau rouge, son grave et Bidibula qui surgit. Plus petite pour un mini boss.
let alV='',alT=0;
function alerte(dt){
 if(alT>0&&(alT-=dt)<=0)$('alerte').hidden=true;
 if(demo||S.gb||S.over){if(alT>0){alT=0;$('alerte').hidden=true}if(demo)alV='';return}
 const e=S.E.find(e=>e.boss)||S.E.find(e=>e.mini),k=e?e.boss?'b':'m'+e.mini:'',r=S.endless||S.boss?99:(FINAL-1)/(S.rap?RAP:1)*ROUND-S.time;
 if(!e&&r>0&&r<=10){if(alV!=='a'){alV='a';snd('alerte');banner('Bidibula approche !','Il arrive dans 10 secondes',3)}return}
 if(!k||k===alV){if(!k&&alV!=='a')alV='';return}
 alV=k;alT=e.boss?4.5:3.2;banT=0;$('banner').classList.remove('on');const d=$('alerte');
 d.innerHTML=`<i class="al"></i><div><canvas width="360" height="320"></canvas><p><small>${e.boss?'Dernier combat':'Mini boss'}</small><b>${e.boss?'Bidibula arrive !':MINI_N[e.mini]}</b><span>${e.boss?'Bats-le pour gagner la partie':'Bats-le pour choisir une relique'}</span></p></div>`;
 d.className=e.boss?'gros':'';d.hidden=true;void d.offsetWidth;d.hidden=false;
 const c=d.querySelector('canvas').getContext('2d');foe(c,e.th,e.boss?4:e.role,3,e.boss?165:180,306,e.boss?278:262);snd(e.boss?'boss':'alerte')}
function roundUI(){S.kgV=(S.killG||0)-(S.kg0||0);S.kg0=S.killG||0;passXp(S,0);sel=-1;renderShop();save();checkSkins();snd('round');S.boss||banner('Vague '+vg(S),S.theme===14?'Chariots d’or : détruis-les avant qu’ils partent':newArmy(S.wave)>0?`${WAVES[newArmy(S.wave)][0]} : nouvelle armée !`:armies(S.wave)<3?ARMY.slice(0,armies(S.wave)).map(i=>WAVES[i][0]).join(' et '):`${armies(S.wave)} armées mélangées`);const mi=S.mn?.[0]>S.wave-(S.rap?RAP:1);if(mi)banner('')}
function frame(t){
 const dt=Math.min(.1,(t-last)/1000||0);last=t;
 tuTick();if(S.co&&!demo)coFrame(dt);else if(S.kind==='rank'&&!demo)rkFrame();else if(!paused&&!stop&&!tuHold()){acc+=dt*(demo?1:speed);let n=0;while(acc>=1/30&&n<14){step(S,1/30);acc-=1/30;n++;if(S.newRound){S.newRound=0;if(!demo)roundUI();if(paused)break}if(S.relq)break}
  if(n>=14)acc=0;if(S.hurtT>0)snd('hit');
  if(S.over&&!demo&&mode!=='end')chOk()?chance():finish()}
 if(S.relq&&!demo&&!S.over&&!mode)relique();
 chTick(dt);if(!paused&&!stop||S.co||S.kind==='rank')alerte(dt);cursDraw();
 if(NET.sim&&(S.kind!=='rank'||S.over))NET.simStep(mode==='end'?dt*6:paused?0:dt*speed);
 if(banT>0&&(banT-=dt)<=0)$('banner').classList.remove('on');
 slow+=dt;if(slow>.15&&!demo){slow=0;tick()}
 pubT+=dt;if(pubT>1){pubT=0;if(demo||mode==='end')enLine();if(mode==='end'&&S.kind==='rank')rkEndUI();if(!demo&&!S.over){pub('jeu');raceBar();if(S.co)save();if(mode==='aband'&&S.kind==='rank'&&$('abl'))$('abl').innerHTML=rkPerte()}}
 animT+=dt;if(['rank','cls','guilde','skins','prev','boutique','pass','coffre'].includes(mode))skinAnim();vsTick();
 if(META.on)META.draw(dt,mayUse(opts.skin)?opts.skin:0);else draw();requestAnimationFrame(frame)
}
Object.assign(NET,{on:netChange,onRow:netRow,onMeta:metaNet,onDuo:duoNet,onDuoRow:duoTake,onSoloRow:soloTake,onGo:g=>g.r?rankGo(g):raceGo(g)});
store.set('race',null); // avant la 1.25, une partie entre amis interrompue comptait pour le rang
{const r=store.get('rankrun',null);if(r){const p=Math.min(PLACES,Math.max(1,Number(r.p)||PLACES)),o=grant(p,Number(r.w)||1);prog.lp={p,lo:p,d:o.d};store.set('prog',prog)}} // page fermée en pleine partie classée
{const r=store.get('run',null),c=store.get('crun',null);if(r){if(!c||r.time>c.time)store.set('crun',{...r,cas:1,rr0:undefined});store.set('run',null)}} // ancienne partie classée en solo : elle continue en partie solo
{const r=store.get('duorun',null);if(r)duoGrant(r.time,r.wave,r.p)}
if(lsG('deb')===null)store.set('deb',lsG('prog')===null?1:9);menu();gemTake();NET.init();setTimeout(()=>suivi(),6000);

const hot=window.claude?.hot;hot?.snapshot?.(()=>{if(S.kind==='rank')store.set('rankrun',null);return{run:demo||S.over||S.co||S.kind==='rank'?null:snap()}});hot?.ready?.(d=>{if(d?.run){start(d.run);pause()}});
loadArt().then(()=>{if(!demo)resize();document.body.classList.add('ok');cptInit();requestAnimationFrame(frame)});
window.TS={render:renderShop,get co(){return co},get S(){return S},set speed(v){speed=v},finish};
}
