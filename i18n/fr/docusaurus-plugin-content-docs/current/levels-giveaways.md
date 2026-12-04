---
title: "Niveaux et concours"
---

import GuideImage from '@site/src/components/GuideImage';

Récompensez l’activité ou lancez un tirage depuis le tableau de bord.

## 1. Configurer les gains d’XP

Ouvrez les niveaux avec Premium, activez le module et sélectionnez l’activité écrite ou vocale. Choisissez le salon d’annonce.

## 2. Ajouter un rôle de récompense

Choisissez un niveau et un rôle dans Récompenses. Placez le bot au-dessus du rôle, enregistrez et contrôlez avec `/rank`.

<GuideImage name="level-reward" alt={"Une récompense associe un niveau à un rôle Discord."}>
  Une récompense associe un niveau à un rôle Discord.
</GuideImage>

## 3. Créer un tirage

Dans les tirages, indiquez le prix, le salon et la durée, puis créez-le. Vérifiez son état dans la liste.

:::note Pour aller plus loin

Testez dans un salon privé pour vérifier le message et le bouton.

:::

## Récompenses d’XP et déroulement des tirages

Choisissez les activités écrites et vocales qui rapportent de l’XP. Excluez les rôles ou salons voulus. Définissez le salon de notification, le niveau requis et le rôle de récompense. Vérifiez sa position et contrôlez l’XP avec `/rank` ou `/top`. Les messages peuvent utiliser `{user}` et `{level}`.

Pour créer un tirage, indiquez le prix, le salon et la durée. Vérifiez son état dans la liste des tirages. Premium propose planification, messages personnalisés, plusieurs gagnants et conditions sur le nombre de messages. Vérifiez les heures avant d’enregistrer. Voir les [commandes](commands.md) et les [variables](message-variables.md).

À la fin du tirage, le résultat apparaît sur la carte d’origine dans la langue configurée pour le bot. Les gagnants sont mentionnés dans un court message du salon du tirage, avec un lien vers le résultat. Si le message d’origine a été supprimé, le bot peut publier une nouvelle carte s’il en a la permission.
