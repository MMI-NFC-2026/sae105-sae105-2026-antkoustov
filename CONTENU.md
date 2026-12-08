# Clé de 15 — le contenu du site

Tous les textes des sept pages, **exactement tels qu’ils sont dans ta maquette Figma** : copie-les sans les retaper, la typographie est déjà juste (apostrophes, espaces insécables avant « : », « ; », « ? »…).

Ce fichier donne aussi ce que les wireframes ne montrent pas en entier : toutes les cartes de la liste, les options des filtres, et pour chaque photo le fichier de `medias/` et ce qu’elle montre (de quoi écrire son `alt`). Les crédits des photos sont dans `CREDITS.md`.

## Les pages

| Page | Fichier | Dans la navigation |
|---|---|---|
| Accueil | `index.html` | Accueil |
| Liste | `ateliers.html` | Les ateliers |
| Fiche 1 | `atelier-crevaison.html` | — |
| Fiche 2 | `atelier-freins.html` | — |
| Présentation | `association.html` | L’association |
| Contact | `contact.html` | Contact et adhésion |
| Mentions légales | `mentions-legales.html` | Mentions légales |

## Sur toutes les pages

**En-tête**
- Logo : Clé de 15 (son pictogramme est dans la page Composants de ta maquette)
- Navigation : Les ateliers · L’association · Contact et adhésion · Mentions légales

**Pied de page**
- Clé de 15
- Atelier vélo participatif
- 14 rue de la Côte, 25200 Montbéliard
- mercredi 17 h – 20 h · samedi 9 h 30 – 12 h 30
- Courriel : bonjour@cle-de-15.fr
- Téléphone : 03 53 01 00 15
- Liens : Les ateliers · L’association · Contact et adhésion · Mentions légales
- © 2027 Clé de 15 — association loi 1901

## Accueil — `index.html`

**Accroche**
- Étiquette : Atelier vélo participatif
- Titre : Votre vélo, vos mains, nos outils.
- Chapô : Chaque semaine, des bénévoles vous aident à réparer vous-même votre vélo. Pas de devis, pas de jargon : on apprend en faisant.
- Bouton : Voir les prochains ateliers
- Photo : `medias/accroche.jpg` — un bénévole guide une jeune femme qui règle son vélo sur un pied d’atelier.

**La liste**
- Titre : Les prochains ateliers
- Intro : Gratuits pour les adhérents, 5 € sinon. Huit places par atelier : pensez à vous inscrire.
- Trois cartes :
  - **Réparer une crevaison**
    - Étiquette : Débutant
    - Ligne 1 : Sam. 16 janv. · 10 h – 12 h
    - Ligne 2 : L’atelier, Montbéliard
    - Photo : `medias/item-3-reparer-une-crevaison.jpg` — des démonte-pneus sur un pneu
  - **Régler ses freins à disque**
    - Étiquette : Intermédiaire
    - Ligne 1 : Mer. 20 janv. · 18 h – 20 h
    - Ligne 2 : L’atelier, Montbéliard
    - Photo : `medias/item-4-regler-ses-freins.jpg` — une clé Allen sur un étrier de frein
  - **Entretenir sa transmission**
    - Étiquette : Débutant
    - Ligne 1 : Sam. 23 janv. · 10 h – 12 h
    - Ligne 2 : L’atelier, Montbéliard
    - Photo : `medias/item-5-entretenir-sa-transmission.jpg` — une chaîne et un dérailleur huilés
- Bouton : Tous les ateliers de janvier

**Comment ça marche**
1. **Vous venez avec votre vélo** — Pendant une permanence ou un atelier, sans rendez-vous.
2. **Un bénévole vous guide** — Il explique, montre le geste, puis vous laisse faire.
3. **Vous repartez autonome** — Le vélo est réparé, et vous saurez refaire le geste chez vous.

**Témoignage**
- Citation : « J’ai changé mes plaquettes de frein moi-même. Je ne pensais pas en être capable. »
- Auteur : Inès, adhérente depuis 2025

**Appel final**
- Titre : Adhérer : 15 € par an
- Texte : L’adhésion donne accès aux permanences, aux ateliers et au prêt d’outils. Elle fait vivre l’association : le local, les outils, les pièces de réemploi.
- Bouton : Adhérer à l’association

## Les ateliers — `ateliers.html`

- Fil d’Ariane : Accueil  /  Les ateliers
- Titre : Les ateliers de janvier
- Intro : Chaque atelier dure deux heures et accueille huit personnes. Vous venez avec votre vélo, nous fournissons les outils. Gratuit pour les adhérents, 5 € sinon.

**Les filtres** — légende : Filtrer les ateliers
- Niveau ▾ : Tous · Débutant · Intermédiaire · Confirmé
- Mois ▾ : Janvier 2027 · Février 2027
- Bouton : Filtrer

- Compteur : 6 ateliers en janvier

**Les 6 cartes** (la maquette n’en montre que trois)
- **Dévoiler une roue**
  - Étiquette : Confirmé
  - Ligne 1 : Sam. 9 janv. · 10 h – 12 h
  - Ligne 2 : L’atelier, Montbéliard
  - Photo : `medias/item-1-devoiler-une-roue.jpg` — une roue de vélo sur un dévoileur
- **Bien éclairé, bien vu : l’hiver à vélo**
  - Étiquette : Débutant
  - Ligne 1 : Mer. 13 janv. · 18 h – 20 h
  - Ligne 2 : L’atelier, Montbéliard
  - Photo : `medias/item-2-bien-eclaire-bien-vu.jpg` — un vélo éclairé la nuit en ville
- **Réparer une crevaison**
  - Étiquette : Débutant
  - Ligne 1 : Sam. 16 janv. · 10 h – 12 h
  - Ligne 2 : L’atelier, Montbéliard
  - Photo : `medias/item-3-reparer-une-crevaison.jpg` — des démonte-pneus sur un pneu
- **Régler ses freins à disque**
  - Étiquette : Intermédiaire
  - Ligne 1 : Mer. 20 janv. · 18 h – 20 h
  - Ligne 2 : L’atelier, Montbéliard
  - Photo : `medias/item-4-regler-ses-freins.jpg` — une clé Allen sur un étrier de frein
- **Entretenir sa transmission**
  - Étiquette : Débutant
  - Ligne 1 : Sam. 23 janv. · 10 h – 12 h
  - Ligne 2 : L’atelier, Montbéliard
  - Photo : `medias/item-5-entretenir-sa-transmission.jpg` — une chaîne et un dérailleur huilés
- **Atelier libre : venez avec votre panne**
  - Étiquette : Tous niveaux
  - Ligne 1 : Mer. 27 janv. · 17 h – 20 h
  - Ligne 2 : L’atelier, Montbéliard
  - Photo : `medias/item-6-atelier-libre.jpg` — un atelier vélo animé, plusieurs personnes

## Fiche 1 — `atelier-crevaison.html`

- Fil d’Ariane : Accueil  /  Les ateliers  /  Réparer une crevaison
- Étiquette : Débutant
- Titre : Réparer une crevaison
- Chapô : Deux heures pour apprendre à démonter une roue, trouver la fuite, poser une rustine et regonfler à la bonne pression.
- Photo : `medias/item-3-reparer-une-crevaison.jpg` — des démonte-pneus sur un pneu
  - Légende : Les démonte-pneus : toujours deux, jamais un tournevis.

**Infos pratiques**
- Date : samedi 16 janvier 2027
- Horaire : 10 h – 12 h
- Lieu : L’atelier, 14 rue de la Côte, Montbéliard
- Places : 8, il en reste 3
- Tarif : gratuit pour les adhérents, 5 € sinon
- Bouton : S’inscrire à cet atelier

**Ce que vous allez apprendre**
- Démonter et remonter une roue sans abîmer la jante
- Trouver la fuite, même minuscule
- Poser une rustine qui tient
- Choisir la bonne pression pour votre pneu

**À apporter**

Votre vélo, et une chambre à air de rechange si vous en avez une. Les outils sont fournis.

**En images**
- Photo : `medias/galerie-1.jpg` — un bénévole et une adhérente à l’atelier
- Photo : `medias/galerie-2.jpg` — l’atelier vu d’ensemble, en soirée

**Un autre atelier ?**
- **Régler ses freins à disque**
  - Étiquette : Intermédiaire
  - Ligne 1 : Mer. 20 janv. · 18 h – 20 h
  - Ligne 2 : L’atelier, Montbéliard
  - Photo : `medias/item-4-regler-ses-freins.jpg` — une clé Allen sur un étrier de frein

## Fiche 2 — `atelier-freins.html`

- Fil d’Ariane : Accueil  /  Les ateliers  /  Régler ses freins à disque
- Étiquette : Intermédiaire
- Titre : Régler ses freins à disque
- Chapô : Un frein qui frotte, qui couine ou qui freine mal se règle presque toujours en dix minutes. Encore faut-il savoir où regarder.
- Photo : `medias/item-4-regler-ses-freins.jpg` — une clé Allen sur un étrier de frein
  - Légende : Recentrer l’étrier : une clé Allen de 5, et de la patience.

**Infos pratiques**
- Date : mercredi 20 janvier 2027
- Horaire : 18 h – 20 h
- Lieu : L’atelier, 14 rue de la Côte, Montbéliard
- Places : 8, il en reste 5
- Tarif : gratuit pour les adhérents, 5 € sinon
- Bouton : S’inscrire à cet atelier

**Ce que vous allez apprendre**
- Reconnaître un frein mécanique d’un frein hydraulique
- Recentrer un étrier qui frotte
- Contrôler l’usure des plaquettes
- Savoir quand il faut purger (et quand il ne faut pas y toucher)

**À apporter**

Votre vélo, propre si possible : un disque gras ne freine plus. Les plaquettes de rechange sont vendues à prix coûtant.

**En images**
- Photo : `medias/galerie-1.jpg` — un bénévole et une adhérente à l’atelier
- Photo : `medias/galerie-2.jpg` — l’atelier vu d’ensemble, en soirée

**Un autre atelier ?**
- **Réparer une crevaison**
  - Étiquette : Débutant
  - Ligne 1 : Sam. 16 janv. · 10 h – 12 h
  - Ligne 2 : L’atelier, Montbéliard
  - Photo : `medias/item-3-reparer-une-crevaison.jpg` — des démonte-pneus sur un pneu

## L’association — `association.html`

- Fil d’Ariane : Accueil  /  L’association
- Titre : L’association
- Chapô : Depuis 2019, Clé de 15 apprend aux habitants du Pays de Montbéliard à réparer leur vélo eux-mêmes. Une centaine d’adhérents, quinze bénévoles, un local de 80 m².
- Vidéo : Un samedi matin à l’atelier — 1 min 30, sous-titrée (à trouver sur Pexels, recherche : « bicycle repair workshop »)

**Notre histoire**

Tout a commencé dans un garage prêté par une voisine, avec trois caisses à outils et une conviction : un vélo qui dort dans une cave est souvent un vélo qu’on ne sait pas réparer.

En 2021, la ville nous confie un ancien local commercial rue de la Côte. Nous y avons installé six postes de travail, un stock de pièces de réemploi et une bibliothèque de prêt d’outils.

**Citation**
- « On ne répare pas les vélos des gens. On leur apprend à le faire, et ça change tout. »
- — Martine Roux, cofondatrice

**L’équipe**
- Martine Roux — Présidente, cofondatrice
- Karim Benali — Mécanicien bénévole, responsable des ateliers
- Léa Morel — Coordinatrice

**Nos partenaires** (des partenaires fictifs : leurs logos sont à dessiner)
- Collectif Rayons de Soleil
- Fonds associatif Doubs Solidaire
- Épicerie La Musette
- Lycée des Deux-Rives

## Contact et adhésion — `contact.html`

- Fil d’Ariane : Accueil  /  Contact et adhésion
- Titre : Contact et adhésion
- Intro : Une question, une inscription, un vélo à donner ? Écrivez-nous : un bénévole vous répond sous 48 heures.

**Le formulaire**
- Nom
- Courriel — aide : Pour vous répondre — jamais transmis.
- Téléphone (facultatif)
- Objet ▾ : Adhésion · Inscription à un atelier · Don de vélo · Autre
- Message
- Case à cocher : J’accepte que mes données servent uniquement à traiter ma demande.
- Bouton : Envoyer le message

**Nous trouver**
- 14 rue de la Côte, 25200 Montbéliard
- mercredi 17 h – 20 h · samedi 9 h 30 – 12 h 30
- bonjour@cle-de-15.fr
- 03 53 01 00 15
- Plan d’accès : une image à fournir

## Mentions légales — `mentions-legales.html`

- Fil d’Ariane : Accueil  /  Mentions légales
- Titre : Mentions légales

**Éditeur du site**

Association Clé de 15, loi 1901, 14 rue de la Côte, 25200 Montbéliard. Directrice de la publication : Martine Roux.

**Hébergement**

[À compléter : l’hébergeur réel de votre site, son adresse.]

**Données personnelles**

Les données du formulaire de contact servent uniquement à répondre à votre demande. Elles ne sont ni cédées ni conservées au-delà d’un an. Vous pouvez demander leur suppression à bonjour@cle-de-15.fr.

**Crédits**

Site réalisé par [prénom et nom], étudiant·e en BUT MMI, dans le cadre d’une SAÉ — client fictif. Photographies : [auteurs, Unsplash]. Vidéo : [auteur, Pexels]. Polices : [noms et licence]. Icônes : Lucide (licence ISC).
