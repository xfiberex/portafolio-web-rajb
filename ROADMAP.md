# Roadmap — Portafolio Web

Qué falta por hacer. Las tareas ya cerradas están en [HISTORY.md](HISTORY.md). Para *qué cambió* ver [CHANGELOG.md](CHANGELOG.md); para *por qué se
decidió así* ver [CONTEXT.md](CONTEXT.md).

> **Origen.** Este archivo sustituye a `docs/BACKLOG.md` (auditoría del 2026-09-08).
> El backlog anterior no tenía IDs de tarea, así que nada vivía todavía en commits ni
> issues: se renumeró entero al esquema por severidad `T{tier}-{nn}`. Cada tarea heredada
> indica su origen. A partir de aquí **los IDs son permanentes**.

Los datos entre paréntesis son **medidos**, no estimados, salvo donde diga *estimado*.

---

## Índice

| Tier | Tema | Tareas | Abiertas | Esfuerzo |
|---|---|---:|---:|---|
| **Tier 0** | Crítico / bloqueante | 3 | 0 | — (cerrado) |
| **Tier 1** | Alta prioridad — accesibilidad AA, build y documentación que engaña | 9 | 0 | — (cerrado) |
| **Tier 2** | Mejoras sustanciales — rendimiento, QA, SEO, contenido | 23 | 0 | — (cerrado) |
| **Tier 3** | Pulido y mantenimiento | 20 | 0 | — (cerrado) |
| **Tier 4** | Futuro / opcional | 6 | 2 | bajo·2 |
| | **Total** | **61** | **2** | |

**No hay ninguna tarea de Tier 0 abierta.** La auditoría del 2026-09-08 no encontró
vulnerabilidades explotables, pérdida de datos ni fallos que rompan producción. Las tres
tareas de Tier 0 son las del backlog anterior, ya cerradas.

**Tiers 0, 1, 2 y 3 están cerrados**; solo quedan las opcionales de Tier 4. El repositorio pasó de **cero pruebas**
(2026-09-08) a **117 unitarias + 46 e2e + 6 snapshots visuales** (2026-09-10), todas en CI,
junto con axe en los dos temas, formato con Prettier y presupuestos de Lighthouse que fallan
el build.

> 📌 **Estado al 2026-12-31 (para retomar en otro equipo).**
> - Todo subido; CI verde en `main` y producción revisada por el dueño del repo.
> - `v2.0.0` etiquetada y publicada (T2-21). **Los tags se suben aparte:** `git push origin <tag>`.
> - T4-02 (cabeceras) y T4-05 (`llms.txt`) cerradas y verificadas en producción.
> - **Abiertas (2):** **T4-01** y **T4-06**, y ninguna tiene trabajo pendiente: a T4-01 solo le
>   falta TypeScript 7, que `typescript-eslint` aún no admite, y T4-06 es solo de vigilancia.
> - El build prerenderiza (T4-04). Si algún día el LCP de `lhci` rompe, mirar primero cuánto
>   ha crecido `dist/index.html`: marca unos 905 ms y el límite es 1200.
> - Si un equipo no compila con `Cannot find module 'vitest'`, es `node_modules` desfasado
>   respecto al lockfile: `npm ci`.
> - El aviso `GitHub token not set` de Lighthouse CI es informativo y se deja así a propósito:
>   el token solo añadiría un *status check* duplicado, sin enlace al informe porque el
>   `upload.target` es `filesystem`.
> - Los snapshots visuales se regeneran con el comando de Docker del README; en Git Bash hace
>   falta `MSYS_NO_PATHCONV=1`, y Docker Desktop tiene que estar arrancado.

---

## Tier 4 — Futuro / opcional

- [ ] **[T4-01] Actualizar dependencias y cerrar los avisos de `npm audit`**
  - **Área:** Seguridad · **Ubicación:** `package.json`, `package-lock.json`
  - **Qué hacer:** `npm audit` reporta 3 vulnerabilidades (2 altas, 1 moderada), todas
    **transitivas y solo de desarrollo**: `eslint → minimatch → brace-expansion` (DoS),
    `eslint → @humanfs/node` (copia recursiva por symlink) y `vite → postcss → nanoid`. Ninguna
    llega al bundle publicado, así que el riesgo para el sitio es nulo; el riesgo es para la
    máquina que construye. `npm audit fix` las resuelve. Hay además 17 dependencias con versión
    nueva disponible, incluidos saltos mayores (Vite 8, Framer Motion 13, lucide-react 1,
    TypeScript 7) que merecen su propia sesión.
  - **Criterio de aceptación:** `npm audit` sin vulnerabilidades y CI en verde.
  - **Esfuerzo:** bajo · **Depende de:** ninguna
  - **Avance 2026-09-10 (sigue abierta):** el aviso ya no era de 3 sino de **15** (2 bajas,
    4 moderadas, 9 altas). `npm audit fix` **sin** `--force`, que solo cambia
    `package-lock.json`, resolvió las que tenían arreglo compatible: `nanoid` 3.3.19 (la
    única que figuraba como de producción, vía `postcss`, y que no entra en el bundle),
    `brace-expansion` 5.0.9 y `@humanfs/node` 0.16.8. **Producción: 0 vulnerabilidades.**

    Quedan **12, todas dentro de `@lhci/cli`** (`lighthouse`, `puppeteer-core`,
    `extract-zip`, `tmp`, `uuid`, `inquirer`, y `express`/`qs` de su servidor). La 0.15.1
    instalada es la última publicada y fija esas versiones, así que ninguna actualización lo
    arregla; el «arreglo» que propone npm es bajar a la 0.1.0, que es más antigua. Riesgo
    real, revisado contra cómo se usa aquí: CI lanza `lhci autorun` con el Chrome del
    sistema (no descarga navegador, así que `@puppeteer/browsers` y `extract-zip` no se
    ejecutan), sube a `filesystem` (no arranca el servidor `express`) y no usa el asistente
    interactivo (`inquirer`). **El código vulnerable no se ejecuta.**

    Para cumplir el criterio sin tocar ese riesgo: quitar `@lhci/cli` de `devDependencies` y
    lanzarlo con `npx @lhci/cli@0.15.1 autorun` en CI. El árbol vulnerable dejaría de estar en
    el lockfile del proyecto y `npm audit` quedaría en 0. A cambio, `npm run lighthouse` en
    local descargaría la herramienta la primera vez.

    **Decidido 2026-09-10: se deja como está.** Las 12 restantes dependen por completo de
    `@lhci/cli`, no se ejecutan en este uso y moverla a `npx` solo limpiaría el informe, no el
    riesgo. La tarea sigue abierta a propósito, pero ya no por trabajo pendiente: se cierra en
    cuanto `@lhci/cli` publique una versión que actualice `lighthouse`, `tmp` y `uuid`. Para
    comprobarlo: `npm view @lhci/cli version` (hoy 0.15.1, de junio de 2025).
  - **Avance 2026-12-31:** salió `@lhci/cli` 0.18.0 y se actualizó todo lo compatible.
    **`npm audit`: 0** (eran 39).

    ⚠️ **Los LCP de Lighthouse 12 y 13 no se comparan.** El mismo build de antes de actualizar da
    2481 ms con la 12 y **905 ms** con la 13; el actualizado, 906 ms. La web no es más rápida:
    cambió el cálculo, así que el margen de 112 ms ya no aplica. El umbral baja de 2500 a
    **1200 ms**.

    **Saltos mayores hechos el mismo día:** Vite 8, Framer Motion 15 y lucide-react 1. TypeScript
    sube a la 6.0 y no a la 7: `typescript-eslint` solo admite `<6.1.0`. Es lo único que falta.

- [ ] **[T4-06] `skills-lock.json`: JSON inválido y desactualizado** *(viene de BACKLOG 5)*
  - **Área:** Herramientas · **Ubicación:** `skills-lock.json` (fuera del repositorio, en `.gitignore`)
  - **Qué hacer:** el primer byte es `@` (`0x40`), así que el archivo empieza con `@{` y
    `JSON.parse` falla en el carácter 1 — probablemente un `Out-File` de PowerShell que arrastró
    el `@` de un literal `@{`. Se arregla borrando un carácter. Además el lock está
    desactualizado: 17 skills instaladas, 10 fijadas. **Ya se decidió dejarlo** (ver *Decisiones
    cerradas*); queda aquí solo como recordatorio por si la herramienta de skills empieza a fallar
    al leerlo.
  - **Criterio de aceptación:** ninguno — tarea de vigilancia, no de ejecución.
  - **Esfuerzo:** bajo · **Depende de:** ninguna

---

## Decisiones cerradas

Lo que se decidió **no** hacer, y por qué. No volver a proponerlo sin un hecho nuevo que invalide
la decisión.

| Decisión | Motivo | Fecha |
|---|---|---|
| **El verificador de enlaces no corre en cada PR** | Los enlaces externos flaquean por causas ajenas al commit, y romper PRs por eso entrena a ignorar el CI. Corre por cron semanal y abre un issue. | 2026-07-28 |
| **`lychee` excluye LinkedIn** | Devuelve 999 a todo cliente sin sesión de navegador. Sería un falso positivo permanente. Verificado con `curl`. | 2026-07-28 |
| **`lychee` excluye las raíces de `fonts.googleapis.com` y `fonts.gstatic.com`** | Son orígenes de `preconnect`, no documentos: su raíz devuelve 404. El ancla `/?$` deja que sí se compruebe la URL real del CSS de Inter. | 2026-07-28 |
| **No arreglar `skills-lock.json`** | Es una herramienta local, está en `.gitignore` y no afecta al proyecto. Se deja documentado en T4-06 por si algún día molesta. | 2026-07-28 |
| **Sin banner de cookies** | El sitio no usa cookies, ni analítica, ni almacenamiento local, ni formularios. Verificado en la pestaña de red el 2026-09-08: cero peticiones a terceros salvo la fuente. Un banner aquí sería teatro de cumplimiento. Revisar solo si se añade analítica (T4-03). | 2026-09-08 |
| **El acento son dos tokens, no uno** | `--value-primary` (62.8 %, acento sobre superficie oscura) y `--value-primary-strong` (56 %, relleno de botón). No es duplicación: los dos papeles exigen rangos de luminosidad que **no se solapan** (L ≥ 59.5 % vs L ≤ 56.5 %). Unificarlos vuelve a romper uno de los dos. Medido, ver T1-01. | 2026-09-08 |
| **`sitemap.xml` sin `<changefreq>` ni `<priority>`** | Google los ignora desde 2023 y con una sola URL `<priority>` no ordena nada. Serían dos líneas que aparentan hacer algo. | 2026-09-08 |
| **Sin tests de componentes que solo renderizan datos estáticos** | Es ceremonia: afirmarían que `map` funciona. El valor está en las funciones puras (T2-07) y en los flujos de interacción (T2-10). | 2026-07-28 |
| **Los tamaños de texto de cuerpo no son fluidos** | Solo los de display (`--text-3xl` a `--text-6xl`) usan `clamp`. Los de cuerpo usan los valores por defecto de Tailwind a propósito: 16 px mínimo en móvil, sin sorpresas de legibilidad. | 2026-07-28 |
