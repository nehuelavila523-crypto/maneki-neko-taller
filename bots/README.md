# 🤖 Los bots de WhatsApp de Maneki Neko

> **Para qué es esta carpeta:** que cualquiera del taller pueda **armar, entregar y mantener** el bot de WhatsApp de un
> cliente, igual que con las webs. Sale del bot que **ya funciona** en la barra de un café de especialidad de Buenos Aires
> *(desde el 09/11/2026)*. Ahí se aprendió todo lo que está acá.
>
> **Con Claude:** abrí una sesión en la carpeta del taller y decí *«quiero armar un bot de WhatsApp»*. La skill
> `armar-bot-whatsapp` te lleva por estos pasos.

> [!important] **Por ahora, el servidor y n8n los arma Franco** *(decisión del 17/12)*. Los pasos **5, 6 y 7** y el encendido
> del paso 9 los hace él *(con su asistente)*. Vos hacés el relevamiento, la propuesta, la planilla, la config del cliente
> *(grupo, tareas, recordatorios en el JSON)*, la semana de prueba y la entrega. Las plantillas están igual, para que
> entiendas cómo funciona y, más adelante, lo puedas hacer vos.

## Antes de empezar: tres reglas
1. **Nada va al cliente sin que lo vea Franco:** ni la propuesta, ni el precio, ni el bot andando en su grupo.
2. **El bot usa siempre un chip propio.** Nunca el número personal de nadie, ni el del dueño.
3. **Sin claves en el repo.** Las claves viven en el servidor y en n8n. Acá solo van plantillas con `<...>`.

## Las piezas
```
Grupo de WhatsApp del local
   │  (el número del bot es un integrante más)
   ▼
Evolution API  ──►  n8n (webhook)  ──►  IA (Gemini)  ──►  Planilla de Google del cliente
 en el servidor        clasifica y          decide qué          registro, tareas
                       contesta             es el mensaje       de la semana, recetas
   ▲                                                                   │
   └────────── Caddy: única salida para mandar mensajes ◄──────────────┘
Recordatorios programados: Python + cron en el servidor (no en n8n)
```

| Pieza | Qué es | Dónde está la plantilla |
|---|---|---|
| **Chip** | Prepago, con **WhatsApp Business** | — *(se compra)* |
| **Evolution API** | Vincula el número como WhatsApp Web y avisa cada mensaje | `plantillas/servidor/` |
| **Caddy** | Deja pasar desde afuera **solo** el envío de mensajes, con un segmento secreto | `plantillas/servidor/Caddyfile` |
| **n8n** | Recibe cada mensaje, llama a la IA y escribe en la planilla | `plantillas/n8n/` |
| **IA** | Gemini Flash-Lite clasifica; Gemma de respaldo si falla | `plantillas/n8n/prompts.md` |
| **Planilla** | En una cuenta de Google **del cliente**: es su historial | `plantillas/planilla/estructura.md` |
| **Recordatorios** | Script de Python con cron, a la hora de cada local | `plantillas/servidor/recordatorios.py` |

### Por qué así *(decisiones que ya se tomaron)*
- **No es la API oficial de WhatsApp.** La oficial no deja meter un bot en un grupo que ya existe *(solo crea grupos
  nuevos de hasta 8 personas y pide cuenta de empresa verificada)*. Evolution sí, pero **va contra las reglas de
  WhatsApp y el número puede quedar bloqueado**. Por eso: chip propio, y el cliente lo sabe.
- **Lo frecuente no va en n8n.** Cada ejecución gasta cupo del plan, y en noviembre se agotó y **se cayó todo**. Lo
  programado (recordatorios, avisos) corre en el servidor con cron. n8n queda para lo que llega por webhook.
- **La IA se llama por HTTP, no con el nodo de Gemini.** El nodo no tiene tope de tiempo: con Gemini saturado, una
  ejecución tardó 5 minutos. Por HTTP va con tope y con un modelo de respaldo.
- **Nada de nodo «Filter».** En producción colgaba las ejecuciones; se reemplazó por un nodo de código.

## El recorrido de un cliente nuevo

| # | Paso | Quién | Archivo |
|---|---|---|---|
| 1 | **Relevamiento:** videollamada con el dueño y un encargado | Quien vende + técnico | `relevamiento.md` |
| 2 | **Propuesta y precio** *(en PDF, la ve Franco antes)* | Quien vende | ver «Precio» abajo |
| 3 | **Chip y WhatsApp Business** | El que maneja los chips | — |
| 4 | **Planilla** en la cuenta de Google del cliente, compartida con Maneki como editor | Técnico | `plantillas/planilla/estructura.md` |
| 5 | **Instancia nueva en Evolution** y vincular el número | Técnico | abajo, «Paso 5» |
| 6 | **Flujo en n8n:** leer, clasificar, anotar | Técnico | `plantillas/n8n/` |
| 7 | **Recordatorios** con cron | Técnico | `plantillas/servidor/recordatorios.py` |
| 8 | **Semana de prueba en silencio:** el bot solo anota, no contesta | Todos | — |
| 9 | **Encender las respuestas y tildar la planilla** | Técnico, con OK de Franco | — |
| 10 | **Entrega:** guía para el encargado y cobro del abono | Quien vende | `entrega.md` |

### Paso 5 · Evolution: una instancia por cliente
Todo se hace por SSH en el servidor, contra `http://127.0.0.1:8080` con el header `apikey: <clave global>`
*(la clave está en `/opt/evolution/.env`, solo root; nunca se copia afuera)*.
1. **Crear la instancia** `POST /instance/create` con `{"instanceName": "<cliente>", "integration": "WHATSAPP-BAILEYS"}`.
   Guardá el **token de la instancia** que devuelve: va al `.caddy.env`.
2. **Vincular el número:** `GET /instance/connect/<cliente>?number=549XXXXXXXXXX` da un **código de vinculación**.
   En el celular del chip: WhatsApp Business → Dispositivos vinculados → Vincular con el número de teléfono.
   *(Si el celular y la pantalla son el mismo, el código anda mejor que el QR.)*
3. **Ajustes:** que **no marque como leído**, que **escuche grupos** y que **rechace llamadas** con un mensaje
   *(«Soy un bot: no atiendo llamadas»)*.
4. **Webhook hacia n8n:** `POST /webhook/set/<cliente>` con la URL del webhook de n8n, el evento `MESSAGES_UPSERT`
   y **`base64: true`** *(si no, los audios no llegan)*.
5. **El ID del grupo:** sumá el número del bot al grupo del local y buscá el ID con
   `GET /group/fetchAllGroups/<cliente>?getParticipants=false`. Termina en `@g.us`: va en la config de n8n y del cron.
6. **La salida:** agregá en el `Caddyfile` un bloque para `/<segmento secreto>/message/sendText/<cliente>` *(ver la
   plantilla)* y reiniciá Caddy.

> ⚠️ **Antes de tocar la versión de Evolution:** probar en una instancia de prueba. Hoy se usa la `v2.3.7`.

## Lo que ya se sabe que falla *(y qué hacer)*
| Qué pasa | Por qué | Qué hacer |
|---|---|---|
| El bot deja de leer el grupo | **Se desvinculó el número** *(pasó el 01/12)* | Volver a vincular con el código *(paso 5.2)*. Está en la guía del encargado |
| Nada anda, ni el webhook | **Se agotó el cupo de n8n** | Mirar el uso del plan en n8n; sacar lo frecuente al servidor |
| «Sin clasificar» en el registro | Gemini saturado *(503)* o devolvió algo raro | Por eso hay respaldo. El mensaje no se pierde: queda para revisar |
| Lo nombran con @ y no contesta | WhatsApp a veces usa un ID interno *(LID)* en vez del número | Que escriban el nombre del bot en el mensaje |
| Se borraron las casillas de la planilla | Se pegó texto encima al limpiar | Al limpiar una semana, **destildar**: nunca pegar texto |
| Un audio no se anotó | El webhook no tenía `base64: true` | Ver paso 5.4 |
| El cupo gratis de Gemini se agotó | Flash tiene un tope diario chico en el plan gratis | Flash-Lite de principal y Gemma de respaldo, que tiene cupo propio. Con mucho uso, activar la facturación |

## Precio *(lo define Franco; esto es lo que se viene usando)*
**Asistente del equipo, en dólares:** USD 200 el armado y prueba en el primer local · USD 50 cada local que se suma ·
**USD 50 por local por mes** de abono. El abono incluye el bot andando, los cambios del día a día, el arreglo si se cae
*(dentro de 24 h)*, un informe corto a fin de mes, el número, el servidor y la IA. Sin permanencia, con 30 días de aviso.
Los datos son del cliente. **El asistente de clientes** *(contestar el WhatsApp del negocio)* se cotiza aparte, según los
mensajes que recibe.

## Si lo vendés y lo armás vos
- Corre el reparto que charlamos: **20 % de la venta** a quien la cierra y **35 % de construcción** a quien lo arma.
- **Por ahora el servidor y n8n los hace Franco.** Le pasás el relevamiento, la planilla y el JSON de recordatorios listos;
  él crea la instancia, el flujo y el cron. Si más adelante se abre el acceso, va con una llave SSH tuya.
- Anotá las horas de cada paso en la bitácora, como con los bocetos: así sabemos cuánto cuesta armar uno.

## 🔗 Relacionado
- [[relevamiento]] · [[entrega]] · [[maneki-neko]]
