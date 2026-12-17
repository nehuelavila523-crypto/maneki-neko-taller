# 🐈 El taller de Maneki Neko — instalación

**Este documento es el guion de instalación.** Está escrito para que **Claude Code lo ejecute** en la
compu de un socio *(la primera vez, Tiziano)*. Cada paso dice quién lo hace:
`[CLAUDE]` lo hace el asistente; `[TIZIANO]` lo hace la persona. En los pasos `[TIZIANO]`, **detenete,
pedilo con palabras simples y esperá la confirmación.**

> **Qué queda instalado:** una carpeta que es a la vez **bóveda de Obsidian** y **proyecto de Claude**,
> con las reglas del taller (`CLAUDE.md`), las skills para los bocetos (`.claude/skills/`), la nota del
> proyecto y el primer boceto para arrancar.

---

## 0 · Antes de empezar `[TIZIANO]`
- [ ] **La app de Claude** instalada *(claude.ai/download)*, con **plan pago** y la sesión iniciada con
      **tu propia cuenta**. Se usa la pestaña **Code**.
- [ ] **Obsidian** instalado *(obsidian.md)*.
- [ ] **Una cuenta de GitHub** y la **invitación al repo aceptada** *(llega por mail o en
      github.com/notifications)*. El repo es privado: sin la invitación no se puede bajar.

### Cómo se arranca *(la primera vez)*
1. Abrí la app de Claude → pestaña **Code** → elegí la carpeta **Documentos**.
2. Pegá este mensaje:
   > *«Cloná https://github.com/nehuelavila523-crypto/maneki-neko-taller adentro de esta carpeta. Si
   > git no está instalado, decime cómo instalarlo. Cuando termine, decime que abra una sesión nueva
   > en la carpeta `maneki-neko-taller`.»*
3. Si se abre el navegador para entrar a GitHub, iniciá sesión: es el permiso para bajar el repo privado.
4. **Abrí una sesión nueva de Code en la carpeta `Documentos\maneki-neko-taller`** y escribí:
   > *«Leé el README y seguí la instalación.»*

> **Claude Code:** si estás leyendo esto desde una sesión abierta en otra carpeta, frená y pedí el paso 4.
> Las skills y `CLAUDE.md` solo se cargan si la sesión está abierta **en la carpeta del taller**.

---

## 1 · Revisar que esté todo `[CLAUDE]`
Verificá y mostrá una tabla con ✅ o ❌:

| Qué | Dónde |
|---|---|
| Las reglas del taller | `CLAUDE.md` |
| La nota del proyecto | `proyectos/maneki-neko.md` |
| El primer boceto | `bocetos/aurelia/aurelia.md` |
| El ejemplo de método | `bocetos/ejemplos/berenice-v2-metodo.md` |
| 3 plantillas | `templates/` *(boceto, proyecto, bitácora)* |
| **13 skills** | `.claude/skills/` *(acompanar-la-creatividad, agent-reach, aprender-cualquier-tema, armar-bot-whatsapp, awwwards, jury, lemo-opuscar, novedades-maneki, no-ai-slop, obsidian-markdown, obsidian-notes, obsidian-canvas, obsidian-bases)*, cada una con su `SKILL.md` |

**Prueba de que las skills se cargaron:** fijate si `awwwards` y `jury` figuran entre tus skills
disponibles en esta sesión. Si no figuran, la sesión está abierta en otra carpeta: volvé al paso 4 del 0.

## 2 · Node para los scripts de las skills `[CLAUDE]` + `[TIZIANO]`
`/awwwards` y `/jury` usan scripts de Node 20 o más nuevo para sacar capturas y auditar el boceto.
1. `[CLAUDE]` Corré `node -v`.
2. Si no está o es menor a 20: pedile a Tiziano permiso para instalar Node LTS
   *(en Windows: `winget install OpenJS.NodeJS.LTS`)* y, después, que **cierre y vuelva a abrir la app**.
3. **No instales nada más ahora.** Lo que cada skill necesite *(Playwright, el navegador para las
   capturas)* lo pide ella cuando se usa por primera vez, y se aprueba en ese momento.

## 3 · Abrir la bóveda en Obsidian `[TIZIANO]`
En Obsidian: **Abrir carpeta como bóveda** → `Documentos\maneki-neko-taller`.
Si pregunta por los plugins o por «confiar en el autor», decí que sí: la bóveda no trae plugins de terceros.

## 4 · El nombre del asistente `[CLAUDE]` + `[TIZIANO]`
Preguntale a Tiziano cómo quiere que te llames *(si no se le ocurre, proponé tres nombres)* y anotalo
en `CLAUDE.md`, sección «Cómo trabajamos».

## 5 · La prueba `[TIZIANO]` + `[CLAUDE]`
Tiziano escribe:
> *«Armame la bitácora de hoy y anotá que instalé el taller.»*

| Resultado | Qué significa |
|---|---|
| ✅ Aparece `bitacora/AAAA-MM-DD.md` con la plantilla y la sección «🔗 Relacionado» | **Instalación exitosa** |
| ❌ Responde sin crear nada | La sesión no está en la carpeta del taller: volver al paso 4 del 0 |

## 6 · Cómo compartimos los cambios `[CLAUDE]` *(explicáselo a Tiziano)*
La bóveda se comparte por GitHub. Es simple:
- **Al empezar a trabajar:** *«traé lo nuevo»* → `git pull`.
- **Al terminar:** *«subí lo de hoy»* → `git add`, un commit que diga qué se hizo en castellano, y `git push`.
- **Las fotos, los HTML terminados y los videos no se suben** *(el `.gitignore` los deja afuera)*: van a la
  carpeta de Maneki Neko en el Drive, y en la nota queda el link.
- Si `git pull` avisa de un conflicto, **no lo resuelvas solo**: mostrale a Tiziano qué choca y que decida.

## 7 · Las novedades, a la mañana y a la noche `[CLAUDE]` + `[TIZIANO]`
La skill `novedades-maneki` mira qué cambió en el [tablero](https://claude.ai/artifact/Cv16AHYLpemGuekzGCdUd1)
y en este repo, y lo anota en `estado/novedades.md` *(local, no se sube)*. El tablero lo lee de
`tablero/tablero.md`, la copia que actualiza la Vega de Franco a las 9 y a las 21.
1. `[CLAUDE]` Probala una vez: corré la skill. La primera vez solo guarda el punto de partida.
   El tablero se lee de `tablero/tablero.md`, una copia que se actualiza sola: **no intentes abrir el
   tablero original**, porque desde otra cuenta sus datos no se pueden leer.
2. `[TIZIANO]` En la app de Claude, crear una **tarea programada** *(en la barra de la izquierda:
   «Programadas» → «Nueva»)*:
   - **Carpeta:** `Documentos\maneki-neko-taller`
   - **Cuándo:** todos los días a las **9:00 y a las 21:00** *(o los horarios que le sirvan)*
   - **Qué hace:** *«Corré la skill novedades-maneki.»*
3. La tarea corre **solo con la compu prendida**. Si estaba apagada, corre cuando se prende.

## 8 · Y ahora, el boceto `[TIZIANO]`
Abrí `bocetos/aurelia/aurelia.md`: ahí está todo lo que tiene que tener, las preguntas para responder
antes y el mensaje para arrancar con `/awwwards`. **Anotá las horas de cada parte**, también lo que trabe.

## 9 · Video y código liviano: Lemo-Opuscar y Ponytail *(sumados el 17/12)* `[CLAUDE]` + `[TIZIANO]`
Si el taller ya estaba instalado, primero: *«traé lo nuevo»* → `git pull`. Después **cerrá la sesión y abrí una nueva
en la carpeta del taller**, para que se carguen la skill y el plugin.

**A · Ponytail** *(plugin; hace que Claude escriba solo el código necesario)*
1. `[CLAUDE]` Corré `node -v`: Ponytail usa Node *(el mismo del paso 2)*.
2. `[TIZIANO]` Al abrir la carpeta, la app pregunta si instalar el marketplace **ponytail** y el plugin
   **ponytail@ponytail**: decí que sí. Viene fijo en la versión **v5.4.0** desde `.claude/settings.json`.
3. `[CLAUDE]` Si no preguntó, escribí `/plugin` y fijate que figure **ponytail** activado.
   No lo instales a nivel usuario: queda solo en esta carpeta.

**B · Lemo-Opuscar** *(skill de cortos animados hechos con código)*
La biblioteca es grande y, de fábrica, **se actualiza sola en cada uso**. La dejamos **fija en el commit `439b98a`**, el
que se revisó. Por eso se clona a mano, sin la marca `lemo.managed`:
1. `[CLAUDE]` Si `~/lemo-opuscar` no existe, en Git Bash:
   ```sh
   git clone --filter=blob:none --no-checkout https://github.com/lemomo-ai/lemo-opuscar.git ~/lemo-opuscar
   cd ~/lemo-opuscar
   MSYS_NO_PATHCONV=1 git sparse-checkout set --no-cone '/*' '!/styles/*/demo/' '!/styleboard/' '!/docs/readme/' '!/docs/cover.jpg' '!/styles/*/poster.jpg'
   git checkout --detach 439b98a
   ```
   **No** corras `git config lemo.managed true`: esa marca es la que la hace actualizarse sola.
2. `[CLAUDE]` Corré `sh .claude/skills/lemo-opuscar/scripts/setup.sh`. Tiene que terminar con `LIB=` y la ruta,
   y listar lo que falte del sistema.
3. `[TIZIANO]` Si falta algo, Claude te pide permiso para instalarlo con winget: **FFmpeg** *(`winget install Gyan.FFmpeg`)*
   o **Python 3.12** *(`winget install Python.Python.3.12`)*. Después, cerrar y volver a abrir la app.
4. `[CLAUDE]` Corré `sh .claude/skills/lemo-opuscar/scripts/setup.sh deps` *(tarda unos minutos la primera vez)*.
   Voz y música *(`deps voice`, `deps music`)* recién cuando un video las necesite.
5. **La prueba** `[TIZIANO]`: *«¿Qué estilos de video hay en Lemo-Opuscar?»* Si los lista, quedó.

> **Los videos son de quien los hace, también los de clientes.** El código es MIT; las guías son CC BY-NC, con permiso
> para películas propias y de clientes *(ver `LICENSE` en la carpeta de la skill)*.

## 10 · Navegar: Claude en Chrome y Agent Reach *(sumados el 17/12)* `[CLAUDE]` + `[TIZIANO]`
**A · Claude en Chrome** *(Claude usa tu Chrome: abre páginas, las lee, completa formularios)* `[TIZIANO]`
1. En Chrome, buscá en la **Chrome Web Store** la extensión **Claude**, la oficial de **Anthropic**, e instalala.
   Fijate que el autor diga Anthropic: hay copias.
2. Iniciá sesión en la extensión con **la misma cuenta** de la app.
3. En la app, pestaña Code, pedile: *«abrí google.com en Chrome»*. La primera vez pide permiso por cada sitio.
> **Reglas:** Claude no escribe contraseñas ni datos de tarjeta, y no compra ni manda mensajes sin que lo confirmes.
> **La app de escritorio ya trae su propio navegador** *(el panel de vista previa)*: para ver los bocetos alcanza con ese,
> sin la extensión.

**B · Agent Reach** *(YouTube, GitHub y la web pública, sin cuentas)* `[CLAUDE]`
Fijo en el commit `3bf3f00`, el que se revisó. Necesita **Python 3.10 o más** *(el del paso 9 sirve)*. En Git Bash:
```sh
git clone https://github.com/Panniantong/Agent-Reach.git ~/.agent-reach-src
git -C ~/.agent-reach-src checkout --detach 3bf3f00
python -m venv ~/.agent-reach-venv
~/.agent-reach-venv/Scripts/python -m pip install ~/.agent-reach-src
```
- **Nunca `pip install agent-reach` a secas:** el paquete de PyPI con ese nombre es otro proyecto.
- **No** corras `agent-reach setup`, `login`, `add` ni `browser`: piden las cookies de tus redes.
- **La prueba** `[TIZIANO]`: *«buscá en YouTube un tutorial de GSAP ScrollTrigger y resumime el primero»*.

---

## 11 · Los bots de WhatsApp *(sumado el 17/12)*
No hay nada que instalar: todo está en la carpeta **`bots/`** *(guía, relevamiento, entrega y plantillas)* y en la
skill `armar-bot-whatsapp`. Para arrancar: *«quiero armar un bot de WhatsApp»*.

---

## Si usás claude.ai en el navegador en vez de la app
Las skills no se cargan solas. Hay que subirlas a mano: **Configuración → Capacidades → Skills →
Subir**, una por una, comprimiendo cada carpeta de `.claude/skills/` en un `.zip`. Funciona, pero los
scripts de `/awwwards` y `/jury` *(capturas)* no corren en el navegador. **Para los bocetos, la app con
la pestaña Code es el camino.**

## Licencias
Las skills de terceros son MIT y traen su `LICENSE` en la carpeta → [THIRD_PARTY.md](THIRD_PARTY.md).
