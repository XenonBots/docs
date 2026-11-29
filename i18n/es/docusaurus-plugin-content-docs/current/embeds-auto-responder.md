---
title: "Embeds y respuestas automáticas"
---

## Crear un embed

En **Mensajes embed**, crea un mensaje con título y descripción y abre la vista previa. Selecciona un canal antes de enviarlo. Puedes empezar por un canal de pruebas para revisar el resultado.

## Crear una respuesta automática

En **Respuesta automática**, añade una regla con su texto de activación y su respuesta. Selecciona el tipo de coincidencia y las restricciones de canal disponibles. Guarda y prueba tanto la frase de activación como un mensaje normal.

~~~text
¿Necesitas ayuda? Abre un ticket en el canal de soporte.
~~~

## Publicar y probar un mensaje

Abre Mensajes de Components V2, elige el canal y edita título, cuerpo, color, medios y botones disponibles. Comprueba la vista previa. Guarda el borrador y envíalo. Verifica que el rol adecuado vea el mensaje.

Para respuestas automáticas, usa coincidencia exacta con una palabra como `help`. Activa la coincidencia parcial para responder dentro de una frase. Puedes añadir respuestas aleatorias y limitar los roles o canales. Borrar el mensaje que activó el bot requiere Gestionar mensajes y ocurre tras el envío correcto. Consulta las [variables](message-variables.md).
