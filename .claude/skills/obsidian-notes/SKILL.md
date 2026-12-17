---
name: obsidian-notes
description: Crea, organiza y enlaza notas en la bóveda de Obsidian siguiendo convenciones de notas atómicas, índices (MOC), notas diarias y plantillas. Usar al crear notas nuevas, reestructurar carpetas, conectar ideas o mantener el grafo de la bóveda.
---

# Notas y organización de la bóveda

Flujo para crear y conectar notas. Para la sintaxis Obsidian usa la skill
[[obsidian-markdown]].

## Principios

- **Notas atómicas**: una idea por nota. Mejor varias notas enlazadas que una
  gigante.
- **Conecta, no archives**: cada nota nueva debería enlazar al menos a una
  existente. Los enlaces hacen útil el grafo, no las carpetas.
- **Nombre = título**: el nombre de archivo es el identificador de enlace. Usa
  nombres descriptivos en **minúsculas con guiones** y estables
  (`onboarding-de-clientes.md`, no `nota-3.md`). Las notas diarias son
  `YYYY-MM-DD.md`.

## Crear una nota nueva

1. Decide la ubicación (carpeta) según el tema; si no encaja, déjala en la raíz.
2. Añade frontmatter mínimo:
   ```yaml
   ---
   tags:
     - tema/relevante
   fecha: 2026-06-28
   ---
   ```
3. Escribe el contenido en secciones con encabezados `##`.
4. Enlaza a 1+ notas relacionadas con `[[...]]`. Si la nota destino aún no
   existe, el enlace sirve igual y marca algo que escribir luego.

## Notas índice (MOC — Map of Content)

Para un tema con muchas notas, crea una nota índice que las agrupe:

```markdown
# MOC — Inicio

## Áreas
- [[Proyecto X]]
- [[Reuniones]]

## Ideas sueltas
- [[Idea sobre Y]]
```

Enlaza las notas hijas de vuelta al MOC.

## Notas diarias y plantillas

- El plugin **Daily notes** está activo: las notas diarias siguen su formato de
  fecha configurado. No cambies el formato salvo petición.
- El plugin **Templates** está activo: si existe una carpeta de plantillas,
  reutilízala en vez de inventar estructura nueva.

## Reorganizar o renombrar

- Al renombrar una nota, **actualiza los wikilinks entrantes** que la apunten
  (busca `[[Nombre viejo`).
- No muevas en masa archivos sin confirmar; los enlaces por nombre sobreviven a
  mover de carpeta, pero los enlaces por ruta no.

## Convenciones de esta bóveda

> Completa esta sección a medida que la bóveda crezca: carpetas principales,
> esquema de tags, formato de notas diarias. Mantener aquí lo específico evita
> que se repitan las mismas instrucciones cada sesión.
