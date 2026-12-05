---
title: "Configurar un panel de tickets"
---

import GuideImage from '@site/src/components/GuideImage';

Da a tus miembros un botón para abrir un canal de soporte privado.

## 1. Preparar canal, categoría y rol

Crea `#support` para el panel, una categoría para los tickets y un rol de soporte. Da al bot permiso para gestionar canales en esa categoría.

## 2. Configurar el panel

Abre Tickets, activa el módulo y elige `#support` como canal del panel. Configura el botón, la categoría y los roles de soporte. Revisa la vista previa.

<GuideImage name="ticket-panel" alt={"El canal muestra el panel. La categoría recibe los canales privados."}>
  El canal muestra el panel. La categoría recibe los canales privados.
</GuideImage>

## 3. Guardar y probar el botón

Guarda para publicar o actualizar el panel. En Discord entra a `#support`, prueba el botón y verifica que el equipo pueda responder.

:::tip Resultado esperado

El panel se ve en `#support`. Cada ticket se abre para su autor y el equipo asignado.

:::

## Panel, asignación y atención

En comportamiento y protección se configuran cuotas, horarios, espera y cierre o borrado automático. Los mensajes del sistema personalizan apertura y cierre. Los registros y transcripciones se pueden enviar al equipo. El plan gratuito permite hasta **3 tipos de tickets** con botones o menú desplegable, un panel **Components V2**, imágenes de hasta 2 MB y mensajes de apertura y cierre por tipo. Cada miembro puede tener un ticket abierto. El plan gratuito también incluye herramientas para el equipo, mensajes del sistema, registros y transcripciones. Premium ofrece hasta 25 tipos, preguntas antes de abrir un ticket, límites configurables de tickets abiertos, valoraciones del soporte y cierre y borrado automáticos. Si la categoría se llena, se avisa al miembro o se usa una categoría adicional según el ajuste. Consulta los [permisos](permissions.md) y las [variables](message-variables.md).

Al reabrir un ticket, la tarjeta muestra su número, quién lo abrió y quién lo reabrió. Si las transcripciones están activadas y hay un canal de destino, al cerrar un ticket se publica allí una tarjeta con las personas implicadas y el archivo HTML. El bot necesita permiso para **adjuntar archivos** en ese canal. El personal autorizado también puede exportar la conversación desde el ticket.
