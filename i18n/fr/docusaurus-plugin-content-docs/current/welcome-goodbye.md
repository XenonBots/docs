---
title: "Messages d’arrivée et de départ"
---

import GuideImage from '@site/src/components/GuideImage';

Envoyez un message Discord à l’arrivée ou au départ d’un membre.

## 1. Ouvrir le module

Sélectionnez votre serveur, ouvrez le module d’accueil et activez l’interrupteur en haut.

<GuideImage name="dashboard-menu" alt={"Ouvrez le module encadré."}>
  Ouvrez le module encadré.
</GuideImage>

## 2. Régler le message d’accueil

Activez le message d’accueil. Collez l’exemple, choisissez l’envoi dans un salon et sélectionnez `#welcome` ou votre salon.

```text
Salut {user}, bienvenue sur {server} ! 👋
```

<GuideImage name="welcome-message" alt={"Le sélecteur en bas choisit le salon d’accueil."}>
  Le sélecteur en bas choisit le salon d’accueil.
</GuideImage>

## 3. Régler le message de départ

Activez le message de départ, saisissez son texte et choisissez `#goodbye` ou votre salon.

```text
{userName} a quitté le serveur. À bientôt !
```

<GuideImage name="goodbye-message" alt={"Le départ a son propre interrupteur et son propre salon."}>
  Le départ a son propre interrupteur et son propre salon.
</GuideImage>

## 4. Enregistrer et vérifier

Enregistrez. Une arrivée ou un départ doit déclencher le message dans le salon prévu.

:::tip Résultat attendu

Utilisez `{user}` pour la mention et `{userName}` pour le nom. Voir les [variables](message-variables.md).

:::

## Envoi, carte et rôles d’arrivée

Choisissez un message privé ou un salon public. Les préférences de Discord peuvent bloquer les messages privés. Le départ a son propre salon. Dans la carte de bienvenue, choisissez un fond transparent, une image ou un dégradé et placez l’avatar, le nom et le texte dans l’aperçu. Envoyez la carte avec le message ou avant lui, puis enregistrez. Pour les rôles automatiques, choisissez les rôles d’arrivée et ceux réservés aux bots. XenonBots doit gérer les rôles et se trouver au-dessus de ceux qu’il attribue.

Déclenchez une arrivée et un départ et vérifiez les deux destinations. Voir les [variables de message](message-variables.md).
