// Reliques (partie solo seulement) : un mini boss arrive aux vagues 10, 20 et 30 ; battu, il laisse choisir 1 relique sur 3, gardée toute la partie.
const MINI=[10,20,30],MINI_N={10:'Capitaine des hordes',20:'Champion des hordes',30:'Bras droit de Bidibula'};
const RELS=[ // nom, icône, effet écrit, effet
 ['Cœur de Bidibula','Blood Bomb','+30 % de dégâts, mais -20 % de vie max',S=>{S.pow*=1.3;S.hpM*=.8;S.hp=Math.min(S.hp,maxHp(S))}],
 ['Bourse sans fond','Bounty Hunter','+50 % d’or par ennemi tué',S=>S.bty+=.5],
 ['Sablier fêlé','Rapidfire','Tes armes attaquent 25 % plus vite',S=>S.as+=.25],
 ['Couronne d’épines','Cursed Spikeshield','+100 dégâts d’épines, puis tes épines font deux fois plus mal',S=>{spk(S,100);S.spkM*=2}],
 ['Œil du faucon','Trueshot Aura','+15 % de chance de coup critique, et des critiques 50 % plus puissants',S=>{S.crit+=.15;S.critP+=.5}],
 ['Écorce millénaire','Living Wood','Ta tour et son bouclier subissent 25 % de dégâts en moins',S=>{S.carDR*=.75;S.manaDR*=.75}],
 ['Calice de vie','Renew','+50 régénération de vie, puis ta régénération est doublée',S=>{S.reg+=50;S.regM+=1}],
 ['Braise éternelle','Searing Heat','Feu, givre et poison : +60 % de dégâts',S=>{S.fire+=.6;S.cold+=.6;S.pois+=.6}],
 ['Plume de phénix','Phoenix Claw','Te ressuscite 2 fois avec toute ta vie',S=>{S.ankh+=2}],
 ['Pacte du marchand','Black Market','+5000 or tout de suite, et 5 relances de plus à chaque vague',S=>{S.gold+=5000;S.rrX=(S.rrX||0)+5;S.rrFree+=5}],
 ['Moisson d’âmes','Mask of Death','Chaque ennemi tué te rend 30 vie et 30 points de bouclier',S=>{S.killHeal+=30;S.killMana+=30}],
 ['Rage du dernier rempart','Critical Strike','+60 % de dégâts quand ta vie est sous la moitié',S=>{S.rage=1.6}]];
// Trois reliques pas encore prises, tirées une fois et gardées si la partie est quittée
function relOffre(S){if(!S.relo){const l=RELS.map((r,i)=>i).filter(i=>!(S.rel||[]).includes(i));S.relo=[];while(S.relo.length<3&&l.length)S.relo.push(l.splice(ri(0,l.length-1),1)[0])}return S.relo}
function relPrend(S,i){if(!S.relq||!relOffre(S).includes(i))return false;S.relq--;S.relo=null;(S.rel??=[]).push(i);RELS[i][3](S);return true}
// Le mini boss : S.mn garde les vagues dues, il revient donc entier si la partie est quittée pendant le combat
const miniE=S=>S.E.find(e=>e.mini&&e.hp>0);
function miniIn(S){
 const m=S.em,w=S.mn[0],k=MINI.indexOf(w),a=R()*TAU,th=ARMY[ri(0,armies(Math.min(w,S.wave))-1)],role=2+k%2;
 S.E.push(mk(S,{mini:w,role,th,arm:'d',rng:128,x:DM.cos(a)*SPAWN,y:DM.sin(a)*SPAWN,hp:m.hp*600*MINI_HP[k]*(S.rap?.5:1),dmg:Math.floor(m.d*9*MINI_D*(S.rap?.6:1)),spd:45*m.sp,cd:1.2,b0:(300+Math.floor(R()*201))*(k+1)}));
}
const MINI_HP=[12,7,5],MINI_D=1.5;
