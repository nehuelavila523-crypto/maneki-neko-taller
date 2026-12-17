---
name: obsidian-markdown
description: Crea y edita notas con sintaxis Obsidian Flavored Markdown — wikilinks [[...]], embeds ![[...]], callouts, propiedades/frontmatter, tags y block IDs. Usar al escribir o modificar archivos .md dentro de una bóveda de Obsidian.
---

# Obsidian Flavored Markdown

Reglas para escribir y editar notas `.md` de Obsidian. Obsidian extiende el
Markdown estándar; respeta estas extensiones en lugar de convertirlas a Markdown
genérico.

## Reglas de oro

- **NO** conviertas `[[wikilinks]]` a enlaces Markdown `[texto](ruta)` salvo
  petición explícita.
- Al editar frontmatter, **conserva las claves existentes**; añade claves nuevas
  solo cuando se pida.
- Enlaza por **nombre de nota**, no por ruta. Obsidian resuelve `[[Nota]]` aunque
  esté en otra carpeta.
- Usa `/` (forward slash) en rutas, nunca `\`.

## Propiedades (frontmatter YAML)

Va al inicio del archivo, entre `---`:

```yaml
---
tags:
  - proyecto/ejemplo
  - idea
aliases:
  - Nombre alternativo
fecha: 2026-06-28
estado: en-progreso
---
```

- Tipos soportados: texto, lista, número, fecha, checkbox.
- `tags` y `aliases` son listas. Las fechas usan `YYYY-MM-DD`.

## Wikilinks

- `[[Nota]]` — enlace estándar.
- `[[Nota|Texto visible]]` — alias de visualización.
- `[[Nota#Encabezado]]` — enlace a una sección.
- `[[Nota#^block-id]]` — enlace a un bloque concreto.
- `[[#Encabezado]]` — enlace dentro de la misma nota.

## Embeds (incrustar)

Prefijo `!`:

- `![[Nota]]` — incrusta la nota completa.
- `![[imagen.png|300]]` — imagen con ancho en píxeles.
- `![[Nota#Sección]]` — incrusta solo una sección.

## Callouts

```markdown
> [!note] Título opcional
> Contenido del callout.

> [!warning]- Plegado por defecto
> El `-` lo colapsa; `+` lo deja expandido.
```

Tipos comunes: `note`, `tip`, `info`, `todo`, `warning`, `danger`, `example`,
`question`, `quote`, `success`, `failure`.

## Tags

- En línea: `#idea`, `#proyecto/ejemplo` (anidado con `/`).
- En frontmatter: bajo la clave `tags` (sin `#`).
- Permitidos: letras, números (no al inicio), `_`, `-`, `/`.

## Block IDs y notas al pie

- Block ID: añade `^un-id` al final de un párrafo para poder enlazarlo.
- Nota al pie: `texto[^1]` y luego `[^1]: definición`.

## Tareas

```markdown
- [ ] Pendiente
- [x] Completada
```

## Al corregir un error

Si te corrijo sobre cómo manejar Markdown de Obsidian, anota la regla nueva en
este archivo o en `CLAUDE.md` para no repetir el fallo.
