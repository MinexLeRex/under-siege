// Un tir différent par arme : motif, traînée et impact. Dessin seulement, aucun effet sur les dégâts.
// m = case de tirs.webp ('i' = icône de l'arme), r = angle propre du dessin, s = taille, spin = tourne, droit = ne tourne pas, inc = penche au plus de cet angle, v = dessin retourné, lob = tir en cloche, p = traînée, c = couleur
// a = effet au sol d'une attaque de zone, w = forme d'une onde, z = forme d'un tir instantané, o = effet autour de la tour
const Q4=.785,TIR={
 'Throwing Axes':{m:1,spin:1,c:'#dfe6f2'},Quills:{m:2,n:3,c:'#f0e2c0'},Shocker:{z:'ec',c:'#ffd84a'},'Shockwave Axe':{w:'choc',c:'#5cb4ff'},Thorn:{m:3,p:'petale',c:'#8fbf3c'},'Holy Bolt':{a:'sacre',c:'#ffe27a'},'Seeker Axe':{m:'i',spin:1,c:'#fff3d0'},'Flame Pillar':{a:'flamme',c:'#ff8a2e'},'Storm Hammer':{m:'i',spin:1,p:'elec',c:'#5cb4ff'},'Net Thrower':{m:'i',r:-1.57,s:1.5,c:'#b9a888'},'Poison Spear':{m:'i',r:Q4,s:1.4,p:'poison',c:'#86e03a'},'Ale Launcher':{m:'i',lob:1,spin:.4,p:'mousse',c:'#ffe9b0'},'Ice Spears':{m:4,p:'givre',c:'#9be8ff'},Firebreather:{w:'feu',c:'#ff7a1e'},'Bouncing Shield':{m:'i',spin:.5,c:'#ffc95c'},Impaler:{w:'pics',c:'#dfe6f2'},'Chain Heal':{z:'soin',c:'#ffe27a'},Entangler:{m:'racine',c:'#8a6236'},
 Bow:{m:0,c:'#f0e2c0'},'Poison Bow':{m:30,p:'poison',c:'#86e03a'},'Moon Glaive':{m:5,spin:1,c:'#cfe4ff'},'Frost Bow':{m:31,p:'givre',c:'#9be8ff'},'Fire Bow':{m:32,p:'feu',c:'#ff8a2e'},Serpent:{m:34,inc:.6,s:1.25,onde:1,c:'#8fc93a'},Poisonspitter:{m:16,s:.7,p:'poison',c:'#86e03a'},Slicerglaive:{w:'lame',c:'#dfe6f2'},'Glaive Thrower':{m:6,spin:1,s:1.5,c:'#dfe6f2'},Splasher:{m:17,r:3.14,p:'eau',c:'#4fe0c0'},Knives:{o:'couteaux',c:'#dfe6f2'},Basher:{m:'i',spin:1,c:'#c9d2e0'},'Ice Bolt':{m:'i',r:Q4,s:1.25,p:'givre',c:'#9be8ff'},Lavaspitter:{m:18,s:.75,spin:.5,p:'feu',c:'#ff6a1a'},'Poison Glaive':{m:'i',spin:1,p:'poison',c:'#86e03a'},Ballista:{m:8,s:1.5,c:'#e0b878'},'Wind Spear':{m:9,r:.7,s:1.5,p:'vent',c:'#d8f4ff'},
 'Magic Missile':{m:10,spin:1,c:'#4aa4ff'},'Living Spittle':{m:'i',droit:1,p:'eau',c:'#4aa4ff'},'Living Ice':{m:'i',r:1.57,p:'givre',c:'#9be8ff'},Soulstealer:{m:11,r:.35,c:'#b47aff'},'Magic Claw':{m:12,s:1.2,c:'#4aa4ff'},'Magic Bolt':{m:13,s:1.2,p:'elec',c:'#6cc4ff'},'Arcane Ball':{m:'i',c:'#b45cff'},'Lightning Generator':{z:'ec',c:'#5cb4ff'},'Arcane Blaster':{m:14,r:.62,s:1.4,c:'#6cc4ff'},'Living Water':{w:'eau',c:'#3fb4e8'},'Spell Glaive':{m:'i',spin:1,c:'#b45cff'},Icebreather:{w:'givre',c:'#9be8ff'},'Phoenix Claw':{m:'i',r:-2.36,v:-1,s:1.35,p:'feu',c:'#ff8a2e'},'Flame Generator':{m:15,s:1.5,spin:.3,p:'feu',c:'#ff6a1a'},'Ice Generator':{o:'givre',c:'#9be8ff'},'Storm Generator':{a:'orage',c:'#8fc4ff'},
 Boulder:{m:20,lob:1,spin:.5,p:'fumee',c:'#b0a89c'},'Mortar Launcher':{m:21,lob:1,p:'fumee',c:'#ffb35c',b:12},'Steam Cannon':{z:'vapeur',c:'#eef2f6'},'Missile Barrage':{m:24,r:.52,p:'fumee',c:'#ff9a3c',b:12},Bombs:{m:22,lob:1,spin:.25,c:'#ffb35c',b:12},'Blood Bomb':{m:'i',lob:1,spin:.4,p:'sang',c:'#e02a3a'},'Healing Sprayer':{m:36,s:.8,p:'brume',c:'#7fe06a'},'Cluster Rockets':{a:'roquettes',c:'#ff9a3c'},'Poison Bomb':{m:'i',lob:1,spin:.4,p:'poison',c:'#6fe02a'},Meatapult:{m:25,lob:1,spin:1,s:1.3,c:'#e07a4a'},'Bouncy Cannonball':{m:21,hop:1,c:'#c9d2e0'},'Frost Bomb':{m:'i',lob:1,spin:.3,p:'givre',c:'#9be8ff'},'Liquid Fire Hurler':{m:'i',lob:1,spin:.4,p:'feu',c:'#ff8a2e'},'Tesla Gun':{z:'ec2',c:'#ffe27a'},'Spikewheel Launcher':{w:'roue',c:'#ff8a2e'},'Overloaded Catapult':{m:20,lob:1.8,spin:.6,p:'fumee',c:'#b0a89c'},'Goblin Land Mines':{b:12,c:'#ff8a3c'},
 'Chaos Orb':{m:'i',spin:.4,c:'#6fe03a'},'Demon Eye':{m:'i',s:1.2,droit:1,c:'#6fe03a'},'Chaos Claw':{m:19,s:1.2,c:'#7fe83a'},'Death Coil':{m:'i',droit:1,p:'vent',c:'#4fe05a'},'Chaos Heart':{m:'i',droit:1,s:1.2,p:'feuvert',c:'#7fe83a'},'Chaos Web':{m:'i',s:1.5,spin:.3,c:'#a8ffb0'},'Poison Cloud':{a:'nuage',c:'#8fc04a'},'Chaos Swarm':{w:'chauves',c:'#6fe03a'},Immolation:{o:'feuvert',c:'#7fe83a'},Crippler:{m:'i',r:1.57,s:1.4,c:'#4fa04a'},'Death Generator':{m:28,s:1.2,c:'#6fe03a'},'Chaos Skulls':{m:26,s:.85,droit:1,c:'#6fe03a'},'Blight Aura':{o:'rune',c:'#6fe03a'},'Inferno Stone':{a:'meteore',c:'#6fe03a'},'Chaotic Spirit':{m:'i',droit:1,c:'#4fe08a'},Parasite:{z:'parasite',c:'#5fa83a'},
 'Hache fraternelle':{m:29,spin:1,s:1.2,c:'#ffd25c'},'Flèches jumelles':{m:33,c:'#e8d24a'},'Arc de liaison':{z:'ec2',c:'#c46cff'},'Canon à deux mèches':{m:23,lob:1,spin:.25,c:'#ff9a3c',b:12},'Pacte du chaos':{m:'i',droit:1,p:'sang',c:'#4fe05a'}};
const TEINTE={};
// Case d'une planche recolorée, gardée en mémoire
function teinte(im,c,s,col){const k=im+c+col;if(TEINTE[k])return TEINTE[k];const t=document.createElement('canvas');t.width=t.height=s;const q=t.getContext('2d'),n=IMG[im].width/s,d=()=>q.drawImage(IMG[im],c%n*s,Math.floor(c/n)*s,s,s,0,0,s,s);d();q.globalCompositeOperation='hue';q.fillStyle=col;q.fillRect(0,0,s,s);q.globalCompositeOperation='destination-in';d();return TEINTE[k]=t}
// v : outils de la partie { X, Y, KY, us() taille d'un monstre, sc() échelle, top() haut de la tour, glow, zig, T() }
function tirsDe(g,v){
 const spr=(c,x,y,s,r=0,f=1)=>{if(!(s>0))return;g.save();g.translate(x,y);if(r)g.rotate(r);if(f<0)g.scale(1,-1);g.drawImage(IMG.tirs,c%10*128,Math.floor(c/10)*128,128,128,-s/2,-s/2,s,s);g.restore()};
 const ico=(n,x,y,s,r=0,f=1)=>{const k=ICO[n];g.save();g.translate(x,y);if(r)g.rotate(r);if(f<0)g.scale(1,-1);g.drawImage(IMG.icones,k[1]*96,k[0]*96,96,96,-s/2,-s/2,s,s);g.restore()};
 // effet : ax, ay = point d'accroche dans la case (0 à 1)
 const eff=(c,x,y,w,h=w,o={})=>{if(!(w>0&&h>0))return;g.save();g.translate(x,y);if(o.r)g.rotate(o.r);if(o.f<0)g.scale(1,-1);if(o.fx)g.scale(-1,1);const px=-w*(o.ax??.5),py=-h*(o.ay??.5);if(o.col)g.drawImage(teinte('effets',c,256,o.col),px,py,w,h);else g.drawImage(IMG.effets,c%4*256,Math.floor(c/4)*256,256,256,px,py,w,h);g.restore()};
 const bulle=(x,y,r,c)=>{g.fillStyle=c;g.strokeStyle='rgba(20,12,30,.7)';g.lineWidth=.8;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke()};
 const CO={poison:'#86e03a',sang:'#e02a3a',eau:'#5ad0ff'};
 // une particule de traînée ; q va de 0 (neuve) à 1 (éteinte)
 const grain=(p,x,y,q,i,c)=>{const u=v.us(),a=g.globalAlpha,j=Math.sin(i*5.3+v.T()*9)*u*.12;g.globalAlpha=a*(1-q);
  if(p==='feu'||p==='feuvert')v.glow(x,y+j,u*(.3-.12*q),p==='feu'?i%2?'#ffb02e':'#ff5a14':'#7fe83a');
  else if(p==='givre')spr(35,x,y+j,u*.3,v.T()*3+i);else if(p==='petale')spr(38,x,y+j,u*.28,v.T()*6+i*2);
  else if(p==='fumee'||p==='mousse'||p==='brume'){g.globalAlpha=a*(1-q)*.75;spr(37,x,y+j,u*(.3+.3*q),i*2)}
  else if(CO[p])bulle(x,y+j+q*u*.12,u*(.07+.03*(i%2)),p==='eau'?c:CO[p]);
  g.globalAlpha=a};
 const trait=(x0,y0,x1,y1,c,w)=>{const a=g.globalAlpha;g.strokeStyle=c;for(const[k,o]of[[2.4,.28],[1,.75]]){g.globalAlpha=a*o;g.lineWidth=w*k;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}g.globalAlpha=a};
 // projectile en vol ; x,y = écran, au sol ; H = hauteur de départ sur la tour. Il file tout droit, à l'écran, du haut de la tour au corps de l'ennemi.
 function vol(p,n,x,y,H){
  const t=TIR[n]||{m:10,c:'#fff'},u=v.us(),T=v.T()+(p.x+p.y)*.001,sol=y,hb=u*.35,reb=p.seen&&p.seen.length>1,s=Math.max(20,u*.82)*(t.s||1),ox=p.ox||0,d0=Math.hypot(p.x-ox,p.y),re=Math.hypot(p.tx-p.x,p.ty-p.y),k=d0/(d0+re||1);
  let dx=Math.cos(p.a),dy=Math.sin(p.a)*v.KY;
  if(t.m!=='racine'){ // direction vue à l'écran : vers le corps de l'ennemi, avec la descente depuis la tour (après un rebond, le tir reste à hauteur d'ennemi)
   y-=reb?hb:H+(hb-H)*k;const ex=v.X(p.tx)-x,ey=v.Y(p.ty)-hb-y;if(Math.hypot(ex,ey)>u*.5){dx=ex;dy=ey}else if(!reb){dx=x-v.X(ox);dy=y-v.Y(0)+H}}
  if(!(dx||dy))dx=1;
  const bx=x,by=y,x0=v.X(ox),y0=v.Y(0)-H,cl=(t.lob||0)*u*1.5;
  if(cl){y-=Math.sin(k*3.14)*cl;if(k>.02){dx=(bx-x0)/k;dy=(by-y0)/k-Math.cos(k*3.14)*3.14*cl}}else if(t.hop)y-=Math.abs(Math.sin(re*v.sc()*.05))*u*.7;if(t.onde)y+=Math.sin(T*16)*u*.12;
  const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const a=Math.atan2(dy,dx),f=(dx<0?-1:1)*(t.v||1);
  if(t.m==='racine'){ // la racine court au sol et sort de terre sous l'ennemi
   g.lineJoin='round';for(const[w,c]of[[u*.17,'#2a1a10'],[u*.1,'#8a6236']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();const y0=v.Y(0);for(let i=0;i<=12;i++){const q=i/12;g.lineTo(x0+(x-x0)*q-dy*Math.sin(q*16)*u*.12,y0+(sol-y0)*q+dx*Math.sin(q*16)*u*.12)}g.stroke()}eff(9,x,sol+u*.12,u*.95,u*.95,{ay:.95});return}
  const L=Math.min(u*1.25,d0*v.sc());
  if(t.p==='vent'){g.strokeStyle=t.c;g.lineWidth=1.6;for(const ph of[0,3.14]){g.globalAlpha=.7;g.beginPath();for(let i=0;i<=14;i++){const q=i/14,w=Math.sin(q*9+ph-T*14)*u*.17*q;g.lineTo(x-dx*q*L-dy*w,y-dy*q*L+dx*w)}g.stroke()}g.globalAlpha=1}
  else if(t.p==='elec'){g.globalAlpha=.9;v.zig(x-dx*L,y-dy*L,x,y,t.c,2.2,9);g.globalAlpha=1}
  else if(t.p&&t.p!=='elec')for(let i=4;i>0;i--){let px=x-dx*L*i/4,py=y-dy*L*i/4;if(cl){const q=Math.max(0,k-L*i/4/l);px=x0+(bx-x0)*q/(k||1);py=y0+(by-y0)*q/(k||1)-Math.sin(q*3.14)*cl}grain(t.p,px,py,i/5,i,t.c)}
  else trait(x-dx*L,y-dy*L,x,y,t.c,Math.max(2,u*.08));
  const i_=t.inc&&Math.max(-t.inc,Math.min(t.inc,Math.asin(dy))),r=t.spin?T*12*t.spin*f:t.droit?0:t.inc?f<0?Math.PI-i_:i_:a+(t.r||0)*f,ff=t.spin||t.droit?1:f,put=(X,Y)=>t.m==='i'?ico(n,X,Y,s,r,ff):spr(t.m,X,Y,s,r,ff);
  if(t.m===26||t.m===28||n==='Arcane Ball'||n==='Demon Eye'){g.globalAlpha=.7;v.glow(x,y,s*.75,t.c);g.globalAlpha=1}
  if(t.n)for(let i=0;i<t.n;i++){const w=(i-(t.n-1)/2)*u*.24;put(x-dy*w-dx*Math.abs(w),y+dx*w-dy*Math.abs(w))}else put(x,y)
 }
 // éclaboussure d'impact, selon l'arme ; rend false si l'arme n'en a pas
 function choc(n,x,y,w,a){
  const t=TIR[n];if(!t)return false;const c=t.b||(t.p==='feu'?12:t.p==='givre'?13:['poison','sang','eau','feuvert'].includes(t.p)?14:0);g.globalAlpha=a;
  if(c)eff(t.p==='feuvert'?12:c,x,y,w,w,{col:t.p==='sang'?'#e02a3a':t.p==='eau'?t.c:t.p==='feuvert'?'#7fe83a':0,ay:c===14?.72:.5});
  else if(['fumee','mousse','brume'].includes(t.p))for(let i=0;i<5;i++){const q=i*1.26;spr(37,x+Math.cos(q)*w*.24*(1.4-a),y+Math.sin(q)*w*.2*(1.4-a),w*.5,q)}else return false;
  return true}
 // onde depuis la tour ; rend false si le dessin d'origine suffit
 function onde(f,k,a){
  const t=TIR[f.n],w=t&&t.w;if(!w)return false;const u=v.us(),R=f.r*v.sc(),x=v.X(f.x),y=v.Y(0),cx=Math.cos(f.a),cy=Math.sin(f.a)*v.KY,an=Math.atan2(cy,cx),l=Math.hypot(cx,cy),fl=cx<0?-1:1,pt=(d,da=0)=>[x+Math.cos(f.a+da)*d,y+Math.sin(f.a+da)*v.KY*d],go=.25+.75*Math.sqrt(k);
  if(w==='choc'){g.strokeStyle='#2a2038';g.lineWidth=2;g.globalAlpha=a*.8;for(let i=-2;i<3;i++){const A=i*.13,p=pt(R*go*.72,A),q=pt(R*go*.84,A+.05),z=pt(R*go*.97,A-.02);g.beginPath();g.moveTo(...p);g.lineTo(...q);g.lineTo(...z);g.stroke()}return false}
  g.globalAlpha=Math.min(1,a*1.7);
  if(w==='feu'||w==='givre'){const L=R*l*(.45+.6*Math.sqrt(k));eff(w==='feu'?4:5,x,y-u*.3,L,L*1.05,{r:an,f:fl,ax:0})}
  else if(w==='eau')for(const A of[-.22,.22,0]){const p=pt(R*go*(A?.9:1),A);eff(10,p[0],p[1],u*1.5*(.7+.5*k),0||u*1.5*(.7+.5*k),{ay:.7,fx:cx<0})}
  else if(w==='lame'){const p=pt(R*go),s=R*.75*(.5+.6*k);eff(11,p[0],p[1],s,s*1.15,{r:an,f:fl,ax:.85})}
  else if(w==='pics')for(let i=1;i<=5;i++){const q=Math.min(1,Math.max(0,k*7-i));if(q>0){const p=pt(R*i/5,(i%2?-.06:.06));eff(8,p[0],p[1]+u*.15,u*.95,u*(.35+.7*q),{ay:.93})}}
  else if(w==='chauves'){v.glow(...pt(R*go*.8),u*.9,t.c);for(let i=0;i<9;i++){const q=go*(.5+.5*((i*37)%9)/9),p=pt(R*q,((i*5)%9-4)*.075);spr(27,p[0],p[1]-u*.35+Math.sin(v.T()*16+i)*u*.08,u*(.5+.1*(i%3)))}}
  else if(w==='roue'){const d=R*Math.min(1,k*1.15);for(let i=7;i>0;i--){const q=Math.max(0,d-i*u*.26),p=pt(q);g.globalAlpha=a*(1-i/9);v.glow(p[0],p[1]-u*.1,u*.27,i%2?'#ffb02e':'#ff5a14')}g.globalAlpha=Math.min(1,a*3);const p=pt(d);ico(f.n,p[0],p[1]-u*.3,u*.95,v.T()*16*fl)}
  return true}
 // autour de la tour
 function autour(f,k,a,front){
  const t=TIR[f.n];if(!t||!t.o)return;const u=v.us(),r=f.r*v.sc(),x=v.X(f.x),y=v.Y(0);
  if(t.o==='rune'){if(!front){g.globalAlpha=a*.9;eff(15,x,y,r*2.1,r*2.1*1.35)}return}if(!front)return;
  const n=t.o==='couteaux'?12:Math.min(18,Math.round(r/u*3)+6);for(let i=0;i<n;i++){const A=i*6.283/n+(f.r%7),q=t.o==='couteaux'?.15+.85*k:.35+.6*((i*5)%n)/n,px=x+Math.cos(A)*r*q,py=y+Math.sin(A)*r*q*v.KY;g.globalAlpha=Math.min(1,a*1.8);
   if(t.o==='couteaux')spr(7,px,py-u*.2,u*.8,Math.atan2(Math.sin(A)*v.KY,Math.cos(A)));else if(t.o==='givre')eff(13,px,py-u*.1,u*.85*(.5+.6*k));else eff(0,px,py+u*.1,u*.75,u*(.6+.5*Math.sin(k*3.14)),{ay:.95,col:'#7fe83a'})}}
 // attaque de zone qui tombe sur l'ennemi
 function zone(f,k,a,x,y){
  const t=TIR[f.n],z=t&&t.a;if(!z)return false;const u=v.us(),r=Math.max(u*.8,f.r*v.sc()),p=Math.min(1,k*5);g.globalAlpha=Math.min(1,a*2);
  if(z==='flamme')eff(0,x,y+u*.2,u*1.7,u*2.5*(.4+.6*p)*(1+.06*Math.sin(v.T()*30)),{ay:.96});
  else if(z==='sacre')eff(1,x,y+u*.25,u*2.1*(.6+.4*p),u*3.4,{ay:.96});
  else if(z==='nuage'){const s=r*1.9*(.5+.5*Math.sqrt(k));eff(2,x,y+r*.25,s,s,{ay:.88})}
  else if(z==='orage'){const s=Math.min(r*1.2,u*4.5);eff(3,x,y+s*.08,s,s,{ay:.95})}
  else if(z==='meteore'){if(k<.4){const q=1-k/.4;for(let i=5;i>=0;i--)v.glow(x-(q+i*.07)*u*2.6,y-(q+i*.07)*u*4,u*(.55-i*.06),i%2?'#3fc01e':'#c8ff5a');ico(f.n,x-q*u*2.6,y-q*u*4,u*1.5,k*8)}else{const q=(k-.4)/.6;g.globalAlpha=1-q;const s=r*2*(.6+.5*q);eff(12,x,y-u*.2,s,s,{col:'#7fe83a'})}}
  else if(z==='roquettes'){for(let i=0;i<4;i++){const ex=x+Math.cos(i*1.9+f.x)*r*.55,ey=y+Math.sin(i*1.9+f.x)*r*.4,q=(k-.08*i)/.45;if(q<0)continue;if(q<1)spr(24,ex-(1-q)*u*1.1,ey-(1-q)*u*3.2,u*.7,1.75);else{const e=(q-1)/1.2;g.globalAlpha=Math.max(0,1-e);eff(12,ex,ey-u*.1,u*1.3*(.6+.6*e))}}}
  return true}
 // tir instantané
 function eclair(f,k,a,x,y,x2,y2){
  const t=TIR[f.n],z=t&&t.z;if(!z)return false;const u=v.us();
  if(z==='ec'||z==='ec2'){v.zig(x,y,x2,y2,t.c,4,15);if(z==='ec2')v.zig(x,y,x2,y2,'#5cb4ff',2.6,20);return true}
  const dx=x2-x,dy=y2-y,l=Math.hypot(dx,dy)||1,an=Math.atan2(dy,dx),fl=dx<0?-1:1;
  if(z==='soin'){g.strokeStyle=t.c;const q=i=>[x+dx*i,y+dy*i-Math.sin(i*3.14)*u*.5];for(const[w,o]of[[9,.3],[3.5,.95]]){g.globalAlpha=a*o;g.lineWidth=w;g.beginPath();for(let i=0;i<=10;i++)g.lineTo(...q(i/10));g.stroke()}g.globalAlpha=Math.min(1,a*1.6);for(let i=1;i<4;i++)spr(36,...q((i/4+k*.3)%1),u*.34);return true}
  if(z==='vapeur'){g.globalAlpha=Math.min(1,a*1.4);const L=l*(.55+.5*Math.min(1,k*2));eff(6,x,y,L,Math.max(u*1.1,L*.55),{r:an,f:fl,ax:0});for(let i=0;i<4;i++)spr(37,x2+Math.cos(i*1.6)*u*.35*k,y2+Math.sin(i*1.6)*u*.3*k,u*.6,i);return true}
  const q=Math.min(1,k*1.4);for(let i=3;i>0;i--)grain('poison',x+dx*Math.max(0,q-i*.08),y+dy*Math.max(0,q-i*.08),i/5,i,t.c);g.globalAlpha=Math.min(1,a*3);ico(f.n,x+dx*q,y+dy*q,u*.95,an,fl);return true}
 // rayon continu : ce qui circule dedans
 function rayon(n,x,y,x2,y2){const u=v.us(),l=Math.hypot(x2-x,y2-y),m=Math.max(2,Math.min(7,Math.floor(l/(u*.7))));for(let i=0;i<m;i++){let q=(i/m+v.T()*1.3)%1;if(n==='Healthstone')q=1-q;const X=x+(x2-x)*q,Y=y+(y2-y)*q;if(n==='Healthstone')spr(36,X,Y+Math.sin(q*12)*u*.13,u*.34);else if(n==='Ice Beam')spr(35,X,Y+(i%2?-1:1)*u*.16,u*.3,v.T()*4);else ico(n,X,Y,u*.4)}}
 return{spr,ico,eff,vol,choc,onde,autour,zone,eclair,rayon}
}
if(typeof module!=='undefined')globalThis.TIR=TIR;
