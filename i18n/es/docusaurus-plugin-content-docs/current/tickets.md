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

Los planes gratuito y Premium incluyen hasta **25 tipos de tickets**, formularios de hasta **cinco preguntas por tipo**, herramientas para el equipo, horarios, registros y transcripciones. El plan gratuito permite un ticket abierto por miembro e imágenes de hasta 2 MB. Premium incluye límites configurables, valoraciones, cierre por antigüedad o inactividad, cierre si el creador abandona el servidor y eliminación automática de tickets cerrados.

Para publicar otro panel, abre **Additional ticket panels → New panel** desde la página del panel. Elige un canal, escribe un título y una descripción y selecciona los tipos guardados que se mostrarán como botones o en un menú. Usa **Edit** para actualizar el mensaje de Discord o **Remove** para retirarlo. Cada panel usa las categorías y roles de soporte configurados para sus tipos.

Si la categoría se llena, se avisa al miembro o se usa una categoría adicional según el ajuste. Consulta los [permisos](permissions.md) y las [variables](message-variables.md).

Al reabrir un ticket, la tarjeta muestra su número, quién lo abrió y quién lo reabrió. Si las transcripciones están activadas y hay un canal de destino, al cerrar un ticket se publica allí una tarjeta con las personas implicadas y el archivo HTML. El bot necesita permiso para **adjuntar archivos** en ese canal. El personal autorizado también puede exportar la conversación desde el ticket.
