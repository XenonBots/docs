---
title: "Mensajes de bienvenida y despedida"
---

import GuideImage from '@site/src/components/GuideImage';

Envía un mensaje de Discord cuando alguien se una o salga.

## 1. Abrir el módulo

Selecciona el servidor y abre Bienvenida y despedida. Activa el interruptor superior.

<GuideImage name="dashboard-menu" alt={"Abre el módulo marcado."}>
  Abre el módulo marcado.
</GuideImage>

## 2. Configurar la bienvenida

Activa el mensaje de bienvenida. Pega el ejemplo, elige el envío a un canal y selecciona `#welcome` o tu canal.

```text
¡Hola {user}! Te damos la bienvenida a {server}. 👋
```

<GuideImage name="welcome-message" alt={"El selector inferior elige el canal de bienvenida."}>
  El selector inferior elige el canal de bienvenida.
</GuideImage>

## 3. Configurar la despedida

Activa la despedida, escribe el texto y elige `#goodbye` o tu canal.

```text
{userName} ha salido del servidor. ¡Hasta pronto!
```

<GuideImage name="goodbye-message" alt={"La despedida tiene su propio interruptor y canal."}>
  La despedida tiene su propio interruptor y canal.
</GuideImage>

## 4. Guardar y comprobar

Guarda. Una entrada o salida nueva debe enviar el mensaje a su canal.

:::tip Resultado esperado

Usa `{user}` para mencionar y `{userName}` para mostrar el nombre. Consulta las [variables](message-variables.md).

:::

## Entrega, tarjeta y roles de incorporación

Elige mensaje privado o canal del servidor. La privacidad de Discord puede bloquear el mensaje privado. La despedida tiene su propio canal. En la tarjeta de bienvenida configura fondo transparente, imagen o degradado y coloca el avatar, el nombre y el texto en la vista previa. Elige enviarla con el mensaje o antes y guarda. En Roles automáticos elige los roles de ingreso y los adicionales para bots. XenonBots necesita gestionar roles y estar por encima de los roles asignados.

Prueba una incorporación y una salida y comprueba cada destino. Consulta las [variables](message-variables.md).
