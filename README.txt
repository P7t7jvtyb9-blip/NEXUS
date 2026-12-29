NEXUS — prototype installable

CONTENU
- Interface mobile responsive inspirée d'une esthétique premium sombre.
- Navigation Accueil, Explorer, Ma mémoire, Profil.
- Ajout de notes, projets et idées.
- Recherche locale, favoris, historique et statistiques.
- Export JSON de vos données.
- Base PWA : manifest + service worker.

IMPORTANT
Cette première version est un prototype local : les données sont enregistrées dans le navigateur de cet appareil (localStorage). Elles ne sont PAS encore synchronisées avec le cloud et ChatGPT ne peut pas encore les consulter. Ne stockez pas de données sensibles dans cette version.

POUR PUBLIER
1. Décompressez le ZIP.
2. Créez un dépôt GitHub nommé nexus.
3. Importez tous les fichiers à la racine du dépôt.
4. Dans Settings > Pages, choisissez Deploy from a branch, puis main et / (root).
5. Ouvrez l'adresse GitHub Pages sur iPhone dans Safari, puis Partager > Sur l'écran d'accueil.

PROCHAINES ÉTAPES
- Créer un compte et un projet Supabase.
- Ajouter authentification et base de données distante.
- Ajouter sauvegardes, règles de sécurité et synchronisation multi-appareils.
- Ajouter une intégration sécurisée entre NEXUS et ChatGPT (serveur/API ou connecteur compatible).
- Ajouter l'IA et l'automatisation après sécurisation des données.

Ne mettez jamais de clé secrète Supabase ou de clé API dans app.js ou dans un dépôt public.
