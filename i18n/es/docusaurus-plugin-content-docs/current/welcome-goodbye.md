---
title: "Mensajes de bienvenida y despedida"
---

Envía un mensaje a un canal de Discord cuando alguien se une al servidor o sale de él.

1. Abre **Bienvenida y despedida** en tu servidor y activa el módulo.
2. Activa el **mensaje de bienvenida**, elige enviarlo a un canal y selecciona el destino.
3. Activa el **mensaje de despedida** y selecciona su canal y su propio texto.
4. Pulsa **Guardar cambios**.

## Ejemplos para copiar

~~~text
¡Hola, {user}! Te damos la bienvenida a {server}. 👋
~~~

~~~text
{userName} ha salido del servidor. ¡Hasta pronto!
~~~

`{user}` muestra una mención en Discord, `{userName}` un nombre sin mención y `{server}` el nombre del servidor. Si no se publica la despedida, comprueba su interruptor, el canal de destino y los permisos de envío del bot.

## Entrega, tarjeta y roles de incorporación

Elige mensaje privado o canal del servidor. La privacidad de Discord puede bloquear el mensaje privado. La despedida tiene su propio canal. En la tarjeta de bienvenida configura fondo transparente, imagen o degradado y coloca el avatar, el nombre y el texto en la vista previa. Elige enviarla con el mensaje o antes y guarda. En Roles automáticos elige los roles de ingreso y los adicionales para bots. XenonBots necesita gestionar roles y estar por encima de los roles asignados.

Prueba una incorporación y una salida y comprueba cada destino. Consulta las [variables](message-variables.md).
