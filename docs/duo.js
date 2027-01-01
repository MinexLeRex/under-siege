// Cartes du mode Coop à deux : elles n'apparaissent que là. S.al est la tour de l'ami.
// Icônes provisoires : DUOIC reprend l'icône d'une carte existante.
const both=(S,f)=>{f(S);if(S.al)f(S.al)};
WEAPONS.push(
{n:'Hache fraternelle',r:1,p:2000,t:'N',d:450,c:1,g:900,m:'single',co:1},
{n:'Flèches jumelles',r:1,p:2000,t:'P',d:150,c:1,g:1200,m:'barrage',k:3,co:1},
{n:'Arc de liaison',r:2,p:5000,t:'M',d:750,c:2,g:900,m:'bounce',k:5,co:1},
{n:'Canon à deux mèches',r:2,p:5000,t:'S',d:1500,c:2,g:1200,m:'splash',s:300,co:1},
{n:'Pacte du chaos',r:3,p:10000,t:'C',d:7000,c:2,g:900,m:'splash',s:300,co:1});
const DUO={
'Pacte d’or':[500,0,'','Rapporte 3 or par seconde à chacun de vous deux',S=>both(S,q=>q.inc+=3)],
'Pierres partagées':[500,0,'','+300 vie max pour vos deux tours',S=>both(S,q=>hp(q,300))],
'Soins partagés':[500,0,'','Vos deux tours régénèrent 12 vie de plus par seconde',S=>both(S,q=>q.reg+=12)],
'Cri de guerre':[500,0,'','+3 % de dégâts pour vos deux tours, tous types confondus',S=>both(S,q=>all5(q,.03))],
'Mur commun':[2000,1,'','Vos deux tours subissent 6 % de dégâts en moins',S=>both(S,q=>q.coDR*=.94)],
'Cadence commune':[2000,1,'','Les armes de vos deux tours attaquent 6 % plus vite',S=>both(S,q=>q.as+=.06)],
'Cible désignée':[2000,1,'','Les ennemis que tu touches subissent 15 % de dégâts en plus de la part de ton ami, pendant 3 secondes',S=>S.mark+=.15],
'Boucliers jumeaux':[2000,1,'','+1200 bouclier de mana pour chacune de vos deux tours',S=>both(S,q=>mana(q,1200))],
'Main tendue':[5000,2,'','Une fois par vague, quand la tour de ton ami passe sous 35 % de vie, tu lui rends 30 % de sa vie max',S=>S.main+=.3],
'Relève rapide':[5000,2,'','Si la tour de ton ami tombe, elle se relève en 12 secondes, sans attendre la vague suivante. Chaque exemplaire en plus raccourcit ce délai',S=>S.releve++],
'Dernier rempart':[5000,2,'','Tant que la tour de ton ami est à terre, tu fais 75 % de dégâts en plus',S=>S.rempart+=.75],
'Serment de victoire':[10000,3,'','+40 % de dégâts pour vos deux tours, et 2 % de plus à chaque vague',S=>both(S,q=>{all5(q,.4);for(const t of T5)q.grow[t]+=.02})]};
Object.assign(UP,DUO);
// Noms affichés (les clés servent d'identifiant, elles ne changent pas)
Object.assign(FR,{'Pacte d’or':'Pacte d’or','Pierres partagées':'Pierres partagées','Soins partagés':'Soins partagés','Cri de guerre':'Cri de guerre','Mur commun':'Mur commun','Cadence commune':'Cadence commune','Cible désignée':'Cible désignée','Boucliers jumeaux':'Boucliers jumeaux','Main tendue':'Main tendue','Relève rapide':'Relève rapide','Dernier rempart':'Dernier rempart','Serment de victoire':'Serment de victoire','Hache fraternelle':'Hache fraternelle','Flèches jumelles':'Flèches jumelles','Arc de liaison':'Arc de liaison','Canon à deux mèches':'Canon à deux mèches','Pacte du chaos':'Pacte du chaos'});
const DUOIC={'Hache fraternelle':'Seeker Axe','Flèches jumelles':'Ballista','Arc de liaison':'Lightning Generator','Canon à deux mèches':'Mortar Launcher','Pacte du chaos':'Chaos Heart',
'Pacte d’or':'Golden Ring','Pierres partagées':'Improved Masonry','Soins partagés':'Healing Hand','Cri de guerre':'Command Aura','Mur commun':'Mastercrafted Masonry','Cadence commune':'Rapidfire','Cible désignée':'Focusfire','Boucliers jumeaux':'Energy Shield','Main tendue':'Renew','Relève rapide':'Ankh of Reconstruction','Dernier rempart':'Unbreakable Armor','Serment de victoire':'Orb of Power'};
if(typeof module!=='undefined')Object.assign(globalThis,{DUO,DUOIC,both});
