---
title: "Permissions du bot et ordre des rôles"
---

Discord applique la hiérarchie des rôles et les permissions du salon à chaque action du bot.

| Fonction | Points à vérifier |
| --- | --- |
| Messages et journaux | Le bot peut voir le salon de destination et y écrire. Autorisez les embeds et les pièces jointes si nécessaire. |
| Tickets et salons temporaires | Le bot peut gérer les salons de la catégorie sélectionnée. Le personnel et les membres voient les salons qui leur sont destinés. |
| Rôles de récompense et modération | Placez le rôle du bot au-dessus des rôles à attribuer ou gérer et vérifiez ses permissions de modération. |
| Protection fondée sur l’audit | Le bot peut consulter le journal d’audit et exécuter l’action configurée. |

## Vérifier un salon

Ouvrez ses permissions dans Discord et examinez le rôle de XenonBots. Si le salon est synchronisé avec sa catégorie, vérifiez aussi cette dernière. Réservez les journaux privés aux salons d’équipe.

## Diagnostiquer les droits

Vérifiez d’abord que le bot voit le salon. Vérifiez ensuite la permission de l’action, par exemple envoyer, intégrer des liens, joindre des fichiers, gérer les rôles ou déplacer les membres. Consultez les exceptions du salon et la catégorie si elles sont synchronisées. Contrôlez le rang du bot pour les actions sur des membres ou rôles.

## Vérifier les droits de l’utilisateur

Vérifiez aussi les [rôles autorisés pour la commande](command-settings.md) et la [politique d’accès au tableau de bord](bot-settings.md). Testez avec le rôle concerné.
