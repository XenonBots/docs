---
title: "Canales de voz temporales"
---

import GuideImage from '@site/src/components/GuideImage';

Permite crear salas de voz al entrar a un canal. Necesitas Premium.

## 1. Preparar los canales

Crea una categoría, un canal de voz inicial y un canal de texto como `#room-controls`.

## 2. Asignar los destinos

Activa Canales temporales y elige la categoría, el canal inicial y el de los controles.

<GuideImage name="voice-settings" alt={"Estos campos deciden dónde se crean las salas y dónde aparecen los controles."}>
  Estos campos deciden dónde se crean las salas y dónde aparecen los controles.
</GuideImage>

## 3. Guardar, publicar y probar

Guarda y envía la interfaz. Entra al canal de voz inicial y comprueba que el bot te mueve a la sala nueva.

:::tip Resultado esperado

Si no puede hacerlo, revisa los [permisos](permissions.md).

:::

## Publicar los controles de sala

Elige el canal de voz que crea salas, la categoría y un canal de texto para la interfaz. Ajusta el nombre, la capacidad, la privacidad y el tiempo de espera antes de borrar una sala vacía. Guarda y publica botones o menú.

## Probar creación y limpieza

Entra al canal inicial como miembro. Prueba el cambio de nombre, capacidad o privacidad. Comprueba que el bot pueda gestionar canales y mover miembros. Deja la sala vacía durante la espera fijada. El módulo requiere Premium. Consulta las [variables](message-variables.md).
