# Héberger le site hors de Lovable — Garage Urso Angelo

Archive du code source complet, sans dépendances ni fichiers de génération.

## 1. Contenu de l'archive

| Élément | Rôle |
| --- | --- |
| `src/` | Pages (accueil, services, à propos, contact), en-tête, pied de page, styles, formulaire Tally |
| `src/data/garage.ts` | Coordonnées, horaires et services : la seule source de ces informations |
| `src/assets/` | Les 3 photos du site |
| `drizzle/migrations/` | Script de création de la table des demandes de rendez-vous |
| `public/` | Favicon et `robots.txt` |
| `package.json`, `bun.lock`, `tsconfig.json`, `vite.config.ts`, `eslint.config.js`, `vitest.config.ts` | Configuration, dépendances et scripts |
| `src/test/` | Tests (validation du formulaire, navigation) |

## 2. Lancer le site en local

```sh
npm install        # ou : bun install
npm run dev        # http://localhost:8080
npm run build      # build de production
npm run test       # tests
```

Prérequis : Node.js 20 ou plus récent.

## 3. Variables d'environnement

Copiez `.env.example` en `.env` et renseignez les valeurs de votre backend.
Sans ces variables, les pages s'affichent mais l'enregistrement des demandes
de rendez-vous échoue.

## 4. Backend : les demandes de rendez-vous

Le site écrit chaque demande dans une table `appointment_requests`.

- **Garder le backend actuel** : reprenez l'URL et les clés de votre backend
  Lovable Cloud dans Project Settings → Secrets, puis collez-les dans le `.env`.
- **Partir sur votre propre base** : créez un projet Supabase (ou tout Postgres
  compatible), puis exécutez le script
  `drizzle/migrations/0000_create_appointment_requests.sql` et renseignez les
  nouvelles clés dans le `.env`.

Les demandes déjà reçues restent dans le backend actuel : exportez-les depuis
l'éditeur (More → Database → Manage → Settings → Export data) avant de couper
l'accès.

## 5. Mise en ligne

Le site n'est pas un simple site statique : il tourne avec un serveur
(TanStack Start). Le build produit un serveur `.output/` prêt pour Cloudflare
Workers, la cible par défaut du projet.

- **Cloudflare Pages / Workers** : fonctionne tel quel, aucune modification.
- **Vercel, Netlify, Node** : ajustez la cible de build dans `vite.config.ts`
  (option `nitro` / `preset`) pour la plateforme choisie, puis déployez le
  dossier de build et définissez les variables de l'étape 3 dans votre
  hébergeur.

## 6. Ce qui continue de fonctionner sans rien changer

- Le **formulaire Tally** de la page Contact : il est chargé depuis les serveurs
  de Tally, votre compte Tally suffit.
- Le **numéro de téléphone**, l'adresse et les horaires : présents dans le code.
- Les **photos** : incluses dans l'archive.
