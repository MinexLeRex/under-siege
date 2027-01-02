// Sons et musiques. Effets : un seul fichier (son/effets.bin, fait par sons/paquet.py), décodés au premier usage. Musiques : un mp3 chacune, lues en continu.
// Rien ici ne touche à la partie (sim.js) : on regarde seulement ce qui vient de se passer. Si un fichier manque, le jeu continue sans son.
const SON=(()=>{
 const MUS={menu:['veillee-du-rempart','bannieres-au-vent'],jeu:['tenir-la-muraille','siege-de-nuit'],boss:['bidibula']},
  DUREE={'veillee-du-rempart':78.2609,'bannieres-au-vent':87.2727,'tenir-la-muraille':120,'siege-de-nuit':100,bidibula:66.6667},AV=.1, // .1 s avant le début exact de la boucle
  // écart minimal entre deux fois le même son (secondes), volume
  REGL={'tour-touchee':[.16,.55],'bouclier-touche':[.3,.4],'ennemi-tue':[.13,.35],'ennemi-touche-critique':[.35,.35],'or-gagne':[.2,.6],gel:[1.5,.35],etourdi:[1.5,.35],soin:[4,.5],'vie-basse':[.9,.8],'adversaire-tombe':[1,.7],onglet:[.05,.8]};
 let c=null,bE,bM,pak=null,idx=null,charge=0,vE=.8,vM=.5,tu=0,der={},nV=0,nA=0,jet=6,tj=0,dern=0;
 const buf={},bou={},att={};
 const ctx=()=>{if(c)return c;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;try{c=new A()}catch{return null}
  const l=c.createDynamicsCompressor();l.threshold.value=-8;l.ratio.value=8;l.attack.value=.003;l.release.value=.15;l.connect(c.destination);
  bE=c.createGain();bM=c.createGain();bE.connect(l);bM.connect(l);niv();return c};
 const niv=()=>{if(!c)return;const t=c.currentTime;bE.gain.setTargetAtTime(tu?0:vE*vE,t,.03);bM.gain.setTargetAtTime(tu?0:vM*vM,t,.05)};
 const paquet=()=>{if(charge)return charge;return charge=fetch('son/effets.bin').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{const n=new DataView(b).getUint32(0,true);idx=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));pak=b.slice(4+n)}).catch(()=>{setTimeout(()=>charge=0,15000)})};
 const lire=b=>new Promise((o,n)=>{const p=c.decodeAudioData(b,o,n);p?.catch?.(n)});
 const son=async id=>{if(buf[id])return buf[id];if(att[id])return att[id];return att[id]=(async()=>{await paquet();const q=idx?.[id];if(!q)return null;try{return buf[id]=await lire(pak.slice(q[0],q[0]+q[1]))}catch{return null}finally{delete att[id]}})()};
 const pret=()=>c&&c.state==='running'&&!tu&&!document.hidden;
 function part(b,v,arme){const s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(bE);nV++;if(arme)nA++;s.onended=()=>{nV--;if(arme)nA--;g.disconnect()};s.start()}
 function jouer(id,v=1){
  dern=performance.now();if(!vE||!pret())return;const t=c.currentTime,[e,m]=REGL[id]||[.04,1];if(t-(der[id]??-9)<e||nV>28)return;der[id]=t;v*=m;
  const b=buf[id];if(b)return part(b,v);son(id).then(b=>{if(b&&pret()&&c.currentTime-t<.5)part(b,v)})}
 // Armes : 12 départs par seconde au plus, jamais deux fois la même avant la moitié de son bruit, moins fort quand beaucoup tirent
 function armes(l,dt){jet=Math.min(5,jet+dt*12);if(!vE||!pret())return;const t=c.currentTime;
  for(const n of l.sort((a,b)=>(der[a]??-9)-(der[b]??-9))){if(jet<1||nA>11)return;const b=buf[n];if(t-(der[n]??-9)<(b?Math.min(.7,Math.max(.2,b.duration*.45)):.3))continue;der[n]=t;jet--;const v=.6/Math.sqrt(1+nA*.35);if(b)part(b,v,1);else son(n).then(b=>{if(b&&pret()&&c.currentTime-t<.4)part(b,v,1)})}}
 // Sons continus : rayons, glaive, recherche de joueurs. v=0 les arrête en douceur
 function boucle(id,v){const o=bou[id];
  if(!v||!vE||!pret()){if(o){delete bou[id];if(o.s){o.g.gain.setTargetAtTime(0,c.currentTime,.06);o.s.stop(c.currentTime+.4)}}return}
  if(o){if(o.s&&o.v!==v){o.v=v;o.g.gain.setTargetAtTime(v,c.currentTime,.1)}return}
  const n=bou[id]={v};son(id).then(b=>{if(bou[id]!==n)return;if(!b){delete bou[id];return}const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.loop=true;s.loopStart=AV;s.loopEnd=AV+idx[id][2];g.gain.value=0;g.gain.setTargetAtTime(n.v,c.currentTime,.08);s.connect(g).connect(bE);s.start(0,AV);n.s=s;n.g=g})}
 // ---- musique : deux lecteurs qui se relaient, pour ne jamais décoder une musique entière en mémoire ----
 const L=[],URLS={};let act=-1,liste='',rang={menu:0,jeu:0},tM=0;
 const lect=()=>{if(L.length||!ctx())return;for(let i=0;i<2;i++){const a=new Audio();a.preload='auto';const g=c.createGain();g.gain.value=0;c.createMediaElementSource(a).connect(g).connect(bM);L.push({a,g,id:'',fin:0})}};
 const url=id=>URLS[id]??=fetch(`son/${id}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}))).catch(()=>{setTimeout(()=>delete URLS[id],15000);return''});
 const baisse=(i,d)=>{const l=L[i];if(!l||!l.id)return;l.id='';const t=c.currentTime,n=l.n=(l.n||0)+1;l.g.gain.cancelScheduledValues(t);l.g.gain.setTargetAtTime(0,t,d/3);setTimeout(()=>{if(l.n===n)l.a.pause()},d*1000+80)};
 async function lance(id,sort,entre){const i=act<0?0:1-act;if(act>=0)baisse(act,sort);act=i;const l=L[i];l.id=id;const n=l.n=(l.n||0)+1,u=await url(id);if(l.n!==n)return;if(!u){l.id='';return}
  if(l.u!==u){l.a.src=u;l.u=u}try{l.a.currentTime=AV}catch{}const t=c.currentTime;l.g.gain.cancelScheduledValues(t);l.g.gain.setValueAtTime(0,t);l.g.gain.linearRampToValueAtTime(1,t+entre);l.a.play().catch(()=>{if(l.n===n)l.id=''})}
 // k : menu, jeu, boss ou '' (silence). Appelé à chaque image
 function musique(k){
  if(!L.length)return;if(!vM||!pret()){const l=L[act];if(l&&!l.a.paused){l.a.pause();l.pa=1}return}
  const l=L[act];if(l?.pa){l.pa=0;if(l.id)l.a.play().catch(()=>{})}
  if(k!==liste){if(k&&performance.now()<tM)return;const avant=liste;liste=k;if(!k){baisse(act,1.2);return}tM=performance.now()+400;lance(MUS[k][(rang[k]||0)%MUS[k].length],avant?1:.1,k==='boss'?.15:1.2);return}
  if(!k)return;if(!l.id){if(performance.now()>tM){tM=performance.now()+3000;lance(MUS[k][(rang[k]||0)%MUS[k].length],.1,1)}return}
  const d=AV+DUREE[l.id]-l.a.currentTime;if(MUS[k].length>1){if(d<1.3&&!l.fin){l.fin=1;const q=l;l.g.gain.setTargetAtTime(0,c.currentTime,.4);setTimeout(()=>{q.fin=0;if(liste===k&&L[act]===q){rang[k]++;lance(MUS[k][rang[k]%MUS[k].length],.05,.3)}},1700)}}
  else if(d<.05)lance(l.id,.09,.03)}
 // Les navigateurs n'autorisent le son qu'après un premier toucher
 const ouvre=()=>{if(!ctx())return;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}if(c.state!=='running'&&!document.hidden)c.resume().catch(()=>{});paquet();
  if(!L.length){lect();for(const l of L){l.a.src='data:audio/wav;base64,UklGRiUAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQEAAACA';l.a.play().catch(()=>{})}}};
 for(const e of['pointerdown','pointerup','touchend','click','keydown'])window.addEventListener(e,ouvre,{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(!c)return;if(document.hidden){for(const l of L)if(!l.a.paused){l.a.pause();if(l===L[act])l.pa=1}c.suspend().catch(()=>{})}else c.resume().catch(()=>{})});
 return{jouer,armes,boucle,musique,volume(e,m){vE=e/100;vM=m/100;niv()},taire(x){x=x?1:0;if(x!==tu){tu=x;niv()}},get dernier(){return dern},get etat(){return{c:c?.state,voix:nV,armes:nA,boucles:Object.keys(bou),musique:L[act]?.id||'',t:L[act]?.a.currentTime,joue:L[act]?!L[act].a.paused:false,liste,pret:!!pak}}}
})();
