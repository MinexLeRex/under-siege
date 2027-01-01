// Images : planches générées puis découpées par ../art-source/make.py ; petits symboles en SVG.
const IC={
 roue:'M19.2 10.1L22.4 10.2L22.4 13.8L19.2 13.9L18.4 15.7L20.7 18.1L18.1 20.7L15.7 18.4L13.9 19.2L13.8 22.4L10.2 22.4L10.1 19.2L8.3 18.4L5.9 20.7L3.3 18.1L5.6 15.7L4.8 13.9L1.6 13.8L1.6 10.2L4.8 10.1L5.6 8.3L3.3 5.9L5.9 3.3L8.3 5.6L10.1 4.8L10.2 1.6L13.8 1.6L13.9 4.8L15.7 5.6L18.1 3.3L20.7 5.9L18.4 8.3ZM12 8.4a3.6 3.6 0 1 0 0 7.2a3.6 3.6 0 1 0 0 -7.2Z',jouer:'M7 4L20 12L7 20Z',pause:"M5 3h5v18H5zM14 3h5v18h-5z",
 play:"M5 2l16 10L5 22z",
 snd:"M3 8h5l6-6v20l-6-6H3zM17 7c3 3 3 7 0 10z",
 mute:"M3 8h5l6-6v20l-6-6H3z",
 orb:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8 7c1-2 4-2 5-1-3 0-5 2-6 5-1-1 0-3 1-4z"
};
const icon=(k,c='currentColor')=>{const d=IC[k]||IC.orb;return d[0]==='~'?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d.slice(1)}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="${c}" fill-rule="evenodd"/></svg>`};
// Tours : nom et défi d'origine de la carte
const only=t=>S=>S.types[t]&&!Object.keys(S.types).some(k=>k.length===1&&k!==t);
const weap=S=>S.w.length&&!S.types.K;
const M8=480,SKINS=[
 {n:'Tour de guet',c:'Tour de départ',pt:0,ok:()=>1},
 {n:'Tour de garde',c:'Tenir 10 minutes',pt:50,at:600,ok:()=>1},
 {n:'Tour de vigie',c:'Tenir 8 minutes uniquement avec des armes normales',pt:100,at:M8,ok:only('N')},
 {n:'Tour à flèches',c:'Tenir 8 minutes uniquement avec des armes perforantes',pt:100,at:M8,ok:only('P')},
 {n:'Tour magique',c:'Tenir 8 minutes uniquement avec des armes magiques',pt:100,at:M8,ok:only('M')},
 {n:'Tour à canon',c:'Tenir 8 minutes uniquement avec des armes de siège',pt:100,at:M8,ok:only('S')},
 {n:'Tour du chaos',c:'Tenir 8 minutes uniquement avec des armes du chaos',pt:100,at:M8,ok:only('C')},
 {n:'Terrier d’épines',c:'Tenir 8 minutes uniquement avec des épines, sans arme',pt:100,at:M8,ok:only('K')},
 {n:'Fabrique d’armes',c:'Tenir 8 minutes uniquement avec des armes communes',pt:125,at:M8,ok:S=>weap(S)&&!S.types.notCommon},
 {n:'Autel des rebonds',c:'Tenir 8 minutes uniquement avec des armes à rebonds ou à salves',pt:125,at:M8,ok:S=>weap(S)&&!S.types.notBounce},
 {n:'Gardien des éclats',c:'Tenir 8 minutes uniquement avec des armes explosives',pt:125,at:M8,ok:S=>weap(S)&&!S.types.notSplash},
 {n:'Fontaine de poison',c:'Tenir 8 minutes uniquement avec des armes empoisonnées',pt:150,at:M8,ok:S=>weap(S)&&!S.types.notPoison},
 {n:'Cage',c:'Tenir 8 minutes uniquement avec des armes qui étourdissent',pt:150,at:M8,ok:S=>weap(S)&&!S.types.notStun},
 {n:'Autel du survivant',c:'Tenir 15 minutes, puis vaincre Bidibula',pt:200,win:1,ok:S=>S.won}
];
// Skins premium (apparence seule) : cases 15 et suivantes de tours.webp ; prix affichés à titre d'exemple
const PREMIUM=[{id:'dragon',n:"Dragon d'or",g:500},{id:'glace',n:'Citadelle de givre',g:300},{id:'sakura',n:'Pagode sakura',g:300},{id:'volcan',n:'Forge du volcan',g:300},{id:'celeste',n:'Observatoire céleste',g:400},{id:'hante',n:'Tour hantée',g:200},{id:'moissons',n:'Tour des moissons',niv:30},{id:'horloger',n:'Tour de l’horloger',niv:60},{id:'roi',n:'Trône du roi cristal',niv:90},{id:'neiges',n:'Donjon des neiges',sz:1},{id:'rubis',n:'Cœur de rubis',sz:2},{id:'printemps',n:'Arbre du printemps',sz:3},{id:'orage',n:'Tour de l’orage',sz:4},{id:'roses',n:'Palais des roses',sz:5},{id:'lucioles',n:'Phare aux lucioles',sz:6}],PREM_G=6; // les 6 premières se paient en gemmes, les autres se gagnent dans le pass ; sz : réservée au 1er du classement de cette saison
// Planches
const IMG={},TINT={white:{},ice:{},pois:{}},ICO={};
function loadArt(){
 // icones.webp : 5 lignes d'armes (N,P,M,S,C dans l'ordre de weapons.js) puis les améliorations dans l'ordre de upgrades.js
 return Promise.all(['ile','anim','divers','boss','tours','icones','monde','region','cadre','village','brume','cadres','place','tirs','effets','boutik','blform','blemb'].map(n=>new Promise(ok=>{const i=new Image();i.onload=i.onerror=ok;i.src='img/'+n+'.webp';IMG[n]=i}))).then(()=>{
  for(const [k,c] of[['white','#fff'],['ice','#7fdcff'],['pois','#6fe02a']])for(const n of['anim','divers','boss']){const t=document.createElement('canvas');t.width=IMG[n].width>>1;t.height=IMG[n].height>>1;const q=t.getContext('2d');q.drawImage(IMG[n],0,0,t.width,t.height);q.globalCompositeOperation='source-in';q.fillStyle=c;q.fillRect(0,0,t.width,t.height);TINT[k][n]=t}})
}
{const n={};for(const w of WEAPONS){if(w.co)continue;const r=T5.indexOf(w.t);n[r]=n[r]||0;ICO[w.n]=[r,n[r]++]}Object.keys(UP).forEach((u,i)=>ICO[u]=[5+Math.floor(i/20),i%20]);
 Object.assign(ICO,{_purge:[0,18],_coffre:[0,19],_or:[1,18],_coupe:[1,19],_roll:[2,18],_aide:[2,19]});for(const k in DUOIC)ICO[k]=ICO[DUOIC[k]]}
// Icône en HTML ; t = type de dégâts pour la couleur de fond
const pic=(n,t='')=>{const [r,c]=ICO[n];return`<i class="ic t${t}"><i style="background-position:${c/19*100}% ${r/9*100}%"></i></i>`};
// Cadre d'une carte selon son type (types.webp, une ligne) ; deux lettres = moitié, moitié. La rareté reste dans la couleur du nom.
// N P M S C dégâts, F feu, G givre, T poison, K épines, B bouclier, A armure, V vie, O or, Z tous les types
const TYC='NPMSCFGTKBAVOZ',FDC={N:'#7d8794',P:'#8a7420',M:'#2b57a8',S:'#96552a',C:'#2c7a3c',F:'#9c4012',G:'#4a93b8',T:'#6a8a24',K:'#8f2c2c',B:'#2482a4',A:'#55648c',V:'#9c3a5e',O:'#96701c',Z:'#6a4fa0'};
const CADT={};for(const [k,l] of Object.entries({
 O:"Magic Coin|Magic Treasure|Gold Mine|Bounty Hunter|Transmute|Philosopher's Stone|Cursed Treasure|Entangled Gold Mine|Gold Delivery|Golden Medallion|Pacte d’or",OZ:'Golden Ring',
 V:'Repair Crew|Improved Masonry|Wisp|Mask of Death|Imbued Masonry|Living Wood|Renew|Ankh of Reconstruction|Magic Seeds|Healing Hand|Rejuvenating Petal|Pierres partagées|Soins partagés|Main tendue|Relève rapide',VZ:'Mastercrafted Masonry',
 B:'Mana Shield|Energy Shield|Energy Pulse|Recharge|Moonwell|Boucliers jumeaux',BZ:'Arcane Mark',BV:'Maw of Death',
 A:'Tower Armor|Evasion|Blessed Armor|Reactive Armor|Unbreakable Armor|Mur commun',AG:'Frost Armor',AT:'Poison Armor',AK:'Spiky Armor',
 F:'Searing Heat|Ignite',G:'Freezing Cold|Shatter',T:'Potent Poison|Corrosive Poison',
 KA:'Cursed Spikeshield|Deflection|Armor-Plated Spikes|Crypt Carapace',KV:"Dreadlord Fang|Nature's Fang|Hungering Maw|Spiked Masonry",KF:'Molten Spikes',KT:'Poisonous Spikes'}))for(const n of l.split('|'))CADT[n]=k;
const cadT=n=>{const w=WEAPONS.find(w=>w.n===n);return w?w.t+(w.fire?'F':w.poison?'T':w.frost?'G':''):CADT[n]||UP[n]?.[5]||'Z'};
const picF=n=>{const k=cadT(n),a=k[0],b=k[1]||a,x=t=>TYC.indexOf(t)/13*100+'%';return pic(n).replace('class="ic t"',`class="ic f${k[1]?' f2':''}" style="--a:${x(a)};--b:${x(b)};--c:${FDC[a]};--d:${FDC[b]}"`)};
function cel(g,im,cols,rows,c,r,x,y,w,h){const a=im.width/cols,b=im.height/rows;g.drawImage(im,c*a,r*b,a,b,x-w/2,y-h,w,h)}
// extra : 0 chariot d'or, 1 infernal, 2 mage squelette, 3 mine
const extra=(g,c,x,y,s,v=IMG)=>cel(g,v.divers,4,1,c,0,x,y,s,s);
// Ennemi animé : f = 0 à 2 pas de marche, 3 attaque ; rôle 4 = boss
function foe(g,th,role,f,x,y,s,v=IMG){if(role===4)cel(g,v.boss,4,1,f,0,x,y,s*1.288,s*1.043);else if(th===14)extra(g,0,x,y,s,v);else cel(g,v.anim,8,16,(role%2)*4+f,th*2+(role>>1),x,y,s*1.392,s*1.108)}
function drawTower(g,i,x,y,h){const w=h*260/300;g.drawImage(IMG.tours,i%5*260,Math.floor(i/5)*300,260,300,x-w/2,y-h,w,h)}
const HALO={};
function halo(c){if(HALO[c])return HALO[c];const t=document.createElement('canvas');t.width=t.height=64;const q=t.getContext('2d'),r=q.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.22,c);r.addColorStop(.5,c+'66');r.addColorStop(1,c+'00');q.fillStyle=r;q.fillRect(0,0,64,64);return HALO[c]=t}

// Animations des skins premium : x,y = pied de la tour, h = hauteur, T = temps. front = devant ou derrière la tour
const PF=(a,b)=>((a%b)+b)%b;
function premFx(g,i,x,y,h,T,front){
 const P=(dx,up)=>[x+dx*h,y-up*h],gl=(dx,up,r,c,a)=>{const [X,Y]=P(dx,up);g.globalAlpha=Math.max(0,Math.min(1,a));g.drawImage(halo(c),X-r*h,Y-r*h,r*2*h,r*2*h)};
 const add=()=>g.globalCompositeOperation='lighter',nor=()=>{g.globalCompositeOperation='source-over';g.globalAlpha=1};
 const k=i-15;g.save();
 if(k===0){ // dragon : crache du feu toutes les 3 s, écailles qui scintillent
  if(front){add();const c=PF(T,3);if(c<1.3)for(let j=0;j<16;j++){const q=PF(c*1.6+j/16,1);if(c*1.6<j/16*.6||c>1.05&&q<.4)continue;gl(.13+q*.42,.845-q*.05+Math.sin(j*5+T*9)*.05*q,.025+q*.085,j%3?'#ff7a1e':'#ffd24a',(1-q)*.95)}else gl(.15,.84,.05,'#ff9d2e',.35+.25*Math.sin(T*8));
   for(let j=0;j<7;j++){const a=PF(T*.7+j*.37,1);gl(Math.sin(j*2.3)*.19,.32+j*.085,.045*Math.sin(a*3.14),'#ffe98a',Math.sin(a*3.14))}nor()}
 }else if(k===1){ // glace : aurore qui ondule, neige, cristaux qui brillent
  if(!front){add();for(let j=0;j<12;j++){const q=j/11;gl((q-.5)*.46,.74+.09*Math.sin(T*1.3+q*7),.15,j%2?'#4affc0':'#9a7aff',.3+.18*Math.sin(T*2+j))}nor()}
  else{g.fillStyle='#fff';for(let j=0;j<20;j++){const q=PF(T*.22+j*.137,1);g.globalAlpha=Math.sin(q*3.14)*.95;const [X,Y]=P(((j*.618)%1-.5)*.85+Math.sin(T+j)*.03,1-q);g.beginPath();g.arc(X,Y,h*(.006+.005*(j%3)),0,7);g.fill()}
   add();for(const [dx,up,o] of[[-.01,.93,0],[-.17,.45,1.5],[.17,.45,3],[0,.35,4.2],[.02,.6,5]])gl(dx,up,.07+.03*Math.sin(T*2.4+o),'#8fe8ff',.45+.4*Math.sin(T*2.4+o));nor()}
 }else if(k===2){ // sakura : lanternes, pétales dans le vent
  if(front){add();for(const [dx,up] of[[-.15,.727],[.18,.727],[-.17,.573],[0,.64],[.19,.573],[0,.517],[0,.373],[.01,.26]])gl(dx,up,.055,'#ffb04a',.5+.3*Math.sin(T*5+dx*40+up*9));nor()}
  for(let j=0;j<22;j++){if(!!front!==(j%3>0))continue;const q=PF(T*.16+j*.0917,1),[X,Y]=P(Math.sin(T*.9+j*1.7)*.12+((j*.618)%1-.5)*.8+q*.14,.95-q*.95);g.save();g.translate(X,Y);g.rotate(T*2+j);g.globalAlpha=Math.min(1,Math.sin(q*3.14)*1.6);g.fillStyle=j%2?'#ffb7d2':'#ff8fb8';g.beginPath();g.ellipse(0,0,h*.017,h*.009*(.4+.6*Math.abs(Math.sin(T*3+j))),0,0,7);g.fill();g.restore()}
 }else if(k===3){ // volcan : coulée de lave, braises, fumée
  if(!front){g.fillStyle='#4a4450';for(let j=0;j<7;j++){const q=PF(T*.25+j/7,1),[X,Y]=P(.02+Math.sin(j*2+T*.6)*.06+q*.08,.93+q*.34);const r=h*(.06+q*.13);g.globalAlpha=.55*(1-q);g.drawImage(halo('#55505c'),X-r,Y-r,r*2,r*2)}}
  else{add();for(let j=0;j<9;j++){const q=PF(T*.55+j/9,1);gl(.067,.8-q*.32,.035,'#ffc23a',.85*Math.sin(q*3.14))}
   for(const [dx,up,o] of[[-.13,.18,0],[.14,.18,2],[0,.86,1],[-.05,.36,3],[.08,.36,4]])gl(dx,up,.1,'#ff5a1a',.4+.25*Math.sin(T*4+o));
   for(let j=0;j<16;j++){const q=PF(T*.45+j*.0731,1);gl(((j*.618)%1-.5)*.55+Math.sin(T*2+j)*.04,.1+q*1.05,.016,'#ff9a2e',(1-q)*1.1)}nor()}
 }else if(k===4){ // observatoire : planètes en orbite, étoiles filantes
  const O=[['#ffd98a',.3,.3,.036],['#8fb4ff',.36,-.45,.03],['#ff9ad0',.25,.85,.025]];
  O.forEach(([c,r,tl,s],j)=>{const a=T*(1.3-.25*j)+j*2.1,px=Math.cos(a)*r,py=Math.sin(a)*r*.32,f=Math.sin(a)>0;if(!front){g.globalAlpha=.55;g.strokeStyle='#ffe2a0';g.lineWidth=Math.max(1,h*.005);g.beginPath();g.ellipse(...P(-.01,.76),r*h,r*h*.32,tl*.6,0,7);g.stroke()}
   if(f!==!!front)return;const t=tl*.6,dx=px*Math.cos(t)-py*Math.sin(t),dy=px*Math.sin(t)+py*Math.cos(t);add();gl(-.01+dx,.76-dy,s*2.4,c,.9);nor();g.fillStyle=c;const [X,Y]=P(-.01+dx,.76-dy);g.beginPath();g.arc(X,Y,s*h*.7,0,7);g.fill()});
  if(front){add();for(let j=0;j<10;j++){const a=Math.sin(T*2.5+j*1.9);if(a>0)gl(Math.cos(j*2.4)*.27,.62+.3*Math.abs(Math.sin(j*1.3)),.03*a,'#dfe8ff',a)}const q=PF(T,4)/.7;if(q<1)for(let j=0;j<6;j++)gl(-.3+q*.65-j*.022,1-q*.3+j*.01,.022-j*.002,'#fff6d0',(1-j/6)*Math.sin(q*3.14));nor()}
 }else if(k===5){ // hantée : flammes violettes, fantômes qui tournent, chauves-souris
  if(front){add();for(let j=0;j<12;j++){const q=PF(T*.9+j/12,1);gl(Math.sin(j*2.7+T*2)*.045*(1-q*.4),.77+q*.24,.06*(1.1-q),j%3?'#9a4aff':'#d79bff',(1-q)*.9)}for(const [dx,up,o] of[[-.02,.56,0],[.06,.56,1],[-.02,.2,2],[.14,.2,3]])gl(dx,up,.07,'#a24dff',.35+.3*Math.sin(T*3+o));nor()}
  for(let j=0;j<3;j++){const a=T*.8+j*2.1,f=Math.sin(a)>0;if(f!==!!front)continue;const [X,Y]=P(Math.cos(a)*.38,.34+.13*j+Math.sin(a)*-.07+Math.sin(T*2+j)*.02),s=h*.05;g.globalAlpha=.72;g.fillStyle='#e6dcff';g.beginPath();g.arc(X,Y,s,Math.PI,0);for(let m=0;m<=4;m++)g.lineTo(X+s-m*s/2,Y+s*(1.4+(m%2?.35:0)+.15*Math.sin(T*6+m)));g.closePath();g.fill();g.fillStyle='#3a1a66';g.beginPath();g.arc(X-s*.35,Y-s*.1,s*.17,0,7);g.arc(X+s*.35,Y-s*.1,s*.17,0,7);g.fill()}
  for(let j=0;j<4;j++){const a=T*(1+.2*j)+j*1.7;if((Math.sin(a)>0)!==!!front)continue;const [X,Y]=P(Math.cos(a)*(.3+.05*j),.88+.06*Math.sin(a*2+j)),s=h*.035,w=Math.sin(T*14+j)*s*.7;g.globalAlpha=1;g.fillStyle='#140c20';g.beginPath();g.moveTo(X,Y+s*.3);g.quadraticCurveTo(X-s*.6,Y,X-s*1.4,Y-w);g.lineTo(X-s*.3,Y-s*.25);g.lineTo(X+s*.3,Y-s*.25);g.lineTo(X+s*1.4,Y-w);g.quadraticCurveTo(X+s*.6,Y,X,Y+s*.3);g.fill()}
 }
 else if(k===6){ // moissons : feuilles d'automne dans le vent, citrouille et fenêtres qui vacillent
  if(front){add();for(const [dx,up,o] of[[.05,.1,0],[-.07,.36,1],[.1,.36,2],[.1,.68,3],[-.06,.68,4]])gl(dx,up,.07,'#ffa23a',.35+.25*Math.sin(T*6+o*2));nor()}
  for(let j=0;j<16;j++){if(!!front!==(j%3>0))continue;const q=PF(T*.18+j*.0917,1),[X,Y]=P(Math.sin(T*1.1+j*1.7)*.14+((j*.618)%1-.5)*.75+q*.12,1-q);g.save();g.translate(X,Y);g.rotate(T*2.4+j);g.globalAlpha=Math.min(1,Math.sin(q*3.14)*1.6);g.fillStyle=['#e2641e','#f0a02a','#b8331c'][j%3];g.beginPath();g.moveTo(0,-h*.02);g.quadraticCurveTo(h*.018,0,0,h*.02);g.quadraticCurveTo(-h*.018,0,0,-h*.02);g.fill();g.restore()}
 }else if(k===7){ // horloger : vapeur des cheminées, aiguilles, étincelles
  if(front){g.fillStyle='#e8e4f0';for(const [dx,up,o] of[[.13,.9,0],[.2,.42,2],[-.19,.36,4]])for(let j=0;j<5;j++){const q=PF(T*.4+j/5+o,1),[X,Y]=P(dx+Math.sin(q*4+o)*.03+q*.05,up+q*.22),r=h*(.018+q*.05);g.globalAlpha=.5*(1-q)*Math.min(1,q*6);g.drawImage(halo('#e8e4f0'),X-r,Y-r,r*2,r*2)}
   nor();const [X,Y]=P(-.045,.55);g.strokeStyle='#2a1408';g.lineCap='round';for(const [l,w,s] of[[.042,.009,.25],[.056,.006,3]]){g.lineWidth=h*w;const a=Math.floor(T*s*4)/4*1.57;g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.sin(a)*l*h,Y-Math.cos(a)*l*h);g.stroke()}
   add();for(const [dx,up,o] of[[.11,.24,0],[.0,.32,2],[.02,.72,4]])gl(dx,up,.06,'#ffb04a',.35+.25*Math.sin(T*5+o));nor()}
 }else if(k===8){ // roi cristal : couronne qui rayonne, éclats qui montent
  add();if(!front)gl(0,.93,.2,'#8fd8ff',.45+.25*Math.sin(T*2));else{for(const [dx,up,o] of[[-.15,.16,0],[.15,.16,2],[.1,.07,3],[0,.6,1],[0,.4,5]])gl(dx,up,.075,'#7fd0ff',.35+.35*Math.sin(T*2.4+o));for(let j=0;j<14;j++){const q=PF(T*.3+j*.0731,1);gl(((j*.618)%1-.5)*.6,q,.016,j%4?'#bfeaff':'#ffe08a',Math.sin(q*3.14))}gl(Math.cos(T*1.6)*.07,.93+Math.sin(T*3.2)*.015,.03,'#fff6c8',.8)}nor()
 }else if(k===9){ // neiges : flocon d'or qui rayonne, lanternes, neige
  if(!front){add();gl(0,.86,.2+.02*Math.sin(T*2),'#ffc46a',.5+.2*Math.sin(T*2));nor()}else{add();for(const [dx,up,o] of[[-.13,.71,0],[.13,.71,1],[-.15,.58,2],[.14,.56,3],[0,.24,4],[-.2,.4,5],[.19,.4,6]])gl(dx,up,.05,'#ffb04a',.4+.25*Math.sin(T*5+o*2));nor();
   g.fillStyle='#fff';for(let j=0;j<24;j++){const q=PF(T*.17+j*.137,1),[X,Y]=P(((j*.618)%1-.5)*.85+Math.sin(T*.8+j)*.04,1-q);g.globalAlpha=Math.sin(q*3.14)*.95;g.beginPath();g.arc(X,Y,h*(.005+.004*(j%3)),0,7);g.fill()}}
 }else if(k===10){ // rubis : le cœur bat, braises rouges
  const b=Math.pow(Math.max(0,Math.sin(T*3.4)),6)+.6*Math.pow(Math.max(0,Math.sin(T*3.4-.7)),6);add();if(!front)gl(.05,.84,.24+.06*b,'#ff2a4a',.4+.5*b);else{gl(.05,.84,.1+.05*b,'#ff8fa0',.25+.5*b);for(const [dx,up,o] of[[-.01,.25,0],[.12,.45,2]])gl(dx,up,.08,'#ff4a3a',.3+.25*Math.sin(T*3+o));
   for(let j=0;j<15;j++){const q=PF(T*.35+j*.0731,1);gl(.03+((j*.618)%1-.5)*.6+Math.sin(T*2+j)*.03,.05+q,.017,j%3?'#ff4a5e':'#ffb0a0',(1-q)*1.1)}}nor()
 }else if(k===11){ // printemps : émeraude, feuilles et pétales qui tombent
  if(front){add();gl(0,.82,.11,'#4aff8a',.4+.3*Math.sin(T*2.2));nor()}
  for(let j=0;j<16;j++){if(!!front!==(j%3>0))continue;const q=PF(T*.15+j*.0917,1),[X,Y]=P(Math.sin(T+j*1.7)*.1+((j*.618)%1-.5)*.6,.9-q*.9);g.save();g.translate(X,Y);g.rotate(T*1.8+j);g.globalAlpha=Math.min(1,Math.sin(q*3.14)*1.6);g.fillStyle=['#fff4f8','#9fe05a','#ffd0e0'][j%3];g.beginPath();g.ellipse(0,0,h*.016,h*.009*(.4+.6*Math.abs(Math.sin(T*3+j))),0,0,7);g.fill();g.restore()}
 }else if(k===12){ // orage : pluie, éclairs autour du nuage
  const c=PF(T,2.6),f=c<.12||c>.2&&c<.34?1:0;if(!front){add();gl(0,.86,.3,'#6fa8ff',.22+.6*f);nor()}else{g.strokeStyle='#a8d4ff';g.lineWidth=Math.max(1,h*.004);for(let j=0;j<18;j++){const q=PF(T*1.1+j*.137,1),[X,Y]=P(((j*.618)%1-.5)*.48,.8-q*.75);g.globalAlpha=.55*Math.sin(q*3.14);g.beginPath();g.moveTo(X,Y);g.lineTo(X-h*.006,Y+h*.035);g.stroke()}
   if(f){const n=Math.floor(T/2.6),d=n%2?1:-1;g.globalAlpha=1;g.lineJoin='round';for(const [l,co] of[[.016,'#ffb04a'],[.007,'#fffbe0']]){g.strokeStyle=co;g.lineWidth=h*l;g.beginPath();for(let j=0;j<6;j++)g.lineTo(...P(d*(.2+.03*Math.sin(j*2.7+n)),.84-j*.09));g.stroke()}add();gl(d*.2,.4,.12,'#ffd27a',.9);nor()}}
 }else if(k===13){ // roses : rose de cristal qui brille, pétales
  add();if(!front)gl(.02,.86,.24,'#ff7ab8',.4+.2*Math.sin(T*2));else for(let j=0;j<6;j++){const a=Math.sin(T*2.2+j*1.9);if(a>0)gl(.02+Math.cos(j*2.4)*.11,.86+.07*Math.sin(j*1.7),.035*a,'#fff0f8',a)}nor();
  for(let j=0;j<20;j++){if(!!front!==(j%3>0))continue;const q=PF(T*.16+j*.0917,1),[X,Y]=P(Math.sin(T*.9+j*1.7)*.12+((j*.618)%1-.5)*.75,1-q);g.save();g.translate(X,Y);g.rotate(T*2+j);g.globalAlpha=Math.min(1,Math.sin(q*3.14)*1.6);g.fillStyle=j%2?'#ff8fbe':'#f0609a';g.beginPath();g.ellipse(0,0,h*.017,h*.01*(.4+.6*Math.abs(Math.sin(T*3+j))),0,0,7);g.fill();g.restore()}
 }else if(k===14){ // lucioles : lanterne qui respire, lucioles qui volent
  add();if(!front)gl(-.01,.77,.28,'#b8ff3a',.35+.2*Math.sin(T*1.8));else gl(-.01,.76,.1,'#d8ff6a',.3+.25*Math.sin(T*1.8));for(let j=0;j<14;j++){const a=T*(.5+.06*(j%5))+j*2.1;if((Math.sin(a)>0)!==!!front)continue;const r=.16+.022*(j%8);gl(Math.cos(a)*r+.02*Math.sin(T*3+j),.3+.045*j+.05*Math.sin(T*1.3+j*2),.028,'#e4ff6a',.35+.65*Math.abs(Math.sin(T*2.2+j*1.4)))}nor()
 }
 g.restore()
}
// Tour complète ; les premium ondulent légèrement et reçoivent leurs effets
function towerAnim(g,i,x,y,h,T){
 if(i<15)return drawTower(g,i,x,y,h);
 premFx(g,i,x,y,h,T,0);const w=h*260/300,n=12,amp=([.007,0,.006,0,0,.003][i-15]||0)*h,sx=i%5*260,sy=Math.floor(i/5)*300;
 if(!amp)drawTower(g,i,x,y,h);else for(let j=0;j<n;j++){const u=1-(j+.5)/n;g.drawImage(IMG.tours,sx,sy+j*25,260,25.5,x-w/2+Math.sin(T*1.8+u*2.5)*amp*u*u*2,y-h+j*h/n,w,h/n+.6)}
 premFx(g,i,x,y,h,T,1)
}
