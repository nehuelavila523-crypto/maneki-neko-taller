---
name: obsidian-canvas
description: Crea y edita archivos JSON Canvas (.canvas) de Obsidian — nodos de texto/archivo/enlace/grupo y aristas de conexión — para mapas visuales y diagramas. Usar al construir lienzos, mapas mentales o esquemas visuales en la bóveda.
---

# JSON Canvas (.canvas)

Un `.canvas` es un archivo JSON con el formato abierto JSON Canvas. Tiene dos
arrays de nivel superior: `nodes` y `edges`.

## Estructura

```json
{
  "nodes": [
    { "id": "a", "type": "text", "text": "Idea central", "x": 0, "y": 0, "width": 250, "height": 100 },
    { "id": "b", "type": "file", "file": "Proyecto X.md", "x": 400, "y": 0, "width": 300, "height": 200 }
  ],
  "edges": [
    { "id": "e1", "fromNode": "a", "toNode": "b", "fromSide": "right", "toSide": "left" }
  ]
}
```

## Nodos (`nodes`)

Campos comunes: `id` (único), `x`, `y`, `width`, `height`, y opcional
`color` ("1"–"6" preset, o hex `#rrggbb`).

Por `type`:

- `text` — campo `text` con Markdown.
- `file` — campo `file` (ruta a una nota o imagen de la bóveda); opcional
  `subpath` (`#encabezado`).
- `link` — campo `url`.
- `group` — contenedor; opcional `label` y `background`.

## Aristas (`edges`)

- `id`, `fromNode`, `toNode` (ids de nodos).
- Opcional: `fromSide`/`toSide` (`top`|`right`|`bottom`|`left`),
  `fromEnd`/`toEnd` (`none`|`arrow`), `color`, `label`.

## Reglas

- Los `id` deben ser únicos y estables; al reordenar, no los reutilices.
- Coordenadas en píxeles; el origen `(0,0)` es arbitrario, deja separación
  (>=50 px) entre nodos para que no se solapen.
- Mantén JSON válido (comas, comillas dobles). No añadas comentarios — JSON no
  los admite.
- Para enlazar conceptos usa nodos `file` que apunten a notas reales y conéctalos
  con aristas; así el lienzo refuerza el grafo de [[obsidian-notes]].
