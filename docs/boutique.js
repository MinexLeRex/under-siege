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
window.TS_VER='1.66';
window.TS_LIENS={...window.TS_LIENS,conf:'https://minexlerex.github.io/under-siege/confidentialite.html'};
