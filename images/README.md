# Images du site

Les chemins réellement utilisés sont définis **dans les composants**, pas ici.
Pour savoir quelle image sert où, chercher `images/` dans :

- `src/components/Produits.jsx` — les 7 cartes de familles de produits
- `src/components/Clienteles.jsx` — les 3 cartes de segments
- `src/components/Equipe.jsx` — les portraits (mappés par nom)
- `src/components/Hero.jsx` et `Showcase.jsx` — visuels de fond

## Si une image manque

Rien ne casse : le composant bascule sur un pictogramme de marque
(`src/components/Pictograms.jsx`) ou sur les initiales pour un portrait.
C'est voulu — mais ça veut aussi dire qu'une image mal nommée disparaît
en silence. Vérifier le rendu après ajout.

## Avant d'ajouter une photo

Toujours redimensionner et recompresser :

```bash
sips -Z 1200 -s format jpeg -s formatOptions 82 source.png --out destination.jpg
```

Une photo d'appareil non traitée pèse 1 à 2 Mo et porte ses métadonnées EXIF ;
après traitement elle tombe sous 300 Ko. Utiliser un nom de fichier descriptif
(`sacs-kraft.jpg` et non `IMG_4821.jpg`) : c'est lu par les moteurs de recherche.
