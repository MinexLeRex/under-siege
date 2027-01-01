window.TS_VER='1.66'; // affichée en bas du menu ; la même que dans AndroidManifest.xml
// Langue du jeu : celle du téléphone, ou celle choisie dans Mon compte > Réglages (ts_lang).
// Le code reste écrit en français. La fabrication (langues/fabriquer.js) remplace chaque texte par $T(numéro, [valeurs]) et écrit un fichier l/xx.js par langue.
const LG=(()=>{
 const NOMS={fr:'Français',en:'English',es:'Español',pt:'Português',de:'Deutsch',it:'Italiano',nl:'Nederlands',pl:'Polski',tr:'Türkçe',ru:'Русский',uk:'Українська',id:'Bahasa Indonesia',vi:'Tiếng Việt',ja:'日本語',ko:'한국어',zh:'简体中文',tw:'繁體中文',ro:'Română',cs:'Čeština',sv:'Svenska',hu:'Magyar'};
 const LOC={pt:'pt-BR',zh:'zh-CN',tw:'zh-TW',en:'en-GB'},dispo=window.TS_LANGUES||['fr'];
 const tel=()=>{for(const l of navigator.languages?.length?navigator.languages:[navigator.language||'en']){const s=String(l).toLowerCase(),b=s.startsWith('zh')&&/hant|tw|hk|mo/.test(s)&&dispo.includes('tw')?'tw':s==='in'||s.startsWith('in-')?'id':s.split(/[-_]/)[0];if(dispo.includes(b))return b}return dispo.includes('en')?'en':dispo[0]};
 let choix='';try{choix=JSON.parse(localStorage.getItem('ts_lang')||'""')}catch{}if(!dispo.includes(choix))choix='';
 const c=choix||tel(),loc=LOC[c]||c,pr=new Intl.PluralRules(loc),po=new Intl.PluralRules(loc,{type:'ordinal'}),v=(1.5).toLocaleString(loc).replace(/\d/g,'')||'.';
 const ORD={fr:(n,m)=>n+(n===1?m?'er':'re':'e'),en:n=>n+{one:'st',two:'nd',few:'rd'}[po.select(n)]||'',es:n=>n+'.º',pt:n=>n+'º',it:n=>n+'º',nl:n=>n+'e',ru:n=>n+'-е',uk:n=>n+'-те',id:n=>'ke-'+n,vi:n=>'hạng '+n,ja:n=>n+'位',ko:n=>n+'위',zh:n=>'第'+n+'名',tw:n=>'第'+n+'名',ro:n=>'locul '+n,sv:n=>n+':a'};
 const ord=(n,m)=>c==='en'?n+({one:'st',two:'nd',few:'rd'}[po.select(n)]||'th'):(ORD[c]||(x=>x+'.'))(n,m);
 const forme=(a,f)=>{const k=pr.select(Number(String(a).replace(/[^\d]/g,''))||0);return k==='one'?f[0]:k==='few'&&f.length>2?f[1]:f[f.length-1]};
 document.documentElement.lang=loc;
 const o={c,loc,choix,dispo,NOMS,tel,ord,t:null,fr:c==='fr',
  dec:x=>String(x).replace('.',v), // 1.5 → 1,5 selon la langue
  nb:n=>c==='fr'?String(n).replace(/\B(?=(\d{3})+$)/g,' '):Number(n).toLocaleString(loc),
  bas:x=>c==='de'?x:x.toLowerCase(), // l'allemand garde ses majuscules
  pc:/^(en|es|pt|it|nl|pl|tr|id|vi|ja|ko|zh|tw|hu)$/.test(c)?'%':' %',
  mds:c==='fr'?'Md':'B',
  mettre:l=>{try{l?localStorage.setItem('ts_lang',JSON.stringify(l)):localStorage.removeItem('ts_lang')}catch{}location.reload()},
  T:(i,a)=>{const s=o.t[i];return a?s.replace(/\{(\d+)(?:\|([^{}]*))?\}/g,(_,k,f)=>f===undefined?a[k]:forme(a[k],f.split('|'))):s},
  dom:()=>{for(const e of document.querySelectorAll('[data-i]'))e.textContent=o.t[e.dataset.i];for(const e of document.querySelectorAll('[data-ia]'))e.setAttribute('aria-label',o.t[e.dataset.ia])}};
 if(window.TS_LANGUES)document.write(`<script src="l/${c}.js"></`+'script>');
 return o})(),$T=LG.T,$M=x=>x; // $M('mot') : mot isolé à traduire

