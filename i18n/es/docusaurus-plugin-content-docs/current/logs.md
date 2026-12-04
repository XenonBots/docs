---
title: "Enviar registros de eventos al equipo"
---

import GuideImage from '@site/src/components/GuideImage';

Envía los eventos útiles a un canal de equipo privado.

## 1. Preparar el canal

Crea `#staff-logs` y permite al bot ver el canal, enviar mensajes e insertar enlaces.

## 2. Elegir eventos

Abre Registros en Seguridad y activa los eventos que quieras. Selecciona el canal de cada evento.

<GuideImage name="logs-events" alt={"Cada evento tiene su interruptor y canal. El ejemplo activa el registro de baneos."}>
  Cada evento tiene su interruptor y canal. El ejemplo activa el registro de baneos.
</GuideImage>

## 3. Guardar y probar

Activa el registro de ediciones y edita un mensaje de prueba. Comprueba `#staff-logs`.

:::tip Resultado esperado

Si no aparece, revisa el evento, el canal y los permisos.

:::

## Elegir eventos y comprobar la entrega

Usa un canal privado. Da al bot permisos para verlo, enviar mensajes e insertar enlaces. Activa los registros y configura canal y color por evento. El plan gratis cubre los eventos básicos de moderación, miembros y mensajes. Consulta el [historial](moderation-history.md).

Los registros y las alertas de protección usan iconos de XenonBots para identificar el evento, las personas implicadas y la acción aplicada. En cambios como un apodo o el nombre de un canal, la tarjeta muestra el valor anterior y el nuevo.

## Reanudar un evento pausado

Si falta un canal o no es válido, selecciona otro y guarda. Prueba el evento. Restringe al equipo los registros de edición y borrado porque pueden contener los mensajes.
