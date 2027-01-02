// Mode META : solo, sans fin, avec un arbre d'atouts permanents payés en éclats. Rien ici ne touche au classement classique.
// Petits atouts : [texte, effet au début de la partie]. Les valeurs d'un même atout s'additionnent.
const pct=v=>(typeof LG==='undefined'?String:LG.dec)(Math.round(v*1000)/10);
const dec1=v=>(typeof LG==='undefined'?String:LG.dec)(v);
const MFX={
 A:[v=> $T(1265,[pct(v)]),(S,v)=>all5(S,v)],
 G:[v=> $T(1266,[pct(v)]),(S,v)=>{for(const t of T5)S.grow[t]+=v}],
 crit:[v=> $T(1217,[pct(v)]),(S,v)=>S.crit+=v],
 as:[v=> $T(1207,[pct(v)]),(S,v)=>S.as+=v],
 spk:[v=> $T(1267,[v]),(S,v)=>spk(S,v)],
 spkM:[v=> $T(1268,[pct(v)]),(S,v)=>S.spkM+=v],
 mana:[v=> $T(1205,[v]),(S,v)=>mana(S,v)],
 manaR:[v=> $T(1269,[pct(v)]),(S,v)=>S.manaR+=v],
 hp:[v=> $T(1203,[v]),(S,v)=>hp(S,v)],
 reg:[v=> $T(1215,[v]),(S,v)=>S.reg+=v],
 arm:[v=> $T(1213,[dec1(v)]),(S,v)=>S.arm+=v],
 or:[v=> $T(1270,[dec1(v)]),(S,v)=>S.inc+=v],
 dep:[v=> $T(1271,[v]),(S,v)=>S.gold+=v],
 bty:[v=> $T(1219,[pct(v)]),(S,v)=>S.bty+=v]};
for(const t of T5){MFX[t]=[v=> $T(1272,[pct(v),TD[t]]),(S,v)=>S.bon[t]+=v];MFX['d'+t]=[v=> $T(1837,[v,TD[t]]),(S,v)=>{(S.plat=S.plat||{N:0,P:0,M:0,S:0,C:0})[t]+=v}];MFX['g'+t]=[v=> $T(1273,[pct(v),TD[t]]),(S,v)=>S.grow[t]+=v]}
// Gros atouts : des cartes du jeu déjà en place au début de la partie
// Les gros atouts n'ont qu'un palier (sauf celui du bout de la branche, sans limite)
const up=u=>({n:nm(u),i:u,d: $T(1274,[nm(u),UP[u][3]]),f:S=>addUpg(S,u)});
const arme=w=>({n:nm(w),i:w,d: $T(1275,[nm(w)]),f:S=>addWeapon(S,WI(w))});
// Nombre de paliers d'un petit atout selon son effet : la valeur ci-dessous est celle de tous les paliers réunis
const MPAL={A:5,G:2,crit:2,as:2,spk:5,spkM:5,mana:5,manaR:4,hp:5,reg:4,arm:2,or:2,dep:5,bty:5};for(const t of T5){MPAL[t]=5;MPAL['g'+t]=5}
const MBR=[ // branche : lettre, petits atouts à tour de rôle, 3 gros atouts
 ['N',[['N',.05],['N',.05],['gN',.005]],[arme('Throwing Axes'),up('Dazing Stuns'),up('Blessed Steel')]],
 ['P',[['P',.05],['P',.05],['crit',.01]],[arme('Bow'),up('Critical Strike'),up('Enchanted Moon Arrow')]],
 ['M',[['M',.05],['M',.05],['as',.01]],[arme('Magic Missile'),up('Rapidfire'),up('Magic Gemstone')]],
 ['S',[['S',.05],['S',.05],['gS',.005]],[arme('Boulder'),up('Splashfire'),up('Refined Explosives')]],
 ['C',[['C',.05],['C',.05],['gC',.005]],[arme('Chaos Orb'),up('Power Generator'),up('Chaos Legion')]],
 ['K',[['spk',50],['spkM',.1],['arm',5]],[up('Spiked Barricades'),up('Hungering Maw'),up('Unbreakable Armor')]],
 ['B',[['mana',500],['manaR',.12],['mana',500]],[up('Mana Shield'),up('Energy Pulse'),up('Energy Shield')]],
 ['V',[['hp',250],['reg',8],['arm',2]],[up('Repair Crew'),up('Living Wood'),up('Ankh of Reconstruction')]],
 ['O',[['or',2],['dep',250],['bty',.05]],[up('Magic Coin'),up('Bounty Hunter'),{n: $T(1276),i:'Black Market',d: $T(1277),f:S=>{S.rrX=(S.rrX||0)+1;S.rrLeft+=2}}]]];
// Le point 0 est l'atout sans limite, tout au bout de la branche.
// Trois formes de branche, points [distance, côté, 1 si gros atout] et liens. Chaque étape ouvre au moins deux chemins.
const MSH=[
 {p:[[10.35,0,1],[2,-.38],[2,.38],[3,0,1],[4,-.85],[4,.85],[4.2,0],[5,-1.15],[5,1.15],[5.2,0,1],[6.2,-.75],[6.2,.75],[7.2,-.9],[7.2,.9],[8.2,-.7],[8.2,.7],[9,0,1],[6.2,-1.8],[6.2,1.8]],
  l:[[16,0],[1,3],[2,3],[3,4],[3,5],[3,6],[4,7],[5,8],[6,9],[7,9],[8,9],[9,10],[9,11],[10,12],[11,13],[12,14],[13,15],[14,16],[15,16],[7,17],[8,18]]},
 {p:[[10.35,0,1],[2,-.38],[2,.38],[3,0,1],[4,-.85],[4,.85],[5,-1.25],[5,1.25],[5,0,1],[6,-.85],[6,.85],[7,0],[8,-.8],[8,.8],[9,0,1],[7.2,-1.6],[7.2,1.6],[8.3,-1.8],[8.3,1.8]],
  l:[[14,0],[1,3],[2,3],[3,4],[3,5],[4,6],[5,7],[4,8],[5,8],[6,9],[7,10],[9,11],[10,11],[11,12],[11,13],[12,14],[13,14],[9,15],[10,16],[15,17],[16,18]]},
 {p:[[10.35,0,1],[2,-.38],[2,.38],[3,0,1],[4,-.9],[4,0],[4,.9],[5,-1.25],[5,0],[5,1.25],[6,-1.5],[6,0,1],[6,1.5],[7,-1.3],[7,1.3],[7,0],[8,-.8],[8,.8],[9,0,1]],
  l:[[18,0],[1,3],[2,3],[3,4],[3,5],[3,6],[4,7],[5,8],[6,9],[7,10],[8,11],[9,12],[10,13],[12,14],[11,15],[15,16],[15,17],[13,16],[14,17],[16,18],[17,18]]}];
const MINF={N: $T(1278),P: $T(1279),M: $T(1280),S: $T(1281),C: $T(1282),K: $T(1283),B: $T(1284),V: $T(1285),O: $T(1286)};
const MT={cœur:{id:'cœur',c:'A',x:0,y:0,big:1,cost:10,t:5,e:['A',.01],n: $T(1287),i:'Orb of Power',l:[]}};
{const link=(a,b)=>{MT[a].l.push(b);MT[b].l.push(a)},U=118;
 MBR.forEach(([c,small,keys],b)=>{const s=MSH[b%3],a=-Math.PI/2+b*TAU/9,ca=Math.cos(a),sa=Math.sin(a);let k=0,q=0;
  s.p.forEach(([u,v,big],j)=>{const r=(u+.35)*U,w=v*U,o=MT[c+j]={id:c+j,c,u,x:ca*r-sa*w,y:sa*r+ca*w,big,l:[],cost:j?Math.round((5+5*u)*(big?3:1)/5)*5:10};if(!j){o.e=small[0];o.n=MINF[c]}else if(big)Object.assign(o,keys[k++]);else{const [f,a]=small[q++%small.length];o.t=MPAL[f];o.e=[f,+(a/o.t).toFixed(5)]}});
  const D=(j,f,a,t)=>Object.assign(MT[c+j],{t,e:[f,+(a/t).toFixed(5)]});const [x,y]={K:[['spkM',.05],['spk',10]],B:[['manaR',.1],['mana',250]],V:[['reg',10],['hp',150]],O:[['bty',.05],['dep',250]]}[c]||[[c,.05],['d'+c,10]];D(1,...x,5);D(2,...y,5); // 5 paliers partout ; valeurs comparées en faisant jouer l'ordinateur (% et dégâts fixes se valent)
  link('cœur',c+1);link('cœur',c+2);s.l.forEach(([x,y])=>link(c+x,c+y))});
 // ponts : relient les bouts de deux branches voisines
 MBR.forEach(([c],b)=>{const d=MBR[(b+1)%9][0],a=-Math.PI/2+(b+.5)*TAU/9,r=9*U,id='p'+b;
  const far=(c,sg)=>Object.values(MT).filter(n=>n.c===c&&!n.big).sort((m,n)=>Math.hypot(m.x-Math.cos(a)*r,m.y-Math.sin(a)*r)-Math.hypot(n.x-Math.cos(a)*r,n.y-Math.sin(a)*r))[0].id;
  MT[id]={id,c:'A',c2:[c,d],x:Math.cos(a)*r,y:Math.sin(a)*r,cost:60,t:b%2?2:4,e:b%2?['G',.001]:['A',.01],l:[]};link(id,far(c));link(id,far(d))})}
const MN=Object.keys(MT).length;
// On avance seulement du centre vers l'extérieur : bas = les atouts qui mènent à celui-ci, haut = ceux qu'il ouvre
{const r=n=>n.id==='cœur'?-1:n.u??9;for(const i in MT){const n=MT[i];n.bas=n.l.filter(j=>r(MT[j])<r(n));n.haut=n.l.filter(j=>r(MT[j])>r(n))}}
const mText=n=>n.d||MFX[n.e[0]][0](n.e[1])+'.';
// Éclats : chaque vague tenue rapporte plus que la précédente
const shards=w=>w*(w+1);
const avant=i=>MT[i].big&&i!=='cœur'?MT[i].l.filter(b=>MT[b].c===MT[i].c&&MT[b].u<MT[i].u):[];
// Verrous : les petits atouts juste avant un gros (GR : verrou -> son groupe). Ils ont 5 paliers ; tant que l'un n'est pas au maximum, il n'ouvre rien et bloque les autres du groupe
const GR={};for(const i in MT){const g=avant(i).filter(b=>!MT[b].big);for(const b of g){GR[b]=g;const n=MT[b];if(n.t!==5){const[f]=n.e;n.e=[f,(c=>({arm:c==='K'?1:.5,or:.5,reg:2})[f])(n.c)||+(n.e[1]*n.t/5).toFixed(5)];n.t=5}}}
const rival=i=>/^[A-Z][12]$/.test(i)?i[0]+(3-i[1]):'';
const plein=(i,lv)=>lvOf(i,lv)>=maxLv(i);
const ouvre=(i,has,lv)=>has(i)&&(!GR[i]||plein(i,lv));
const gene=(i,has,lv)=>(GR[i]||[]).filter(b=>b!==i&&has(b)&&!plein(b,lv)); // verrous du groupe commencés mais pas finis
const permis=(i,has,lv)=>(!avant(i).length||avant(i).some(b=>has(b)&&plein(b,lv)))&&!gene(i,has,lv).length;
// Atout au bout de chaque branche : sans limite. Ses 8 premiers paliers ont les prix de INFP (choisis par l'utilisateur), puis chaque palier coûte 30 % de plus que le précédent. Les autres : +25 % du prix de départ à chaque palier
const isInf=i=>/^[NPMSCKBVO]0$/.test(i),INFP=[10,20,40,65,90,110,180,395],INFK=1.3;
const maxLv=i=>isInf(i)?500:MT[i].t||1;
const lvCost=(i,l)=>l<2?MT[i].cost:isInf(i)?INFP[l-1]||Math.ceil(INFP[7]*Math.pow(INFK,l-8)/5)*5:Math.ceil(MT[i].cost*(1+.25*(l-1))/5)*5; // prix du niveau l
const lvOf=(i,lv)=>Math.max(1,lv?.[i]||1);
const mCost=(k,lv)=>k.reduce((a,i)=>{for(let l=lvOf(i,lv);l>0;l--)a+=lvCost(i,l);return a},0);
// Ne garde que des atouts connus, reliés au cœur et payés
function mTri(k,lv){const s=new Set(k),o=[];if(s.has('cœur')){o.push('cœur');for(let j=0;j<o.length;j++)if(ouvre(o[j],()=>1,lv))for(const n of MT[o[j]].haut)if(s.has(n)&&!o.includes(n)&&(!avant(n).length||avant(n).some(b=>s.has(b)&&plein(b,lv)))&&(plein(n,lv)||!gene(n,b=>o.includes(b),lv).length))o.push(n)}return o}
function mClean(k,e,lv={}){k=[...new Set(k)].filter(i=>MT[i]);let o=mTri(k,lv);
 // arbre d'avant la règle des verrous : on les complète si les éclats suffisent, sinon le surplus est rendu
 if(o.length<k.length){const l={...lv};for(const i of k)if(GR[i])l[i]=maxLv(i);const q=mTri(k,l);if(q.length>o.length&&mCost(q,l)<=e){o=q;Object.assign(lv,l)}}
 let bas=0;
 for(const i in lv)if(!o.includes(i))delete lv[i];else lv[i]=Math.min(maxLv(i),Math.max(1,Math.floor(lv[i])||1));
 while(mCost(o,lv)>e){const i=Object.keys(lv).filter(i=>lv[i]>1).sort((a,b)=>lv[b]-lv[a])[0];bas=1;if(i)lv[i]--;else if(o.length)o.pop();else break}return bas&&o.length?mClean(o,e,lv):o}
function metaGame(k,lv){
 const S=newGame(1);S.kind='meta';S.endless=1;S.atouts=k.length;
 const sum={};for(const i of k){const n=MT[i];if(n.e)sum[n.e[0]]=(sum[n.e[0]]||0)+n.e[1]*lvOf(i,lv)}
 for(const i in MT)if(k.includes(i))MT[i].f?.(S,lvOf(i,lv));for(const q in sum)MFX[q][1](S,+sum[q].toFixed(4));
 S.hp=maxHp(S);S.mana=S.manaG;return S
}
const MNAME={N: $T(1288),P: $T(1289),M: $T(1290),S: $T(1291),C: $T(1292),K: $T(108),B: $T(382),V: $T(381),O: $T(1293)};
const MCOL={A:'#ffd76a',N:'#d5dde4',P:'#ffe14a',M:'#5db4ff',S:'#f0a558',C:'#5be84f',K:'#ff6a5a',B:'#7fe3ff',V:'#ff8fb0',O:'#ffc23a'};
const MICO={A:'Improved Attacks',G:'Power Generator',crit:'Critical Strike',as:'Rapidfire',spk:'Spiked Barricades',spkM:'Bloody Spikes',mana:'Mana Shield',manaR:'Energy Pulse',hp:'Improved Masonry',reg:'Repair Crew',arm:'Tower Armor',or:'Magic Coin',dep:'Gold Mine',bty:'Bounty Hunter'};
const MTY={};for(const t of T5){const o=Object.keys(UP).find(u=>UP[u][0]===500&&UP[u][5]===t),s=Object.keys(UP).find(u=>UP[u][0]===2000&&UP[u][5]===t);MICO[t]=o;MICO['g'+t]=s||o;MICO['d'+t]=o}
