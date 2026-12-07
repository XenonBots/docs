---
title: "Copias de seguridad y restauración del servidor"
---

Las copias de seguridad forman parte de [XenonBots Premium](premium.md). Si eres propietario del servidor, selecciónalo en el [panel](https://xenonbots.com/es/dashboard) y abre **Backups** en el menú de registros y acciones.

## Qué se guarda

Se guardan los ajustes compatibles del servidor, las categorías, los canales, los roles, su orden y sus permisos. Activa la opción de guardar las asignaciones de roles antes de crear la copia si también quieres conservar qué miembros tienen cada rol. Los mensajes y los archivos adjuntos quedan excluidos.

## Horario y límites

- Las copias automáticas se activan para los servidores Premium actuales y para las nuevas suscripciones. La primera copia se programa en el siguiente turno. Los turnos diarios son a las **00:00 y 12:00 UTC**. El panel muestra la próxima hora en tu zona local.
- Puedes pausar la programación. También se detiene al caducar Premium y se reanuda al reactivarlo, siempre que no la hayas pausado manualmente.
- Las copias se conservan **7 días**, con un máximo de **14 automáticas y 2 manuales** por servidor. Una vez guardada la nueva copia, sustituye a la más antigua del mismo tipo si se ha alcanzado el límite.
- **Back up now** permite completar hasta **2 copias manuales en cualquier período móvil de 24 horas**, con **al menos una hora entre solicitudes aceptadas**. Un intento fallido inicia la espera, y solo las copias completadas cuentan para el límite. El panel muestra cuántas quedan y cuándo puedes crear otra.

Solo puede haber una operación en cola o en curso por servidor. Las copias programadas y la copia temporal previa a la restauración son independientes del límite manual.

## Restaurar una copia

1. Pulsa **Select** junto a la copia que quieras para abrir las opciones sin modificar el servidor.
2. Elige restaurar toda la estructura, una categoría, un canal o un rol. Una categoría incluye sus canales guardados. Al restaurar toda la estructura o un solo rol, puedes reasignar los roles guardados a quienes siguen en el servidor si la copia contiene las asignaciones.
3. Pulsa **Preview restore** para revisar qué se creará, actualizará u omitirá. Revisa los permisos y la posición del rol del bot si la vista previa señala problemas de acceso.
4. Pulsa **Confirm restore** y sigue el progreso desde el panel.

La restauración completa recrea los elementos que faltan, actualiza los ajustes compatibles y conserva los canales y roles añadidos después de la copia. Discord asigna identificadores nuevos a los elementos recreados. Comprueba las integraciones externas que usen los identificadores anteriores.

XenonBots crea una copia temporal antes de restaurar. No aparece en la lista de copias guardadas y se conserva hasta 24 horas después de finalizar la operación. Si abres la página desde una alerta de [Anti-Nuke](automod-antinuke.md) Premium, XenonBots selecciona la última copia disponible anterior al incidente, si existe.
