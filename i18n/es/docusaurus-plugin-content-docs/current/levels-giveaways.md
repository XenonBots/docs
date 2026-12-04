---
title: "Niveles y sorteos"
---

import GuideImage from '@site/src/components/GuideImage';

Premia la actividad o crea un sorteo desde el panel.

## 1. Configurar las ganancias de XP

Abre Niveles con Premium, activa el módulo y elige actividad de texto o voz. Selecciona un canal de avisos.

## 2. Añadir una recompensa

Elige nivel y rol en Recompensas. Pon el bot por encima del rol, guarda y consulta `/rank`.

<GuideImage name="level-reward" alt={"Cada recompensa vincula un nivel con un rol de Discord."}>
  Cada recompensa vincula un nivel con un rol de Discord.
</GuideImage>

## 3. Crear un sorteo

Indica premio, canal y duración, y crea el sorteo. Revisa su estado en la lista.

:::note Siguiente paso

Para probar, usa un canal privado y revisa el mensaje y el botón.

:::

## Recompensas de XP y gestión de sorteos

Elige la actividad de texto y voz que da XP. Excluye los roles y canales que necesites. Define el canal de aviso, el nivel requerido y el rol de recompensa. Comprueba la jerarquía y revisa el XP con `/rank` o `/top`. En el aviso puedes usar `{user}` y `{level}`.

Para crear un sorteo, fija el premio, el canal y la duración. Comprueba su estado en Todos los sorteos. Premium permite programar, personalizar mensajes, elegir varios ganadores y exigir una cantidad de mensajes. Revisa las horas antes de guardar. Consulta los [comandos](commands.md) y las [variables](message-variables.md).

Al terminar el sorteo, el bot actualiza la tarjeta original con el resultado en el idioma configurado. Los ganadores se mencionan en un aviso breve en el canal del sorteo con un enlace al resultado. Si se eliminó el mensaje original, el bot puede publicar una tarjeta nueva si tiene permiso.
