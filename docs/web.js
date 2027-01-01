// Version à ajouter sur l'écran d'accueil (iPhone surtout) : mêmes fichiers et même serveur que l'application Android.
{const acc=navigator.standalone||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
document.addEventListener('gesturestart',e=>e.preventDefault());
if(ios&&!acc){const d=document.createElement('div');d.id='inst';d.innerHTML='<div class="sheet"><h2>Installer le jeu</h2><ol><li>Ouvre cette page dans <b>Safari</b>.</li><li>Touche le bouton <b>Partager</b> (le carré avec une flèche vers le haut).</li><li>Choisis <b>Sur l’écran d’accueil</b>, puis <b>Ajouter</b>.</li></ol><p>Le jeu s’ouvre ensuite comme une application, en plein écran.</p><p><small>Installe-le avant de jouer : une partie commencée ici ne suit pas dans l’application, sauf avec un compte.</small></p><button class="big alt" style="width:100%">Jouer ici quand même</button></div>';d.className='over';d.querySelector('button').onclick=()=>d.remove();document.body.append(d)}
if('serviceWorker'in navigator){let att=null,relance=0;
 window.TSRelance=()=>{relance=1;att?att.postMessage('go'):location.reload()};
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(relance)location.reload()});
 const pret=w=>{if(!w||!navigator.serviceWorker.controller)return;att=w;const c=new MessageChannel();c.port1.onmessage=e=>/^[0-9.]{1,12}$/.test(e.data)&&window.tsMaj&&tsMaj(e.data);w.postMessage('version',[c.port2])};
 addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{let vu=Date.now();pret(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w.addEventListener('statechange',()=>{if(w.state==='installed')pret(w)})});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-vu>18e5){vu=Date.now();r.update().catch(()=>{})}})}).catch(()=>{}))}
}
