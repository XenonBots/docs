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

Les offres Free et Premium incluent jusqu’à **25 types de tickets**, des formulaires de **cinq questions par type** au maximum, les outils d’équipe, les horaires, les journaux et les transcriptions. L’offre gratuite permet un ticket ouvert par membre et des images de 2 Mo maximum. Premium ajoute des limites configurables, les évaluations, la fermeture suivant l’âge ou l’inactivité du ticket ou le départ de son auteur, et la suppression automatique des tickets fermés.

Pour publier un autre panneau, ouvrez **Additional ticket panels → New panel** depuis la page du panneau de tickets. Choisissez un salon, saisissez un titre et une description, puis sélectionnez les types enregistrés à afficher sous forme de boutons ou de menu. Utilisez **Edit** pour actualiser le message Discord ou **Remove** pour le retirer. Chaque panneau utilise les catégories et les rôles de support configurés pour ses types.

Si la catégorie est pleine, le bot avertit le membre ou utilise une catégorie supplémentaire selon le réglage. Voir les [droits](permissions.md) et les [variables](message-variables.md).

Lors d’une réouverture, une carte indique le numéro du ticket, son auteur et la personne qui l’a rouvert. Si les transcriptions sont activées et qu’un salon de destination est choisi, la fermeture y publie une carte avec les personnes concernées et le fichier HTML. Le bot doit pouvoir **joindre des fichiers** dans ce salon. Le personnel autorisé peut également exporter la transcription depuis le ticket.
