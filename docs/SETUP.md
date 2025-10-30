Configuration et installation — SEnIMMO

Ce document décrit la configuration détaillée pour lancer le projet en local.

Prérequis

- Node.js 18+ (recommandé)
- npm ou pnpm
- PostgreSQL pour la base de données (ou SQLite pour tests locaux)

Variables d'environnement

Créez un fichier `.env` à la racine et adaptez :

```env
# Exemple (Postgres)
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/immobilier"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="une_chaine_longue_pour_nextauth"
# Optionnel - pour Mapbox
NEXT_PUBLIC_MAPBOX_TOKEN=""
```

Pour les tests, un `.env.test` peut contenir :

```env
DATABASE_URL="file:./dev.test.db"
NEXTAUTH_URL="http://localhost:3000"
```

Installation & Prisma

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
# ou pour pousser le schema sans migration
npx prisma db push
```

Seed

```bash
npx tsx scripts/seed.ts
```

Démarrage

```bash
npm run dev
# build
npm run build
npm run start
```

Tests

```bash
npm run test
```

Notes carte / géolocalisation

- La carte sur la page détail utilise `react-leaflet` + `leaflet` (OpenStreetMap).
- Pour Mapbox : définir `NEXT_PUBLIC_MAPBOX_TOKEN`.
- Pour des coordonnées précises, ajoutez `latitude`/`longitude` au modèle `Annonce` et migrez.

Fichiers importants

- `src/app/` — pages (App Router)
- `components/` — composants UI
- `prisma/schema.prisma` — schema
- `scripts/seed.ts` — seed

Dépannage

- Si erreurs CSS liées à `@import`:

```bash
rm -rf .next
npm run dev
```

Si vous voulez que j'ajoute les champs `latitude`/`longitude`, que je passe à Mapbox ou que j'ajoute une carte globale avec clustering, dites lequel et je l'implémente.
