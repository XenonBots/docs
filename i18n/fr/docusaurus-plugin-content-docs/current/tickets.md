---
title: "Configurer un panneau de tickets"
---

import GuideImage from '@site/src/components/GuideImage';

Donnez aux membres un bouton pour ouvrir un salon d’assistance privé.

## 1. Préparer le salon, la catégorie et le rôle

Créez `#support` pour le panneau, une catégorie de tickets et un rôle d’équipe. Autorisez le bot à gérer les salons de cette catégorie.

## 2. Configurer le panneau

Ouvrez Tickets, activez le module et sélectionnez `#support` pour le panneau. Réglez le bouton, la catégorie et les rôles d’équipe. Vérifiez l’aperçu.

<GuideImage name="ticket-panel" alt={"Le salon du panneau est public. La catégorie accueille les tickets privés."}>
  Le salon du panneau est public. La catégorie accueille les tickets privés.
</GuideImage>

## 3. Enregistrer et essayer le bouton

Enregistrez pour publier ou actualiser le panneau. Dans Discord, ouvrez `#support`, essayez le bouton et vérifiez que l’équipe peut répondre.

:::tip Résultat attendu

Le panneau apparaît dans `#support` et chaque ticket s’ouvre pour son auteur et le personnel désigné.

:::

## Panneau, attribution et suivi

Réglez les heures, quotas, délais et actions automatiques dans les paramètres de protection. Les messages système gèrent l’ouverture et la fermeture. Envoyez les journaux et transcriptions à l’équipe. L’offre gratuite permet jusqu’à **3 types de tickets** avec des boutons ou un menu déroulant, un panneau **Components V2**, des images de 2 Mo maximum et des messages d’ouverture et de fermeture par type. Chaque membre peut avoir un ticket ouvert. L’offre gratuite inclut aussi les outils d’équipe, les messages système, les journaux de tickets et les transcriptions. Premium propose jusqu’à 25 types, des questions avant l’ouverture, des limites configurables pour les tickets ouverts, des évaluations du support et la fermeture et la suppression automatiques. Si la catégorie est pleine, le bot avertit le membre ou utilise une catégorie supplémentaire selon le réglage. Voir les [droits](permissions.md) et les [variables](message-variables.md).

Lors d’une réouverture, une carte indique le numéro du ticket, son auteur et la personne qui l’a rouvert. Si les transcriptions sont activées et qu’un salon de destination est choisi, la fermeture y publie une carte avec les personnes concernées et le fichier HTML. Le bot doit pouvoir **joindre des fichiers** dans ce salon. Le personnel autorisé peut également exporter la transcription depuis le ticket.
