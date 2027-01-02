// Classement (rangs et RR), et jeu côte à côte. En ligne seulement là où un service est fourni (window.claude) ; sinon tout reste sur l'appareil.
const TIERS=[[ $T(1649),'#d9925a'],[ $T(1235),'#d5dbe6'],[ $T(380),'#ffd23e'],[ $T(1236),'#6fe6d2'],[ $T(1650),'#8fbcff'],[ $T(1651),'#d79bff'],[ $T(1652),'#ff8a5a']],DIV=110;
// 110 RR par division : Bronze III à 0, Or II à 770 (la carte montre « Gold II » à 838 RR)
function rank(rr){const k=Math.floor(Math.max(0,rr)/DIV),t=Math.min(6,Math.floor(k/3)),top=t===6;return{n:TIERS[t][0]+(top?'':' '+['III','II','I'][k%3]),c:TIERS[t][1],t,p:top?1:(rr%DIV)/DIV,next:top?0:DIV-Math.floor(rr)%DIV}}
// Partie classée : toujours 8 joueurs, et seule la place compte (1er = dernière tour debout)
const PLACES=8,RRP=[50,35,22,10,-10,-20,-30,-40];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const VS=6; // durée de l'écran de présentation des joueurs, ajoutée avant la préparation
const NET={db:null,room:null,uid:null,rows:null,ro:false,race:null,code:'',seen:{},lastGo:'',on(){},onRow(){},onMeta(){},onDuo(){},onDuoRow(){},onSoloRow(){},onGuilde(){},onGm(){}};
{
const num=(v,m=1e15)=>Math.min(m,Math.max(0,Number(v)||0));
const sty=v=>({c:Math.floor(num(v.c,99)),ti:Math.floor(num(v.ti,9999)),ca:Math.floor(num(v.ca,5)),vp:v.vp?1:0}); // apparence du pseudo
const clean=p=>{const q=p.presence||{};return{id:p.peer,me:p.sameTab,n:String(q.n|| $T(454)).slice(0,16),rr:num(q.rr,1e6),sk:Math.floor(num(q.sk,99)),st:['jeu','fin','salon'].includes(q.st)?q.st:'menu',w:num(q.w,9999),t:num(q.t,1e6),h:num(q.h,1),inc:num(q.inc),dmg:num(q.dmg),host:!!q.host,go:q.go,q:num(q.q),mk:q.mk,dq:num(q.dq),dr:num(q.dr,1e6),dk:q.dk,gi:String(q.gi||'').slice(0,64),gc:/^[A-Z]{4}$/.test(q.gc)?q.gc:'',...sty(q)}};
const list=r=>r?r.peers().filter(p=>p.kind!=='agent'&&p.presence&&p.presence.n).map(clean):[];
NET.lobby=()=>list(NET.room);
const rows=(r,seen)=>{const l=list(r),ids=l.map(p=>p.id);for(const p of l)seen[p.id]=p;return l.concat(Object.values(seen).filter(p=>!ids.includes(p.id)&&p.st!=='salon').map(p=>({...p,gone:1})))};
NET.racers=()=>NET.sim?NET.simRows():rows(NET.race,NET.seen);
// garde la salle ouverte en arrière-plan, pour connaître la place finale
NET.detach=()=>{const r=NET.race,seen=NET.seen;if(NET.sim||!r)return null;NET.race=null;NET.seen={};hooks?.();hooks=null;return{rows:()=>rows(r,seen),close:()=>r.leave().catch(()=>{})}};
NET.isHost=()=>{if(NET.sim)return true;const l=list(NET.race),h=l.find(p=>p.host)||l.slice().sort((a,b)=>a.id<b.id?-1:1)[0];return!!h?.me};
let last={};
NET.pub=(o,c)=>{if(NET.sim){Object.assign(NET.sim.me,o);return}const ch={};for(const k in o)if(last[k]!==o[k])ch[k]=last[k]=o[k];const n=Object.keys(ch).length;if(n)NET.room?.presence(ch).catch(()=>{});if(n||c)NET.race?.presence({...ch,...c}).catch(()=>{})}; // c : le combat, pour les joueurs de la partie seulement
NET.fiche=id=>NET.sim?null:NET.race?.peers().find(p=>p.peer===id)?.presence;
let hooks=null;
NET.join=async(code,host,rk)=>{
 await NET.leave();const r=await NET.room.join('ts-'+code.toLowerCase());NET.race=r;NET.code=code;NET.seen={};NET.lastGo='';const t0=Date.now();
 await r.presence({...last,host:host?1:null,go:null});
 hooks=r.onPeers(()=>{
  const l=list(r),h=l.find(p=>p.host)||l.slice().sort((a,b)=>a.id<b.id?-1:1)[0],g=h?.go;
  if(g&&typeof g==='object'&&g.id&&g.id!==NET.lastGo){NET.lastGo=String(g.id);if(!h.me&&(rk||Date.now()-t0>2500))NET.onGo({seed:num(g.seed,2**31)||1,d:g.d?1:0,r:rk,b:rk?Math.min(PLACES-rk.length,Math.floor(num(g.b,7))):0,rr:num(g.rr,1e6)})}
  NET.on()},()=>{NET.race=null;NET.on()});
};
NET.launch=(d,r,b=0,rr=0)=>{if(NET.sim)return simGo(d);const go={id:Math.random().toString(36).slice(2),seed:1+Math.floor(Math.random()*2e9),d,b,rr};NET.lastGo=go.id;NET.race.presence({go,host:1}).catch(()=>{});NET.onGo({...go,r})};
NET.leave=async()=>{const r=NET.race;NET.race=null;NET.sim=null;NET.seen={};hooks?.();hooks=null;if(r)await r.leave().catch(()=>{})};
// ---- file d'attente classée : chacun cherche les joueurs au rang le plus proche ; l'écart accepté grandit avec l'attente, puis des bots complètent ----
var ECART=220,ECART_S=15,ATT_BOT=20; // 2 divisions d'écart au début, +15 RR par seconde ; bots après 20 s
// Le groupe que je dirige, s'il est prêt : du plus ancien au plus récent, chacun prend les rangs les plus proches
NET.groupe=(l,me,now)=>{const pris={};for(const a of l){if(pris[a.id])continue;const s=Math.max(0,(now-a.q)/1000),c=l.filter(p=>p!==a&&!pris[p.id]&&Math.abs(p.rr-a.rr)<=ECART+ECART_S*s).sort((x,y)=>Math.abs(x.rr-a.rr)-Math.abs(y.rr-a.rr)||x.q-y.q).slice(0,PLACES-1);
 if(c.length<PLACES-1&&s<ATT_BOT)continue;const g=[a,...c];if(a.id===me)return g;for(const p of g)pris[p.id]=1}return null};
// Bots des parties classées : ils tiennent autour d'une vague médiane qui dépend du rang. Même graine = mêmes bots chez tout le monde.
const BOT_N=['Lyra','Torvan','Nyx','Brakk','Ombre','Sylvae','Grimm','Ysolde','Korrin','Mirval','Tharn','Elowen','Draven','Pélagie','Rurik','Saphira','Oswin','Fenra','Gaspard','Isaura'];
const botMed=rr=>8.5+Math.min(20,rr/DIV); // Bronze III : vague 8-9, Or III : 14-15, Platine III : 17-18, Légende : 26 et plus
NET.bots=(seed,n,rr)=>{const r=rng(seed^0x2f6b1),N=BOT_N.slice(),l=[];for(let i=0;i<n;i++){const q=Math.max(0,Math.round(rr+(r()-.5)*2*ECART)),g=r()+r()+r()-1.5; // g : entre -1,5 et 1,5, le plus souvent près de 0
  l.push({id:'bot'+i,bot:1,n:N.splice(Math.floor(r()*N.length),1)[0],rr:q,sk:r()<.5?Math.floor(r()*9):15+Math.floor(r()*6),T:Math.max(60,Math.round((botMed(q)+g*4)*30)),v:1+r()*.6,hx:r()})}return l};
// ---- annonce : Le premier de la liste l'annonce (champ mk), chacun le rejoint, et la partie part quand les 8 sont là ----
let Q=null;
NET.queued=()=>NET.lobby().filter(p=>p.q).sort((a,b)=>a.q-b.q||(a.id<b.id?-1:1));
NET.qJoin=rr=>{if(Q)return;if(!NET.room){if(NET.off){Q={q:Date.now(),off:1};Q.iv=setInterval(()=>{if(Date.now()-Q.q<6000)return;NET.onGo({seed:1+Math.floor(Math.random()*2e9),d:1,r:['me'],b:PLACES-1,rr})},400)}return}Q={q:Date.now(),bad:{},old:{}};NET.room.presence({q:Q.q,mk:null}).catch(()=>{});Q.iv=setInterval(qTick,400);qTick()};
NET.qLeave=()=>{if(!Q)return;clearInterval(Q.iv);Q=null;NET.room?.presence({q:null,mk:null}).catch(()=>{})};
NET.qState=()=>Q&&{m:!!Q.m};
function qTick(){
 const now=Date.now(),q=Q;if(!q)return;if(!NET.room)return;
 if(q.m){ // groupe formé : on attend que les 8 soient dans la salle
  const here=list(NET.race).map(p=>p.id),miss=q.m.ids.filter(i=>!here.includes(i));
  if(!q.in)return void(now-q.t0>15000&&back(q,[]));
  if(!miss.length){if(q.m.ids[0]===q.me&&!q.go){q.go=1;NET.launch(1,q.m.ids,PLACES-q.m.ids.length,q.rr||0)}}else if(now-q.t0>12000)back(q,miss);
  return}
 const all=NET.lobby(),me=all.find(p=>p.me);if(!me)return;q.me=me.id;
 const ok=m=>m&&typeof m==='object'&&typeof m.id==='string'&&/^[a-z0-9]{4,16}$/.test(m.id)&&Array.isArray(m.ids)&&m.ids.length>0&&m.ids.length<=PLACES&&new Set(m.ids).size===m.ids.length&&m.ids.includes(me.id)&&!q.old[m.id];
 const inv=all.filter(p=>!p.me&&ok(p.mk)&&p.mk.ids[0]===p.id).sort((a,b)=>a.id<b.id?-1:1)[0];if(inv)return take(q,inv.mk);
 const l=NET.groupe(NET.queued().filter(p=>p.me||!(q.bad[p.id]>now)),me.id,now);if(!l){q.key='';return}const key=l.map(p=>p.id).join();q.rr=Math.round(l.reduce((a,p)=>a+p.rr,0)/l.length);
 if(q.key!==key){q.key=key;q.kt=now}else if(now-q.kt>1000){const mk={id:Math.random().toString(36).slice(2,12).padEnd(6,'0'),ids:l.map(p=>p.id)};NET.room.presence({mk}).catch(()=>{});take(q,mk)}
}
function take(q,m){q.m=m;q.t0=Date.now();q.old[m.id]=1;q.in=q.go=0;q.key='';NET.room.presence({q:null}).catch(()=>{});NET.join('rk'+m.id,m.ids[0]===q.me,m.ids).then(()=>{if(Q===q&&q.m===m)q.in=1;else if(!Q)NET.leave()}).catch(()=>{if(Q===q&&q.m===m)back(q,[])});NET.on()}
function back(q,miss){for(const i of miss)q.bad[i]=Date.now()+60000;q.m=null;NET.leave().then(()=>{if(Q===q)NET.room?.presence({q:q.q,mk:null}).catch(()=>{})});NET.on()}
// la partie est lancée : on quitte la file, l'annonce est effacée un peu plus tard
NET.qDone=()=>{if(!Q)return;clearInterval(Q.iv);Q=null;NET.room?.presence({q:null,mk:null}).catch(()=>{})};
// ---- mode dev (propriétaire de la page seulement) : adversaires joués par l'ordinateur, sur l'appareil, rien n'est envoyé ni enregistré ----
const BOTS=[['Lyra',640],['Torvan',310],['Nyx',1180],['Brakk',95],['Ombre',1620],['Sylvae',2050],['Grimm',470]];
const BSK=[15,3,17,6,19,16,9]; // leurs tours
NET.simOpen=async(me,rk)=>{await NET.leave();NET.race={peers:()=>[],presence:async()=>{},leave:async()=>{}};NET.code='DEV';NET.sim={n:rk?7:3,rk,on:0,t0:Date.now(),me:{...me,st:'salon'},b:[]};[500,1100,1700].forEach(t=>setTimeout(()=>NET.on(),t+50))};
NET.simRows=()=>{const s=NET.sim,me={id:'me',me:true,host:true,w:0,t:0,h:1,inc:0,dmg:0,...s.me};
 if(!s.on)return[me,...BOTS.slice(0,s.n).filter((_,i)=>Date.now()-s.t0>500+600*Math.min(i,2)).map(([n,rr],i)=>({id:'b'+i,bot:1,n,rr,sk:BSK[i],st:'salon',w:0,t:0,h:1,inc:0,dmg:0}))];
 return[me,...s.b.map((b,i)=>{const g=b.g;return{id:'b'+i,bot:1,n:b.n,rr:b.rr,sk:BSK[i],st:g.over?'fin':'jeu',gone:b.gone,w:g.wave,t:s.rk?Math.max(0,b.k/30-VS-PREP):Math.max(0,Math.floor(g.time)),h:Math.max(0,g.hp/maxHp(g)),inc:income(g),dmg:Math.round(Object.values(g.dealt).reduce((a,c)=>a+c,0))}})]};
function simGo(d){const s=NET.sim,seed=1+Math.floor(Math.random()*2e9);
 // s = part des vagues où il achète ; le dernier joueur d'une partie à 4 ou plus quitte vague 5, pour voir ce cas
 s.b=BOTS.slice(0,s.n).map(([n,rr],i)=>({n,rr,k:0,g:newGame(d,seed),s:1-i%4*.18,quit:NET.dev&&s.n>2&&i===s.n-1}));for(const b of s.b){b.g.time-=VS;bot(b.g)}s.on=1;s.acc=0;s.tk=0;NET.onGo({seed,d,r:s.rk?['me',...s.b.map((_,i)=>'b'+i)]:0})}
NET.simStep=dt=>{const s=NET.sim;if(!s?.on)return;s.acc+=dt;s.tk+=dt;let k=0;
 while(s.acc>=1/30&&k++<20){s.acc-=1/30;for(const b of s.b){const g=b.g;if(g.over||b.gone)continue;b.k++;step(g,1/30);if(s.rk&&g.over===2)endless(g);if(g.newRound){g.newRound=0;if(b.quit&&g.wave>=5)b.gone=1;else if(Math.random()<b.s)bot(g)}}}
 if(k>=20&&!s.rk)s.acc=0;if(s.tk>1){s.tk=0;NET.on()}};
// une seule écriture à la fois ; seule la dernière version compte
const saver=col=>{let busy=0,next=null;return async row=>{next=row;if(busy||!NET.db||!NET.uid||NET.ro)return;busy=1;
 while(next&&!NET.ro){const r=next;next=null;try{await NET.db.doc(col+'/'+NET.uid).set(r)}catch(e){if(e.code==='invalid_argument')NET.ro=true;else if(e.code==='unavailable'&&!r._2){await new Promise(k=>setTimeout(k,1500+Math.random()*1500));if(!next){next=r;Object.defineProperty(r,'_2',{value:1})}}else break}}
 busy=0;NET.on()}};
NET.save=saver('ladder');NET.saveMeta=saver('meta');NET.saveDuo=saver('duo');NET.saveSolo=saver('solo');NET.saveSg=saver('signal');NET.saveSt=saver('suivi');NET.saveMod=b=>NET.db?.doc('modo/liste').set({b}).catch(()=>{});
// Signalements : seul le créateur du jeu peut les lire
let sgOn=0;const signal=()=>{if(sgOn||!NET.dev||!NET.db)return;sgOn=1;NET.db.collection('signal').limit(300).onSnapshot(s=>{const l=[];for(const d of s.docs){const a=d.data()?.l;if(Array.isArray(a))for(const e of a.slice(0,20))if(e&&typeof e==='object')l.push({de:d.id,id:String(e.id||''),n:String(e.n||'').slice(0,16),x:String(e.x||'').slice(0,G_TXT),t:num(e.t,1e14)})}NET.sig=l;NET.onGuilde()},()=>{});
 NET.db.collection('suivi').limit(1000).onSnapshot(s=>{NET.suivi=s.docs.map(d=>{const v=d.data()||{},o={};for(const k of['n','j','tu','w','l','solo','rap','rank','meta','duo','race'])o[k]=num(v[k],1e6);return o})},()=>{})};
NET.saveG=saver('guilds');NET.saveGm=saver('gmem');NET.delG=()=>NET.db?.doc('guilds/'+NET.uid).delete().catch(()=>{});
// ---- coop à deux : un salon de deux personnes ; les ordres de jeu passent par la présence (champ s), seule voie ouverte à tous les visiteurs ----
NET.duo=null;
NET.duoPeers=()=>!NET.duo?[]:NET.duo.r.peers().filter(p=>p.kind!=='agent'&&p.presence&&p.presence.n).map(p=>({...clean(p),s:p.presence.s,v:[1,2,3].includes(p.presence.v)?p.presence.v:1}));
NET.duoJoin=async(code,host,me,ret)=>{ // ret : retour dans une partie en cours, dont le premier passage peut encore être affiché
 await NET.duoLeave();const r=await NET.room.join('td-'+code.toLowerCase()),d=NET.duo={r,code,host:!!host,lastGo:ret||''};
 await new Promise(k=>setTimeout(k,host?0:900));if(NET.duo!==d)return;
 if(!ret&&NET.duoPeers().filter(p=>!p.me).length>1){await NET.duoLeave();throw{full:1}}
 await r.presence({...me,st:'salon',host:host?1:null,go:null,s:null});
 d.off=r.onPeers(()=>{const g=NET.duoPeers().find(p=>!p.me&&p.host)?.go,me=r.peers().find(p=>p.sameTab)?.peer;
  if(!d.host&&g&&typeof g==='object'&&typeof g.id==='string'&&g.id!==d.lastGo&&Array.isArray(g.p)&&g.p[1]===me){d.lastGo=g.id;NET.onDuo({id:g.id,v:[1,2,3].includes(g.v)?g.v:1,seed:Math.floor(num(g.seed,2**31))||1,pair:g.p,me:1})}
  NET.onDuo()},()=>{if(NET.duo===d)NET.duo=null;NET.onDuo()});
};
NET.duoGo=v=>{const d=NET.duo,l=NET.duoPeers(),me=l.find(p=>p.me),o=l.find(p=>!p.me&&p.st==='salon');if(!d||!me||!o)return;const go={id:Math.random().toString(36).slice(2),v,seed:1+Math.floor(Math.random()*2e9),p:[me.id,o.id]};d.r.presence({go,s:null}).catch(()=>{});NET.onDuo({...go,pair:go.p,me:0})};
NET.duoPub=o=>NET.duo?.r.presence(o).catch(()=>{});
NET.duoLeave=async()=>{const d=NET.duo;NET.duo=null;NET.pub({gc:''});d?.off?.();if(d)await d.r.leave().catch(()=>{})};
// ---- recherche d'un partenaire de coop : le plus ancien de la file prend le rang Coop le plus proche ; après 15 s, n'importe qui ----
var CO_E=330,CO_S=40,CO_T=15;let CQ=null;
NET.cqueued=()=>NET.lobby().filter(p=>p.dq).sort((a,b)=>a.dq-b.dq||(a.id<b.id?-1:1));
NET.paire=(l,me,now)=>{const pris={};for(const a of l){if(pris[a.id])continue;const s=Math.max(0,(now-a.dq)/1000),c=l.filter(p=>p!==a&&!pris[p.id]&&(s>=CO_T||Math.abs(p.dr-a.dr)<=CO_E+CO_S*s)).sort((x,y)=>Math.abs(x.dr-a.dr)-Math.abs(y.dr-a.dr)||x.dq-y.dq)[0];
 if(!c)continue;if(a.id===me)return[a,c];pris[a.id]=pris[c.id]=1}return null};
NET.cqJoin=moi=>{if(CQ||NET.off)return;CQ={q:Date.now(),bad:{},old:{},moi};CQ.iv=setInterval(cTick,400);cTick()};
NET.cqState=()=>CQ&&{m:!!CQ.m,q:CQ.q};
NET.cqDone=()=>{if(!CQ)return;clearInterval(CQ.iv);CQ=null;NET.room?.presence({dq:null,dr:null,dk:null}).catch(()=>{})};
NET.cqLeave=()=>{const m=CQ?.m;NET.cqDone();if(m)NET.duoLeave()};
function cTick(){
 const now=Date.now(),q=CQ;if(!q||!NET.room)return;
 if(!q.on){q.on=1;NET.room.presence({dq:q.q,dr:q.moi().rr,dk:null}).catch(()=>{})}
 if(q.m){ // partenaire trouvé : on attend qu'il soit dans la salle, puis le plus ancien lance
  const o=q.in&&NET.duo?.code===q.m.c?NET.duoPeers().find(p=>!p.me&&p.st==='salon'&&q.m.ids.includes(p.id)):null,v=q.moi().v;
  if(o){if(q.m.ids[0]===q.me&&!q.go){q.go=1;NET.duoGo(Math.min(v,o.v))}if(now-q.t0>25000)cBack(q)}else if(now-q.t0>12000)cBack(q);
  return}
 const all=NET.lobby(),me=all.find(p=>p.me);if(!me)return;q.me=me.id;
 const ok=(m,p)=>m&&typeof m==='object'&&typeof m.c==='string'&&/^q[a-z0-9]{6,12}$/.test(m.c)&&Array.isArray(m.ids)&&m.ids.length===2&&m.ids[0]===p.id&&m.ids[1]===me.id&&!q.old[m.c]&&!(q.bad[p.id]>now);
 const inv=all.filter(p=>!p.me&&ok(p.dk,p)).sort((a,b)=>a.id<b.id?-1:1)[0];if(inv)return cTake(q,inv.dk);
 const l=NET.paire(NET.cqueued().filter(p=>p.me||!(q.bad[p.id]>now)),me.id,now),key=l?l.map(p=>p.id).join():'';
 if(q.key!==key){q.key=key;q.kt=now}else if(l&&now-q.kt>800){const dk={c:'q'+Math.random().toString(36).slice(2,12).padEnd(6,'0'),ids:l.map(p=>p.id)};NET.room.presence({dk}).catch(()=>{});cTake(q,dk)}
 NET.on()
}
function cTake(q,m){q.m=m;q.t0=Date.now();q.old[m.c]=1;q.in=q.go=0;q.key='';NET.room.presence({dq:null}).catch(()=>{});
 NET.duoJoin(m.c,m.ids[0]===q.me,q.moi()).then(()=>{if(NET.duo?.code===m.c)NET.duo.auto=1;if(CQ===q&&q.m===m)q.in=1;else if(NET.duo?.code===m.c&&!NET.duo.pris)NET.duoLeave()}).catch(()=>{if(CQ===q&&q.m===m)cBack(q)});NET.on()}
function cBack(q){const o=q.m.ids.find(i=>i!==q.me);q.bad[o]=Date.now()+60000;q.m=null;NET.duoLeave().then(()=>{if(CQ===q)NET.room?.presence({dq:q.q,dr:q.moi().rr,dk:null}).catch(()=>{})});NET.on()}
NET.init=async()=>{
 const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):null;if(!window.claude?.use){NET.off=1;return}
 const sl=setTimeout(()=>{NET.sans=1;NET.on()},15000);use('room').then(r=>{clearTimeout(sl);NET.sans=r?0:1;if(!r){NET.on();return}NET.room=r;r.presence(last).catch(()=>{});r.onPeers(()=>NET.on(),()=>{NET.room=null;NET.race=null;NET.on()});NET.on()});
 const [u,db]=await Promise.all([use('user'),use('db')]);u?.isOwner?.().then(o=>{NET.dev=o===true;NET.on();if(NET.dev)signal()}).catch(()=>{});NET.uid=u?await u.id().catch(()=>null):null;NET.db=db;if(!db){NET.off=1;NET.on();return}
 signal();
 const late=setTimeout(()=>{NET.late=1;NET.on()},10000);
 db.collection('ladder').orderBy('rr','desc').limit(300).onSnapshot(s=>{clearTimeout(late);NET.late=0;NET.fiches=s.docs.map(d=>({...d.data(),id:d.id}));const N=clSais(),[c1,cR]=N>1?clDepart(NET.fiches,N-1):['',0];NET.rows=s.docs.map(d=>{const v=d.data()||{};return{...sty(v),id:d.id,me:d.id===NET.uid,n:String(v.n|| $T(454)).slice(0,16),rr:d.id===c1&&(num(v.s)||1)===N-1?cR:clRep(num(v.rr,1e6),N-(num(v.s,N)||1)),bw:num(v.bw,9999),g:num(v.g,1e7)}}).sort((a,b)=>b.rr-a.rr);NET.on()},()=>{clearTimeout(late);NET.late=1;NET.on()});
 db.collection('meta').orderBy('bw','desc').limit(100).onSnapshot(s=>{NET.mrows=s.docs.map(d=>{const v=d.data()||{};return{...sty(v),me:d.id===NET.uid,n:String(v.n|| $T(454)).slice(0,16),bw:num(v.bw,9999),t:num(v.t,1e6),g:num(v.g,1e7),a:String(v.k||'').split(',').filter(Boolean).length}});NET.on()},()=>{});
 db.collection('solo').orderBy('bw','desc').limit(100).onSnapshot(s=>{NET.srows=s.docs.map(d=>{const v=d.data()||{};return{...sty(v),me:d.id===NET.uid,n:String(v.n|| $T(454)).slice(0,16),bw:num(v.bw,9999),t:num(v.t,1e6),g:num(v.g,1e7)}});NET.on()},()=>{});
 db.collection('duo').orderBy('rr','desc').limit(100).onSnapshot(s=>{NET.drows=s.docs.map(d=>{const v=d.data()||{};return{...sty(v),me:d.id===NET.uid,n:String(v.n|| $T(454)).slice(0,16),p:String(v.p||'').slice(0,16),rr:num(v.rr,1e6),bw:num(v.bw,9999),t:num(v.t,1e6),g:num(v.g,1e7)}});NET.on()},()=>{});
 const snap=(c,n,f)=>db.collection(c).limit(n).onSnapshot(s=>{NET[c]=s.docs.map(d=>f(d.data()||{},d.id));NET.onGuilde()},()=>{});
 const ids=(a,n)=>Array.isArray(a)?a.filter(x=>typeof x==='string').slice(-n):[],paires=(a,n,f)=>Array.isArray(a)?a.slice(0,n).filter(e=>Array.isArray(e)||e&&typeof e==='object').map(e=>f(e)):[];
 snap('guilds',200,(v,id)=>({id,n:gFiltre(String(v.n|| $T(7)).slice(0,18))|| $T(7),e:Math.floor(num(v.e,7)),bl:blOk(v.bl),x:gFiltre(String(v.x||'').slice(0,80)),mo:Math.floor(num(v.mo,2)),rr:num(v.rr,1e4),of:ids(v.of,4),ex:ids(v.ex,60),ok:ids(v.ok,40),mu:ids(v.mu,40)}));
 db.doc('modo/liste').onSnapshot?.(s=>{NET.bloq=s.exists?ids(s.data()?.b,500):[];NET.onGuilde()},()=>{});
 snap('gmem',1000,(v,id)=>({...sty(v),id,me:id===NET.uid,g:String(v.g||''),n:String(v.n|| $T(454)).slice(0,16),rr:num(v.rr,1e6),pt:num(v.pt,1e7),d:Object.fromEntries(G_UP.map(u=>[u[0],num(v.d?.[u[0]],1e7)])),w:num(v.w,1e6),bd:num(v.bd,1e12),h:Object.fromEntries('v k g a d p pt'.split(' ').map(k=>[k,num(v.h?.[k],1e7)])),w2:num(v.w2,1e6),h2:num(v.h2,1e6),dm:String(v.dm||''),ac:ids(v.ac,20),jr:num(v.jr,1e14),ev:paires(v.ev,8,e=>[num(e[0]??e.t,1e14),String(e[1]??e.k).slice(0,1),num(e[2]??e.v,1e12)]),ms:paires(v.ms,8,e=>[num(e.t,1e14),gFiltre(typeof e.x==='string'?e.x:G_PHR[Math.floor(num(e.i,G_PHR.length-1))])])}));
 if(NET.uid)db.doc('gmem/'+NET.uid).get().then(s=>{if(!s.metadata.fromCache)NET.onGm(s.exists?s.data():null)}).catch(()=>{});
 if(NET.uid)db.doc('solo/'+NET.uid).get().then(s=>{if(!s.metadata.fromCache)NET.onSoloRow(s.exists?s.data():null)}).catch(()=>{});
 if(NET.uid)db.doc('duo/'+NET.uid).get().then(s=>{if(!s.metadata.fromCache)NET.onDuoRow(s.exists?s.data():null)}).catch(()=>{});
 if(NET.uid)db.doc('meta/'+NET.uid).get().then(s=>{if(!s.metadata.fromCache)NET.onMeta(s.exists?s.data():null)}).catch(()=>{});
 if(NET.uid)db.doc('ladder/'+NET.uid).get().then(s=>{if(!s.metadata.fromCache)NET.onRow(s.exists?s.data():null)}).catch(()=>{});
};
}
