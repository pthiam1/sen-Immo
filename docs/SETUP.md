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

Dépendances (extrait de package.json) 

```json
 "dependencies": {
    "@auth/prisma-adapter": "^2.10.0",
    "@next-auth/prisma-adapter": "^1.0.7",
    "@prisma/client": "^6.16.3",
    "@types/bcryptjs": "^2.4.6",
    "@types/leaflet": "^1.9.21",
    "bcryptjs": "^3.0.2",
    "leaflet": "^1.9.4",
    "next": "15.5.4",
    "next-auth": "^4.24.11",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "react-leaflet": "^5.0.0",
    "sonner": "^2.0.7"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@tailwindcss/postcss": "^4",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^14.6.1",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@types/testing-library__react": "^10.0.1",
    "@vitejs/plugin-react": "^5.1.0",
    "eslint": "^9",
    "eslint-config-next": "15.5.4",
    "jsdom": "^27.0.1",
    "prisma": "^6.16.3",
    "tailwindcss": "^4",
    "tsx": "^4.20.6",
    "typescript": "^5",
    "vitest": "^4.0.5",
    "whatwg-fetch": "^3.6.20"
  }
}
```

Notes carte / géolocalisation

- La carte sur la page détail utilise `react-leaflet` + `leaflet` (OpenStreetMap).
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


Si vous voulez que j'ajoute les champs `latitude`/`longitude`, que je passe à Mapbox ou que j'ajoute une carte globale avec clustering, dites lequel et je l'implémente.
