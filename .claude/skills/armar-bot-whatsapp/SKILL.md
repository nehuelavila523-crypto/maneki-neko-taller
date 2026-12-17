---
name: armar-bot-whatsapp
description: Guía para armar, entregar y mantener el bot de WhatsApp de un cliente de Maneki Neko (asistente del equipo en el grupo del local, con Evolution API, n8n, Gemini y una planilla de Google). Usar cuando pidan "armar un bot", "bot de WhatsApp", "asistente del equipo", "cliente nuevo del bot", relevamiento o entrega de un bot, o cuando el bot de un cliente falle (se desvinculó, no anota, no contesta).
---

# Armar un bot de WhatsApp para un cliente

Todo el método está en `bots/` de este taller. **Leé `bots/README.md` entero antes de proponer nada.**

## Cómo trabajás
1. **Preguntá en qué paso está** *(1 a 10 del recorrido del README)*: relevamiento, propuesta, armado, prueba, entrega
   o mantenimiento. Seguí desde ahí; no saltees la semana de prueba en silencio.
2. **Relevamiento primero.** Sin `bots/relevamiento.md` completo para el cliente, no se arma nada: el bot sabe solo lo
   que está escrito. Copia por cliente en `bots/clientes/<cliente>.md`, **sin datos personales**.
3. **Las plantillas se copian, no se reescriben:** `bots/plantillas/`. Cambiá solo lo marcado con `<...>` y la config
   del cliente *(grupo, local, tareas)*. Si mejorás algo que sirve para todos, mejoralo también en la plantilla.
4. **Probá antes de enviar:** los recordatorios con `--probar`, el flujo con mensajes simulados al webhook. Nunca
   mandes mensajes de prueba al grupo real del cliente.

## Lo que nunca hacés
- **Escribir una clave, token o contraseña** en el repo, en una nota o en el chat. Viven en el servidor y en n8n.
- **Usar un número personal** para el bot.
- **Mandar algo al cliente** *(propuesta, precio, bot encendido en su grupo)* sin el OK de Franco.
- **Poner lo programado en n8n:** recordatorios y avisos van con cron en el servidor.
- **Tocar el servidor o n8n.** Por ahora esa parte la hace Franco *(pasos 5, 6, 7 y el encendido del 9)*. Vos dejás listo
  para pasarle: el relevamiento, la planilla del cliente y el `recordatorios` en JSON, probado con `--probar`.

## Si algo falla
Mirá la tabla «Lo que ya se sabe que falla» del README antes de diagnosticar. Lo más común: **el número se
desvinculó** o **se agotó el cupo de n8n**.

## Al terminar cada sesión
Anotá en la bitácora del día: qué paso se hizo, **cuántas horas** llevó y qué trabó.
