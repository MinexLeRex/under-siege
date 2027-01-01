// Que devient un joueur quand la phase de test se termine ?
// Les tests marqués BUG décrivent ce que le jeu DEVRAIT faire : ils échouent aujourd'hui, mais ne bloquent pas.
// Avec STRICT=1, ils bloquent aussi : c'est le contrôle à lancer juste avant d'ouvrir les ventes.
const { test, after } = require('node:test'), assert = require('node:assert/strict');
const { Telephone, fauxServeur, fermer } = require('./outils.js');
const bug = { todo: process.env.STRICT === '1' ? false : 'à corriger avant d’ouvrir les ventes' };
after(fermer);

const J1 = '2027-02-10T12:00:00Z', J2 = '2027-02-12T12:00:00Z', MARS = '2027-03-05T12:00:00Z';
const jours = (date, n) => Date.parse(date) + n * 864e5, suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const memoire = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => ['ts_' + k, JSON.stringify(v)]));
const NEUF = () => memoire({ deb: 9, prog: { name: 'Nouveau' } });
// Un joueur d'avant la phase de test, avec de vrais achats
const ANCIEN = (mo = {}) => memoire({
  deb: 9, opts: { d: 0, snd: 0, skin: 17, num: 1 }, en: { n: 40, t: Date.parse(J1), m: 100 },
  prog: {
    name: 'Ancien', sk: [0, 1], best: [30, 12], wins: 4, rr: 700, g: 12, gem: 1234, solo: { bw: 42, t: 1300, g: 15 },
    mo: { vip: jours(J1, 10), to: [2], au: [0], uau: 0, c: [0, 3], uc: 3, ti: [0, 2], ut: 2, ca: [1], uca: 1, ef: [0], uef: 0, cu: [], bf: [9], bm: [40], bd: 1, cb: 2, co: 1, pass: { s: 2, xp: 800, pr: 1, f: suite(1, 10), p: suite(1, 10), b: 0 }, ...mo },
  },
  meta: { e: 500, k: ['cœur', 'N1'], lv: { N1: 2 }, bw: 21, t: 700, g: 6 },
});
async function prepare(mem, serveur) { const t = new Telephone(mem, serveur); await t.ouvrir('avant', J1); return [t, await t.bilan()]; }
// Le nouveau joueur ne doit rien avoir de payant
function rienDePayant(b) {
  assert.deepEqual(b.objets, { to: [], au: [], c: [0], ti: [0], ca: [], ef: [], cu: [], bf: [], bm: [] });
  assert.deepEqual([b.vip, b.sansPub, b.builds, b.pass.pr, b.portes.tour], [0, 0, 0, 0, 0]);
  assert.deepEqual(b.marques, [false, false]);
}

test('pendant la phase de test, tout est débloqué', async () => {
  const [t] = await prepare(NEUF());
  await t.ouvrir('test', J1);
  const b = await t.bilan();
  assert.equal(b.objets.au.length, 22); assert.equal(b.objets.to.length, 11); assert.equal(b.pass.pr, 1); assert.ok(b.vip > Date.parse(J1));
  await t.page.evaluate(() => META.open());
  assert.match(await t.page.locator('#mE').innerText(), /∞/);
  await t.fermer();
});

for (const fin of ['apres', 'vendeur']) test(`un ancien joueur retrouve exactement ses biens (fin par ${fin === 'apres' ? 'TS_TEST retiré' : 'vendeur rempli'})`, async () => {
  const [t, avant] = await prepare(ANCIEN());
  assert.deepEqual(avant.objets.to, [2]); assert.equal(avant.gemmes, 1234); // le départ est bien celui voulu
  await t.ouvrir('test', J1); await t.ouvrir('test', J1); // deux lancements pendant la phase
  assert.equal((await t.bilan()).objets.to.length, 11);
  await t.ouvrir(fin, J1);
  assert.deepEqual(await t.bilan(), avant);
  await t.ouvrir(fin, J1); // rien ne bouge au lancement suivant
  assert.deepEqual(await t.bilan(), avant);
  await t.fermer();
});

test('ancien joueur : arbre META, record et éclats reviennent, même après une remise à zéro', async () => {
  const [t, avant] = await prepare(ANCIEN());
  await t.ouvrir('test', J1);
  await t.atout('N1'); // éclats illimités
  await t.partieMeta(90); // record pendant le test
  await t.page.evaluate(() => META.reset());
  for (const i of ['cœur', 'P1', 'P1', 'P1']) await t.atout(i);
  const p = await t.bilan(); assert.deepEqual(p.meta.atouts.sort(), ['P1', 'cœur']); assert.equal(p.meta.record, 90);
  await t.ouvrir('apres', J1);
  const m = (await t.bilan()).meta;
  assert.deepEqual([m.atouts, m.paliers, m.record, m.temps], [avant.meta.atouts, avant.meta.paliers, 21, 700]);
  assert.equal(m.eclats, 500 + 90 * 91); // les éclats gagnés en jouant sont gardés
  await t.fermer();
});

test('joueur arrivé pendant la phase de test : ne garde rien de payant, ni arbre, ni record', async () => {
  const t = new Telephone(NEUF());
  await t.ouvrir('test', J1);
  await t.atout('cœur'); await t.atout('N1');
  await t.partieMeta(60);
  await t.touche('#bShop'); await t.touche('[data-b=tgem]'); await t.touche('[data-g=gem80]'); // pack de gemmes gratuit
  await t.page.evaluate(() => { const o = JSON.parse(localStorage.ts_opts || '{}'); localStorage.ts_opts = JSON.stringify({ ...o, skin: 18 }); });
  await t.ouvrir('test', J2); await t.ouvrir('apres', J2);
  const b = await t.bilan();
  rienDePayant(b); assert.equal(b.gemmes, 0);
  assert.deepEqual([b.meta.atouts, b.meta.paliers, b.meta.record, b.meta.parties, b.meta.eclats], [[], {}, 0, 1, 60 * 61]);
  await t.fermer();
});

test('après la phase, la boutique n’est plus gratuite', async () => {
  const t = new Telephone(NEUF());
  await t.ouvrir('test', J1); await t.ouvrir('apres', J1);
  await t.touche('#hEn'); await t.touche('[data-g=r25]'); await t.pause();
  const b = await t.bilan(); rienDePayant(b); assert.equal(b.gemmes, 0);
  assert.ok((await t.page.evaluate(() => JSON.parse(localStorage.ts_en || '{"n":100}').n)) <= 100);
  await t.page.evaluate(() => META.open());
  assert.doesNotMatch(await t.page.locator('#mE').innerText(), /∞/);
  await t.fermer();
});

test('ce qui est gagné sur la ligne gratuite du pass pendant le test est gardé', async () => {
  const t = new Telephone(NEUF());
  await t.ouvrir('test', J1);
  const p = await t.lire('prog'); p.mo.pass.xp = 80 * 5; await t.ecrire('prog', p);
  await t.ouvrir('test', J1);
  await t.touche('#bPass'); await t.touche('[data-b=pg2_0]'); await t.touche('[data-b=pg3_0]'); // 5 gemmes, puis un cadre
  await t.ouvrir('apres', J1);
  const b = await t.bilan();
  assert.deepEqual([b.gemmes, b.objets.ca, b.pass.f, b.pass.pr], [5, [0], [2, 3], 0]);
  await t.fermer();
});

test('la phase se termine un autre mois : le pass premium gratuit ne donne rien', async () => {
  const t = new Telephone(NEUF());
  await t.ouvrir('test', J1);
  const p = await t.lire('prog'); p.mo.pass.xp = 80 * 30; p.mo.pass.f = suite(1, 30); await t.ecrire('prog', p);
  await t.ouvrir('apres', MARS);
  await t.touche('#bPass'); // le changement de saison se fait ici
  const b = await t.bilan(); rienDePayant(b); assert.equal(b.gemmes, 0);
  await t.fermer();
});

// Chaque scénario joue d'abord la phase de test (cette partie doit toujours réussir), puis vérifie le point BUG.
test('pass premium gratuit', async (x) => {
  const t = new Telephone(NEUF());
  await t.ouvrir('test', J1);
  const p = await t.lire('prog'); p.mo.pass.xp = 80 * 30; p.mo.pass.f = suite(1, 30); await t.ecrire('prog', p);
  await t.ouvrir('test', J1);
  await t.touche('#bPass'); await t.touche('[data-b=pall]');
  assert.deepEqual((await t.bilan()).pass.p, suite(1, 30));
  await t.ouvrir('apres', J1);
  const b = await t.bilan(); await t.fermer();
  await x.test('BUG 1 : ses cadeaux ne doivent pas rester', bug, () => { rienDePayant(b); assert.equal(b.gemmes, 0); assert.deepEqual(b.coffres, [0, 0]); });
  await x.test('BUG 1 : le joueur qui achète ensuite le pass doit pouvoir prendre ces cadeaux', bug, () => assert.deepEqual(b.pass.p, []));
});

test('pass premium gratuit, quand le mois change pendant la phase de test', async (x) => {
  const t = new Telephone(NEUF());
  await t.ouvrir('test', J1);
  const p = await t.lire('prog'); p.mo.pass.xp = 80 * 30; p.mo.pass.f = suite(1, 30); await t.ecrire('prog', p);
  await t.ouvrir('test', MARS); await t.ouvrir('apres', MARS);
  const b = await t.bilan(); await t.fermer();
  assert.equal(b.pass.s, 3);
  await x.test('BUG 1 bis : ses cadeaux ne doivent pas rester', bug, () => { rienDePayant(b); assert.equal(b.gemmes, 0); });
});

test('vrai pass premium acheté avant : ses cadeaux pris pendant le test sont gardés', async () => {
  const t = new Telephone(ANCIEN({ pass: { s: 2, xp: 80 * 30, pr: 1, f: suite(1, 30), p: suite(1, 29), b: 0 } }));
  await t.ouvrir('avant', J1); await t.ouvrir('test', J1);
  await t.touche('#bPass'); await t.touche('[data-b=pg30_1]'); // la tour du niveau 30
  await t.ouvrir('apres', J1);
  const b = await t.bilan(); await t.fermer();
  assert.deepEqual([b.objets.to, b.pass.pr, b.pass.p], [[2, 6], 1, suite(1, 30)]);
});

test('partie META commencée avec l’arbre gratuit', async (x) => {
  const t = new Telephone(ANCIEN());
  await t.ouvrir('test', J1);
  for (const i of ['P1', 'P1', 'P1', 'P1', 'P1', 'P2']) await t.atout(i);
  await t.touche('#mGo'); await t.pause(); // commence la partie ; le jeu l'enregistre
  assert.equal((await t.lire('mrun')).atouts, 4);
  await t.ouvrir('apres', J1);
  const r = await t.lire('mrun'); await t.fermer();
  await x.test('BUG 2 : elle ne doit pas continuer après', bug, () => assert.ok(!r || r.atouts <= 2, `la partie reprend avec ${r?.atouts} atouts alors que le joueur n'en possède que 2`));
});

test('énergie prise gratuitement', async (x) => {
  const [t, avant] = await prepare(ANCIEN());
  await t.ouvrir('test', J1);
  for (let i = 0; i < 10; i++) { await t.touche('#hEn'); await t.touche('[data-g=r100]'); await t.touche('[data-g=r100]'); await t.menu(); }
  assert.ok((await t.lire('en')).n >= 1000);
  await t.ouvrir('apres', J1);
  const n = (await t.lire('en')).n; await t.fermer();
  assert.ok(n >= avant.energie, 'le joueur ne perd pas son énergie');
  await x.test('BUG 3 : elle doit repartir', bug, () => assert.ok(n <= 100, `il reste ${n} énergies, avec ${avant.energie} au départ`));
});

test('classement META en ligne, même téléphone', async (x) => {
  const s = fauxServeur(), t = new Telephone(ANCIEN(), s);
  await t.ouvrir('avant', J1); await t.ouvrir('test', J1);
  assert.equal((await t.page.evaluate(() => window.__fiches))['meta/joueur1'].bw, 21);
  await t.partieMeta(90);
  await t.ouvrir('apres', J1);
  assert.equal((await t.bilan()).meta.record, 21); // sur le téléphone, le vrai record est revenu
  await t.fermer();
  await x.test('BUG 4 : le record de la phase de test ne doit pas y rester', bug, () => assert.equal(s.fiches['meta/joueur1'].bw, 21));
});

test('nouveau téléphone, ou jeu réinstallé, après la phase', async (x) => {
  const s = fauxServeur(), [t, avant] = await prepare(ANCIEN(), s);
  await t.ouvrir('test', J1);
  await t.page.evaluate(() => META.reset());
  for (const i of ['cœur', 'P1']) await t.atout(i);
  await t.partieMeta(90); await t.fermer();
  const t2 = new Telephone(NEUF(), s); // même joueur, autre téléphone
  await t2.ouvrir('apres', J1);
  const m = (await t2.bilan()).meta; await t2.fermer();
  assert.equal(m.eclats, 500 + 90 * 91);
  await x.test('BUG 5 : il doit retrouver le vrai arbre et le vrai record', bug, () => assert.deepEqual([m.atouts, m.record], [avant.meta.atouts, 21]));
});

test('cadeaux du pass premium gratuit pris avant la correction du jeu', async (x) => {
  const p = JSON.parse(NEUF().ts_prog);
  p.mo = { to: [6], ca: [2], pass: { s: 2, xp: 80 * 30, pr: 1, f: suite(1, 30), p: suite(1, 30), b: 0 }, tst: { vip: 0, sp: 0, bd: 0, pr: 2, l: [] } };
  const t = new Telephone({ ...NEUF(), ts_prog: JSON.stringify(p) });
  await t.ouvrir('apres', J1);
  const b = await t.bilan(); await t.fermer();
  assert.equal(b.pass.pr, 0);
  await x.test('BUG 1 ter : la tour et les objets déjà pris doivent repartir', bug, () => rienDePayant(b));
});
