---
title: "Referencia de comandos"
---

## Leer la tabla

Escribe `/` en Discord y elige XenonBots si hay varios bots con el mismo comando. La tabla usa los nombres en inglés. Discord puede mostrar nombres traducidos o alias. Los campos en `[]` son obligatorios y los de `()` son opcionales. Elige miembros y canales en Discord.

## Comandos públicos

| Comando | Función |
| --- | --- |
| `/help` | Abrir la ayuda y enlaces |
| `/ping` | Consultar la latencia |
| `/user (user)` | Ver datos del miembro |
| `/server` | Ver datos del servidor |
| `/avatar (user)` | Ver el avatar del usuario |
| `/banner (user)` | Ver el banner si está disponible |
| `/profile (user)` | Ver el perfil de nivel y XP |
| `/rank (user)` | Ver la tarjeta de nivel y XP |
| `/top` | Ver los diez primeros por XP total |
| `/daily` | Reclamar 100 XP cada 24 horas |
| `/rep [user]` | Dar reputación a otro miembro |
| `/roll (sides)` | Tirar un dado de seis caras por defecto |
| `/moveme [channel]` | Moverte entre canales de voz |
| `/vote` | Obtener el enlace de votación |

## Comandos del equipo

| Comando | Función |
| --- | --- |
| `/ban [member] (reason) (delete_days)` | Banear a un miembro y borrar opcionalmente sus mensajes recientes |
| `/unban [user_id] (reason)` | Quitar un baneo con el ID de Discord |
| `/kick [member] (reason)` | Expulsar a un miembro |
| `/timeout [member] [minutes] (reason)` | Aplicar aislamiento temporal de Discord |
| `/untimeout [member] (reason)` | Quitar el aislamiento temporal |
| `/clear [amount]` | Borrar hasta 100 mensajes recientes del canal |
| `/purge [amount]` | Borrar mensajes recientes del canal |
| `/announce [message] (channel)` | Enviar un anuncio con formato |
| `/roles [member] [role] (reason)` | Asignar un rol existente a un miembro |
| `/lock` | Impedir que el autor del ticket abierto envíe mensajes o archivos |
| `/ticket-blacklist add [member] (reason)` | Bloquear la apertura de tickets a un miembro |
| `/ticket-blacklist remove [member]` | Restaurar el permiso para abrir tickets |
| `/ticket-blacklist check [member]` | Comprobar el bloqueo de un miembro |
| `/ticket-blacklist list` | Listar los bloqueos recientes |
| `/giveaway start [prize] (duration_minutes) (winners) (channel)` | Iniciar un sorteo |
| `/giveaway end [id]` | Finalizar un sorteo activo por ID de sorteo o de mensaje |

## Ejemplos

Prueba `/rank` para ver tu XP. Usa `/clear` con `amount` igual a `5` en un canal de pruebas. Discord omite los mensajes que no puede borrar en bloque. Para probar un sorteo, usa `/giveaway start`, introduce `Test` en `prize` y selecciona el canal de pruebas. Si se deniega, consulta el [acceso a comandos](command-settings.md).

Los comandos de sorteos requieren **Gestionar servidor**. La lista de bloqueo de tickets requiere ese permiso o un rol gestor configurado. Activa el módulo correspondiente.
