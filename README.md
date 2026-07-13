# Musca Lab

Laboratoire d'expérimentation web — portfolio construit en **Vue 3 + Vite**.

Art génératif, data viz, 3D et typographie, dans une esthétique éditoriale
sombre (palette OKLCH, typographies Syne / Outfit / Space Mono).

## Stack

- **Vue 3** (`<script setup>`, Composition API)
- **Vue Router 4** (SPA multi-pages, lazy-loading des vues)
- **Vite 6** (build & dev server)
- **Zod** (validation du formulaire de contact)
- **EmailJS** (envoi du formulaire sans backend — optionnel)

## Démarrage

```bash
npm install
cp .env.example .env   # optionnel : configurer EmailJS
npm run dev            # http://localhost:5173
```

Scripts :

| Commande          | Rôle                                   |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Serveur de développement               |
| `npm run build`   | Build de production (`dist/`)          |
| `npm run preview` | Prévisualise le build                  |
| `npm run lint`    | ESLint (Vue + JS)                      |
| `npm run audit`   | Audit des dépendances de production    |

## Structure

```
src/
├── main.js               # point d'entrée
├── App.vue               # shell + transitions de route
├── router/               # définition des routes
├── views/                # pages (Home, Morpho, Article, 404)
├── components/           # sections & UI réutilisables
├── composables/          # animations (intro, scroll reveal, parallaxe)
├── schemas/              # schémas Zod (contact)
├── services/             # envoi du formulaire (EmailJS)
├── data/                 # contenu du site (projets, journal…)
└── assets/styles/        # tokens & styles de base
```

## Formulaire de contact

- Validation **Zod** côté client (`src/schemas/contact.js`) : longueurs
  bornées, email valide, honeypot anti-spam.
- Envoi via **EmailJS** si les variables `.env` sont présentes, sinon
  **mode démo** (validation complète, aucun envoi réel).

Pour activer l'envoi réel :

1. Créer un compte [EmailJS](https://www.emailjs.com/), un service et un
   template avec les variables `from_name`, `reply_to`, `message`.
2. Renseigner `.env` (voir `.env.example`).
3. Côté dashboard EmailJS : restreindre au domaine de production et
   activer reCAPTCHA + rate-limiting.

## Sécurité

Bonnes pratiques appliquées :

- **CSP** stricte en `<meta>` (`index.html`) et en en-tête HTTP
  (`netlify.toml`) — `script-src 'self'`, `object-src 'none'`,
  `frame-ancestors 'none'`.
- **En-têtes HTTP** : HSTS, `X-Frame-Options: DENY`,
  `X-Content-Type-Options: nosniff`, `Referrer-Policy`,
  `Permissions-Policy`, COOP.
- **Pas de `v-html`** : tout le contenu dynamique est échappé par Vue.
- **Validation Zod** + honeypot anti-bot sur le formulaire.
- **Liens externes** en `rel="noopener noreferrer"`.
- **Secrets** hors du dépôt (`.env` ignoré ; `.env.example` documenté).
  Les clés EmailJS sont publiques par nature — la protection réelle se
  fait côté service (domaine autorisé, CAPTCHA).
- `npm run audit` pour surveiller les vulnérabilités des dépendances.

### Déploiement hors Netlify (nginx)

Si tu n'utilises pas Netlify, applique les mêmes en-têtes, par exemple :

```nginx
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://api.emailjs.com; frame-ancestors 'none'; object-src 'none'" always;
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;

# SPA fallback
location / { try_files $uri $uri/ /index.html; }
```
