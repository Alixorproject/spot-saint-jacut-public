# SPOT Saint-Jacut · TNT Kiteboards

Carte gratuite sans inscription. Choisis une zone, puis un spot. Déplace le curseur pour observer la variation des profondeurs estimées. Le bouton Maintenant revient à l’heure de Paris arrondie à cinq minutes.

Les simulations ne remplacent ni les tables de marée officielles ni les cartes de navigation.

## Repères de marée

Touche un trait, le sigle ou l’heure pour rejoindre la haute mer (HM) ou la basse mer (BM) à la minute affichée. Le repère sélectionné apparaît en jaune sur fond noir. Fais glisser le curseur pour parcourir la journée librement. Le plein écran conserve le même réglage.

## Mise à jour vers la V5
 
Depuis la V4, seuls index.html à la racine et st-jacut/index.html changent pour le fonctionnement du site. Saint-Jacut utilise WebGL 2 si disponible et conserve le rendu précédent en secours.

Dans le dépôt public existant, dépose le contenu décompressé à la racine en conservant les sous-dossiers. Vérifie que les fichiers water.js et tides.js sont à côté de index.html et que les deux sous-dossiers contiennent leurs pages mises à jour. Aucun changement de configuration de Pages n’est nécessaire.

## Publication indépendante

1. Crée un dépôt GitHub public vide, par exemple `spot-saint-jacut-public`. Garde le dépôt personnel privé et séparé.
2. Décompresse le ZIP. Dans le nouveau dépôt, utilise « Upload files » et dépose tout le contenu décompressé. Vérifie que `index.html` est à la racine, au même niveau que les dossiers `assets`, `st-jacut` et `authie-somme`. Valide avec « Commit changes ».
3. Dans Settings → Pages, choisis « Deploy from a branch », puis `main` et `/ (root)`. Clique sur Save.
4. Ouvre l’adresse indiquée dans Pages en navigation privée. Vérifie les trois zones, les fonds Plan et Satellite, le sélecteur de spot, le curseur, la courbe, le plein écran et les liens TNT sur téléphone et ordinateur.

Pour isoler aussi le stockage du navigateur, utilise un nom d’hôte différent si un autre site SPOT existe déjà sur le même domaine GitHub Pages. Deux chemins sur le même domaine partagent le stockage local.

[Guide GitHub Pages](https://docs.github.com/fr/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Test local

Depuis le dossier décompressé, exécute `python3 -m http.server 8000 --bind 127.0.0.1` puis ouvre http://127.0.0.1:8000/ dans un navigateur. Sous Windows, utilise `py` à la place de `python3`.

## Sources

Les fonds de carte nécessitent Internet et sont chargés directement auprès d’OpenStreetMap, Esri et EOX (Sentinel-2 cloudless 2025, données Copernicus modifiées). Les calculs sont effectués dans le navigateur. Données de relief Litto3D, marée de référence de Lancieux et coefficients sur la référence de Brest. Constantes de Berck et Cayeux issues du projet tide-projectio de perpective2410. Licence Leaflet incluse.
