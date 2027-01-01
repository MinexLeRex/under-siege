// Mode META : solo, sans fin, avec un arbre d'atouts permanents payés en éclats. Rien ici ne touche au classement classique.
// Petits atouts : [texte, effet au début de la partie]. Les valeurs d'un même atout s'additionnent.
const pct=v=>(typeof LG==='undefined'?String:LG.dec)(Math.round(v*1000)/10);
const MFX={
 A:[v=>`+${pct(v)} % de dégâts, tous types confondus`,(S,v)=>all5(S,v)],
 G:[v=>`+${pct(v)} % de dégâts de tous types à chaque vague`,(S,v)=>{for(const t of T5)S.grow[t]+=v}],
 crit:[v=>`+${pct(v)} % de chance de coup critique`,(S,v)=>S.crit+=v],
 as:[v=>`+${pct(v)} % de vitesse d’attaque`,(S,v)=>S.as+=v],
 spk:[v=>`+${v} dégâts d’épines`,(S,v)=>spk(S,v)],
 spkM:[v=>`+${pct(v)} % de dégâts d’épines`,(S,v)=>S.spkM+=v],
 mana:[v=>`+${v} bouclier de mana`,(S,v)=>mana(S,v)],
 manaR:[v=>`+${pct(v)} % de régénération du bouclier`,(S,v)=>S.manaR+=v],
 hp:[v=>`+${v} vie max`,(S,v)=>hp(S,v)],
 reg:[v=>`+${v} régénération de vie`,(S,v)=>S.reg+=v],
 arm:[v=>`+${v} armure`,(S,v)=>S.arm+=v],
 or:[v=>`+${v} or par seconde`,(S,v)=>S.inc+=v],
 dep:[v=>`+${v} or au départ`,(S,v)=>S.gold+=v],
 bty:[v=>`+${pct(v)} % d’or par ennemi tué`,(S,v)=>S.bty+=v]};
for(const t of T5){MFX[t]=[v=>`+${pct(v)} % de dégâts ${TD[t]}`,(S,v)=>S.bon[t]+=v];MFX['g'+t]=[v=>`+${pct(v)} % de dégâts ${TD[t]} à chaque vague`,(S,v)=>S.grow[t]+=v]}
// Gros atouts : des cartes du jeu déjà en place au début de la partie
// Les gros atouts n'ont qu'un palier (sauf celui du bout de la branche, sans limite)
const up=u=>({n:nm(u),i:u,d:`Commence avec ${nm(u)} : ${UP[u][3]}.`,f:S=>addUpg(S,u)});
const arme=w=>({n:nm(w),i:w,d:`Commence avec ${nm(w)} dans ton arsenal.`,f:S=>addWeapon(S,WI(w))});
// Nombre de paliers d'un petit atout selon son effet : la valeur ci-dessous est celle de tous les paliers réunis
const MPAL={A:5,G:2,crit:2,as:2,spk:5,spkM:5,mana:5,manaR:4,hp:5,reg:4,arm:2,or:2,dep:5,bty:5};for(const t of T5){MPAL[t]=5;MPAL['g'+t]=5}
const MBR=[ // branche : lettre, petits atouts à tour de rôle, 3 gros atouts
 ['N',[['N',.05],['N',.05],['gN',.005]],[arme('Throwing Axes'),up('Dazing Stuns'),up('Blessed Steel')]],
 ['P',[['P',.05],['P',.05],['crit',.01]],[arme('Bow'),up('Critical Strike'),up('Enchanted Moon Arrow')]],
 ['M',[['M',.05],['M',.05],['as',.01]],[arme('Magic Missile'),up('Rapidfire'),up('Magic Gemstone')]],
 ['S',[['S',.05],['S',.05],['gS',.005]],[arme('Boulder'),up('Splashfire'),up('Refined Explosives')]],
 ['C',[['C',.05],['C',.05],['gC',.005]],[arme('Chaos Orb'),up('Power Generator'),up('Chaos Legion')]],
 ['K',[['spk',15],['spkM',.05],['arm',2]],[up('Spiked Barricades'),up('Bloody Spikes'),up('Gnashing Teeth')]],
 ['B',[['mana',150],['manaR',.04],['mana',150]],[up('Mana Shield'),up('Energy Pulse'),up('Energy Shield')]],
 ['V',[['hp',200],['reg',8],['arm',2]],[up('Repair Crew'),up('Living Wood'),up('Ankh of Reconstruction')]],
 ['O',[['or',2],['dep',250],['bty',.05]],[up('Magic Coin'),{n:'Marchand fidèle',i:'Black Market',d:'1 relance de boutique en plus à chaque vague, et 2 de plus au départ.',f:S=>{S.rrX=(S.rrX||0)+1;S.rrLeft+=2}},up('Golden Ring')]]];
// Le point 0 est l'atout sans limite, tout au bout de la branche.
// Trois formes de branche, points [distance, côté, 1 si gros atout] et liens. Chaque étape ouvre au moins deux chemins.
const MSH=[
 {p:[[10.35,0,1],[2,-.38],[2,.38],[3,0,1],[4,-.85],[4,.85],[4.2,0],[5,-1.15],[5,1.15],[5.2,0,1],[6.2,-.75],[6.2,.75],[7.2,-.9],[7.2,.9],[8.2,-.7],[8.2,.7],[9,0,1],[6.2,-1.8],[6.2,1.8]],
  l:[[16,0],[1,3],[2,3],[3,4],[3,5],[3,6],[4,7],[5,8],[6,9],[7,9],[8,9],[9,10],[9,11],[10,12],[11,13],[12,14],[13,15],[14,16],[15,16],[7,17],[8,18]]},
 {p:[[10.35,0,1],[2,-.38],[2,.38],[3,0,1],[4,-.85],[4,.85],[5,-1.25],[5,1.25],[5,0,1],[6,-.85],[6,.85],[7,0],[8,-.8],[8,.8],[9,0,1],[7.2,-1.6],[7.2,1.6],[8.3,-1.8],[8.3,1.8]],
  l:[[14,0],[1,3],[2,3],[3,4],[3,5],[4,6],[5,7],[4,8],[5,8],[6,9],[7,10],[9,11],[10,11],[11,12],[11,13],[12,14],[13,14],[9,15],[10,16],[15,17],[16,18]]},
 {p:[[10.35,0,1],[2,-.38],[2,.38],[3,0,1],[4,-.9],[4,0],[4,.9],[5,-1.25],[5,0],[5,1.25],[6,-1.5],[6,0,1],[6,1.5],[7,-1.3],[7,1.3],[7,0],[8,-.8],[8,.8],[9,0,1]],
  l:[[18,0],[1,3],[2,3],[3,4],[3,5],[3,6],[4,7],[5,8],[6,9],[7,10],[8,11],[9,12],[10,13],[12,14],[11,15],[15,16],[15,17],[13,16],[14,17],[16,18],[17,18]]}];
const MINF={N:'Force sans fin',P:'Chasse sans fin',M:'Arcanes sans fin',S:'Siège sans fin',C:'Chaos sans fin',K:'Épines sans fin',B:'Bouclier sans fin',V:'Vie sans fin',O:'Fortune sans fin'};
const MT={cœur:{id:'cœur',c:'A',x:0,y:0,big:1,cost:10,t:5,e:['A',.01],n:'Cœur du rempart',i:'Orb of Power',l:[]}};
{const link=(a,b)=>{MT[a].l.push(b);MT[b].l.push(a)},U=118;
 MBR.forEach(([c,small,keys],b)=>{const s=MSH[b%3],a=-Math.PI/2+b*TAU/9,ca=Math.cos(a),sa=Math.sin(a);let k=0,q=0;
  s.p.forEach(([u,v,big],j)=>{const r=(u+.35)*U,w=v*U,o=MT[c+j]={id:c+j,c,u,x:ca*r-sa*w,y:sa*r+ca*w,big,l:[],cost:j?Math.round((5+5*u)*(big?3:1)/5)*5:10};if(!j){o.e=small[0];o.n=MINF[c]}else if(big)Object.assign(o,keys[k++]);else{const [f,a]=small[q++%small.length];o.t=MPAL[f];o.e=[f,+(a/o.t).toFixed(5)]}});
  link('cœur',c+1);link('cœur',c+2);s.l.forEach(([x,y])=>link(c+x,c+y))});
 // ponts : relient les bouts de deux branches voisines
 MBR.forEach(([c],b)=>{const d=MBR[(b+1)%9][0],a=-Math.PI/2+(b+.5)*TAU/9,r=9*U,id='p'+b;
  const far=(c,sg)=>Object.values(MT).filter(n=>n.c===c&&!n.big).sort((m,n)=>Math.hypot(m.x-Math.cos(a)*r,m.y-Math.sin(a)*r)-Math.hypot(n.x-Math.cos(a)*r,n.y-Math.sin(a)*r))[0].id;
  MT[id]={id,c:'A',c2:[c,d],x:Math.cos(a)*r,y:Math.sin(a)*r,cost:60,t:b%2?2:4,e:b%2?['G',.001]:['A',.01],l:[]};link(id,far(c));link(id,far(d))})}
const MN=Object.keys(MT).length;
const mText=n=>n.d||MFX[n.e[0]][0](n.e[1])+'.';
// Éclats : chaque vague tenue rapporte plus que la précédente
const shards=w=>w*(w+1);
// Un gros atout demande au moins 1 point dans chaque amélioration reliée juste avant lui, sur sa branche
const avant=i=>MT[i].big&&i!=='cœur'?MT[i].l.filter(b=>MT[b].c===MT[i].c&&MT[b].u<MT[i].u):[];
const permis=(i,has)=>avant(i).every(has);
// Atout au bout de chaque branche : sans limite, chaque palier coûte 30 % de plus que le précédent. Les autres : +25 % du prix de départ à chaque palier
const isInf=i=>/^[NPMSCKBVO]0$/.test(i),INFK=1.3;
const maxLv=i=>isInf(i)?500:MT[i].t||1;
const lvCost=(i,l)=>l<2?MT[i].cost:Math.ceil(MT[i].cost*(isInf(i)?Math.pow(INFK,l-1):1+.25*(l-1))/5)*5; // prix du niveau l
const lvOf=(i,lv)=>Math.max(1,lv?.[i]||1);
const mCost=(k,lv)=>k.reduce((a,i)=>{for(let l=lvOf(i,lv);l>0;l--)a+=lvCost(i,l);return a},0);
// Ne garde que des atouts connus, reliés au cœur et payés
function mClean(k,e,lv={}){const s=new Set(k.filter(i=>MT[i])),o=[];if(s.has('cœur')){o.push('cœur');for(let j=0;j<o.length;j++)for(const n of MT[o[j]].l)if(s.has(n)&&!o.includes(n)&&permis(n,b=>s.has(b)))o.push(n)}
 for(const i in lv)if(!o.includes(i))delete lv[i];else lv[i]=Math.min(maxLv(i),Math.max(1,Math.floor(lv[i])||1));
 while(mCost(o,lv)>e){const i=Object.keys(lv).filter(i=>lv[i]>1).sort((a,b)=>lv[b]-lv[a])[0];if(i)lv[i]--;else if(o.length)o.pop();else break}return o}
function metaGame(k,lv){
 const S=newGame(1);S.kind='meta';S.endless=1;S.atouts=k.length;
 const sum={};for(const i of k){const n=MT[i];if(n.e)sum[n.e[0]]=(sum[n.e[0]]||0)+n.e[1]*lvOf(i,lv)}
 for(const i in MT)if(k.includes(i))MT[i].f?.(S,lvOf(i,lv));for(const q in sum)MFX[q][1](S,+sum[q].toFixed(4));
 S.hp=maxHp(S);S.mana=S.manaG;return S
}
const MNAME={N:'Force',P:'Chasse',M:'Arcanes',S:'Siège',C:'Chaos',K:'Épines',B:'Bouclier',V:'Vie',O:'Fortune'};
const MCOL={A:'#ffd76a',N:'#d5dde4',P:'#ffe14a',M:'#5db4ff',S:'#f0a558',C:'#5be84f',K:'#ff6a5a',B:'#7fe3ff',V:'#ff8fb0',O:'#ffc23a'};
const MICO={A:'Improved Attacks',G:'Power Generator',crit:'Critical Strike',as:'Rapidfire',spk:'Spiked Barricades',spkM:'Bloody Spikes',mana:'Mana Shield',manaR:'Energy Pulse',hp:'Improved Masonry',reg:'Repair Crew',arm:'Tower Armor',or:'Magic Coin',dep:'Gold Mine',bty:'Bounty Hunter'};
const MTY={};for(const t of T5){const o=Object.keys(UP).find(u=>UP[u][0]===500&&UP[u][5]===t),s=Object.keys(UP).find(u=>UP[u][0]===2000&&UP[u][5]===t);MICO[t]=o;MICO['g'+t]=s||o}
