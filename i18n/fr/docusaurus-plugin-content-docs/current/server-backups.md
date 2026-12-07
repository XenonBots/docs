---
title: "Sauvegarde et restauration du serveur"
---

Les sauvegardes sont incluses dans [XenonBots Premium](premium.md). Si vous êtes propriétaire du serveur, sélectionnez-le dans le [tableau de bord](https://xenonbots.com/fr/dashboard), puis ouvrez **Backups** dans le menu des journaux et des actions.

## Contenu des sauvegardes

Une sauvegarde conserve les paramètres pris en charge, les catégories, les salons, les rôles, leur ordre et leurs permissions. Activez l’option d’inclusion des rôles des membres avant la sauvegarde pour conserver aussi leurs attributions. Les messages et les pièces jointes sont exclus.

## Planification et limites

- La planification s’active automatiquement pour les serveurs Premium, y compris les nouveaux abonnés. Le premier créneau est le prochain **00:00 ou 12:00 UTC**. Les deux créneaux se répètent chaque jour et le tableau de bord affiche la prochaine échéance en heure locale.
- Le propriétaire peut mettre la planification en pause. Elle s’arrête aussi à l’expiration de Premium et reprend à la réactivation si elle n’a pas été mise en pause manuellement.
- Les sauvegardes sont conservées pendant **7 jours**, avec un maximum de **14 sauvegardes automatiques et 2 manuelles** par serveur. Une fois la nouvelle sauvegarde enregistrée, elle remplace la plus ancienne du même type si la limite est atteinte.
- **Back up now** permet de réussir **2 sauvegardes manuelles au maximum sur toute période glissante de 24 heures**. Il faut attendre **au moins une heure entre deux tentatives acceptées**. Une tentative échouée déclenche ce délai, et seules les sauvegardes réussies sont décomptées du quota. Le tableau de bord affiche le quota restant et la prochaine disponibilité.

Une seule opération peut être en attente ou en cours par serveur. Les sauvegardes automatiques et la copie temporaire avant restauration sont indépendantes du quota manuel.

## Restauration

1. Cliquez sur **Select** à côté de la sauvegarde voulue pour charger les options sans modifier le serveur.
2. Choisissez la structure complète, une catégorie, un salon ou un rôle. Une catégorie inclut ses salons sauvegardés. Pour la structure complète ou un rôle, vous pouvez réattribuer les rôles enregistrés aux membres encore présents si la sauvegarde contient leurs attributions.
3. Cliquez sur **Preview restore** pour vérifier les créations, les modifications et les éléments ignorés. Vérifiez les permissions et la position du rôle du bot si l’aperçu indique un problème d’accès.
4. Cliquez sur **Confirm restore** et suivez la progression dans le tableau de bord.

La restauration complète recrée les éléments manquants, met à jour les paramètres pris en charge et conserve les salons et les rôles ajoutés depuis la sauvegarde. Discord attribue de nouveaux identifiants aux éléments recréés. Vérifiez les intégrations externes qui utilisent les anciens identifiants.

XenonBots effectue une copie temporaire avant la restauration. Elle est masquée dans la liste des sauvegardes et conservée jusqu’à 24 heures après la fin de l’opération. Depuis une alerte [Anti-Nuke](automod-antinuke.md) Premium, XenonBots sélectionne la dernière sauvegarde disponible antérieure à l’incident, s’il en existe une.
