# 🇸🇳 SEnIMMO - L'immobilier au Sénégal

**SEnIMMO** est la plateforme de référence pour l'immobilier au Sénégal. Une application Next.js moderne avec un design aux couleurs du drapeau sénégalais et un système d'authentification complet par rôles.Application Immobilière avec Authentification

Une application Next.js complète pour la gestion immobilière avec système d'authentification par rôles.

## Hierarchie des Rôles
- **Admin** : Gère les utilisateurs (agents et clients), supervise la plateforme.
- **Agent** : Publie et gère des annonces immobilières, répond aux questions des clients.
- **Client** : Recherche des annonces, pose des questions aux agents.

## Structure détaillée du projet

Ci-dessous l'arborescence enrichie basée sur l'état actuel du dépôt. Elle met en évidence les dossiers et fichiers importants que j'ai ajoutés ou modifiés.

```plaintext
immobilier-app/
├─ .next/                        # build (généré)
├─ node_modules/
├─ public/
│  ├─ images_annonces/           # Images des annonces (seed utilise ce dossier)
│  ├─ file.svg
│  ├─ SENIMMO.png
│  └─ ...
├─ prisma/
│  ├─ dev.db                     # sqlite dev (si présent)
│  ├─ schema.prisma              # modèle de données
│  └─ migrations/                # migrations Prisma
├─ scripts/
│  └─ seed.ts                    # script d'initialisation de la BDD
├─ components/
│  ├─ AnnonceForm.tsx
│  ├─ AnnonceFilters.tsx
│  ├─ AnnonceQuestions.tsx
│  ├─ DiapoImages.tsx
│  ├─ MapView.tsx                # composant client pour Leaflet
│  ├─ Navbar.tsx
│  ├─ QuestionForm.tsx
│  └─ SessionProvider.tsx
├─ src/
│  └─ app/
│     ├─ api/
│     │  ├─ auth/                 # NextAuth routes ([...nextauth]) 
│     │  ├─ questions/            # POST /api/questions, PATCH /api/questions/[id]
│     │  ├─ agent/                # endpoints pour agents (photos, annonces)
│     │  └─ upload/               # upload d'images et profile
│     ├─ admin/                   # pages d'administration
│     ├─ agent/                   # pages réservées aux agents (annonces, edit)
│     ├─ annonces/                # listing et détail des annonces
│     │  ├─ page.tsx
│     │  └─ [id]/page.tsx         # page détail (intègre MapView)
│     ├─ login/
│     ├─ register/
│     ├─ profile/                 # page profil utilisateur
│     ├─ lib/
│     │  ├─ auth.ts               # NextAuth options & callbacks
│     │  └─ prisma.ts             # instance Prisma client
│     ├─ layout.tsx
│     └─ globals.css
├─ docs/
│  └─ SETUP.md                    # instructions d'installation détaillées
├─ types/
│  └─ next-auth.d.ts              # extensions typage NextAuth
├─ .env.example                    # exemple de variables d'environnement (recommandé)
├─ package.json
├─ tsconfig.json
├─ next.config.ts
└─ README.md
```

Notes rapides
- Le dossier `src/app` suit le modèle App Router de Next.js : pages + routes API cohabitent.
- Les composants clients qui utilisent `window`/Leaflet déclarent `"use client"` en haut du fichier (`MapView`, `DiapoImages`, etc.).
- Les APIs sont protégées via `getServerSession(authOptions)` et vérifient la propriété `session.user.role` pour appliquer les règles (ADMIN/AGENT/USER).

Si vous voulez, je peux générer automatiquement un `tree` plus complet (fichiers et tailles) ou créer un `README` détaillé pour chaque dossier (par ex. `components/README.md`).

##  Comptes de Test

Utilisez ces comptes pour tester les différents rôles :

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| **Admin** | admin@immobilier.com | admin123 |
| **Agent** | papa.thiam@immobilier.com | tp240053 |
| **Agent** | lamine.kebe@immobilier.com | km233436 |
| **Client** | fatou.diallo@email.com | user123 |
| **Client** | moussa.ba@email.com | user456 |

Pour la configuration détaillée et les commandes d'installation, voir `docs/SETUP.md`.


## Auteurs
- THIAM Papa & KEBE Lamine
  
## Licence
MIT License. Voir le fichier [LICENSE](LICENSE) pour plus de détails.