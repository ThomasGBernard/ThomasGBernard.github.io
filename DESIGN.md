# Règles de mise en forme du site

À lire avant tout changement de mise en page ou ajout de contenu.

## Typographie

- Google Sans partout : « Google Sans Medium » pour les titres, « Google Sans Regular » pour le texte. « Google Sans Bold » est réservé au grand titre de l'accueil.
- Titre de page : 44 px (32 px sur mobile). Le grand titre de l'accueil garde sa propre taille.
- Titre de section : 36 px (26 px sur mobile).
- Toute nouvelle page déclare sa police : sans cela, le navigateur affiche la police système.

## Mise en page

- Couleurs prises dans le thème (`src/theme.js`), sans nouvelle teinte ajoutée au cas par cas.
- Carte pour un contenu détaillé (service, cas, expérience, diplôme) ; liste compacte pour des entrées d'une ou deux lignes (conférences). La section « Training » de la page About reste en carte.
- Sur mobile (768 px et moins), titres de page, titres de section et textes courants alignés à gauche.
- En-tête sur une seule ligne dès 320 px de large.
- Accueil sur mobile : photo, titre et bouton principal sur le premier écran (référence 375 × 812 px).

## Contenu

- Portfolio : projets réels. Services : offres et exemples fictifs.
- Page Services courte ; les conditions (retours, suppléments) vont dans l'offre écrite.
- Une information secondaire tient en une ligne ou deux.
- Un seul formulaire de contact (`EnquiryForm`), réutilisé partout.

## Vérification avant publication

- Contrôler à 375 px et sur grand écran, en anglais et en italien.
- Aucun débordement horizontal ; `npm run check-i18n` passe.
- Montrer le résultat en local et publier après accord.
