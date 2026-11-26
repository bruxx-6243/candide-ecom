# Candide Ecom

Projet HTML statique vierge avec Tailwind CSS (CDN) et `app.js`.

## Structure

- `index.html` — page principale, Tailwind charge via CDN
- `app.js` — logique JavaScript
- `styles.css` — CSS custom (optionnel)

## Lancer

Ouvrir `index.html` dans le navigateur, ou servir le dossier :

```bash
npx serve .
# ou
python -m http.server 8000
```

## Note

Le CDN Tailwind est pratique en developpement. Pour la production, installer
Tailwind en local (`npm install tailwindcss @tailwindcss/cli`) et compiler le CSS.
