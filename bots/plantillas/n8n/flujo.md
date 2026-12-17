# 🔀 El flujo en n8n, nodo por nodo

> Se arma **un workflow principal por cliente** *(«<Cliente> · bot»)* y, cuando se encienden las respuestas, uno
> **«<Cliente> · bot — contestar»**. Con Claude: el conector de n8n permite crearlos desde el código del SDK.
> Ajustes del workflow: **tope de ejecución 300 s**, orden `v1`.

## Principal: leer, clasificar y anotar
| # | Nodo | Tipo | Qué hace |
|---|---|---|---|
| 1 | **Mensaje de Evolution** | Webhook, POST | Ruta con una parte al azar *(ej. `cliente1-<16 letras>`)*. Responde enseguida |
| 2 | **Preparar mensaje** | Código | `1-preparar-mensaje.js` |
| 3 | **¿Es audio?** | Switch | `{{ !!$json._audio }}` → audio / texto |
| 4 | **Transcribir audio** | HTTP Request a Gemini | Prompt «Transcribir» de `prompts.md`, con el audio en `inline_data`. Tope 40 s |
| 5 | **Audio a texto** | Código | `2-audio-a-texto.js` |
| 6 | **Leer mensaje del grupo** | Código | `3-leer-mensaje.js` *(acá van el grupo y las tareas del cliente)* |
| 7 | **Modelo principal** | HTTP Request a `gemini-flash-lite-latest:generateContent` | `temperature 0.1`, `responseMimeType: application/json`. **Tope 25 s, 2 intentos**, si falla sigue |
| 8 | **¿Respondió?** | Switch | `{{ !!($json.candidates && $json.candidates.length) }}` → sí / no |
| 9 | **Respaldo** | HTTP Request a `gemma-4-26b-a4b-it:generateContent` | Mismo prompt. **Tope 60 s** *(razona antes de contestar)* |
| 10 | **Parsear clasificación** | Código | `4-parsear-clasificacion.js` |
| 11 | **¿Hay algo para anotar?** | If | `{{ $json._nada === true }}` es falso |
| 12 | **Anotar en Registro** | Google Sheets, append | Pestaña «Registro del bot», formato RAW, 3 intentos |
| 13 | **Tildar la semana** | Sub-workflow, uno por fila | Busca la tarea por nombre en la pestaña «Semana DD/MM» y marca la casilla del día |
| 14 | **Contestar si le hablan** | Sub-workflow, **sin esperar** | Pasa el aviso al workflow «contestar» |

**Credenciales:** la clave de Gemini va como credencial «Google Gemini (PaLM) API» y se usa con
`predefinedCredentialType` en los HTTP Request. Google Sheets con OAuth de la cuenta de Maneki *(editora de la
planilla del cliente)*. **Nunca** una clave escrita en un nodo.

**Cuerpo del HTTP Request al modelo:**
```
{{ JSON.stringify({ contents: [{ parts: [{ text: $('Leer mensaje del grupo').item.json.prompt }] }],
   generationConfig: { temperature: 0.1, maxOutputTokens: 1024, responseMimeType: 'application/json' } }) }}
```

## «Contestar»: cuándo y cómo habla el bot
- **Solo contesta si:** lo nombran *(«Asistente», el nombre que tenga)*, lo mencionan, citan un mensaje suyo
  *(comparando el ID guardado, no el número: WhatsApp usa IDs internos «LID»)*, o **la misma persona** responde en
  menos de 5 minutos a una pregunta que le hizo el bot. **Nunca se contesta a sí mismo.**
- **Memoria:** pestaña «Memoria del bot» *(Momento · Quién · Rol · Texto · ID mensaje · Responde a)*. Guarda solo
  lo que el bot decidió contestar y su respuesta. A la IA le pasa los **últimos 30 minutos** *(hasta 8 líneas)*.
- **De dónde saca las respuestas:** la pestaña «Recetas» de la planilla, sin costos. Si no está, dice que no lo tiene.
- **El recibo:** si en el principal se anotó algo, el bot lo confirma en una línea *(«Tildé en la planilla: …»)*.
  Lo que no se pudo confirmar se dice como tal: **nunca se da por anotado algo que no se escribió.**
- **El envío:** HTTP Request `POST https://<dominio>/<SEG_CLIENTE>/message/sendText/<instancia>` con
  `{"number": "<grupo>", "text": "...", "quoted": {...}}`. El token lo agrega Caddy: n8n no lo conoce.
- **Búsqueda en internet** *(opcional)*: un SearXNG en el servidor, detrás de Caddy. Sirve para consejos generales y
  se aclara «según lo que encontré en internet»; **nunca** para recetas o cantidades de la casa.

## Antes de publicar
- [ ] Sacar cualquier webhook de **prueba manual** del borrador: publicado, es una puerta abierta para mandar mensajes.
- [ ] Probar con mensajes simulados al webhook *(no al grupo)*: tareas, pedidos, charla y un mensaje mixto.
- [ ] Borrar las filas de prueba del registro.
