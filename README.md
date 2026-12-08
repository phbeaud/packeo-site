# Packeo — Site vitrine

Site bilingue (FR/EN) pour Packeo — emballage au prix manufacturier direct.
En ligne : **https://packeo.ca**

Construit avec **Vite + React 19 + Tailwind CSS 3**.

## Développement local

```bash
npm install
npm run dev
```

→ http://localhost:5173/ (redirige vers `/fr` ou `/en` selon la langue du navigateur)

## Structure

4 pages, chacune déclinée en français et en anglais :

| Route | Contenu |
| --- | --- |
| `/:lang` | Hero · Manifeste · Positionnement · Modèle d'affaires · Aperçu produits · Clientèles · Certifications · Contact |
| `/:lang/produits` | 7 familles de produits · Section pots en verre · Convoyeur animé |
| `/:lang/approche` | 4 leviers · Showcase vidéo · Opérations · Capacités |
| `/:lang/equipe` | Profils de l'équipe |

`:lang` vaut `fr` ou `en`. Tout le contenu vit dans `src/i18n/translations.js`,
en deux objets de structure identique — toute nouvelle clé doit être ajoutée
dans les deux.

## Déploiement

```bash
npm run deploy
```

Build la production puis publie `dist/` sur la branche `gh-pages`
(via le paquet `gh-pages`). GitHub Pages sert cette branche sur `packeo.ca`
— le domaine est fixé par `public/CNAME`.

⚠️ Ne jamais lancer deux `npm run deploy` en parallèle : les builds concurrents
s'écrasent dans `dist/` et la publication échoue.

⚠️ Après un déploiement, GitHub Pages met `index.html` en cache côté CDN.
Pour vérifier une mise à jour : `https://packeo.ca/fr/produits?v=2` ou une
fenêtre de navigation privée. Un simple `Cmd+Shift+R` ne suffit pas toujours.

## Formulaire de contact

`src/components/Contact.jsx` envoie les soumissions à **Web3Forms**.
La clé d'accès (`WEB3FORMS_ACCESS_KEY`) est publique par design du service :
elle vit dans le bundle client, ce n'est pas un secret. Les demandes arrivent
dans `info@packeo.ca`.

## Images

Les photos vivent dans `public/images/` et sont référencées par chemin
depuis les composants. Quand une image est absente ou échoue à charger,
le composant affiche automatiquement un pictogramme de marque à la place
(voir `src/components/Pictograms.jsx`) — aucune image cassée n'est jamais
montrée au visiteur.

Avant d'ajouter une photo, la redimensionner :

```bash
sips -Z 1200 -s format jpeg -s formatOptions 82 source.png --out destination.jpg
```

## Stack

- React 19 · Vite · React Router 7
- Tailwind CSS 3 · police Inter (Google Fonts)
- Animations au scroll via IntersectionObserver (`src/hooks/useReveal.js`)
- SEO par page via `src/hooks/useSEO.js` (meta, Open Graph, hreflang, JSON-LD)
