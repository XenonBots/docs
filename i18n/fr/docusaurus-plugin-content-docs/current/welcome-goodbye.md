---
title: "Messages d’arrivée et de départ"
---

Envoyez un message dans Discord quand un membre rejoint ou quitte votre serveur.

1. Sélectionnez le serveur, ouvrez **Accueil et départ** et activez le module.
2. Activez le **message de bienvenue**, choisissez l’envoi dans un salon et sélectionnez sa destination.
3. Activez le **message de départ**, puis définissez son texte et son salon séparément.
4. Cliquez sur **Enregistrer les modifications**.

## Exemples à copier

~~~text
{user}, bienvenue sur {server} ! 👋
~~~

~~~text
{userName} a quitté le serveur. À bientôt !
~~~

La variable `{user}` affiche une mention Discord, `{userName}` un nom sans mention et `{server}` le nom du serveur. Si le message de départ manque, vérifiez son bouton d’activation, sa destination et les droits d’envoi du bot.

## Envoi, carte et rôles d’arrivée

Choisissez un message privé ou un salon public. Les préférences de Discord peuvent bloquer les messages privés. Le départ a son propre salon. Dans la carte de bienvenue, choisissez un fond transparent, une image ou un dégradé et placez l’avatar, le nom et le texte dans l’aperçu. Envoyez la carte avec le message ou avant lui, puis enregistrez. Pour les rôles automatiques, choisissez les rôles d’arrivée et ceux réservés aux bots. XenonBots doit gérer les rôles et se trouver au-dessus de ceux qu’il attribue.

Déclenchez une arrivée et un départ et vérifiez les deux destinations. Voir les [variables de message](message-variables.md).
