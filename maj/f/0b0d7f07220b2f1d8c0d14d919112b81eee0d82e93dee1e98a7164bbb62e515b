// Moteur du jeu, sans affichage. Unités de distance et de temps : celles de la carte d’origine de MinexLeRex (la tour est en 0,0).
let R=Math.random;
// Calculs faits seulement d'opérations exactes : en coop, les deux téléphones rejouent le même combat et doivent trouver les mêmes nombres
const DM=(()=>{const H=Math.PI/2,L2=.6931471805599453;
 const sc=(x,q)=>{const k=Math.round(x/H),r=x-k*H,z=r*r,m=((k+q)%4+4)%4,v=m&1?1-z*(.5-z*(1/24-z*(1/720-z*(1/40320-z/3628800)))):r*(1-z*(1/6-z*(1/120-z*(1/5040-z*(1/362880-z/39916800)))));return m>1?-v:v};
 const at=z=>{for(let i=0;i<3;i++)z=z/(1+Math.sqrt(1+z*z));const q=z*z;return 8*z*(1-q*(1/3-q*(1/5-q*(1/7-q/9))))};
 const ln=b=>{let k=0;while(b>1.42){b/=2;k++}while(b<.71){b*=2;k--}const u=(b-1)/(b+1),q=u*u;return k*L2+2*u*(1+q*(1/3+q*(1/5+q*(1/7+q*(1/9+q*(1/11+q/13))))))};
 const ex=x=>{let k=Math.round(x/L2);const r=x-k*L2;let v=1,t=1;for(let i=1;i<14;i++)v+=t*=r/i;for(;k>0;k--)v*=2;for(;k<0;k++)v/=2;return v};
 return{sin:x=>sc(x,0),cos:x=>sc(x,1),atan2:(y,x)=>{const a=Math.abs(x),b=Math.abs(y);if(!a&&!b)return 0;let t=a>=b?at(b/a):H-at(a/b);if(x<0)t=Math.PI-t;return y<0?-t:t},hypot:(x,y)=>Math.sqrt(x*x+y*y),pow:(b,e)=>ex(e*ln(b))}})();
const TAU=Math.PI*2,ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)];
const WTIER=[0,1,2,3].map(r=>WEAPONS.map((w,i)=>i).filter(i=>WEAPONS[i].r===r&&!WEAPONS[i].co)),WDUO=WEAPONS.map((w,i)=>i).filter(i=>WEAPONS[i].co);
const WI=n=>WEAPONS.findIndex(w=>w.n===n);
const PERW={N:WI('Throwing Axes'),P:WI('Bow'),M:WI('Magic Missile'),S:WI('Boulder'),C:WI('Chaos Orb')};
// Vagues : [armure, portée, vie, dégâts] pour les 4 rôles. Armure : m moyenne, s légère, l lourde, h héroïque, d divine
// Même ordre dans toutes les armées : 1re unité faible au Normal, 2e au Perforant, 3e au Magique, 4e au Siège
const WAVES=[
 [ $T(1612),'m128','s225','l128','h440'],[ $T(1613),'m128','s225','l440','h128'],[ $T(1614),'m128','s440','l225','h128'],
 [ $T(1615),'m128','s440','l128','h225'],[ $T(1616),'m128','s128','l225','h440'],[ $T(1617),'m440','s440','l225','h440'],
 [ $T(1618),'m128','s225','l128','h225'],[ $T(1619),'m225','s440','l128','h128']];
// Or lâché par un ennemi : tiré au hasard entre deux bornes (corps à corps, à distance, Mine d'or), puis augmenté par les primes (S.bty) au moment où il meurt
const PRIME=[[3,13],[8,24],[35,95]],prime=(S,t)=>PRIME[t][0]+Math.floor(R()*(PRIME[t][1]-PRIME[t][0]+1));
// Arrivée des armées : Bandits seuls, puis une nouvelle toutes les 3 vagues, mélangée aux précédentes
const ARMY=[0,1,4,3,2,7,6,5],ARMY_EVERY=3,armies=w=>Math.min(ARMY.length,1+Math.floor((w-1)/ARMY_EVERY));
const isGold=w=>w===13||w===25,newArmy=w=>!isGold(w)&&armies(w)>armies(isGold(w-1)?w-2:w-1)?ARMY[armies(w)-1]:-1;
const WEAK={N:'m',P:'s',M:'l',S:'h'};
const ROUND=30,PREP=30,FINAL=31,SPAWN=1200;
const maxHp=S=>Math.max(1,S.hpG*S.hpM),maxMana=S=>S.manaG;
shieldRate=S=>S.manaG?S.manaG*.05*S.manaR:0;
// compteurs pour l'affichage : bouclier rendu (Maw of Death, Manastone), bouclier max et vie max gagnés en jouant
const extraMana=(S,v)=>{S.mx=(S.mx||0)+v},maxGain=(S,m,h)=>{S.mg=(S.mg||0)+m;S.hg=(S.hg||0)+h*S.hpM};
const armor=S=>S.arm+S.reactN+(S.plate?S.plateN:0);
const regen=S=>S.reg*S.regM;
// Partie rapide : chaque vague en vaut RAP d'une partie normale (monstres, revenus, chances), Bidibula arrive donc en 5 minutes
const RAP=3,vg=S=>S.rap?Math.ceil(S.wave/RAP):S.wave;
const income=S=>(Math.floor(S.incM*S.inc)+S.base)*(S.rap?RAP:1);

// Mode facile : croissance des ennemis réduite par rapport à la carte
const OR_S=40,OR_V=4; // revenu de départ par seconde, et ce qu'il gagne à chaque vague
const EZ={g:.27,d:.36,x:1.14,bh:9e5,bd:380};
function newGame(diff,seed=0){
 const S={v:1,diff,seed,time:-PREP,clock:0,wave:1,theme:0,over:0,endless:0,gold:5000,kills:0,spent:0,
  hpG:1500,hpM:1,hp:1500,reg:0,regM:1,regGrow:0,hpGrow:0,arm:0,manaG:0,mana:0,manaR:1,manaGrow:0,manaDR:1,broken:0,
  bon:{N:1,P:1,M:1,S:1,C:1},grow:{N:0,P:0,M:0,S:0,C:0},per:{N:0,P:0,M:0,S:0,C:0},mode:{single:1,splash:1,wave:1},
  far:1,near:1,eng:1,aoe:1,multi:1,as:0,crit:0,critP:2.5,pow:1,powGrow:0,mast:0,mastK:1,arc:0,arcK:1,ring:0,ringK:1,reinc:1,
  bash:1,corr:1,pois:1,shat:1,cold:0,fire:1,ignite:0,stunM:1,healM:1,
  inc:0,incM:1,incGrow:0,base:OR_S,deliv:0,bty:1,trans:0,medal:0,medalN:0,chest:null,
  spk:0,spkN:0,spkM:1,spkA:0,spkHit:0,spkHeal:0,spkGrow:0,bleed:0,regHit:0,plate:0,plateN:0,hpHit:0,molten:0,spkPois:0,punct:0,carDR:1,carRef:0,gnash:0,barr:0,barrArm:0,
  killHeal:0,killMana:0,wood:0,woodT:0,ankh:0,defl:0,unb:0,unbK:1,frostArm:0,dodge:1,poisArm:0,armGrow:0,react:0,reactN:0,petal:0,petalT:0,pulse:0,
  gems:0,dup:0,market:0,clear:1,rrCost:250,rrLeft:5,rrFree:1,blp:{i:0,u:0,d:0},chU:70,chR:30,chE:0,chX:0,
  em:{hp:1,g:.05,add:.05,x:1,d:1,dg:.05,da:0,sp:1,cc:1,hit:1.03,sec:1.01,tk:1},rate:2,spawnT:0,secT:0,
  w:[],ups:{},shop:[],dealt:{},types:{},rules:{},tomeT:0,egg:0,stormT:0,rot:0,
  ox:0,E:[],P:[],F:[],N:[],nid:1,boss:0,shake:0};
 rollShop(S);return S;
}
const tier=S=>R()*100<S.chE?3:R()*100<S.chR?2:R()*100<S.chU?1:0;
// Ajout par rapport à la carte : avant la manche 1, chaque case d'amélioration a START_GOLD % de chance
// en plus de proposer de l'or par seconde (la première case reste une amélioration commune)
const START_GOLD=30,GOLD0=rep({'Magic Coin':6,'Gold Mine':4,'Entangled Gold Mine':4,'Gold Delivery':1});
function rollUpg(S,slot){
 if(S.time<0&&R()*100<START_GOLD)return slot?pick(GOLD0):'Magic Coin';
 if(R()<1/6){return slot?pick(POOL.spk[tier(S)]):'Spiked Barricades'}
 const b=S.blp,inc=()=>{b.i=0;return slot?pick(S.wave>=6?POOL.inc:POOL.inc.slice(0,25)):pick(POOL.inc1)},
  uti=()=>{b.u=0;return pick(slot?POOL.uti:POOL.uti1)},
  dmg=()=>{b.d=0;return slot?(R()*100<S.chX?pick(POOL.epic):pick(POOL.dmg)):pick(POOL.dmg1)};
 if(ri(b.i,10)>=10)return inc();b.i++;
 if(ri(b.u,5)>=5)return uti();b.u++;
 if(ri(b.d,5)>=5)return dmg();
 const k=ri(0,2);if(k===0)return inc();if(k===1)return uti();return dmg();
}
// Course à plusieurs : même graine, donc mêmes boutiques pour tous (selon la manche et le nombre de relances)
const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function rollShop(S){if(!S.seed)return fillShop(S);const k=S.time<0?0:S.wave;S.rn=S.rw===k?S.rn+1:0;S.rw=k;const o=R;R=rng(S.seed+k*7919+S.rn*104729|0);try{fillShop(S)}finally{R=o}}
function fillShop(S){
 S.shop=[];
 for(let i=0;i<4;i++){let w,n=0;do w=pick(WTIER[i?tier(S):0]);while(S.shop.some(c=>c.w===w)&&n++<8);S.shop.push({w})}
 for(let i=0;i<4;i++){let u,n=0;do u=rollUpg(S,i);while(S.shop.some(c=>c.u===u)&&n++<8);S.shop.push({u})}
 if(S.co){ // une amélioration Duo à chaque boutique, et parfois une arme Duo
  const t=tier(S),W=WDUO.filter(i=>WEAPONS[i].r===t),U=Object.keys(DUO).filter(u=>DUO[u][1]===tier(S));if(W.length&&R()<.5)S.shop[3]={w:pick(W)};
  S.shop[7]={u:pick(U.length?U:Object.keys(DUO).slice(0,4))}}
}
const price=c=>c.u?UP[c.u][0]:WEAPONS[c.w].p;
function addWeapon(S,i){
 let e=S.w.find(x=>x.i===i);if(!e){e={i,n:0,t:R()*.3,a:R()*TAU,tg:0};S.w.push(e)}e.n++;
 const w=WEAPONS[i];for(const t of T5)if(PERW[t]===i)S.bon[t]+=S.per[t];
 S.types[w.t]=1;if(w.r)S.types.notCommon=1;if(w.m!=='bounce'&&w.m!=='barrage')S.types.notBounce=1;if(!w.poison)S.types.notPoison=1;if(!w.stun)S.types.notStun=1;if(w.m!=='splash')S.types.notSplash=1;
}
function addUpg(S,n){
 const u=UP[n];
 u[4](S);
 for(const t of T5)if(u[2]==='crown'&&u[5]===t)S.bon[t]+=.05*(S.w.find(x=>x.i===PERW[t])?.n||0);
 S.ups[n]=(S.ups[n]||0)+1;if(u[5]==='K')S.types.K=1;S.hp=Math.min(S.hp,maxHp(S));
}
// Copies gratuites que les Multiplication Gems et le Duplicator ajouteront à cet achat
function copies(S,c){
 if(!c.u)return WEAPONS[c.w].r===2?S.dup:0;const u=UP[c.u];
 return(u[1]===0&&!['Magic Coin','Magic Treasure','Black Market'].includes(c.u)?S.gems:0)+(u[5]==='K'?S.dup:0)
}
function buy(S,k){
 const c=S.shop[k];if(!c||c.done||S.over)return false;const p=price(c);if(S.gold<p)return false;
 S.gold-=p;S.spent+=p;c.done=1;if(!S.pa&&S.time<0&&S.kind!=='tuto'){S.pa=1;if(!S.co)hate(S)} // premier achat : l'attente est réduite d'un tiers
 if((S.time<0||S.wave===1)&&!S.gb)S.rrLeft=0; // comme dans la carte : acheter fait perdre les relances gratuites restantes
 if(c.u){
  const u=UP[c.u],common=u[1]===0&&!['Magic Coin','Magic Treasure','Black Market'].includes(c.u);
  addUpg(S,c.u);
  if(common&&S.gems){for(let i=S.gems;i--;)addUpg(S,c.u);S.gems=0}
  if(u[5]==='K'&&S.dup){for(let i=S.dup;i--;)addUpg(S,c.u);S.dup=0}
 }else{addWeapon(S,c.w);if(WEAPONS[c.w].r===2&&S.dup){for(let i=S.dup;i--;)addWeapon(S,c.w);S.dup=0}}
 return true;
}
const hate=S=>{const d=-S.time/3;S.time+=d;S.hate=(S.hate||0)+d};
function marketBuy(S,c){if(!S.market)return;S.market--;c.u?addUpg(S,c.u):addWeapon(S,c.w)}
function reroll(S){
 if(S.over)return false;
 if((S.time<0||S.wave===1)&&!S.gb){if(S.rrLeft<1)return false;S.rrLeft--}
 else{if(S.rrFree<1||S.gold<S.rrCost)return false;S.gold-=S.rrCost;S.rrCost+=50;S.rrFree--}
 rollShop(S);return true;
}
function openChest(S){if(S.chest){S.gold+=Math.floor(S.chest.g);S.chest=null;return true}}
// Seconde chance : une fois par partie, la tour tombée repart avec toute sa vie et les ennemis sont balayés (le boss reste)
const revit=S=>{S.over=0;return clearAll(S)};
function clearAll(S){
 if(!S.clear||S.over||S.time<0)return false;S.clear--;S.hp=maxHp(S);S.mana=maxMana(S);S.broken=0;S.inv=1;
 for(const e of S.E)if(e.mini){const r=DM.hypot(e.x,e.y)||1;e.x*=SPAWN/r;e.y*=SPAWN/r}else if(!e.boss){e.hp=0;kill(S,e)}
 fx(S,{k:'ring',x:0,y:0,r:1250,d:.7,c:'#fff3c4'});return true;
}
// ---- effets visuels (listes bornées) ----
function fx(S,f){if(S.F.length<160){f.t=0;S.F.push(f)}}
function num(S,e,v,c,big,or){if(S.N.length<(or?130:70))S.N.push({or,x:e.x+(R()-.5)*50,y:e.y-30,v:Math.round(v),c,big,t:0})}
// ---- dégâts ----
function glob(S){
 return S.pow*(1+S.mast*maxHp(S))*(1+(S.mana>0&&!S.broken?S.arc*maxMana(S):0))*(1+S.ring*(S.bty-1)*2)*S.reinc*(S.fur>S.clock?1.5:1)*(S.rage&&S.hp<maxHp(S)*.5?S.rage:1)*(S.al&&S.al.down?1+S.rempart:1);
}
function wMult(S,w,own){
 let m=(w.n==='Arc de liaison'&&S.al?Math.max(S.bon.M,S.al.bon.M):S.bon[w.t])*(w.g>=900?S.far:S.near)*(S.mode[w.m]||1)*(w.r===0?S.eng:1)*S.G;if(S.plat&&w.d)m*=1+S.plat[w.t]/w.d; // dégâts en plus à chaque coup (arbre META)
 if(w.fire)m*=S.fire;if(w.frost)m*=1+S.cold;
 switch(w.n){
  case'Impaler':case'Knives':m*=(1+.5*S.spkA)*(.5+.5*S.spkM);break;
  case'Cluster Rockets':case'Ice Generator':m*=1+(S.aoe-1)*1.25;break;
  case'Meatapult':m*=1+maxHp(S)/5e4;break;
  case'Spell Glaive':m*=1+S.manaG/1e5;break;
  case'Bouncing Shield':m*=1+armor(S)/100;break;
  case'Blight Aura':m*=1+Math.max(0,regen(S))/2000;break;
  case'Death Generator':m*=1+.1*(own-1);break;
  case'Canon à deux mèches':if(S.al)m*=1+.05*S.al.w.reduce((a,x)=>a+x.n,0);break;
 }
 return m;
}
const COL={N:'#d5dde4',P:'#ffe14a',M:'#5db4ff',S:'#e8ae6a',C:'#5be84f',K:'#ff5a4a',F:'#ff9d2e',T:'#8fd64a',G:'#a8ecff'};
const stunned=e=>e.stun>0||e.frz>0;
function heal(S,v,crit){if(S.down)return;S.hp=Math.min(maxHp(S),S.hp+v*S.healM*(crit?critPow(S):1))}
const critPow=S=>S.critP+Math.max(0,S.crit-1);
function hurt(S,e,v,src,col,big){
 if(e.hp<=0)return;v*=S.em.tk;if(e.bou>0)v*=.5;const d=Math.min(v,e.hp);S.dealt[src]=(S.dealt[src]||0)+d;e.hp-=v;e.fl=.08;
 if(v>=1)num(S,e,v,col,big);
 if(e.hp<=0)kill(S,e);
}
// Bonus de dégâts commun à tous les types. La brûlure ne suit que lui, les dégâts de feu et la puissance : ni le bonus du type de l'arme, ni les critiques
const gTypes=S=>Math.min(S.bon.N,S.bon.P,S.bon.M,S.bon.S,S.bon.C);
// Une arme touche un ennemi
function hit(S,e,w,dmg,crit){
 if(e.hp<=0)return;
 let d=dmg;if(S.co){e.ow=S;if(S.mark)e.mk[S.id]=S.clock+3;if(S.al.mark&&e.mk[S.al.id]>S.clock)d*=1+S.al.mark}if(w.t!=='C'&&WEAK[w.t]===e.arm)d*=2;if(e.gb&&S.gb&&gBoss(S.gb.sem)[2]===w.t)d*=1.5;
 if(w.poison)d*=S.pois*(e.vu.Poison>0?1.2:1);
 if(e.vu[w.t]>0)d*=1.2;if(w.fire&&e.vu.Fire>0)d*=1.2;
 if(stunned(e))d*=S.bash;if(e.pois>0)d*=S.corr;if(e.froz)d*=S.shat;
 const cc=e.boss?.02:e.mini?S.em.cc*.2:S.em.cc;
 if(w.stun)e.stun=Math.max(e.stun,w.stun*S.stunM*cc);
 if(w.frost)frost(S,e,w.frost);
 if(w.vuln)e.vu[w.vuln[0]]=w.vuln[1];
 if(w.poison)poison(S,e,d*(e.boss?5:1));
 if(w.fire)e.fire+=.05*dmg/(crit?critPow(S):1)*gTypes(S)/S.bon[w.t]*(e.vu.Fire>0?1.2:1);
 if(w.heal)heal(S,w.heal,crit);
 switch(w.n){
  case'Soulstealer':S.manaG+=3;S.mana+=3;maxGain(S,3,0);break;
  case'Blood Bomb':S.hpG+=3;S.hp+=3*S.hpM;maxGain(S,0,3);break;
  case'Poison Cloud':S.reg+=.2*(1+S.as);break;
  case'Hache fraternelle':if(S.al&&cible(S,e)===S.al)d*=1.5;break;
  case'Pacte du chaos':heal(S,40);if(S.al)heal(S.al,40);break;
  case'Crippler':e.weak=10;break;
  case'Impaler':e.stun=Math.max(e.stun,cc);e.weak=1;break;
  case'Ale Launcher':e.miss=2;break;
  case'Poison Spear':e.slowA=2;break;
  case'Wind Spear':{const r=DM.hypot(e.x,e.y)||1,k=Math.min(SPAWN,r+300*cc)/r;e.x*=k;e.y*=k;break}
  case'Parasite':e.par+=dmg;break;
 }
 if(w.n!=='Parasite')hurt(S,e,d,w.n,COL[w.t],crit);
}
// Le poison s'additionne à chaque coup, sans fin : contre le boss de guilde, qui tient toute l'attaque, il est réduit à GB_POIS
function poison(S,e,v){if(e.gb)v*=GB_POIS;e.poisD=(e.pois>0?e.poisD:0)+v;e.pois=2}
const GB_POIS=.04;
function frost(S,e,n){
 if(e.frz>0)return;e.fr=Math.min(50,e.fr+n*(1+S.cold));e.frT=5;
 if(e.fr>=50&&!e.boss&&!e.mini){e.frz=3*S.em.cc;e.froz=1;e.fr=0}
}
function around(S,x,y,r){r+=20;const r2=r*r;return S.E.filter(e=>e.hp>0&&(e.x-x)**2+(e.y-y)**2<=r2)}
const inR=(S,r)=>around(S,S.ox,0,r);
// Tour visée : en coop, celle du côté de l'ennemi, ou l'autre si elle est à terre
const cible=(S,e)=>{if(!S.co)return S;const [a,b]=S.co.t;return a.down?b:b.down?a:e.x<0?a:b};
function gain(S,v){let g=Math.round(v)*(S.rap?RAP:1);if(!g)return;if(S.trans&&R()<.1)g*=1+S.trans;S.gold+=g;S.killG=(S.killG||0)+g;return g}
function kill(S,e){
 e.dead=1;S.kills++;
 if(S.co){for(const q of S.co.t){const g=gain(q,e.b0*.5*q.bty);if(g)num(q,e,g,'#ffd23e',0,1)}}else if(e.b0)num(S,e,gain(S,e.b0*S.bty),'#ffd23e',0,1)
 if(S.killHeal)heal(S,S.killHeal);if(S.killMana&&S.manaG){extraMana(S,S.killMana*S.manaR);S.mana=Math.min(maxMana(S),S.mana+S.killMana*S.manaR)}
 if(S.medal&&++S.medalN>=500/S.medal){S.medalN=0;S.bty+=.5}
 if(S.ignite&&e.fire>0){const o=around(S,e.x,e.y,600).filter(o=>o!==e);if(o.length)pick(o).fire2+=(e.fire)*S.ignite}
 if(S.tomeT>=10&&DM.hypot(e.x,e.y)<=600*S.aoe){S.tomeT-=10;S.P.push({k:'mage',x:e.x,y:e.y,t:5,a:.3})}
 fx(S,{k:'die',x:e.x,y:e.y,r:e.boss?260:46,d:e.boss?1.1:.5,h:e.th,z:e.mini?1:0,o:e.boss?4:e.role,c:'#ffe9c0'});
 if(e.mini){S.mn.shift();S.relq=(S.relq||0)+1;S.relw=e.mini}
 if(e.boss){S.boss=0;S.over=2;S.won=1}
}
// ---- armes ----
// Cible choisie par le joueur (S.cib) : 0 au hasard, 1 le plus proche, 2 le plus faible, 3 le boss ou le mini boss (au hasard s'il n'y en a pas à portée)
// Le plus proche et le plus faible ne valent que pour les armes à une cible : les zones, rebonds et salves restent au hasard, sinon la tour tient nettement moins longtemps
// pr : dégâts déjà en vol vers l'ennemi. Un ennemi qui va mourir passe en dernier, pour ne pas gaspiller les tirs
const CIBN=4,cibK=(S,e)=>S.cib===1?(e.x-S.ox)**2+e.y*e.y:e.hp;
function envol(S){for(const e of S.E)e.pr=0;for(const p of S.P)if(p.k==='s'&&p.e)p.e.pr=(p.e.pr||0)+p.d*(WEAK[WEAPONS[p.W].t]===p.e.arm?2:1)}
function vise(S,T){
 if(!S.cib)return pick(T);if(S.cib===3)return T.find(e=>e.boss||e.mini)||pick(T);
 let b,bv=1/0;for(const e of T){const v=cibK(S,e)+(e.pr>=e.hp?1e15:0);if(v<bv){bv=v;b=e}}return b||T[0]
}
// Salve : n ennemis différents, le boss d'abord s'il est choisi
function salve(S,T,n){
 if(S.cib!==3)return melange(T,n);const b=vise(S,T);return[b,...melange(T.filter(e=>e!==b),n-1)]
}
const HAND=new Set(['Ice Generator','Storm Generator','Spinning Glaive','Flamecaster',"Necromancer's Tome",'Goblin Land Mines','Healthstone','Manastone','Ice Beam','Immolation','Phoenix Claw']);
function fire(S,W,w,dt){
 const spd=1+S.as,n=W.n,M=wMult(S,w,n);
 const roll=()=>R()<S.crit?critPow(S):1;
 switch(w.n){
 case'Ice Generator':case'Storm Generator':{
  if(w.n[0]==='S'&&S.stormT<=0)return;
  W.t-=dt;if(W.t>0)return;W.t+=w.n[0]==='S'?1.5:1;
  const r=w.n[0]==='S'?600*S.aoe:300*S.aoe*(1+.5*(n-1)),c=roll();
  fx(S,{k:w.n[0]==='S'?'storm':'snow',n:w.n,x:S.ox,y:0,r,d:.7,c:COL.M});
  for(const e of inR(S,r))hit(S,e,w,w.d*M*c*(w.n[0]==='S'?n:1),c>1);return}
 case'Spinning Glaive':case'Flamecaster':{
  const F=w.n[0]==='F',len=450;W.a-=dt*(F?1.9:2.4)*(spd+(F?.25:0));W.t-=dt*spd;W.on=1;
  if(F){if(W.t>0)return;W.t+=w.c;const c=roll();
   for(let k=0;k<Math.min(n,8);k++){const a=W.a+k*TAU/Math.min(n,8);cone(S,a,len,.32,e=>hit(S,e,w,w.d*M*c*n/Math.min(n,8),c>1))}
  }else for(let k=0;k<Math.min(n,8);k++){const a=W.a+k*TAU/Math.min(n,8),c=roll();
   for(const e of inR(S,len)){let d=DM.atan2(e.y,e.x-S.ox)-a;d-=Math.round(d/TAU)*TAU;const key=W.i*10+k;if(Math.abs(d)<.16){if(!(e.tch[key]>S.clock)){e.tch[key]=S.clock+.5;hit(S,e,w,w.d*M*c*n/Math.min(n,8),c>1)}}}}
  return}
 case"Necromancer's Tome":S.tomeT=Math.min(30,S.tomeT+dt*n);return;
 case'Goblin Land Mines':{
  W.t-=dt*spd;if(W.t>0)return;W.t+=w.c;
  for(let k=0;k<Math.min(n,6);k++){const a=R()*TAU,r=300+R()*300*S.aoe;S.P.push({k:'mine',x:S.ox+DM.cos(a)*r,y:DM.sin(a)*r,t:15,W:W.i,m:n/Math.min(n,6)})}return}
 case'Healthstone':case'Manastone':case'Ice Beam':{
  W.tg2=W.tg2||[];const k=Math.min(n,6);W.t-=dt*spd;const f=W.t<=0;if(f)W.t+=w.c;
  for(let q=0;q<k;q++){
   let e=S.E.find(e=>e.id===W.tg2[q]&&e.hp>0);
   if(!e){const o=inR(S,w.g);if(!o.length){W.tg2[q]=0;continue}e=vise(S,o);W.tg2[q]=e.id}
   if(f){const c=roll();hit(S,e,w,w.d*M*c*n/k,c>1)}
   if(w.n[0]==='H')heal(S,40*dt*n/k);if(w.n[0]==='M'&&S.manaG){const v=80*S.manaR*dt*n/k;extraMana(S,v);S.mana=Math.min(maxMana(S),S.mana+v)}
  }return}
 case'Immolation':{
  W.t-=dt*spd;if(W.t>0)return;W.t+=1;const c=roll(),big=R()<.2,r=w.g*S.aoe*(big?2:1);
  fx(S,{k:'ring',x:S.ox,y:0,r,d:.6,c:'#7fe83a',n:w.n});for(const e of inR(S,r))hit(S,e,w,w.d*M*c*n,c>1);return}
 case'Phoenix Claw':if(S.egg>0)return;
 }
 W.t-=dt*spd;if(W.t>0)return;
 const T=inR(S,w.g);if(!T.length){W.t=0;return}
 W.t+=w.c;if(W.t<0)W.t=0;
 const k=Math.min(n,6),dm=w.d*M*n/k;
 for(let q=0;q<k;q++){
  const e=w.m==='single'||S.cib===3?vise(S,T):pick(T),c=roll(),d=dm*c,cr=c>1;
  if(w.m==='area'){
   if(!w.k||w.n==='Blight Aura'){const r=(w.k||w.g)*S.aoe;fx(S,{k:'ring',x:S.ox,y:0,r,d:.5,c:COL[w.t],n:w.n});for(const o of inR(S,r))hit(S,o,w,d,cr)}
   else{const r=w.k*(w.n==='Cluster Rockets'?1:S.aoe);boom(S,e.x,e.y,r,w,d,cr);
    if(w.n==='Inferno Stone')S.P.push({k:'inf',x:e.x,y:e.y,t:5,a:.5,b:.5,W:W.i})}
  }else if(w.m==='wave'){
   let a=DM.atan2(e.y,e.x-S.ox);
   if(/breather/.test(w.n)){W.a=-(W.a||0)||1;a+=W.a>0?0:Math.PI}
   const len=w.g+w.k;fx(S,{k:'wave',n:w.n,x:S.ox,y:0,a,r:len,d:.48,c:w.fire?COL.F:w.frost?'#a8ecff':COL[w.t]});
   cone(S,a,len,/breather/.test(w.n)?.45:.3,o=>hit(S,o,w,d,cr));
  }else if(w.m==='barrage'){
   const cnt=Math.max(1,Math.round(w.k*S.multi)),o=salve(S,T,cnt);for(const o1 of o)shot(S,W.i,o1,d,cr,0);
   if(w.co&&S.al)for(const o1 of salve(S,T,cnt))shot(S,W.i,o1,d,cr,0,S.al.ox);
  }else if(/Shocker|Holy|Flame Pillar|Lightning Gen|Chain|Tesla|Steam|Parasite|Arc de/.test(w.n)){ // instantané
   if(w.m==='bounce'){let cur=e,px=S.ox,py=0,o1=1;const seen=[];for(let b=Math.round(w.k*S.multi);b-->0&&cur;){fx(S,{k:'zap',o:o1,x:px,y:py,x2:cur.x,y2:cur.y,n:w.n,d:w.heal?.35:.2,c:w.t==='N'?'#ffe9a0':'#8fd0ff'});hit(S,cur,w,d,cr);seen.push(cur);px=cur.x;py=cur.y;o1=0;cur=around(S,px,py,500).find(o=>!seen.includes(o))}}
   else{fx(S,{k:'zap',o:1,x:S.ox,y:0,x2:e.x,y2:e.y,n:w.n,d:/Steam|Para/.test(w.n)?.34:.18,c:COL[w.t]});hit(S,e,w,d,cr)}
  }else shot(S,W.i,e,d,cr,w.m==='bounce'?Math.round(w.k*S.multi)-1:0);
 }
}
const melange=(T,n)=>{const o=T.slice();for(let i=0;i<n&&i<o.length;i++){const j=i+Math.floor(R()*(o.length-i)),x=o[i];o[i]=o[j];o[j]=x}return o.slice(0,n)};
function cone(S,a,len,half,f){for(const e of inR(S,len)){let d=DM.atan2(e.y,e.x-S.ox)-a;d-=Math.round(d/TAU)*TAU;const r=DM.hypot(e.x-S.ox,e.y);if(Math.abs(d)<half||Math.abs(d)<1.4&&Math.abs(DM.sin(d))*r<80)f(e)}}
function boom(S,x,y,r,w,d,cr){fx(S,{k:'boom',n:w.n,x,y,r,d:w.m==='area'&&w.n!=='Goblin Land Mines'?.6:.34,c:w.fire?COL.F:w.frost?'#a8ecff':COL[w.t]});for(const o of around(S,x,y,r))hit(S,o,w,d,cr)}
function shot(S,i,e,d,cr,b,ox=S.ox){if(S.P.length<420&&(e.pr=(e.pr||0)+d*(WEAK[WEAPONS[i].t]===e.arm?2:1),1))S.P.push({k:'s',ox,x:ox,y:0,z:1,e,W:i,d,cr,b,seen:b?[e]:0,tx:e.x,ty:e.y})}
function stepP(S,dt){
 for(const p of S.P){
  if(p.k==='s'){
   if(p.e.hp>0){p.tx=p.e.x;p.ty=p.e.y}
   const dx=p.tx-p.x,dy=p.ty-p.y,l=DM.hypot(dx,dy),s=1200*dt;p.a=DM.atan2(dy,dx);
   if(l>s){p.x+=dx/l*s;p.y+=dy/l*s;continue}
   p.x=p.tx;p.y=p.ty;p.dead=1;const w=WEAPONS[p.W];
   if(w.s)boom(S,p.x,p.y,w.s,w,p.d,p.cr);else if(p.e.hp>0){if(S.F.length<90)fx(S,{k:'imp',n:w.n,x:p.x,y:p.y,d:.24});hit(S,p.e,w,p.d,p.cr)}
   if(p.b>0){const o=around(S,p.x,p.y,500).filter(o=>!p.seen.includes(o));if(o.length){const n=o.reduce((a,c)=>(c.x-p.x)**2+(c.y-p.y)**2<(a.x-p.x)**2+(a.y-p.y)**2?c:a);p.seen.push(n);p.e=n;p.b--;p.dead=0}}
  }else if(p.k==='mine'){
   p.t-=dt;if(p.t<=0)p.dead=1;const w=WEAPONS[p.W];
   if(p.t<14.4&&around(S,p.x,p.y,130).length){p.dead=1;const c=R()<S.crit?critPow(S):1;boom(S,p.x,p.y,300*S.aoe,w,w.d*wMult(S,w,1)*p.m*c,c>1)}
  }else if(p.k==='inf'){
   p.t-=dt;p.a-=dt;p.b-=dt;const w=WEAPONS[p.W],M=wMult(S,w,1),q={n:w.n,t:'C',fire:1};
   if(p.b<=0){p.b=1;for(const e of around(S,p.x,p.y,300))hit(S,e,q,2500*M,0)}
   if(p.a<=0){p.a=2;const o=around(S,p.x,p.y,300);if(o.length)hit(S,pick(o),q,5000*M,0)}
   if(p.t<=0)p.dead=1;
  }else if(p.k==='mage'){
   p.t-=dt;p.a-=dt*(1+S.as);const w=WEAPONS[WI("Necromancer's Tome")];
   if(p.a<=0){p.a=1.5;const o=around(S,p.x,p.y,600*S.aoe);if(o.length){const e=pick(o);fx(S,{k:'zap',x:p.x,y:p.y,x2:e.x,y2:e.y,d:.2,c:COL.C});hit(S,e,w,6000*wMult(S,w,1),0)}}
   if(p.t<=0)p.dead=1;
  }
 }
 S.P=S.P.filter(p=>!p.dead);
}
// ---- ennemis ----
// Vague 1 plus calme que dans la carte : V1 secondes entre deux monstres, un seul à la fois (deux armes à 500 suffisent)
const V1=2.3,calme=S=>S.wave===1&&!S.gb,cadence=S=>calme(S)?V1:S.rate;
function spawn(S){
 const gold=S.theme===14,q=ri(0,14),role=ri(0,3),n=gold||calme(S)?1:q<2?2:q===2?3:q===3?4:1,a=R()*TAU;
 const m=S.em,nw=newArmy(S.wave),th=gold?14:nw>=0&&R()<.5?nw:ARMY[ri(0,armies(S.wave)-1)],f=gold?null:WAVES[th][role+1]; // l'armée qui arrive fournit au moins la moitié de sa première vague
 for(let i=0;i<n;i++){
  const hp0=gold?400:role?600:300,d0=gold?0:role?9:4,h=m.hp>1?m.hp*hp0+1:hp0;
  S.E.push(mk(S,{x:DM.cos(a)*SPAWN+(i%2?45:0)*i,y:DM.sin(a)*SPAWN+(i%2?0:45)*i,role,th,arm:gold?'d':f[0],rng:gold?128:+f.slice(1),hp:h,dmg:m.d>1?Math.floor(m.d*d0+1):d0,spd:(gold?75:50)*m.sp,cd:1,b0:prime(S,gold?2:role?1:0),life:gold?18:0}));
 }
}
function mk(S,o){return Object.assign({id:S.nid++,max:o.hp,stun:0,frz:0,fr:0,frT:0,froz:0,pois:0,poisD:0,fire:0,fire2:0,bleed:0,pun:0,par:0,weak:0,miss:0,slowA:0,hits:0,t:R()*.5,fl:0,vu:{},tch:{},mk:[0,0],ph:R()*6},o)}
function bossIn(S){
 const a=R()*TAU;S.E=S.E.filter(e=>e.mini);S.boss=1;
 S.E.push(mk(S,{boss:1,role:9,th:15,x:DM.cos(a)*SPAWN,y:DM.sin(a)*SPAWN,arm:'d',rng:128,hp:S.diff?2e7:EZ.bh,dmg:S.diff?25000:EZ.bd,spd:200,cd:.5,b0:0}));
}
function struck(S,e){ // un ennemi frappe la tour
 if(e.miss>0&&R()<.25)return;
 if(R()>S.dodge)return;
 let d=e.dmg+1;if(e.th===14)return;if(e.weak>0)d*=.75;
 if(e.boss){e.dmg=Math.floor(e.dmg*(e.gb?1.06:1.1)+1);e.cd*=.98}else if(e.hits)e.dmg=Math.floor(e.dmg*S.em.hit);
 e.hits++;const A=armor(S);d*=A>=0?1/(1+.05*A):2-DM.pow(.95,-A);if(S.co)d*=S.coDR;
 fx(S,{k:'hit',x:S.ox+(e.x-S.ox)*.12,y:e.y*.12,r:40,d:.15,c:'#ffb199'});
 const raw=d;
 if(S.inv>0)return;
 if(S.mana>0&&!S.broken){ // le bouclier absorbe : pas d’épines
  d*=S.manaDR;S.taken=(S.taken||0)+d;S.mana-=d;if(S.mana>0)return;d=-S.mana;S.mana=0;S.broken=1;
  if(S.pulse)for(const o of S.E)o.stun=Math.max(o.stun,S.pulse*S.stunM*(o.boss?.02:o.mini?.1:S.em.cc));
  fx(S,{k:'ring',x:S.ox,y:0,r:260,d:.4,c:'#7cc4ff'});return;
 }
 const sm=S.spkM+S.spkA,K=e.boss?5:1;
 if(S.defl){d=Math.max(.25*d,d-sm*S.defl*K)}
 d*=S.carDR;if(S.unb)d=Math.max(.25*d,d-S.unb*A*K);
 if(S.frostArm)frost(S,e,S.frostArm);if(S.poisArm)e.pa=3;
 S.taken=(S.taken||0)+d;S.hp-=d;S.hurtT=.15;{const k=e.boss?'b':e.mini?'m':e.th;(S.qui??={})[k]=(S.qui[k]||0)+d}S.shake=Math.min(1,S.shake+d/maxHp(S)*6);
 const cr=R()<S.crit,cp=cr?critPow(S):1;
 if(S.spkHeal)heal(S,S.spkHeal*sm*cp);
 if(S.regHit)S.reg+=S.regHit;if(S.hpHit){hp(S,S.hpHit);maxGain(S,0,S.hpHit)}
 if(S.react)S.reactN+=S.react*K;if(S.plate&&S.plateN>=1)S.plateN--;if(S.spkHit)S.spkA+=S.spkHit*K;
 if(S.spk){
  const gn=1+S.gnash*50*(1-e.hp/e.max),g=S.G*sm;
  if(S.spkPois)poison(S,e,S.spkPois*4*g*S.pois);
  if(S.bleed)e.bleed+=e.bleed?S.bleed*.5:S.bleed;
  if(S.molten&&R()<.2)e.fire2+=S.molten*g*S.fire;
  hurt(S,e,g*(S.spk+S.carRef*raw)*gn*(1+e.pun)*cp, $T(108),COL.K,cr);
  if(S.punct)e.pun+=S.punct;
 }
}
function stepE(S,dt,sec,half){
 const cc=S.em.cc;
 for(const e of S.E){
  if(e.hp<=0)continue;const O=e.ow||S,T=cible(S,e); // O : tour qui l'a touché en dernier, T : tour visée
  if(e.fl>0)e.fl-=dt;for(const k of['stun','frz','weak','miss','slowA','pa','bou'])if(e[k]>0)e[k]-=dt;for(const k in e.vu)e.vu[k]-=dt;
  if(e.frT>0){e.frT-=dt;if(e.frT<=0)e.fr=0}
  if(sec&&!e.boss&&!e.mini)e.dmg=Math.floor(S.em.sec*e.dmg);
  if(e.pa>0)T.hp=Math.min(maxHp(T),T.hp+T.poisArm*T.pois*T.regM*dt);
  if(half){
   if(e.pois>0){hurt(O,e,e.poisD/4*(stunned(e)?O.bash:1), $T(110),COL.T)}
   if(e.fire+e.fire2>0)hurt(O,e,e.fire+e.fire2, $T(109),COL.F);
   if(e.bleed)hurt(O,e,e.bleed*O.G*(O.spkM+O.spkA), $T(108),COL.K);
  }
  if(sec&&e.par){hurt(O,e,e.par,'Parasite',COL.C);heal(O,50*Math.min(20,e.par/1200/O.G))}
  if(e.pois>0)e.pois-=dt;
  if(e.hp<=0)continue;
  if(e.life&&(e.life-=dt)<=0){e.hp=0;e.dead=1;fx(S,{k:'ring',x:e.x,y:e.y,r:60,d:.3,c:'#9fd0ff'});continue}
  if(stunned(e))continue;
  const slow=1-Math.min(.9,e.fr*.01*cc*(e.boss?0:1)),dx=e.x-T.ox,l=DM.hypot(dx,e.y);
  if(l>e.rng+30){const s=Math.min(522,e.spd)*slow*dt;e.x-=dx/l*s;e.y-=e.y/l*s;e.mv=1}
  else{e.mv=0;e.t-=dt*slow*(e.slowA>0?.75:1);if(e.t<=0){e.t=e.cd;e.at=e.boss?.5:.32;if(e.rng>130)fx(S,{k:'eshot',tx:T.ox,x:e.x,y:e.y,d:.2,c:'#ffb35c'});struck(T,e);if(T.hp<=0)die(T)}}
  if(e.at>0)e.at-=dt;
 }
 for(const e of S.E)if(e.mini&&e.hp>0)pouvoir(S,e);
 S.E=S.E.filter(e=>!e.dead);if(S.co)S.al.E=S.E;
}
function die(S){
 const P=S.w.find(x=>WEAPONS[x.i].n==='Phoenix Claw');
 if(P&&S.egg<=0){
  const w=WEAPONS[P.i];S.note='phenix';S.egg=30/(1+S.as);S.hp=1;const o=inR(S,600);for(const e of o)hit(S,e,{n:w.n,t:'M',fire:1},3000*wMult(S,w,1),0);
  S.hp=Math.min(maxHp(S),1+100*o.length*S.healM);S.inv=.5;fx(S,{k:'ring',x:S.ox,y:0,r:600,d:.6,c:COL.F});return}
 if(S.ankh>0){S.ankh--;S.note='ankh';S.hp=maxHp(S);S.inv=.5;fx(S,{k:'ring',x:S.ox,y:0,r:500,d:.8,c:'#ffe27a'});return}
 if(S.co){if(S.down)return;S.hp=0;S.mana=0;S.down=1;S.downT=12/Math.max(1,S.al.releve);S.falls++;S.note='terre';fx(S,{k:'ring',x:S.ox,y:0,r:420,d:.8,c:'#ff6a4a'});if(S.al.down){const C=S.co;if(C.sec)S.over=S.al.over=1;else{C.sec=1;C.choix=10*(C.v||1);C.non=[0,0]}}return}
 S.hp=0;S.over=1;
}
function nextRound(S){
 const m=S.em,g=S.diff?1:EZ.g;if(S.rate>=.48)S.rate-=.08;else if(m.sec<1.03)m.sec=1.03;
 S.wave++;S.theme=isGold(S.wave)?14:0;
 m.sp+=.1;m.g+=m.add*g;m.hp+=m.g;m.add+=.01;m.dg+=m.da*g;m.d+=m.dg*(S.diff?1:EZ.d);m.da+=.02;m.cc=Math.max(.02,m.cc-.02);m.hit+=.02;
 if(S.wave>10)m.da+=.01;
 if(S.wave>20){m.sp+=.05;S.rrCost+=100;m.g+=m.x*g;m.x*=S.diff?1.5:EZ.x;m.dg+=m.da*g;m.da+=.25+(1-m.tk)*3;m.cc=m.cc<=.06?.05:m.cc-.02;m.tk*=.9}
 if(S.wave<=21){S.chR++;S.chU++}if(S.wave>=6&&S.wave<=20){S.chE++;S.chX+=2}
 if(S.wave>=FINAL){m.g+=m.x*g;m.x*=1.13;m.dg+=m.da*g;m.da+=15+(1-m.tk)*7.5;m.hit+=.05}
 S.base+=OR_V;S.gold+=Math.floor(S.incM*S.deliv);S.inc+=S.incGrow;S.pow+=S.powGrow;S.spk+=S.spkGrow;S.arm+=S.armGrow;S.spkA=0;S.reactN=0;
 for(const t of T5)S.bon[t]+=S.grow[t];
 S.stormT=15*(1+S.as);S.rrFree=S.wave-1+(S.rrX||0);rollShop(S);
 if(S.wave===FINAL&&!S.endless)bossIn(S);
 if(S.cas&&MINI.includes(S.wave))(S.mn??=[]).push(S.wave);
 S.newRound=1;
}
// Un pas de jeu, en trois morceaux : la coop les enchaîne pour deux tours
function tic(S,dt){
 S.clock+=dt;S.time+=dt;S.G=glob(S);
 for(const f of S.F)f.t+=dt;for(const n of S.N)n.t+=dt;S.F=S.F.filter(f=>f.t<f.d);S.N=S.N.filter(n=>n.t<.7);
 S.shake*=DM.pow(.02,dt);if(S.hurtT>0)S.hurtT-=dt;if(S.inv>0)S.inv-=dt;
}
// Revenus et changement de vague ; renvoie 1 à chaque seconde
function eco(S,dt){
 let sec=0;
  S.secT+=dt;if(S.secT>=1){S.secT-=1;sec=1;S.gold+=income(S);
   if(S.regGrow)S.reg+=S.regGrow;if(S.hpGrow)hp(S,S.hpGrow);if(S.manaGrow)mana(S,S.manaGrow);if(S.plate)S.plateN=Math.min(10*S.plate,S.plateN+S.plate);
   if(S.chest){S.chest.i+=.05;S.chest.g+=S.chest.i}
   if(S.petal&&++S.petalT>=10){S.petalT=0;S.hp=Math.min(maxHp(S),S.hp+S.petal*S.regM)}
  }
 if(!S.boss){if(S.rap){if(Math.floor(S.time/ROUND)*RAP+1>S.wave)for(let i=0;i<RAP;i++)nextRound(S)}else if(Math.floor(S.time/ROUND)+1>S.wave)nextRound(S)}
 return sec
}
// La tour agit : régénération, armes, projectiles
function act(S,dt){
 S.hp=Math.min(maxHp(S),S.hp+regen(S)*dt);
 if(S.manaG){S.mana=Math.min(S.manaG,S.mana+S.manaG*.05*S.manaR*dt);if(S.broken&&S.mana>=S.manaG*.1)S.broken=0}
 if(S.wood){if(S.hp<maxHp(S)*.35)S.woodT=10;if(S.woodT>0){S.woodT-=dt;S.hp=Math.min(maxHp(S),S.hp+S.wood*.1*S.hpM*S.healM*dt)}}
 if(S.egg>0)S.egg-=dt;if(S.stormT>0)S.stormT-=dt;
 if(S.cib===1||S.cib===2)envol(S);for(const W of S.w)fire(S,W,WEAPONS[W.i],dt);
}
function step(S,dt){
 tic(S,dt);if(S.over)return;
 S.rot+=dt;
 let sec=0,half=Math.floor(S.clock*2)!==Math.floor((S.clock-dt)*2);
 if(S.time>=0){
  if(S.gb)gbStep(S,dt);sec=eco(S,dt);if(S.over)return;
  if(!S.boss){S.spawnT-=dt;if(S.spawnT<=0){S.spawnT+=cadence(S);spawn(S)}}else S.time-=dt;
  if(S.mn?.length&&!miniE(S))miniIn(S);
 }
 act(S,dt);stepP(S,dt);stepE(S,dt,sec,half);
 if(S.hp<=0&&!S.over)die(S);
}
function endless(S){S.over=0;S.endless=1;S.time=(FINAL-1)*ROUND+.01;S.boss=0}
// Joueur automatique : sert à la démo du menu et aux tests
function bot(S){
 if(S.chest&&S.chest.g>3500)openChest(S);
 while(S.market){marketBuy(S,{w:pick(WTIER[1])})}
 const early=S.wave<9,val=c=>{
  if(c.done)return-1;const p=price(c);if(p>S.gold)return-1;
  if(c.u){const u=c.u,k=UP[u][5];if(u==="Philosopher's Stone")return S.hpG>2600?9:-1;if(u==='Cursed Treasure')return S.reg>200?9:-1;
   if(['Magic Coin','Gold Mine','Entangled Gold Mine','Bounty Hunter','Gold Delivery','Transmute','Golden Medallion','Golden Ring'].includes(u))return S.wave<12?8:-1;
   if(UP[u][1]===3)return 9;if(k&&T5.includes(k))return S.w.some(x=>WEAPONS[x.i].t===k)?3:1;
   return 3+R()*2}
  return 4+WEAPONS[c.w].r*1.6+(S.w.length<3?4:0)};
 for(let g=0;g<8;g++){let b=-1,bv=0;S.shop.forEach((c,i)=>{const v=val(c);if(v>bv){bv=v;b=i}});if(b<0)break;
  if(S.wave>5&&price(S.shop[b])<=500&&bv<5&&S.gold<3000)break;buy(S,b)}
 if(S.gold>S.rrCost+4000||S.time<0&&S.rrLeft)if(reroll(S))return;
 if(!S.co&&S.hp<maxHp(S)*.25&&S.clear&&S.mana<=0)clearAll(S);
}
if(typeof module!=='undefined')Object.assign(globalThis,{newGame,step,bot,WAVES,maxHp,income,endless});
