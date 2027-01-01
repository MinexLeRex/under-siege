// Reliques (partie solo seulement) : un mini boss arrive aux vagues 10, 20 et 30 ; battu, il laisse choisir 1 relique sur 3, gardée toute la partie.
const MINI=[10,20,30],MINI_N={10: $T(1316),20: $T(1317),30: $T(1318)};
const RELS=[ // nom, icône, effet écrit, effet
 [ $T(1319),'Blood Bomb', $T(1320),S=>{S.pow*=1.3;S.hpM*=.8;S.hp=Math.min(S.hp,maxHp(S))}],
 [ $T(1321),'Bounty Hunter', $T(1322),S=>S.bty+=.5],
 [ $T(1323),'Rapidfire', $T(1324),S=>S.as+=.25],
 [ $T(1325),'Cursed Spikeshield', $T(1326),S=>{spk(S,100);S.spkM*=2}],
 [ $T(1327),'Trueshot Aura', $T(1328),S=>{S.crit+=.15;S.critP+=.5}],
 [ $T(1329),'Living Wood', $T(1330),S=>{S.carDR*=.75;S.manaDR*=.75}],
 [ $T(1331),'Renew', $T(1332),S=>{S.reg+=50;S.regM+=1}],
 [ $T(1333),'Searing Heat', $T(1334),S=>{S.fire+=.6;S.cold+=.6;S.pois+=.6}],
 [ $T(1335),'Phoenix Claw', $T(1336),S=>{S.ankh+=2}],
 [ $T(1337),'Black Market', $T(1338),S=>{S.gold+=5000;S.rrX=(S.rrX||0)+5;S.rrFree+=5}],
 [ $T(1339),'Mask of Death', $T(1340),S=>{S.killHeal+=30;S.killMana+=30}],
 [ $T(1341),'Critical Strike', $T(1342),S=>{S.rage=1.6}]];
// Trois reliques pas encore prises, tirées une fois et gardées si la partie est quittée
function relOffre(S){if(!S.relo){const l=RELS.map((r,i)=>i).filter(i=>!(S.rel||[]).includes(i));S.relo=[];while(S.relo.length<3&&l.length)S.relo.push(l.splice(ri(0,l.length-1),1)[0])}return S.relo}
function relPrend(S,i){if(!S.relq||!relOffre(S).includes(i))return false;S.relq--;S.relo=null;(S.rel??=[]).push(i);RELS[i][3](S);return true}
// Le mini boss : S.mn garde les vagues dues, il revient donc entier si la partie est quittée pendant le combat
const miniE=S=>S.E.find(e=>e.mini&&e.hp>0);
function miniIn(S){
 const m=S.em,w=S.mn[0],k=MINI.indexOf(w),a=R()*TAU,th=ARMY[ri(0,armies(Math.min(w,S.wave))-1)],role=2+k%2;
 S.E.push(mk(S,{mini:w,role,th,arm:'d',rng:128,x:DM.cos(a)*SPAWN,y:DM.sin(a)*SPAWN,hp:m.hp*600*MINI_HP[k]*(S.rap?.5:1),dmg:Math.floor(m.d*9*MINI_D*(S.rap?.6:1)),spd:45*m.sp,cd:1.2,b0:(300+Math.floor(R()*201))*(k+1)}));
}
// Pouvoirs des mini boss, à 70 % puis à 35 % de leur vie : r = 3 soldats de son armée arrivent derrière lui, b = armure levée, moitié moins de dégâts pendant 5 s
const POUV={10:'rr',20:'bb',30:'rb'},SEUIL=[.7,.35],ARMURE=5;
function pouvoir(S,e){
 const k=e.pv||0;if(k>1||e.hp>e.max*SEUIL[k])return;e.pv=k+1;const p=POUV[e.mini][k];S.pvn=[p,e.mini];
 if(p==='b'){e.bou=ARMURE;fx(S,{k:'ring',x:e.x,y:e.y,r:200,d:.5,c:'#ffd76a'});return}
 const m=S.em,a=DM.atan2(e.y,e.x),r=Math.min(SPAWN,DM.hypot(e.x,e.y)+220);
 for(const i of[-1,0,1]){const b=a+i*.3,x=DM.cos(b)*r,y=DM.sin(b)*r,hp=m.hp*300+1;
  S.E.push(mk(S,{role:0,th:e.th,arm:WAVES[e.th][1][0],rng:128,x,y,hp,dmg:Math.floor(m.d*4+1),spd:50*m.sp,cd:1,b0:prime(S,0)}));fx(S,{k:'ring',x,y,r:120,d:.9,c:'#b45cff'})}
}
const MINI_HP=[12,7,5],MINI_D=1.5;
