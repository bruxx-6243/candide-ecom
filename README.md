# Candide Ecom

Projet d'apprentissage : integrer une API dans un front-end ecommerce reel.

La base technique est une page HTML statique avec Tailwind CSS v4 (CDN) et
`app.js`.

## Objectif

Pratiquer l'integration d'API dans un contexte ecommerce : appels `fetch`,
etats de chargement et d'erreur, rendu des produits, panier. Le code
d'integration vit dans `app.js`.  

- API utilisee : _a definir_

## Structure

- `index.html` — page principale, Tailwind charge via CDN
- `app.js` — logique JavaScript
- `styles.css` — CSS custom, charge apres Tailwind
- `.vscode/settings.json` — reglages editeur partages

## Lancer

Ouvrir `index.html` dans le navigateur, ou servir le dossier :

```bash
npx serve .
# ou
python -m http.server 8000
```

## Tailwind

Tailwind est charge depuis jsDelivr en version epinglee, protege par un
hash SRI (`integrity`) :

```html
<script
  src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3.5"
  integrity="sha384-7t++RelBZUKYuVklRj4VH35EUtPrDekGESbbngrE48HnxerJNvab7Fb1W+QhFvNa"
  crossorigin="anonymous"></script>
```

**Important** — le hash correspond a une version exacte. Pour changer de
version, il faut recalculer le hash, sinon le navigateur refuse d'executer
le script et Tailwind ne se charge pas du tout (echec silencieux, visible
seulement dans la console) :

```bash
curl -sL https://cdn.jsdelivr.net/npm/@tailwindcss/browser@<version> \
  | openssl dgst -sha384 -binary | openssl base64 -A
```

Ne pas utiliser une plage flottante (`@4`) avec un `integrity` : la
prochaine version 4.x servirait d'autres octets et casserait la page.

### Theme

Les variables de theme sont definies dans `index.html` :

| Variable | Valeur |
| --- | --- |
| `--color-brand` | `#0f172a` |
| `--color-accent` | `#4f46e5` |
| `--font-sans` | `Inter`, puis polices systeme |

### Editeur

Les at-rules Tailwind v4 (`@theme`, `@utility`, `@variant`) sont inconnues
du service CSS integre a VS Code, qui les signale en `css(unknownAtRules)`.
`.vscode/settings.json` desactive ce controle.

Pour l'autocompletion des classes et des variables de theme, installer
l'extension officielle **Tailwind CSS IntelliSense**
(`bradlc.vscode-tailwindcss`).

## Production

Le CDN est pratique en developpement : il compile le CSS dans le navigateur
a chaque chargement. Pour la production, installer Tailwind en local
(`npm install tailwindcss @tailwindcss/cli`), compiler le CSS et retirer le
`<script>` du CDN.
