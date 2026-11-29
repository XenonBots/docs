---
title: "Variables de message"
---

Copiez la variable avec ses accolades et sa casse. XenonBots la remplace à l’événement concerné. Utilisez les variables du message que vous modifiez.

| Message | Variables | Valeur |
| --- | --- | --- |
| [Arrivée et départ](welcome-goodbye.md) | `{user}`, `{userName}`, `{memberCount}`, `{server}` | Mention, nom, nombre de membres et serveur |
| [Réponse automatique](embeds-auto-responder.md) | `{user}`, `{userName}`, `{server}` | Mention, nom et serveur |
| [Message de niveau](levels-giveaways.md) | `{user}`, `{userName}`, `{level}`, `{xp}`, `{server}` | Identité, niveau, XP total et serveur |
| [Message de tirage](levels-giveaways.md) | `{prize}`, `{winners}`, `{entries}`, `{host}`, `{guild}`, `{startsAt}`, `{endsAt}`, `{giveawayId}` | Prix, compteurs, organisateur, serveur, dates et ID |
| [Messages de ticket](tickets.md) | `{user}`, `{userName}`, `{ticket}`, `{category}`, `{staff}` | Auteur, numéro, catégorie et équipe si disponible |
| [Alerte AutoMod](automod-antinuke.md) | `{user}`, `{rule}`, `{action}`, `{reason}` | Membre, règle, action et motif |
| [Alerte YouTube](social-alerts.md) | `{title}`, `{url}`, `{source}`, `{provider}`, `{guild}` | Titre, lien, source, plateforme et serveur |
| [Nom du salon vocal](temporary-channels.md) | `{user}`, `{username}` | Nom affiché et nom d’utilisateur |

## Exemples

```text
Bienvenue sur {server}, {user} ! Tu es le membre {memberCount}.
```

```text
{user}, tu as atteint le niveau {level} !
```

```text
Nouvelle vidéo de {source}
{title}
{url}
```

## Une variable reste affichée

Vérifiez l’orthographe et le type du message, enregistrez et déclenchez un nouvel événement dans Discord. Gardez les variables utiles au champ.
