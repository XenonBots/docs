---
title: "Répertoire des commandes"
---

## Lire le tableau

Tapez `/` dans Discord et choisissez XenonBots si plusieurs applications proposent la même commande. Les noms d’origine figurent dans le tableau. Discord peut afficher des noms traduits ou des alias. Les champs entre `[]` sont obligatoires. Ceux entre `()` sont facultatifs. Choisissez les membres et salons dans Discord.

## Commandes publiques

| Commande | Fonction |
| --- | --- |
| `/help` | Afficher l’aide et les liens |
| `/ping` | Vérifier la latence |
| `/user (user)` | Afficher les détails d’un membre |
| `/server` | Afficher les détails du serveur |
| `/avatar (user)` | Afficher l’avatar d’un membre |
| `/banner (user)` | Afficher la bannière si disponible |
| `/profile (user)` | Afficher le profil de niveau et d’XP |
| `/rank (user)` | Afficher la carte de niveau et d’XP |
| `/top` | Afficher les dix premiers en XP total |
| `/daily` | Réclamer 100 XP par période de 24 heures |
| `/rep [user]` | Donner de la réputation à un autre membre |
| `/roll (sides)` | Lancer un dé à six faces par défaut |
| `/moveme [channel]` | Se déplacer entre deux salons vocaux |
| `/vote` | Obtenir le lien de vote |

## Commandes d’équipe

| Commande | Fonction |
| --- | --- |
| `/ban [member] (reason) (delete_days)` | Bannir un membre et éventuellement supprimer ses messages récents |
| `/unban [user_id] (reason)` | Lever un bannissement avec l’identifiant Discord |
| `/kick [member] (reason)` | Expulser un membre |
| `/timeout [member] [minutes] (reason)` | Appliquer une exclusion temporaire |
| `/untimeout [member] (reason)` | Retirer l’exclusion temporaire |
| `/clear [amount]` | Supprimer jusqu’à 100 messages récents du salon |
| `/purge [amount]` | Supprimer des messages récents du salon |
| `/announce [message] (channel)` | Envoyer une annonce mise en forme |
| `/roles [member] [role] (reason)` | Attribuer un rôle existant |
| `/lock` | Bloquer l’envoi de messages et fichiers par l’auteur du ticket ouvert |
| `/ticket-blacklist add [member] (reason)` | Empêcher un membre d’ouvrir des tickets |
| `/ticket-blacklist remove [member]` | Autoriser de nouveau les tickets |
| `/ticket-blacklist check [member]` | Vérifier si un membre est bloqué |
| `/ticket-blacklist list` | Afficher les entrées récentes de la liste |
| `/giveaway start [prize] (duration_minutes) (winners) (channel)` | Démarrer un tirage |
| `/giveaway end [id]` | Terminer un tirage actif par son identifiant ou celui du message |

## Exemples

Essayez `/rank` pour voir votre XP. Pour nettoyer un salon de test, utilisez `/clear` avec `amount` à `5`. Discord exclut les messages qui ne peuvent pas être supprimés en masse. Pour tester un tirage, lancez `/giveaway start`, saisissez `Test` comme `prize` et choisissez le salon de test. Consultez [l’accès aux commandes](command-settings.md) en cas de refus.

Les commandes de tirage requièrent **Gérer le serveur**. La liste de blocage des tickets demande **Gérer le serveur** ou un rôle de gestion configuré. Activez le module concerné.
