---
title: "Permisos del bot y jerarquía de roles"
---

Discord aplica tanto la jerarquía de roles como los permisos de cada canal a las acciones del bot.

| Función | Qué comprobar |
| --- | --- |
| Mensajes y registros | El bot puede ver el canal de destino y enviar mensajes. Habilita embeds o archivos adjuntos cuando sean necesarios. |
| Tickets y canales temporales | El bot puede gestionar la categoría seleccionada, y el equipo y los miembros ven los canales que les corresponden. |
| Recompensas y moderación | Coloca el rol del bot por encima de los roles que debe asignar o gestionar. Revisa los permisos de moderación. |
| Protección basada en auditoría | El bot puede ver el registro de auditoría y realizar la acción configurada. |

## Revisar un canal concreto

Abre sus permisos en Discord y revisa el rol de XenonBots. Si los permisos están sincronizados, comprueba también la categoría. Usa un canal privado del equipo para los registros privados.

## Diagnosticar permisos

Verifica primero que el bot vea el canal. Luego comprueba el permiso específico, como enviar mensajes, insertar enlaces, adjuntar archivos, gestionar roles o mover miembros. Revisa las excepciones del canal y de la categoría si se sincronizan. Para acciones sobre roles o miembros, comprueba la jerarquía.

## Comprobar quién puede actuar

Revisa los [roles de comando](command-settings.md) y la [política del panel](bot-settings.md) para quien use la función. Prueba con el rol correspondiente.
