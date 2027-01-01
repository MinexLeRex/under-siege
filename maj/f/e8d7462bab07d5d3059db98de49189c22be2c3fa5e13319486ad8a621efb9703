// Mode Coop à deux : un seul combat, deux tours collées. Les deux appareils rejouent exactement le même combat (même tirage, mêmes ordres
// au même pas) ; seuls les ordres des joueurs circulent. C.t = [tour de gauche (hôte), tour de droite].
const OX=150,DT30=1/30;
function newCoop(seed,names=['','']){
 const C={seed,tick:0,R:rng(seed^0x5bd1e995),t:[],names,log:[]}; // log : tous les ordres, [pas, tour, ordre, valeur], pour rejouer la partie
 for(const id of[0,1]){const S=newGame(1,1+(seed+id*7907)%2147483646);Object.assign(S,{kind:'coop',endless:1,id,co:C,ox:id?OX:-OX,coDR:1,mark:0,main:0,releve:0,rempart:0,down:0,downT:0,falls:0,saves:0,rw:-9});C.t.push(S)}
 const [a,b]=C.t;a.al=b;b.al=a;b.E=a.E;rollShop(a);rollShop(b);return C
}
function releve(S){S.down=0;S.hp=maxHp(S)*.5;S.inv=2;S.al.saves++;S.note='releve';fx(S,{k:'ring',x:S.ox,y:0,r:420,d:.8,c:'#ffe27a'})}
function stepCoop(C){
 const dt=DT30,o=R,[a,b]=C.t;R=C.R;C.tick++;
 if(C.choix>0){R=o;if((C.choix-=dt)<=0||C.non[0]&&C.non[1]){C.choix=0;a.over=b.over=1}return} // les deux tours sont tombées : on attend le choix
 try{
  tic(a,dt);tic(b,dt);if(a.over)return;
  let sec=0;const w=a.wave,half=Math.floor(a.clock*2)!==Math.floor((a.clock-dt)*2);
  if(a.time>=0){
   sec=eco(a,dt);eco(b,dt);
   if(a.wave!==w)for(const S of C.t)if(S.down)releve(S);
   a.spawnT-=dt;if(a.spawnT<=0){a.spawnT+=cadence(a);spawn(a);spawn(a)}
  }
  for(const S of C.t){if(!S.down){act(S,dt);if(S.main&&!S.al.down&&S.mainW!==S.wave&&S.al.hp<maxHp(S.al)*.35){S.mainW=S.wave;S.al.hp=Math.min(maxHp(S.al),S.al.hp+maxHp(S.al)*S.main);S.al.note='main';fx(S,{k:'ring',x:S.al.ox,y:0,r:300,d:.6,c:'#8dffb0'})}}
   else{S.hp=S.mana=0;if(S.al.releve&&(S.downT-=dt)<=0)releve(S)}stepP(S,dt)}
  stepE(a,dt,sec,half);
  for(const S of C.t)if(S.hp<=0&&!S.down&&!S.over)die(S);
 }finally{R=o}
}
// Ordre d'un joueur, appliqué au même pas des deux côtés. Tout ce qui vient de l'autre appareil est vérifié ici.
const shopKey=S=>(S.time<0?0:S.wave)*1000+(S.rn||0);
const GIFT=500;
function coopCmd(C,id,op,x){
 const S=C.t[id],o=R;if(!S||S.over)return false;R=C.R;
 try{
  if(op==='b')return Array.isArray(x)&&Number.isInteger(x[0])&&x[1]===shopKey(S)&&buy(S,x[0])&&(C.hate||S.time>=0||(C.hate=1,C.t.forEach(hate)),true);
  if(op==='r')return x===shopKey(S)&&reroll(S);
  // seconde chance : w = l'un des deux regarde la pub (on l'attend), v = on revient, n = il renonce
  if(op==='w'){if(!(C.choix>0))return false;C.choix=60*(C.v||1);C.non=[0,0];return true}
  if(op==='n'){if(!(C.choix>0))return false;C.non[id]=1;return true}
  if(op==='v'){if(!(C.choix>0))return false;C.choix=0;S.clear=1;clearAll(S);for(const q of C.t){q.down=0;q.clear=0;q.hp=maxHp(q);q.mana=maxMana(q);q.broken=0;q.inv=1}return true}
  if(C.choix>0)return false;
  if(op==='t'){if(!Number.isInteger(x)||x<0||x>=CIBN)return false;S.cib=x;return true}
  if(op==='c')return openChest(S);
  if(op==='g'){if(!(S.gold>=GIFT))return false;S.gold-=GIFT;S.al.gold+=GIFT;S.gave=(S.gave||0)+GIFT;S.al.note2=GIFT;return true}
  if(op==='m'){const u=typeof x==='string'&&POOL.spk[1].includes(x),w=WTIER[1].includes(x);if(!S.market||!u&&!w)return false;marketBuy(S,u?{u:x}:{w:x});return true}
  if(op==='bot'){bot(S);return true}
 }finally{R=o}
 return false
}
// Ordre donné tout de suite (l'ordinateur qui joue pour l'ami parti) : il compte pour le pas suivant
const coopDir=(C,id,op,x)=>{C.log.push(x===undefined?[C.tick+1,id,op]:[C.tick+1,id,op,x]);return coopCmd(C,id,op,x)};
// Rejoue la partie jusqu'au pas T avec les ordres notés ; p = { i } garde la place d'un appel à l'autre. Renvoie vrai quand c'est fini
function coopRejoue(C,log,T,p,ms=25){
 const f=Date.now()+ms;while(C.tick<T){while(p.i<log.length&&log[p.i][0]<=C.tick+1){const[,id,op,x]=log[p.i++];coopCmd(C,id,op,x)}stepCoop(C);if(C.t[0].over)return true;if(Date.now()>f)return false}
 while(p.i<log.length){const[,id,op,x]=log[p.i++];coopCmd(C,id,op,x)}C.log=log;return true}
function coopHash(C){let h=C.tick;const m=v=>{h=(Math.imul(h,31)+(Math.floor(v*64)|0))|0};for(const S of C.t){m(S.gold);m(S.hp);m(S.kills);m(S.P.length)}for(const e of C.t[0].E){m(e.x);m(e.y);m(e.hp)}return h}

// ---- lien entre les deux appareils : chacun annonce « mes ordres sont complets jusqu'au pas k », et personne ne dépasse l'autre ----
function coopLink(C,me,send,v=1){
 const L={C,me,k:0,pk:0,seq:0,ack:0,got:0,mine:[],theirs:[],lag:12*v,wait:0,solo:0,bad:0,hs:{},last:0,dirty:1};
 L.cmd=(op,x)=>{const q=[++L.seq,L.k+1,op,x];L.mine.push(q);L.k++;L.dirty=1;L.run=L.run||[];L.run.push(q)};
 // message reçu : tout est réannoncé à chaque envoi, donc en perdre un ne gêne pas
 L.recv=d=>{
  if(L.solo||!d||typeof d!=='object')return;if(d.solo)return L.alone();
  if(Number.isInteger(d.a))L.mine=L.mine.filter(q=>q[0]>d.a);
  if(Array.isArray(d.c))for(const q of d.c)if(Array.isArray(q)&&q[0]===L.got+1&&Number.isInteger(q[1])&&q[1]>C.tick){L.got=q[0];L.theirs.push(q);L.dirty=1}
  if(Number.isInteger(d.k)&&d.k>L.pk&&(!d.c?.length||d.c[d.c.length-1][0]<=L.got))L.pk=d.k;
  if(Array.isArray(d.h)&&L.hs[d.h[0]]!==undefined&&L.hs[d.h[0]]!==d.h[1])L.bad=1;
 };
 L.alone=()=>{if(L.solo)return;L.solo=1;L.pk=Infinity;L.onSolo?.();send({solo:1})};
 L.msg=()=>({k:L.k,a:L.got,c:L.mine.slice(0,90),h:L.h||null});
 // avance d'au plus n pas ; renvoie le nombre de pas faits
 L.step=n=>{
  let i=0;
  for(;i<n;i++){
   const t=C.tick+1;if(t>L.pk&&!L.solo)break;if(t>L.k){L.k=t;L.dirty=1}
   const now=[];for(const q of L.run||[])if(q[1]===t)now.push([me,q]);for(const q of L.theirs)if(q[1]===t)now.push([1-me,q]);
   now.sort((a,b)=>a[0]-b[0]||a[1][0]-b[1][0]);
   for(const [id,q] of now){C.log.push(q[3]===undefined?[t,id,q[2]]:[t,id,q[2],q[3]]);const ok=coopCmd(C,id,q[2],q[3]);L.onCmd?.(id,q[2],q[3],ok)}
   if(now.length){L.run=(L.run||[]).filter(q=>q[1]>t);L.theirs=L.theirs.filter(q=>q[1]>t)}
   stepCoop(C);if(C.tick%90===0){const h=coopHash(C);L.hs[C.tick]=h;delete L.hs[C.tick-2700];L.h=[C.tick,h]}
   if(C.t[0].over){i++;break}
  }
  if(L.k<C.tick+L.lag)L.k=C.tick+L.lag;
  return i
 };
 // à appeler à chaque image
 L.pump=now=>{if(L.solo)return;if(now-L.last>(L.dirty?60:110)){L.last=now;L.dirty=0;send(L.msg())}};
 return L
}
if(typeof module!=='undefined')Object.assign(globalThis,{newCoop,stepCoop,coopCmd,coopLink,coopHash,coopDir,coopRejoue,shopKey});
