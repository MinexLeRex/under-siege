// Combats des autres joueurs en partie classée. Chaque joueur envoie la graine de son combat, ses ordres (achats, relances…) et le pas
// où il en est ; chaque téléphone rejoue alors le même combat, avec 1 à 2 s de retard. Rien ici ne change la partie ni les places.
// Bots et joueurs d'une version plus ancienne : un combat joué par l'ordinateur, calé sur leur temps et leur vie.
const CB_L=30,CB_MAX=30*3600*4; // ordres par paquet ; pas au plus
const cbTire=(S,f)=>{const o=R;if(S.rg)R=S.rg;try{return f()}finally{R=o}};
const cbPret=(S,cs)=>{S.kind='rank';S.clear=0;S.G=1;S.rg=rng(cs);return S};
// Un ordre du joueur, le même ici et chez ceux qui regardent : b achat, r relance, c coffre, m marché, t cible
function cbOrdre(S,op,x){return cbTire(S,()=>{
 if(op==='b')return Number.isInteger(x)&&buy(S,x);if(op==='r')return reroll(S);if(op==='c')return openChest(S);
 if(op==='t'){if(!Number.isInteger(x)||x<0||x>=CIBN)return false;S.cib=x;return true}
 if(op==='m'){const u=typeof x==='string'&&POOL.spk[1].includes(x),w=WTIER[1].includes(x);if(!S.market||!u&&!w)return false;marketBuy(S,u?{u:x}:{w:x});return true}
 return false})}
const cbPas=S=>cbTire(S,()=>step(S,1/30));
// Ce qu'il faut envoyer : le pas, et seulement les paquets d'ordres qui ont changé. m = { cs, k, log, env }
function cbEnvoi(m){const o={cs:m.cs,kk:m.k},n=m.log.length;if(n>m.env||!m.env)for(let i=Math.floor(m.env/CB_L);i*CB_L<n;i++)o['l'+i]=m.log.slice(i*CB_L,(i+1)*CB_L);m.env=n;return o}
// Lecture d'une fiche reçue : tout vient d'un autre appareil, donc tout est vérifié
function cbLit(c,q){
 if(!q||!Number.isInteger(q.cs)||q.cs<1||q.cs>2**31||!Number.isInteger(q.kk)||q.kk<0||q.kk>CB_MAX||c.cs&&c.cs!==q.cs)return;
 if(c.cs&&q.kk<=c.kk)return;const l=[];for(let i=0;i<100&&Array.isArray(q['l'+i]);i++)l.push(...q['l'+i].slice(0,CB_L));
 if(l.length<(c.log||[]).length)return;const n=performance.now(),d=c.kt?(n-c.kt)/1000:0;
 if(d>.2)c.v=(c.v??30)*.6+Math.min(130,(q.kk-c.kk)/d)*.4;c.kt=n;c.cs=q.cs;c.kk=q.kk;c.log=l}
function cbVrai(c,graine,vs){c.G=cbPret(newGame(1,graine),c.cs);c.G.time-=vs;c.k=c.i=0;c.acc=0}
function cbAvance(c,dt,stop){ // rejoue jusqu'au dernier pas connu, à une vitesse régulière ; rattrape vite un grand retard
 const G=c.G,re=c.kk-c.k;let n;if(re>240)n=re-30;else{c.acc+=dt*Math.max(0,(c.v??30)+(re-(c.v??30)*1.3)*.5);n=Math.floor(c.acc);c.acc-=n}
 if(c.fin)n=Math.max(n,Math.ceil(dt*60));
 for(;;){while(c.i<c.log.length&&c.log[c.i]?.[0]<=c.k){const[,op,x]=c.log[c.i++];cbOrdre(G,op,x)}
  if(n--<=0||c.k>=c.kk||G.over)return;cbPas(G);if(G.over===2)endless(G);c.k++;G.newRound=0;if(!(c.k&15)&&performance.now()>stop)return}}
function cbFaux(c,graine,vs){const G=c.G=cbPret(newGame(1,graine),graine+1+c.n*7919);G.time=-27;G.pa=1;G.endless=1;c.faux=1;c.acc=0;cbTire(G,()=>bot(G))}
function cbSuit(c,r,dt,stop){ // r : la ligne du joueur (temps t, vie h)
 const G=c.G,e=r.t>0?r.t+.5-G.time:-.05-G.time;c.acc+=dt*30*(r.t>0?Math.max(0,Math.min(4,1+e*.5)):1);let n=Math.floor(c.acc);c.acc-=n;if(e>8)n=Math.floor(e*30);else if(e<=0&&!(r.t>0))n=0;
 const v=()=>{G.over=0;G.hp=Math.max(.02,r.h)*maxHp(G)};v();
 while(n-->0){cbPas(G);v();if(G.newRound){G.newRound=0;cbTire(G,()=>bot(G))}
  if(G.E.length>24){const m=G.E.find(m=>!m.boss&&m.hp>0);if(m)cbTire(G,()=>{m.hp=0;kill(G,m);G.E=G.E.filter(m=>m.hp>0)})}
  if(!(n&15)&&performance.now()>stop)return}}
// Fait avancer le combat c du joueur r
function cbTour(c,r,dt,stop,graine,vs,sorti){
 if(!c.G){if(c.cs)cbVrai(c,graine,vs);else if(r.bot||r.t>2)cbFaux(c,graine,vs);else return}
 if(c.cs&&c.faux===1){cbVrai(c,graine,vs);c.faux=0} // ses ordres arrivent enfin
 const G=c.G;if(c.mort)return;c.fin=r.st==='fin';
 try{if(c.faux){if(!c.fin&&!sorti)cbSuit(c,r,dt,stop)}else{cbAvance(c,dt,stop);
  // tour tombée ici mais pas chez lui : le combat rejoué n'est plus le sien, l'ordinateur prend la suite
  if(G.over&&r.st==='jeu'&&!sorti&&c.k<c.kk){c.faux=2;G.over=0;G.endless=1;G.boss=0}}}catch(x){c.faux=2}
 if(sorti&&(c.faux||c.k>=c.kk||G.over)&&(r.h<=0||r.gone||r.st!=='fin')){c.mort=1;G.over=1;G.hp=0;G.E=[];G.P=[];G.F=[];G.N=[]}}
if(typeof module!=='undefined')Object.assign(globalThis,{cbPret,cbOrdre,cbPas,cbEnvoi,cbLit,cbTour,CB_L});
