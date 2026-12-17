---
name: obsidian-bases
description: Crea y edita archivos Obsidian Bases (.base) — vistas de tabla/tarjeta, filtros, fórmulas y propiedades — para mostrar notas como bases de datos. Usar al construir tableros, listas dinámicas o vistas filtradas de notas en la bóveda.
---

# Obsidian Bases

Bases (plugin core, activo en esta bóveda) convierte notas en filas de una base
de datos según su frontmatter. Un archivo `.base` es YAML.

## Estructura mínima

```yaml
filters:
  and:
    - 'status != "done"'
views:
  - type: table
    name: Pendientes
    order:
      - file.name
      - status
      - fecha
```

## Filtros

- Operadores lógicos: `and`, `or`, `not` (anidables).
- Comparan propiedades de la nota: `status == "activo"`, `fecha > 2026-01-01`.
- Propiedades implícitas del archivo: `file.name`, `file.path`, `file.mtime`,
  `file.ctime`, `file.tags`, `file.links`.

```yaml
filters:
  or:
    - 'file.hasTag("proyecto")'
    - and:
        - 'status != "archivado"'
        - 'fecha >= 2026-06-01'
```

## Vistas

- `type: table` — filas y columnas; usa `order` para elegir/ordenar columnas.
- `type: cards` — tarjetas; admite `image` para una propiedad de imagen.
- Cada vista puede tener su propio `filters` además del global.

```yaml
views:
  - type: cards
    name: Galería
    image: portada
    order:
      - file.name
      - fecha
```

## Fórmulas y propiedades calculadas

```yaml
formulas:
  dias_abierto: 'now() - fecha'
properties:
  fecha:
    displayName: Creada
```

- Las fórmulas se referencian como `formula.nombre` en `order`/`filters`.
- Funciones útiles: `now()`, `date()`, `if()`, `link()`, `number()`,
  concatenación con `+`.

## Reglas

- El frontmatter de las notas es la fuente de datos: para que una columna exista,
  las notas deben tener esa propiedad. Coordínalo con [[obsidian-markdown]].
- Mantén indentación YAML de 2 espacios. Cita los valores de texto.
- No inventes funciones; si dudas de una función de Bases, deja la fórmula simple
  y coméntalo.
