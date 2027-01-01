// Guildes : tables et calculs (l'écran est dans ui.js). Les améliorations de guilde n'agissent qu'en mode META et contre le boss de guilde.
// Chaque joueur n'écrit que sa propre fiche ; le rang, les améliorations et la vie du boss sont les sommes des fiches des membres.
const gDec=x=>typeof LG==='undefined'?String(x).replace('.',','):LG.dec(x);
const G_SEUIL=[0,300,1200,4000,10000,25000,60000],G_PLACES=[10,12,14,16,18,20,25],G_XP=[0,0,5,5,10,10,15];
const gRang=pt=>{let r=0;while(r<6&&pt>=G_SEUIL[r+1])r++;return r};
const gBonus=r=>({places:G_PLACES[r],ecl:5*r,xp:G_XP[r],att:3+(r>2?1:0)+(r>4?1:0),gem:10+5*r,ge:200+100*r,co:r>1?1:0,cb:1+(r>3?1:0),aura:r>2});
// Améliorations : clé, nom, icône, texte au niveau l, effet au début de la partie. Payées en éclats de guilde, séparés des éclats du mode META.
const G_UP=[
 ['f','Forge commune','Improved Attacks',l=>`+${2*l} % de dégâts`,(S,l)=>{S.pow*=1+.02*l}],
 ['r','Remparts unis','Improved Masonry',l=>`+${150*l} vie max`,(S,l)=>hp(S,150*l)],
 ['b','Bouclier commun','Mana Shield',l=>`+${200*l} bouclier de mana`,(S,l)=>mana(S,200*l)],
 ['c','Cadence de guerre','Rapidfire',l=>`+${l} % de vitesse d’attaque`,(S,l)=>{S.as+=.01*l}],
 ['o','Trésor de guilde','Gold Mine',l=>`+${2*l} or par seconde et +${100*l} or au départ`,(S,l)=>{S.inc+=2*l;S.gold+=100*l}],
 ['s','Savoir partagé','Magic Gemstone',l=>`+${2*l} % d’éclats de guilde gagnés`,()=>{}],
 ['a','Garde d’acier','Tower Armor',l=>`+${l} armure`,(S,l)=>{S.arm+=l},1],
 ['v','Source de vie','Renew',l=>`+${5*l} régénération de vie`,(S,l)=>{S.reg+=5*l},1],
 ['x','Œil du maître','Critical Strike',l=>`+${gDec(l/2)} % de chance de coup critique`,(S,l)=>{S.crit+=.005*l},2],
 ['p','Butin partagé','Bounty Hunter',l=>`+${3*l} % d’or par ennemi tué`,(S,l)=>{S.bty+=.03*l},2],
 ['z','Grandes explosions','Bombs',l=>`+${l} % de zone d’effet`,(S,l)=>{S.aoe+=.01*l},3],
 ['g','Puissance du bastion','Power Generator',l=>`+${gDec(l/10)} % de dégâts de plus à chaque vague`,(S,l)=>{S.powGrow+=.001*l},3]];
const GE_VAG=10,GE_ATT=100; // éclats de guilde : par vague tenue (tous les modes qui comptent) et par attaque du boss ; la récompense du boss en donne aussi
const G_MAX=20,gCout=l=>200*l,G_DON=[50,250,1000];
const gNiv=don=>{let l=0,d=Math.floor(don)||0;while(l<G_MAX&&d>=gCout(l+1))d-=gCout(++l);return{l,d,c:l<G_MAX?gCout(l+1):0}};
const gEffets=(S,d)=>{for(const u of G_UP)if(d[u[0]])u[4](S,gNiv(d[u[0]]).l);S.hp=maxHp(S);S.mana=S.manaG};
// Boss de la semaine (du lundi au dimanche) : sa vie dépend du rang de la guilde
const semaine=(t=Date.now())=>Math.floor((Math.floor(t/864e5)+3)/7),finSem=(t=Date.now())=>((semaine(t)+1)*7-3)*864e5-t;
// nom, couleur, type d'arme qui lui fait +50 %, pouvoir
const G_BOSS=[['Bidibula l’Affamé','#ff8a3a','P','ta régénération est divisée par 2'],['Bidibula le Givré','#7fd6ff','S','tes armes attaquent 10 % moins vite'],['Bidibula le Venimeux','#8fe03a','N','tu perds 10 armure'],['Bidibula le Furieux','#ff4a4a','M','il frappe 25 % plus fort'],['Bidibula l’Arcanique','#b98aff','C','ton bouclier de mana est divisé par 2']],gBoss=s=>G_BOSS[s%G_BOSS.length];
const gPouvoir=(S,i)=>{if(i===0)S.regM*=.5;if(i===1)S.as-=.1;if(i===2)S.arm-=10;if(i===4)S.mana*=.5};
// Réglages d'une guilde : x message du chef, mo 0 ouverte, 1 sur demande, 2 fermée, rr rang minimum, of officiers, ex retirés, ok demandes acceptées, mu joueurs muets
const gReg0=()=>({x:'',mo:0,rr:0,of:[],ex:[],ok:[],mu:[]}),G_MIN=[[0,'Tous'],[330,'Argent'],[660,'Or'],[990,'Platine']];
const G_PHR=['Salut tout le monde !','Merci !','Bravo !','On tape le boss !','Qui vient en coop ?','Donnez pour la Forge !','Donnez pour les Remparts !','Bien joué l’équipe','J’arrive','À demain !','Il manque peu !','GG'];
// Les phrases toutes prêtes partent toujours en français ; chaque téléphone les affiche dans sa langue.
const G_PHRF=String.raw`Salut tout le monde !|Merci !|Bravo !|On tape le boss !|Qui vient en coop ?|Donnez pour la Forge !|Donnez pour les Remparts !|Bien joué l’équipe|J’arrive|À demain !|Il manque peu !|GG`.split('|'),gPhr=x=>{const i=G_PHRF.indexOf(x);return i<0?x:G_PHR[i]};
// Texte libre : insultes, liens, adresses et numéros sont remplacés par des étoiles, à l'envoi et à l'affichage
const G_TXT=120,G_MOTS='connard|connards|connasse|conasse|salope|salopes|salaud|pute|putes|putain|encule|encules|enculer|batard|batards|fdp|ntm|pd|pede|pedes|tapette|negre|negres|bougnoule|bougnoules|youpin|youpins|bamboula|nique|niquer|nazi|nazis|suicide toi|va mourir|bitch|fuck|fucking|nigger|nigga|faggot|whore|cunt|kys'.split('|');
const gPlat=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,' ').replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/@/g,'a').replace(/\$/g,'s');
function gFiltre(s){s=String(s||'').normalize('NFC').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g,' ').replace(/\s+/g,' ').trim().slice(0,G_TXT);
 s=s.replace(/\S+@\S+\.\S+|https?:\/\/\S+|www\.\S+|\b[\w-]+\.(?:com|fr|net|org|gg|io|be|ch|ca|tv|me|ly)\b\S*/gi,'***').replace(/\+?\d(?:[ .-]?\d){7,}/g,'***');
 const p=[...s].map(c=>gPlat(c).slice(0,1)||c).join('');if(p.length!==s.length)return G_MOTS.some(m=>new RegExp(`(^|[^a-z])${m}($|[^a-z])`).test(gPlat(s)))?'***':s;
 let o=s;for(const m of G_MOTS)for(const x of p.matchAll(new RegExp(`(?<![a-z])${m}(?![a-z])`,'g')))o=o.slice(0,x.index)+'*'.repeat(m.length)+o.slice(x.index+m.length);return o}
// Missions de la semaine : compteur, objectif par membre, icône
const G_MIS=[['v',60,'Tower Armor'],['k',1200,'Chaos Skulls'],['g',6,'Golden Ring'],['a',6,'Searing Heat'],['d',300,'Magic Gemstone'],['p',4,'Living Wood']],G_MISG=80;
const gMisT=(k,n)=>({v:`Tenir ${n} vagues`,k:`Tuer ${n} monstres`,g:`Finir ${n} parties`,a:`Attaquer le boss ${n} fois`,d:`Donner ${n} éclats de guilde`,p:`Faire ${n} présences`})[k];
const G_COF=[[['ge',150],['cb',1]],[['ge',300],['co',1]]],G_PAL=[60,90,120],G_LIG=[[['ge',600],['gem',30],['co',1]],[['ge',350],['gem',15],['cb',1]],[['ge',120]]],gPres=n=>10+10*Math.min(7,n);
// Boutique de guilde : nom, image, prix en éclats de guilde, gain, rang requis, limite, précision. Rien qui rende une tour plus forte.
const G_BOU=[['+25 énergies','vite',150,['en',25],0,3,'5 parties'],['Coffre en bois','cb',250,['cb',1],0,2,'à ouvrir dans la Boutique'],['Coffre d’or','co',900,['co',1],2,1,'à ouvrir dans la Boutique'],['Attaque en plus','coeur',200,['att'],0,0,'contre le boss, 1 par jour'],
 ['Titre « Compagnon d’armes »','ti',500,['ti',200],0,0,'sous ton pseudo'],['Titre « Bras droit du chef »','ti',1500,['ti',201],2,0,'sous ton pseudo'],['Titre « Légende de la guilde »','ti',5000,['ti',202],4,0,'sous ton pseudo'],
 ['Aura « Runes du serment »','',2500,['au',8],1,0,'autour de ta tour'],['Aura « Cristaux du trésor »','',6000,['au',9],3,0,'autour de ta tour']];
const G_PV=[2e6,5e6,12e6,25e6,50e6,80e6,120e6],GB_PREP=40,GB_T=60;
// Une attaque : 30 000 or, 40 s pour s'équiper, puis 60 s contre le boss. Il frappe de plus en plus fort.
function gbGame(S,don,reste,total,sem){
 S.kind='gb';S.cas=0;S.clear=0;S.endless=1;S.gold+=25000;S.time=-GB_PREP;S.rrFree=12;S.gb={t:GB_T,reste,total,sem};S.pa=1;gEffets(S,don);return S}
function gbStep(S,dt){const q=S.gb;if(!S.boss){const a=R()*TAU;S.boss=1;S.E=[];S.E.push(mk(S,{boss:1,gb:1,role:9,th:15,x:DM.cos(a)*SPAWN*.6,y:DM.sin(a)*SPAWN*.6,arm:'d',rng:128,hp:q.reste,dmg:30,spd:200,cd:1.2,bounty:0}));S.E[0].max=q.total;q.fait=0;const i=q.sem%G_BOSS.length;if(i===3)S.E[0].dmg*=1.25;gPouvoir(S,i)}
 const e=S.E.find(e=>e.gb);q.fait=q.reste-Math.max(0,e?e.hp:0);if((q.t-=dt)<=0&&!S.over)S.over=3}
if(typeof module!=='undefined')Object.assign(globalThis,{gbGame,gNiv,gRang});
