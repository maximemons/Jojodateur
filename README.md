# Jojodateur

Horloge et convertisseur pour le calendrier johanien, un calendrier décimal pour rire : 100 jours par mois, 100 mois par an. Pensé pour le téléphone, installable comme une appli (PWA). Fichiers statiques et service worker, sans serveur, sans compte, sans compilation : tout est calculé dans le navigateur et fonctionne hors ligne.

## Le calendrier johanien

- Le calendrier commence au **08/12/2025 à 12:09** (calendrier grégorien), qui correspond au **01/00/0000** johanien.
- **1 mois** = **100 jours**, **1 an** = **100 mois**, soit 10 000 jours par an.
- Le jour bascule chaque jour à **12:09** précises, pas à minuit : l'horloge avance d'un jour johanien en plein milieu de la journée réelle.
- Dans une date johanienne, **seule l'année peut être négative** (pour les dates antérieures au 08/12/2025) : le **jour** et le **mois** restent toujours des nombres positifs, de 00 à 99.

## Ce qu'on peut faire

- **Horloge** : date et heure johaniennes courantes, mises à jour chaque seconde.
- **Convertisseur** : choisir une date grégorienne (par défaut aujourd'hui) et voir son équivalent johanien ; copier le résultat.
- **Repères** : quelques correspondances et dates historiques connues en johanien.
- **Réglages** : afficher ou masquer les secondes de l'horloge, activer un bref éclat (et une vibration si l'appareil le permet) quand le jour bascule, réinitialiser ces réglages.

## Confidentialité

Tout est calculé dans ce navigateur : aucune date saisie n'est envoyée ni conservée sur un serveur. Seuls les réglages d'affichage sont gardés sur cet appareil (`localStorage`), rien d'autre.

## Lancer et héberger

Aucune installation : ce sont des fichiers statiques.

- En local : `npx serve .` puis `http://localhost:3000` (ou `python3 -m http.server`).
- En ligne : n'importe quel hébergement statique (GitHub Pages, Netlify, un serveur web…). Le service worker et l'installation demandent du HTTPS (ou `localhost`).

Après une mise à jour des fichiers, changer `VERSION` dans `sw.js` pour que les appareils récupèrent la nouvelle version.

## Structure

```
index.html
css/style.css
js/app.js             navigation par onglets, horloge, convertisseur, réglages
js/calendar-core.js   calcul du calendrier johanien : conversion de dates, horloge
js/store.js           stockage dans le navigateur : réglages d'affichage uniquement
sw.js                 service worker : hors ligne, cache de l'appli
manifest.webmanifest  installation sur l'écran d'accueil, raccourcis
icons/                icônes de l'appli
```

Données du navigateur (`localStorage`) :

```
jojo:prefs   { showSeconds, pulseOnFlip }
```
