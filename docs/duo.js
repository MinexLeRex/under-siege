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
'Pacte d’or':[500,0,'', $T(1620),S=>both(S,q=>q.inc+=3)],
'Pierres partagées':[500,0,'', $T(1621),S=>both(S,q=>hp(q,300))],
'Soins partagés':[500,0,'', $T(1622),S=>both(S,q=>q.reg+=12)],
'Cri de guerre':[500,0,'', $T(1623),S=>both(S,q=>all5(q,.03))],
'Mur commun':[2000,1,'', $T(1624),S=>both(S,q=>q.coDR*=.94)],
'Cadence commune':[2000,1,'', $T(1625),S=>both(S,q=>q.as+=.06)],
'Cible désignée':[2000,1,'', $T(1626),S=>S.mark+=.15],
'Boucliers jumeaux':[2000,1,'', $T(1627),S=>both(S,q=>mana(q,1200))],
'Main tendue':[5000,2,'', $T(1628),S=>S.main+=.3],
'Relève rapide':[5000,2,'', $T(1629),S=>S.releve++],
'Dernier rempart':[5000,2,'', $T(1630),S=>S.rempart+=.75],
'Serment de victoire':[10000,3,'', $T(1631),S=>both(S,q=>{all5(q,.4);for(const t of T5)q.grow[t]+=.02})]};
Object.assign(UP,DUO);
// Noms affichés (les clés servent d'identifiant, elles ne changent pas)
Object.assign(FR,{'Pacte d’or': $T(1632),'Pierres partagées': $T(1633),'Soins partagés': $T(1634),'Cri de guerre': $T(1635),'Mur commun': $T(1636),'Cadence commune': $T(1637),'Cible désignée': $T(1638),'Boucliers jumeaux': $T(1639),'Main tendue': $T(1640),'Relève rapide': $T(1641),'Dernier rempart': $T(1642),'Serment de victoire': $T(1643),'Hache fraternelle': $T(1644),'Flèches jumelles': $T(1645),'Arc de liaison': $T(1646),'Canon à deux mèches': $T(1647),'Pacte du chaos': $T(1648)});
const DUOIC={'Hache fraternelle':'Seeker Axe','Flèches jumelles':'Ballista','Arc de liaison':'Lightning Generator','Canon à deux mèches':'Mortar Launcher','Pacte du chaos':'Chaos Heart',
'Pacte d’or':'Golden Ring','Pierres partagées':'Improved Masonry','Soins partagés':'Healing Hand','Cri de guerre':'Command Aura','Mur commun':'Mastercrafted Masonry','Cadence commune':'Rapidfire','Cible désignée':'Focusfire','Boucliers jumeaux':'Energy Shield','Main tendue':'Renew','Relève rapide':'Ankh of Reconstruction','Dernier rempart':'Unbreakable Armor','Serment de victoire':'Orb of Power'};
if(typeof module!=='undefined')Object.assign(globalThis,{DUO,DUOIC,both});
