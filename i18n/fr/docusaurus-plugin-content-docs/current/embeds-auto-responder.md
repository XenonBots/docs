---
title: "Embeds et réponses automatiques"
---

import GuideImage from '@site/src/components/GuideImage';

Répondez à une question fréquente ou publiez un message mis en forme.

## 1. Ouvrir la réponse automatique

Activez les réponses automatiques, puis ajoutez une réponse.

## 2. Saisir un déclencheur et une réponse

Entrez `help` comme déclencheur, rédigez la réponse et choisissez une correspondance exacte dans un salon de test.

```text
Besoin d’aide ? Ouvrez un ticket dans #support.
```

<GuideImage name="auto-reply" alt={"Le membre écrit le déclencheur. XenonBots envoie la réponse."}>
  Le membre écrit le déclencheur. XenonBots envoie la réponse.
</GuideImage>

## 3. Enregistrer et essayer

Enregistrez et tapez `help` dans le salon autorisé.

:::note Pour aller plus loin

Pour une annonce à conserver, ouvrez les messages Components V2, choisissez le salon, rédigez le message, vérifiez l’aperçu et envoyez.

:::

## Publier et tester un message

Dans le tableau de bord, ouvrez les messages Components V2. Choisissez le salon, puis modifiez le titre, le texte, la couleur, les médias ou les boutons disponibles. Vérifiez l’aperçu. Enregistrez le brouillon puis envoyez-le. Vérifiez sa visibilité avec le rôle approprié.

Pour une réponse automatique, utilisez la correspondance exacte pour `help`. Activez la correspondance partielle si le mot peut être au milieu d’une phrase. Configurez la réponse, les variantes aléatoires et les rôles ou salons autorisés. La suppression du message déclencheur requiert la permission Gérer les messages et suit l’envoi réussi. Voir les [variables](message-variables.md).
