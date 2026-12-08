---
tags: [boceto, ejemplo, estado/listo]
fecha: 2026-11-25
comercio: Berenice
---
# 🧭 Ejemplo · Berenice v2 — el método de `/awwwards`

> [!info] Es el `DESIGN.md` que armó la skill para el boceto v2 de Berenice *(25/11/2026)*.
> **Lo más útil para entender cómo piensa la skill:** primero tres conceptos, después uno elegido con
> su porqué, después el sistema. El HTML y las capturas están en la carpeta «ejemplos» del Drive
> *(llevan fotos de un comercio real: para mirar, no para reenviar)*.

## Brief
- **Quién:** Berenice, cafetería y pastelería de Castelar con dos locales: Av. Sarmiento 2501 (9 a 21) y Av. Arias 2486 (8 a 21).
- **Para quién:** vecinos de Castelar que entran desde el celular, muchas veces con mala señal.
- **Para qué:** saber a cuál ir, si está abierto, qué hay para comer y reservar.
- **Material:** 5 fotos de su Instagram, de baja resolución *(la más grande, 480 px)*. Sin logo. Sin precios.
- **Supuestos:** precios `$ ···`; el botón de reservas no abre WhatsApp; no se sabe qué foto es de qué local, así que ninguna se asigna a una casa.

## Conceptos
| | Idea | Ancla | Firma | O/F/Fe/P |
|---|---|---|---|---|
| **A. Formal: dos casas, un reloj** | La web está partida en dos columnas, una por casa, y la hora real decide cuál está encendida | Dos locales con horarios distintos y su frase «Dos casas. Una misma esencia» | Al bajar, las dos casas se separan y en la costura aparece el mostrador | 4 / 5 / 5 / 2 |
| B. Material: el corte de la marquise | La página se lee como el corte de una torta, capa por capa | La marquise es su estrella | Cada sección es una capa que se apoya sobre la anterior | 3 / 4 / 4 / 3 |
| C. Lugar: las dos avenidas | Sarmiento y Arias como dos líneas de un mapa | Los números 2501 y 2486 | Los números de puerta giran como un contador | 3 / 4 / 4 / 2 |

*O/F/Fe/P = originalidad, encaje, factibilidad y «portabilidad» (si se puede llevar a otro local; cuanto más bajo, mejor).*

**Elegido: A.** Es lo único que no se puede llevar a otra pastelería, y responde la pregunta real del
cliente: ¿a cuál voy y está abierta? De C se toma un detalle: los números de puerta como tipografía grande.

## Concept Card
```
Idea:        Dos casas y una sola esencia; la hora te dice a cuál ir.
Metaphor:    Dos mitades que se separan para mostrar lo que comparten.
Signature:   Hero en escenario fijo: 2501 y 2486 se separan con el scroll y en la costura se abre el mostrador (clip-path).
Emotion:     Reconocer tu esquina en tres segundos: «Arias ya abrió».
Motion verb: abrirse desde el centro, como una puerta doble.
Screenshot:  Los dos números separados y el mostrador en el medio con «Dos casas. Una misma esencia».
```

## Sistema
- **Paleta:** cacao `#1C1411` (fondo) · crema `#F3ECE2` (tinta) · harina `#B9AC9E` (secundario) · línea `#3A2C25` · matcha `#B7C98A` (abierto, acento único) · dulce de leche `#D9A066` (solo para «cerrada»).
- **Tipografía:** Bricolage Grotesque (display: números de puerta y títulos, con tracking negativo) · Switzer 400/500 (texto y UI).
- **Grilla:** 12 columnas, gutter de 24 px, márgenes de 5vw; todo se alinea a la costura central.
- **Forma:** cero radio, salvo el punto de «ahora» (círculo).
- **Movimiento:** una sola curva (`power3.out`); lo grande se mueve más lento; hovers que se abren desde el centro.
- **Quieto en reposo, por decisión:** lo único que se mueve solo es el reloj real.

## Composición
```
Hero (escenario fijo, 200svh)   Casas (línea de horario)      Carta (índice)
| SARMIENTO | ARIAS |           |7 ··8···9········21··22|      | Marquise (foto grande) |
|   2501    | 2486  |           | Arias ████████████    |      |------------------------|
| abierta   |abierta|           | Sarm.   ██████████    |      | Café · Matcha          |
|      [foto]       |           |      ● ahora          |      | Patagonia · Crumble ...|
Un lugar para (lista grande + foto)   Reservas (reglas + hoy)   Pie
```

## Test de genericidad
Un modelo genérico haría un hero centrado con «Berenice» sobre la foto y tres tarjetas. Se cambió: no
hay hero centrado sobre foto *(la foto es chica y se muestra a su tamaño en la costura)*, no hay tarjetas
de tres, y el horario es una línea de tiempo con la hora real en vez de un párrafo.

## Fuera de alcance *(es un boceto local)*
Sin página interna ni 404, sin OG, canonical ni sitemap: no se publica. Si el comercio dice que sí, se suman.

## 🔗 Relacionado
- [[_moc-bocetos]] · [[aurelia]] · [[maneki-neko]]
