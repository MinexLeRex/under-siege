// Ouvre le vrai jeu (dossier docs/) dans un navigateur, sans jamais toucher aux serveurs en ligne.
// Les fichiers de docs/ ne sont pas modifiés : la fin de la phase de test est simulée à la volée, pendant le chargement.
const fs = require('node:fs'), path = require('node:path');
const { chromium } = require('playwright');
const DOCS = path.resolve(process.env.JEU || path.join(__dirname, '..', 'docs')), URL_JEU = 'http://jeu.test/';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };

// Remplace un texte du jeu et s'arrête si le jeu a changé (sinon le test ne prouverait plus rien)
function change(src, avant, apres, quoi) {
  if (!avant.test(src)) throw Error(`Le jeu a changé : ${quoi} est introuvable, il faut mettre tests/outils.js à jour`);
  return src.replace(avant, apres);
}
const LIGNE_TEST = /window\.TS_TEST=[01];/, LIGNE_VENDEUR = /const VENDEUR=\{nom:'[^']*',adresse:'[^']*',mail:'[^']*',siret:'[^']*',mediateur:'[^']*'\}/;
const VENDEUR = (v) => `const VENDEUR={nom:'${v}',adresse:'${v}',mail:'${v}',siret:'${v}',mediateur:'${v}'}`;
// avant : avant la phase de test. test : pendant. apres : ventes ouvertes. vendeur : vendeur rempli mais TS_TEST oublié à 1
const PHASES = { avant: [0, ''], test: [1, ''], apres: [0, 'x'], vendeur: [1, 'x'] };

let nav;
const fermer = async () => { await nav?.close(); nav = null; };

// Faux serveur du jeu : des fiches en mémoire, partagées entre les téléphones d'un même test
function fauxServeur() { return { fiches: {} }; }
function scriptServeur(fiches) {
  const ecoute = { onSnapshot: () => () => {}, orderBy: () => ecoute, limit: () => ecoute };
  const db = {
    collection: () => ecoute,
    doc: (p) => ({
      onSnapshot: () => () => {},
      get: async () => { const v = fiches[p]; return { metadata: { fromCache: false }, exists: !!v, data: () => v && JSON.parse(JSON.stringify(v)) }; },
      set: async (r) => { fiches[p] = JSON.parse(JSON.stringify(r)); },
    }),
  };
  window.__fiches = fiches;
  window.claude = { use: async (n) => (n === 'db' ? db : n === 'user' ? { id: async () => 'joueur1', isOwner: async () => false } : null) };
}

class Telephone {
  // memoire : ce que le téléphone a déjà enregistré (clés ts_...). serveur : voir fauxServeur
  constructor(memoire = {}, serveur = null) { this.memoire = memoire; this.serveur = serveur; }

  async ouvrir(phase, date) {
    await this.fermer();
    nav ??= await chromium.launch();
    const [test, vendeur] = PHASES[phase];
    this.erreurs = []; this.dehors = [];
    this.ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, locale: 'fr-FR', timezoneId: 'Europe/Paris', serviceWorkers: 'block', reducedMotion: 'reduce' });
    await this.ctx.route('**/*', (r) => {
      const u = new URL(r.request().url());
      if (u.origin + '/' !== URL_JEU) { this.dehors.push(u.href); return r.abort(); }
      const nom = u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname.slice(1)), f = path.join(DOCS, nom);
      if (nom === 'serveur.js') return r.fulfill({ contentType: TYPES['.js'], body: '' }); // le vrai code de connexion n'est jamais chargé
      if (!f.startsWith(DOCS + path.sep) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
      const contentType = TYPES[path.extname(f)] || 'application/octet-stream';
      if (nom === 'langue.js') return r.fulfill({ contentType, body: change(fs.readFileSync(f, 'utf8'), LIGNE_TEST, `window.TS_TEST=${test};`, 'TS_TEST') });
      if (nom === 'boutique.js') return r.fulfill({ contentType, body: change(fs.readFileSync(f, 'utf8'), LIGNE_VENDEUR, VENDEUR(vendeur), 'VENDEUR') });
      return r.fulfill({ contentType, body: fs.readFileSync(f) });
    });
    const p = this.page = await this.ctx.newPage();
    p.setDefaultTimeout(10000);
    p.on('pageerror', (e) => this.erreurs.push(e.message));
    await p.clock.setFixedTime(new Date(date));
    await p.addInitScript((m) => { for (const k in m) localStorage.setItem(k, m[k]); }, this.memoire);
    if (this.serveur) await p.addInitScript(scriptServeur, this.serveur.fiches);
    await p.goto(URL_JEU);
    await p.waitForFunction(() => document.body.classList.contains('ok'));
    await this.pause();
    return this;
  }
  pause() { return this.page.waitForTimeout(150); } // laisse finir les petites tâches du jeu (setTimeout 0, faux serveur)

  // Ferme le jeu en gardant la mémoire du téléphone pour la prochaine ouverture
  async fermer() {
    if (!this.ctx) return;
    await this.pause();
    this.memoire = await this.page.evaluate(() => ({ ...localStorage }));
    if (this.serveur) this.serveur.fiches = await this.page.evaluate(() => window.__fiches);
    await this.ctx.close(); this.ctx = null;
    if (this.erreurs.length) throw Error('Erreur dans le jeu : ' + this.erreurs.join(' | '));
    if (this.dehors.length) throw Error('Le jeu a voulu joindre ' + this.dehors.join(', '));
  }
  lire(k) { return this.page.evaluate((k) => JSON.parse(localStorage.getItem('ts_' + k)), k); }
  ecrire(k, v) { return this.page.evaluate(([k, v]) => localStorage.setItem('ts_' + k, JSON.stringify(v)), [k, v]); }
  // Touche un bouton. Le clic est envoyé directement : pas besoin d'attendre la fin des animations
  async touche(sel) { await this.page.locator(sel).first().dispatchEvent('click'); }
  async menu() { await this.page.evaluate(() => { const b = document.querySelector('#modal:not([hidden]) [data-a=close]'); b?.click(); }); }
  // Achète un atout META comme avec le doigt : le choisir sur la carte puis toucher le bouton
  async atout(id) {
    await this.page.evaluate(() => { if (!META.on) META.open(); });
    await this.page.evaluate((i) => META.pick(i), id);
    await this.touche('#mBuy');
    await this.page.evaluate((i) => META.pick(i), id);
  }
  // Termine une partie META à cette vague
  partieMeta(vague, temps = vague * 30) { return this.page.evaluate(([wave, time]) => META.grant({ wave, time }), [vague, temps]); }
  // Tout ce que le joueur possède
  async bilan() {
    const [prog, meta, en, opts] = await Promise.all(['prog', 'meta', 'en', 'opts'].map((k) => this.lire(k)));
    const mo = prog.mo, tri = (l) => [...l].sort((a, b) => a - b);
    return {
      gemmes: prog.gem, vip: mo.vip, sansPub: mo.sp, builds: mo.bd, pass: mo.pass, energie: en?.n,
      objets: Object.fromEntries(['to', 'au', 'c', 'ti', 'ca', 'ef', 'cu', 'bf', 'bm'].map((k) => [k, tri(mo[k])])),
      portes: { tour: opts?.skin ?? 0, aura: mo.uau, couleur: mo.uc, titre: mo.ut, cadre: mo.uca, effet: mo.uef, curseur: mo.ucu },
      coffres: [mo.cb, mo.co], tours: tri(prog.sk), classe: [prog.rr, prog.g, prog.wins], solo: prog.solo,
      meta: meta && { eclats: meta.e, atouts: tri(meta.k), paliers: meta.lv, record: meta.bw, temps: meta.t, parties: meta.g },
      marques: [!!mo.tst, !!meta?.tst],
    };
  }
}
module.exports = { Telephone, fauxServeur, fermer };
