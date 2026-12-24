# Garage Bigotte, maquette
Site statique. Local : `npx serve .` puis http://localhost:3000. En ligne : `npx vercel --prod`.
Photos : au déploiement, `scripts/fetch-images.mjs` télécharge des photos libres (Wikimedia Commons, ou Pexels avec `PEXELS_API_KEY`) : spec-1 à 3 et atelier-1 à 3 dans `img/`. Crédits : `img/CREDITS.txt`.
Photos du garage : dépose les mêmes noms dans `img/` et retire le `buildCommand` de `vercel.json`. Sans photo, des visuels dessinés s'affichent.
