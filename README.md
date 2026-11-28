# MAISON AUREL — Haute Parfumerie (Paris · Dakar · Abidjan)

Site vitrine & e-commerce de parfumerie haute gamme conçu comme démonstrateur commercial premium (*architecture e-commerce 10 000 \$*) pour convaincre les commerçants de moderniser leur boutique en ligne.

## Fonctionnalités clés

- **Direction Artistique Luxe (Obsidienne & Or Champagne)** : Préloader rideau de soie, typographie éditoriale (*Cormorant Garamond*, *Plus Jakarta Sans*, *JetBrains Mono*), grain pellicule subtil et micro-interactions fluides (*Framer Motion*).
- **Hero Cinématique Animé** : Effet Ken Burns fluide, parallaxe 3D interactive à la souris, rayons solaires volumétriques, reflets ambrés pulsants, volutes d'encens d'oud et particules d'or animées.
- **Collection Studio (8 Créations)** : Flacons photographiés en studio, filtres par famille olfactive, recherche par note (*oud, rose, safran, vanille, néroli...*), favoris et aperçu rapide (*Quick View*).
- **Diagnostic Olfactif Interactif (IA)** : Questionnaire animé en 3 étapes qui recommande le parfum signature le plus adapté avec score d'affinité.
- **Atelier de Gravure Dorée en Temps Réel** : Prévisualisation live de la gravure (prénom, initiales, date) directement sur le flacon, choix de police et finition (*Or 24K* / *Obsidienne*).
- **Page Produit Haute Couture** : Galerie multi-vues + zoom lightbox, formats `50 ml` / `100 ml` / `200 ml`, pyramide olfactive animée, coffret cadeau manuscrit, avis vérifiés et barre d'achat sticky.
- **Paiement Sécurisé Wave & Orange Money** :
  - **Wave** : Notification Push App + QR Code Wave dynamique avec compte à rebours.
  - **Orange Money** : Code USSD adapté par pays (Sénégal `#144#391#`, Côte d'Ivoire `#144*82#`, Mali, Burkina Faso, Cameroun) + saisie OTP 4 chiffres et mode démo instantané.
  - **Carte Bancaire (Visa / Mastercard)** avec aperçu carte métallique en direct & **Paiement à la livraison**.
  - **Confirmation & Reçu Officiel Imprimable (PDF)** + suivi coursier VIP en 4 étapes.
- **Multi-Devises FCFA / EUR** et **Codes Promo** (`AUREL10`, `VIP2026`, `DAKAR`).
- **Dossier Démo Commerçant Intégré** : Tiroir ROI *Avant / Après* et remplissage panier démo en 1 clic.

## Installation & Lancement

```bash
npm install
npm run dev
```

Pour générer le build de production :

```bash
npm run build
```

## Stack Technique

- React 19 + TypeScript + Vite 6
- Tailwind CSS v4
- Framer Motion
- React Router v7 + Lucide Icons
