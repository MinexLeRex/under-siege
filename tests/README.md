# Tests du jeu

Ces tests ouvrent le vrai jeu (`docs/`) dans un navigateur et jouent un joueur **avant**, **pendant** et **après** la phase de test. Ils ne modifient ni `docs/` ni `maj/` et ne joignent jamais les serveurs : tout est simulé.

- Lancer : `cd tests && npm ci && npx playwright install chromium && npm test`
- Les lignes **BUG** décrivent ce que le jeu devrait faire. Elles échouent aujourd'hui sans bloquer.
- Avant d'ouvrir les ventes : `STRICT=1 npm test`, ou sur GitHub *Actions > Tests > Run workflow* en cochant la case. Tout doit être vert.
- Tester une autre copie du jeu : `JEU=/chemin/du/dossier npm test`

Si un test dit « Le jeu a changé », c'est que `TS_TEST` ou `VENDEUR` est écrit autrement : mettre `outils.js` à jour.
