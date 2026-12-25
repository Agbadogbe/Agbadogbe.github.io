# Portfolio d'Imhotep Kakpo

Site personnel : [agbadogbe.github.io](https://agbadogbe.github.io)

Site statique en HTML, CSS et JavaScript, sans framework ni étape de build.

- `index.html` : accueil (stage recherché, simulation du proxy d'EPICS Viewer, projets, parcours, compétences, assistant 3D)
- `epics-viewer.html`, `parcops.html`, `securite.html` : études de cas
- `404.html` : page affichée pour une adresse inconnue
- `assets/site.css` et `assets/site.js` : styles et interactions de toutes les pages
- `assets/img/` et `assets/video/` : captures des projets et démonstration de ParcOps
- `fonts/` : Archivo (licence SIL Open Font)
- `CV_Imhotep_KAKPO.pdf` : CV

L'avatar 3D utilise three.js (r128), chargé depuis cdnjs quand l'assistant approche de l'écran.

Pour voir le site en local :

```bash
python3 -m http.server 4173
```

Déploiement : GitHub Pages, branche `main`.
