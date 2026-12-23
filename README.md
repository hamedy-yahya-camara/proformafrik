# ProformAfrik – site web

Site vitrine de **ProformAfrik**, plateforme de formations professionnelles certifiantes 100 % en ligne et d'accompagnement pour étudier en France, dédiée aux talents africains et de la diaspora.

🔗 **Site en ligne :** https://hamedy-yahya-camara.github.io/proformafrik/

## Fonctionnalités

- Page d'accueil complète : accroche, parcours, formations, accompagnement Campus France, témoignages, FAQ, contact
- Catalogue des formations avec filtres par catégorie
- Contact WhatsApp avec messages pré-remplis selon la formation
- Navigation fluide entre les sections et les pages
- Page 404 personnalisée
- Design responsive (ordinateur, tablette, mobile)

## Stack technique

- **React Native** + **Expo** (SDK 58) avec **React Native Web**
- **Expo Router** (routage par fichiers)
- **TypeScript**
- **GitHub Actions** : vérification TypeScript, build et déploiement automatique sur **GitHub Pages** à chaque push sur `main`

## Structure

```
src/
  app/          pages (accueil, catalogue, 404)
  components/   sections et composants réutilisables
  constants/    couleurs, coordonnées de contact
  context/      navigation entre les sections
  data/         contenu : formations, FAQ, témoignages
```

## Lancer le projet en local

```bash
npm install
npm run web
```

Le site s'ouvre sur http://localhost:8081/proformafrik

## Auteur

Conçu et développé par **Hamedy Camara** – [GitHub](https://github.com/hamedy-yahya-camara) · [LinkedIn](https://www.linkedin.com/in/hamedy-yahya-camara/)
