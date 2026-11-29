---
title: "Variables de mensajes"
---

Copia la variable con sus llaves y mayúsculas. XenonBots la sustituye cuando ocurre el evento. Elige las variables del mensaje que estás editando.

| Mensaje | Variables | Valor |
| --- | --- | --- |
| [Bienvenida y despedida](welcome-goodbye.md) | `{user}`, `{userName}`, `{memberCount}`, `{server}` | Mención, nombre, número de miembros y servidor |
| [Respuesta automática](embeds-auto-responder.md) | `{user}`, `{userName}`, `{server}` | Mención, nombre y servidor |
| [Mensaje de nivel](levels-giveaways.md) | `{user}`, `{userName}`, `{level}`, `{xp}`, `{server}` | Identidad, nivel, XP total y servidor |
| [Mensaje del sorteo](levels-giveaways.md) | `{prize}`, `{winners}`, `{entries}`, `{host}`, `{guild}`, `{startsAt}`, `{endsAt}`, `{giveawayId}` | Premio, cantidades, anfitrión, servidor, fechas e ID |
| [Mensajes de tickets](tickets.md) | `{user}`, `{userName}`, `{ticket}`, `{category}`, `{staff}` | Autor, número, tipo y equipo si está disponible |
| [Aviso de AutoMod](automod-antinuke.md) | `{user}`, `{rule}`, `{action}`, `{reason}` | Miembro, regla, acción y motivo |
| [Aviso de YouTube](social-alerts.md) | `{title}`, `{url}`, `{source}`, `{provider}`, `{guild}` | Título, enlace, fuente, plataforma y servidor |
| [Nombre del canal de voz](temporary-channels.md) | `{user}`, `{username}` | Nombre visible y nombre de usuario |

## Ejemplos

```text
¡Te damos la bienvenida a {server}, {user}! Eres el miembro {memberCount}.
```

```text
¡{user}, llegaste al nivel {level}!
```

```text
Nuevo vídeo de {source}
{title}
{url}
```

## Una variable queda como texto

Comprueba la escritura y el tipo de mensaje. Guarda y genera un evento nuevo para verlo en Discord. Usa solo las variables que necesites en cada campo.
