---
title: "Embeds y respuestas automáticas"
---

import GuideImage from '@site/src/components/GuideImage';

Responde automáticamente una pregunta frecuente o publica un mensaje con formato.

## 1. Abrir Respuesta automática

Activa la opción y añade una respuesta.

## 2. Escribir disparador y respuesta

Usa `help` como disparador, escribe la respuesta y usa coincidencia exacta en un canal de pruebas.

```text
¿Necesitas ayuda? Abre un ticket en #support.
```

<GuideImage name="auto-reply" alt={"El usuario escribe el disparador. XenonBots envía la respuesta."}>
  El usuario escribe el disparador. XenonBots envía la respuesta.
</GuideImage>

## 3. Guardar y probar

Guarda y escribe `help` en el canal permitido.

:::note Siguiente paso

Para un aviso fijo, abre Mensajes de Components V2, elige el canal, redacta el mensaje, revisa la vista previa y envíalo.

:::

## Publicar y probar un mensaje

Abre Mensajes de Components V2, elige el canal y edita título, cuerpo, color, medios y botones disponibles. Comprueba la vista previa. Guarda el borrador y envíalo. Verifica que el rol adecuado vea el mensaje.

Para respuestas automáticas, usa coincidencia exacta con una palabra como `help`. Activa la coincidencia parcial para responder dentro de una frase. Puedes añadir respuestas aleatorias y limitar los roles o canales. Borrar el mensaje que activó el bot requiere Gestionar mensajes y ocurre tras el envío correcto. Consulta las [variables](message-variables.md).
