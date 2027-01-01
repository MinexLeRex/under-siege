// Fichier fabriqué par serveur/gemmes/construire.sh : ne pas modifier à la main.
// Serveur des gemmes (Cloudflare Workers). Une « banque » par joueur, reconnue par sa connexion Firebase. Aucune clé secrète ici.
import{DurableObject}from'cloudflare:workers';
const TETE={'content-type':'application/json; charset=utf-8','access-control-allow-origin':'*','cache-control':'no-store'},rep=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:TETE});
const b64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),js=s=>JSON.parse(new TextDecoder().decode(b64(s)));
let cles=null,clesT=0,clesE=0;
async function cle(kid,env){const t=Date.now();if(t>clesT||!cles?.[kid]&&t>clesE+6e4){clesE=t;const r=await fetch(env.CLES);if(!r.ok)throw Error('cles');const l=(await r.json()).keys,o={};for(const k of l)o[k.kid]=await crypto.subtle.importKey('jwk',k,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);cles=o;clesT=t+36e5}return cles[kid]}
// Vérifie que le jeton vient bien de Firebase, pour ce jeu, et qu'il n'est pas périmé. Renvoie le code du joueur, ou null
async function joueur(j,env){try{const[a,b,c]=j.split('.'),h=js(a),p=js(b),t=Date.now()/1e3;if(h.alg!=='RS256'||p.aud!==env.PROJET||p.iss!=='https://securetoken.google.com/'+env.PROJET||!(p.exp>t)||!(p.iat<t+300)||typeof p.sub!=='string'||!p.sub||p.sub.length>128)return null;
 const k=await cle(h.kid,env);return k&&await crypto.subtle.verify('RSASSA-PKCS1-v1_5',k,b64(c),new TextEncoder().encode(a+'.'+b))?p.sub:null}catch(e){if(e.message==='cles')throw e;return null}}
const alea=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
export class Banque extends DurableObject{
 constructor(x,env){super(x,env);this.m=0;this.n=0}
 async faire(u,j,d){
  const t=Date.now(),s=this.ctx.storage;if(t>this.m+6e4){this.m=t;this.n=0}if(++this.n>90)return{s:429,o:{e:'trop'}};
  let B=await s.get('B'),imp=0;if(B?.x)return{s:410,o:{e:'efface'}};
  if(!B){const r=await fetch(this.env.COMPTES,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({idToken:j})});if(!r.ok)return{s:r.status===400?401:503,o:{e:'compte'}};
   const c=Number((await r.json()).users?.[0]?.createdAt);if(!c)return{s:503,o:{e:'compte'}};B=await s.get('B')||neuve(t,c);if(!B.gem&&c<Date.parse(this.env.DEBUT)&&d.i){importer(B,d.i,t);imp=1}}
  for(const o of[...(d.f||[]),...(d.ops||[])])if(o&&typeof o==='object'){delete o.fin;if(o.o==='saison'&&Number.isInteger(o.s)&&o.s>0&&o.s<clSais(t))o.fin=await this.finale(u,j,o.s)}
  const av=JSON.stringify(B);if(!imp)for(const o of d.f||[])appliquer(B,o,t,alea); // file d'attente : gains déjà montrés au joueur
  const r=(d.ops||[]).map(o=>appliquer(B,o,t,alea));if(imp||JSON.stringify(B)!==av||!await s.get('B'))await s.put('B',B);
  const{cr,...o}=B;return{s:200,o:{B:o,r}}}
 // RR et place d'un joueur à la fin de la saison s. La 1re place n'est donnée qu'une fois : le premier compte confirmé la garde
 async finale(u,j,s){const r=await fetch(`${this.env.CLASSEMENT}?auth=${encodeURIComponent(j)}&orderBy=%22o%22&limitToLast=300`);if(!r.ok)throw Error('classement');const l=Object.entries(await r.json()||{}).map(([id,v])=>{try{return{...JSON.parse(v.j),id}}catch{return{id}}}),f=clFinal(l,s),i=f.findIndex(x=>x.id===u);if(i<0)return null;
  return[f[i].rr,i===0&&await this.env.BANQUE.get(this.env.BANQUE.idFromName('saison:'+s)).premier(u)!==u?2:i+1]}
 async premier(u){let p=await this.ctx.storage.get('P');if(!p)await this.ctx.storage.put('P',p=u);return p}
 // Compte effacé : tout part, et une marque vide reste deux jours pour que l'ancien jeton ne rouvre rien
 async effacer(){await this.ctx.storage.put('B',{x:1});await this.ctx.storage.setAlarm(Date.now()+2*864e5);return{s:200,o:{ok:1}}}
 async alarm(){if((await this.ctx.storage.get('B'))?.x)await this.ctx.storage.deleteAll()}}
export default{async fetch(q,env){
 if(q.method==='OPTIONS')return new Response(null,{status:204,headers:{...TETE,'access-control-allow-headers':'content-type','access-control-allow-methods':'POST'}});
 if(q.method!=='POST')return rep({jeu:'Under Siege',gemmes:'en marche'});
 try{const x=await q.text();if(x.length>40000)return rep({e:'taille'},413);let d;try{d=JSON.parse(x)}catch{return rep({e:'demande'},400)}
  if(!d||typeof d.j!=='string'||[d.f,d.ops].some(l=>l!==undefined&&(!Array.isArray(l)||l.length>100)))return rep({e:'demande'},400);
  const u=await joueur(d.j,env);if(!u)return rep({e:'jeton'},401);const b=env.BANQUE.get(env.BANQUE.idFromName(u)),r=d.effacer===true?await b.effacer():await b.faire(u,d.j,{i:d.i,f:d.f,ops:d.ops});return rep(r.o,r.s)}
 catch(e){console.error(e);return rep({e:'panne'},503)}}};
// ---- tables du jeu ----
// Monétisation : tables de la boutique, du pass et des missions. Rien ici ne rend une tour plus forte.
// Gains : en énergie, gem gemmes, cb coffre en bois, co coffre d'or, c couleur de pseudo, ti titre, to tour premium, vip jours de VIP,
// ca cadre, ef effet de mort, cu couleur du curseur, cos couleur ou titre au hasard
const COUL=[['Blanc',''],['Glacier','#8fdcff'],['Poison','#8fe86a'],['Automne','#ffab5a'],['Sakura','#ff9ecb'],['Arcanique','#c9a0ff'],['Braise','#ff7d6e'],['Or royal','#ffd76a']],COUL_VIP=7,COUL_PASS=5;
const TITRES=['','Maître des runes','Garde du rempart','Chasseur de gobelins','Seigneur d’automne','Briseur de sièges','Ombre de la tour','Gardien du cristal','Fléau de Bidibula'];
const TIT_G=['Compagnon d’armes','Bras droit du chef','Légende de la guilde']; // boutique de guilde : 200 et plus
// Objets de saison : une aura et un titre par mois, vendus ensemble pendant le mois, de retour l'année suivante. Auras 10 à 21, titres 300 à 311
const PRIX_S=250,SAIS=[['Neige du Nouvel An','#bfe8ff','flocon','Premier flocon'],['Cœurs ardents','#ff6f91','coeur','Cœur vaillant'],['Bourgeons','#b6e86a','fleur','Semeur de printemps'],['Pluie d’avril','#6fc4ff','goutte','Danseur de pluie'],['Fleurs de mai','#ff9ecb','fleur','Jardinier royal'],['Lucioles','#d8ff6a','feu','Ami des lucioles'],['Étoiles d’été','#ffe45a','etoile','Cueilleur d’étoiles'],['Canicule','#ffb03a','feu','Enfant du soleil'],['Tournesols','#f2b632','fleur','Moissonneur'],['Citrouilles','#ff8a2a','citrouille','Roi des citrouilles'],['Brume de novembre','#b9a8e0','brume','Marcheur des brumes'],['Étoiles de fête','#ff7a5a','etoile','Étoile de fête']];
// Offres : pack de départ (argent réel, une seule fois) et essai du VIP (gratuit, une seule fois, jamais suivi d'un paiement)
const PACK_D={id:'pack_depart',p:'1,99 €',gem:300,au:1,vip:3},ESSAI_J=3;
// Auras : nom, prix en gemmes (0 = pas à vendre), couleur, motif
const AURAS=[['Ronde d’automne',200,'#ff9a3a','feuille'],['Braises',200,'#ff6a2a','feu'],['Cristaux de givre',250,'#7fd6ff','cristal'],['Cercle de runes',300,'#b98aff','rune'],['Brume toxique',250,'#8fe03a','brume'],['Tempête',350,'#9fd0ff','foudre'],['Couronne royale',0,'#ffd76a','royal'],['Étendard de guilde',0,'#ff8fb0','guilde'],['Runes du serment',0,'#ff5f6e','rune'],['Cristaux du trésor',0,'#ffc63a','cristal'],...SAIS.map(s=>[s[0],0,s[1],s[2]])],AU_S=10,AU_VIP=6,AU_G=7;
// Blasons de guilde : formes B_FL à B_NF-1 et emblèmes B_ML à B_NM-1 premium ; changer un blason coûte PRIX_BL
const B_FL=8,B_ML=32,B_NF=16,B_NM=48,PRIX_BF=200,PRIX_BM=150,PRIX_BL=100;
// Saison classée : un mois, à la même heure pour tout le monde (UTC). Chaque rang donne sa récompense et toutes celles d'en dessous ; le VIP et la tour de la saison sont pour le 1er seulement.
const CL_MIN=5,CL_NOM=['Bronze','Argent','Or','Platine','Diamant','Maître','Légende','Champion'],CL_GAIN=[[['cb',1]],[['en',40],['cb',1]],[['gem',30],['cb',1]],[['gem',40],['cb',2]],[['gem',60],['ti',4]],[['gem',80],['ti',5]],[['gem',120],['ti',6]]],CL_TOURS=6;
const clSais=(t=Date.now())=>{const d=new Date(t);return Math.max(1,(d.getUTCFullYear()-2027)*12+d.getUTCMonth()+1)},clFin=s=>Date.UTC(2027,s,1),clRang=rr=>Math.min(6,Math.floor(Math.max(0,rr)/330)),clRep=(rr,n)=>{while(n-->0)rr=Math.floor(rr/2);return rr},clTour=s=>s<=CL_TOURS?8+s:-1;
const clUn=s=>[['vip',VIP_J],...(clTour(s)>=0?[['to',clTour(s)]]:[]),['ti',407+s*10]];
// Tout ce que reçoit un joueur : t = rang atteint, pl = place finale
function clTout(t,s,pl){const n={gem:0,en:0,cb:0},ti=[];for(const l of CL_GAIN.slice(0,t+1))for(const[k,v]of l)if(k==='ti')ti.unshift(['ti',400+s*10+v]);else n[k]+=v;return[...(pl===1?clUn(s):[]),...ti,...Object.entries(n).filter(x=>x[1])]}
// Classement final de la saison s. Une fiche dit où en est le joueur (s saison, rr, sg parties, sw victoires) et garde ses saisons passées dans h
function clFinal(l,s){return l.map(r=>{const q=(Number(r.s)||1)===s?[r.rr,r.s?r.sg:r.g,r.s?r.sw:r.w]:r.h?.[s]||[];return{id:r.id,rr:Number(q[0])||0,g:Number(q[1])||0,w:Number(q[2])||0}}).filter(r=>r.g>=CL_MIN).sort((a,b)=>b.rr-a.rr||b.w-a.w||(a.id<b.id?-1:1))}
// Départ de la saison suivante : la moitié de ses RR ; le 1er repart avec la moyenne des départs des places 1 à 5. Renvoie [joueur, RR]
const clDepart=(l,s)=>{const f=clFinal(l,s).slice(0,5);return f.length?[f[0].id,Math.floor(f.reduce((a,r)=>a+r.rr,0)/f.length/2)]:['',0]};
const titreN=i=>i>=400?(i%10>3&&i%10<8?`${CL_NOM[i%10]}, saison ${Math.floor((i-400)/10)}`:''):i>=300?SAIS[i-300]?.[3]||'':i>=200?TIT_G[i-200]||'':i>=100?`Vétéran de la saison ${i-100}`:TITRES[i]||'';
const CADRES=['Cadre de bois','Cadre de pierre','Cadre des moissons','Cadre d’engrenages','Cadre royal'],EFFETS=['Feuilles mortes','Fumée lilas','Éclats de cristal','Citrouilles','Pluie d’engrenages'];
const CURS=[['Curseur d’automne','#ff9a2e','Automne'],['Curseur arcanique','#b36bff','Arcanique'],['Curseur de vapeur','#e8eef8','Vapeur'],['Curseur de cristal','#4ab8ff','Cristal']];
const PRIX_C=100,PRIX_T=100,PRIX_CO=100,PRIX_PASS=500,PITIE=50;
const VIP_PRIX='4,99 €',NOAD_PRIX='3,99 €',VIP_J=30;
// chances en % ; la somme fait 100. Elles sont affichées telles quelles au joueur.
const COFFRES={cb:{n:'Coffre en bois',l:[[45,'en',10],[25,'en',25],[20,'gem',10],[7,'gem',25],[3,'cos']]},co:{n:'Coffre d’or',l:[[40,'en',60],[29,'gem',40],[29,'cos'],[1,'vip',3],[1,'to']]}};
const tirage=(l,x=Math.random()*100)=>{for(const g of l)if((x-=g[0])<0)return g;return l[l.length-1]};
// Pubs récompensées : combien par jour, gain, nom, précision
const PUBS={cb:[3,['cb',1],'Coffre en bois','1 pub = 1 coffre'],en:[3,['en',20],'+20 énergies','1 pub = 4 parties'],gem:[3,['gem',3],'+3 gemmes','1 pub = 3 gemmes']},VIP_GEM=20,PUB_TOUS=3; // partie gratuite proposée toutes les 3 parties
// Pass : 90 niveaux, une saison par mois, 10 XP par vague tenue ; ensuite un coffre en bois tous les 5 niveaux
const P_NIV=90,P_XP=80,P_BON=5*P_XP;
const pRempli=(o,e,g)=>{let i=0;for(let n=1;n<=P_NIV;n++)if(!o[n]){o[n]=i%2?['gem',g]:['en',e];i++}return o},pTous=(l,g)=>Object.fromEntries(l.map(n=>[n,g]));
const P_GR=pRempli({3:['ca',0],22:['ef',0],33:['ti'],42:['cu',0],55:['ca',1],63:['c'],72:['ef',1],85:['vip',1],...pTous([30,60,90],['co',1]),...pTous([10,15,20,40,45,50,70,75,80],['cb',1])},10,5);
const P_PR=pRempli({1:['c',COUL_PASS],5:['ef',2],13:['cu',1],24:['ca',2],30:['to',6],38:['ef',3],45:['ti',100],53:['cu',2],57:['ca',3],60:['to',7],68:['ef',4],74:['cu',3],86:['ca',4],90:['to',8],...pTous([17,35,65,83],['vip',1]),...pTous([10,20,40,50,70,80],['gem',60])},25,10);
const passGain=(n,pr,s)=>{const g=(pr?P_PR:P_GR)[n];return g[1]===100?['ti',100+s]:g};
const saison=(d=new Date())=>({n:Math.max(1,(d.getFullYear()-2027)*12+d.getMonth()+1),j:Math.max(1,Math.ceil((new Date(d.getFullYear(),d.getMonth()+1,1)-d)/864e5))});
// Missions du jour, les mêmes pour tous : k ennemis tués, w vagues tenues, g parties finies, a cartes achetées, m vague atteinte
const MIS=[['k',300],['k',400],['k',500],['w',12],['w',15],['w',20],['g',2],['a',25],['a',35],['m',8],['m',10],['m',12]],MIS_V=[['k',900],['k',1200],['w',30],['w',40],['g',4],['a',70],['m',15]],MIS_XP=[50,50,100];
const misTx=([t,n])=>({k:`Tue ${n} monstres`,w:`Tiens ${n} vagues`,g:`Termine ${n} parties`,a:`Achète ${n} cartes`,m:`Atteins la vague ${n}`})[t];
function missions(k){let x=k>>>0;const r=n=>(x=(Math.imul(x^x>>>15,2246822519)+1013904223)>>>0,(x>>>8)%n),a=MIS[r(MIS.length)],l=MIS.filter(q=>q[0]!==a[0]),b=l[r(l.length)],v=MIS_V.filter(q=>q[0]!==a[0]&&q[0]!==b[0]);return[a,b,v[r(v.length)]]}

// Vendeur : à remplir par le créateur avant d'ouvrir les ventes (statut, médiateur). Tant qu'un champ est vide, aucun achat n'est possible.
const VENDEUR={nom:'',adresse:'',mail:'',siret:'',mediateur:''},venteOk=()=>Object.values(VENDEUR).every(Boolean);
const ABO_LIEN='https://play.google.com/store/account/subscriptions?sku=vip_mois&package=fr.minexlerex.undersiege';
const PREMIUM=[{id:'dragon',n:"Dragon d'or",g:500},{id:'glace',n:'Citadelle de givre',g:300},{id:'sakura',n:'Pagode sakura',g:300},{id:'volcan',n:'Forge du volcan',g:300},{id:'celeste',n:'Observatoire céleste',g:400},{id:'hante',n:'Tour hantée',g:200},{id:'moissons',n:'Tour des moissons',niv:30},{id:'horloger',n:'Tour de l’horloger',niv:60},{id:'roi',n:'Trône du roi cristal',niv:90},{id:'neiges',n:'Donjon des neiges',sz:1},{id:'rubis',n:'Cœur de rubis',sz:2},{id:'printemps',n:'Arbre du printemps',sz:3},{id:'orage',n:'Tour de l’orage',sz:4},{id:'roses',n:'Palais des roses',sz:5},{id:'lucioles',n:'Phare aux lucioles',sz:6}],PREM_G=6; // les 6 premières se paient en gemmes, les autres se gagnent dans le pass ; sz : réservée au 1er du classement de cette saison
const G_SEUIL=[0,300,1200,4000,10000,25000,60000],G_PLACES=[10,12,14,16,18,20,25],G_XP=[0,0,5,5,10,10,15];
const gBonus=r=>({places:G_PLACES[r],ecl:5*r,xp:G_XP[r],att:3+(r>2?1:0)+(r>4?1:0),gem:10+5*r,ge:200+100*r,co:r>1?1:0,cb:1+(r>3?1:0),aura:r>2});
const semaine=(t=Date.now())=>Math.floor((Math.floor(t/864e5)+3)/7),finSem=(t=Date.now())=>((semaine(t)+1)*7-3)*864e5-t;
const G_COF=[[['ge',150],['cb',1]],[['ge',300],['co',1]]],G_PAL=[60,90,120],G_LIG=[[['ge',600],['gem',30],['co',1]],[['ge',350],['gem',15],['cb',1]],[['ge',120]]],gPres=n=>10+10*Math.min(7,n);
const G_BOU=[['+25 énergies','vite',150,['en',25],0,3,'5 parties'],['Coffre en bois','cb',250,['cb',1],0,2,'à ouvrir dans la Boutique'],['Coffre d’or','co',900,['co',1],2,1,'à ouvrir dans la Boutique'],['Attaque en plus','coeur',200,['att'],0,0,'contre le boss, 1 par jour'],
 ['Titre « Compagnon d’armes »','ti',500,['ti',200],0,0,'sous ton pseudo'],['Titre « Bras droit du chef »','ti',1500,['ti',201],2,0,'sous ton pseudo'],['Titre « Légende de la guilde »','ti',5000,['ti',202],4,0,'sous ton pseudo'],
 ['Aura « Runes du serment »','',2500,['au',8],1,0,'autour de ta tour'],['Aura « Cristaux du trésor »','',6000,['au',9],3,0,'autour de ta tour']];
// ---- règles ----
// Règles des gemmes, côté serveur. Les prix et les gains viennent des tables du jeu (boutique.js, guilde.js, art.js), ajoutées par construire.sh.
// B = la banque d'un joueur : ce qu'il possède vraiment. Le téléphone n'en a qu'une copie.
const PRIX_NOM=100,PRIX_GUILDE=500,PRIX_PLACE=150,PLACES=3,ENERGIES=[25,100],JR=864e5;
const PUB_VERIF=false; // passera à vrai quand les vraies pubs seront branchées et vérifiées ; d'ici là, ces cadeaux sont réservés au VIP
const XP_JOUR=5000,IMPORT_GEM=1500;
class Refus extends Error{} const non=c=>{throw new Refus(c)};
const neuve=(t,cree)=>({v:1,cr:Math.min(cree||t,t),gem:0,vip:0,en:0,cb:0,co:0,pit:0,bd:0,sp:0,es:0,pd:0,sr:[],bf:[],bm:[],au:[],to:[],c:[0],ti:[0],ca:[],ef:[],cu:[],day:{k:0},pass:{s:0,xp:0,pr:0,f:[],p:[],b:0},pv:null,g:{w:0,f:{}}});
const ent=(x,max,min=0)=>{x=Math.floor(Number(x));return Number.isFinite(x)?Math.max(min,Math.min(max,x)):min},entier=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
const EXISTE={au:i=>i!==AU_VIP&&i!==AU_G&&!!AURAS[i],to:i=>!!PREMIUM[i],c:i=>!!COUL[i]&&i!==COUL_VIP,ti:i=>i===0||!!titreN(i),ca:i=>!!CADRES[i],ef:i=>!!EFFETS[i],cu:i=>!!CURS[i],bf:i=>i>=B_FL&&i<B_NF,bm:i=>i>=B_ML&&i<B_NM};
const LISTES=Object.keys(EXISTE),liste=(l,f)=>[...new Set(Array.isArray(l)?l.slice(0,300):[])].filter(i=>entier(i,0,1999)&&f(i));
const passNet=(q,s)=>({s,xp:ent(q?.xp,1e6),pr:q?.pr?1:0,f:liste(q?.f,i=>i>0&&i<=P_NIV),p:liste(q?.p,i=>i>0&&i<=P_NIV),b:ent(q?.b,1e4)});
const saisons=t=>[saison(new Date(t-JR)).n,saison(new Date(t+JR)).n];
const jourCle=t=>{const d=new Date(t);return d.getUTCFullYear()*1e4+(d.getUTCMonth()+1)*100+d.getUTCDate()};
// Première fois : reprend ce que le joueur avait déjà sur son téléphone, avec des plafonds. Une seule fois par compte.
function importer(B,i,t){
 const m=i&&typeof i.mo==='object'&&i.mo||{};B.gem=ent(i?.gem,IMPORT_GEM);B.vip=ent(m.vip,t+30*JR);for(const[k,x]of[['cb',50],['co',20],['pit',PITIE-1],['bd',PLACES],['sp',1],['es',1],['pd',1]])B[k]=ent(m[k],x);
 for(const k of LISTES)B[k]=[...new Set([...B[k],...liste(m[k],EXISTE[k])])];B.to=B.to.filter(i=>!PREMIUM[i].sz);
 const s=m.pass?.s;if(saisons(t).includes(s))B.pass=passNet(m.pass,s);const d=m.day;if(entier(d?.k,jourCle(t-JR),jourCle(t+JR)))B.day={k:d.k,cb:ent(d.cb,9),en:ent(d.en,9),gem:ent(d.gem,9),vip:ent(d.vip,1)};return B}
// Donne un gain ; un objet déjà possédé devient des gemmes, comme dans le jeu. veux : couleur ou titre tiré au sort par le téléphone (pass seulement, sans valeur)
function gagner(B,[k,v],t,al,veux){
 const dbl=['gem',k==='to'?200:60],hz=l=>l[Math.floor(al()*l.length)],L={c:[...COUL.keys()].filter(i=>i&&i!==COUL_VIP&&i!==COUL_PASS),ti:[...TITRES.keys()].filter(i=>i),to:[...Array(PREM_G).keys()]},reste=k=>L[k].filter(i=>!B[k].includes(i));
 if(k==='cos'){const a=[...reste('c').map(i=>['c',i]),...reste('ti').map(i=>['ti',i])];return gagner(B,a.length?hz(a):dbl,t,al)}
 if(L[k]&&v===undefined){const a=reste(k);return gagner(B,a.length?[k,a.includes(veux)?veux:hz(a)]:dbl,t,al)}
 if(EXISTE[k]){if(B[k].includes(v))return gagner(B,dbl,t,al);B[k].push(v)}
 else if(k==='vip')B.vip=Math.max(t,B.vip)+v*JR;else if(['gem','en','cb','co'].includes(k))B[k]+=v;else non('inconnu');
 return[k,v]}
const payer=(B,n)=>{if(B.gem<n)non('gem');B.gem-=n},objet=(B,k,n,prix)=>{if(!entier(n,0,399)||!EXISTE[k](n))non('inconnu');if(B[k].includes(n))non('deja');payer(B,prix);B[k].push(n);return[k,n]};
const ACHATS={
 c:(B,n)=>n===COUL_PASS||!n?non('inconnu'):objet(B,'c',n,PRIX_C),
 ti:(B,n)=>!TITRES[n]?non('inconnu'):objet(B,'ti',n,PRIX_T),
 to:(B,n)=>PREMIUM[n]?.g?objet(B,'to',n,PREMIUM[n].g):non('inconnu'),
 au:(B,n)=>AURAS[n]?.[1]?objet(B,'au',n,AURAS[n][1]):non('inconnu'),
 sai:(B,n,t)=>{if(![-1,1].some(x=>new Date(t+x*JR).getUTCMonth()===n))non('saison');const g=objet(B,'au',AU_S+n,PRIX_S);if(!B.ti.includes(300+n))B.ti.push(300+n);return g},
 bd:B=>{if(B.bd>=PLACES)non('deja');payer(B,PRIX_PLACE);B.bd++;return['bd',1]},
 en:(B,n)=>{if(!ENERGIES.includes(n))non('inconnu');payer(B,n);B.en+=n;return['en',n]},
 nom:B=>{payer(B,PRIX_NOM);return['nom',1]},
 guilde:B=>{payer(B,PRIX_GUILDE);return['guilde',1]},
 blason:B=>{payer(B,PRIX_BL);return['blason',1]},
 bf:(B,n)=>objet(B,'bf',n,PRIX_BF),bm:(B,n)=>objet(B,'bm',n,PRIX_BM),
 pass:(B,n,t)=>{const q=passDe(B,n,t);if(q!==B.pass)non('saison');if(q.pr)non('deja');payer(B,PRIX_PASS);q.pr=1;return['pass',1]}};
// Le pass de la saison s. La saison suivante ne s'ouvre qu'à sa vraie date ; la précédente reste à prendre.
function passDe(B,s,t){if(s===B.pass.s&&s)return B.pass;if(B.pv&&s===B.pv.s)return B.pv;if(!saisons(t).includes(s)||s<B.pass.s)non('saison');if(B.pass.s)B.pv=B.pass;return B.pass=passNet({},s)}
// L'XP vient du téléphone : on ne peut pas la vérifier, mais elle ne peut pas monter plus vite qu'un très gros joueur
function xpMax(B,s,t){const deb=Date.UTC(2027,s-1,1),fin=Date.UTC(2027,s,1);return XP_JOUR*(Math.max(0,Math.floor((Math.min(t,fin)-Math.max(s>1?deb:0,B.cr))/JR))+2)}
// Récompense limitée par semaine : n = la combientième, pour ne jamais la donner deux fois si la réponse s'est perdue
function semaineUne(B,k,n,max,t){const w=semaine(t);if(B.g.w!==w)B.g={w,f:{}};const f=B.g.f,a=f[k]||0;if(!entier(n,1,max))non('limite');if(n<=a)non('deja');f[k]=a+1}
const OPS={
 etat:()=>null,
 // Fin de saison classée : o.fin = [RR, place] est lu dans le classement par le serveur, jamais dans la demande. Une seule fois par saison
 saison:(B,o,t,al)=>{const{s,fin}=o;if(!Number.isInteger(s)||s<1||s>=clSais(t)||s<clSais(t)-12)non('saison');if(B.sr.includes(s))non('deja');if(!fin)non('rang');B.sr.push(s);return clTout(clRang(fin[0]),s,fin[1]).map(g=>gagner(B,g,t,al))},
 achat:(B,o,t)=>(Object.hasOwn(ACHATS,o.a)?ACHATS[o.a]:non('inconnu'))(B,o.n,t),
 coffre:(B,o,t,al)=>{const k=o.k;if(k!=='cb'&&k!=='co')non('inconnu');if(B[k]<1)non('vide');B[k]--;let g=tirage(COFFRES[k].l,al()*100).slice(1);if(k==='co'&&++B.pit>=PITIE)g=['to'];if(g[0]==='to')B.pit=0;return{b:g[0],g:gagner(B,g,t,al)}},
 essai:(B,o,t,al)=>{if(B.es||B.vip>t)non('deja');B.es=1;return gagner(B,['vip',ESSAI_J],t,al)},
 jour:(B,o,t,al)=>{const{k,q,n}=o;if(!entier(k,jourCle(t-3*JR),jourCle(t+JR))||k<B.day.k)non('jour');if(k>B.day.k)B.day={k,cb:0,en:0,gem:0,vip:0};const P=Object.hasOwn(PUBS,q)?PUBS[q]:null;if(!P&&q!=='vip')non('inconnu');
  if(!(B.vip>t-JR)&&(q==='vip'||!PUB_VERIF))non('vip');const a=B.day[q]||0;if(!entier(n,1,P?P[0]:1))non('limite');if(n<=a)non('deja');B.day[q]=a+1;return gagner(B,P?P[1]:['gem',VIP_GEM],t,al)},
 pass:(B,o,t,al)=>{const q=passDe(B,o.s,t),max=xpMax(B,o.s,t);q.xp=Math.max(q.xp,Math.min(max,ent(o.xp,1e6)));const niv=Math.min(P_NIV,Math.floor(q.xp/P_XP)),bon=Math.max(0,Math.floor((q.xp-P_NIV*P_XP)/P_BON)),r=[];
  for(const x of Array.isArray(o.l)?o.l.slice(0,400):[]){const[n,p,i]=Array.isArray(x)?x:[];if(n===P_NIV+1){if(entier(i,q.b+1,bon)){q.b++;r.push(gagner(B,['cb',1],t,al))}continue}
   const l=p?q.p:q.f;if(!entier(n,1,niv)||p&&!q.pr||l.includes(n))continue;l.push(n);r.push(gagner(B,passGain(n,p?1:0,q.s),t,al,i))}return r},
 guilde:(B,o,t,al)=>{const{q,n}=o,tout=l=>l.filter(g=>g[0]!=='ge').map(g=>gagner(B,g,t,al));
  if(q==='x1'||q==='x2'){semaineUne(B,q,n,1,t);return tout(G_COF[q[1]-1])}
  if(q==='r'){const b=gBonus(ent(o.x,6));semaineUne(B,q,n,1,t);return tout([['gem',b.gem],['cb',b.cb],...(b.co?[['co',1]]:[])])}
  if(q==='l'){const l=G_LIG[ent(o.x,2)];semaineUne(B,q,n,1,t);return tout(l)}
  if(q==='cad'){semaineUne(B,q,n,6,t);return tout([['cb',1]])}
  const i=/^b\d$/.test(q)?+q[1]:-1,x=G_BOU[i];if(!x)non('inconnu');const[k,v]=x[3];if(k==='au'||k==='ti'){if(B[k].includes(v))non('deja');B[k].push(v);return[[k,v]]}if(!x[5])non('inconnu');semaineUne(B,q,n,x[5],t);return tout([x[3]])}};
// Applique une demande : { g: gain } ou { e: raison du refus }. Un refus ne change rien.
function appliquer(B,o,t,al){const avant=JSON.stringify(B);try{if(!o||!Object.hasOwn(OPS,o.o))non('inconnu');return{g:OPS[o.o](B,o,t,al)}}catch(e){const a=JSON.parse(avant);for(const k in B)delete B[k];Object.assign(B,a);return{e:e instanceof Refus?e.message:'inconnu'}}}
