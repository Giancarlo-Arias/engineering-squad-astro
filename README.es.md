# Engineering Squad Astro — Creative Web Engineering

*[Read in English](README.md)*

[![Validate](https://github.com/Giancarlo-Arias/engineering-squad-astro/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/Giancarlo-Arias/engineering-squad-astro/actions/workflows/validate.yml)
[![Licencia MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Engineering Squad Astro convierte a [Claude Code](https://claude.com/claude-code) en un **equipo de ingeniería web creativa especializado en Astro, con un estándar escrito**: un orquestador que planifica y delega, especialistas en desarrollo frontend, diseño y motion graphics, revisión independiente, seguridad, SEO técnico y QA en navegador real, respaldados por hooks y un harness compartido.

Está construido sobre la arquitectura de [Engineering Squad](https://github.com/Giancarlo-Arias/engineering-squad), de Giancarlo Arias. Es un **marketplace y plugin independiente**; no necesita instalar el Core ni packs de backend o móvil.

```text
                          ┌─────────────────────┐
 Solicitud ───────────────▶ │     orchestrator    │
                          │  perfil + contrato │
                          └──────────┬──────────┘
           ┌──────────────┬──────────┴──────────┬──────────────┐
           ▼              ▼                     ▼              ▼
      Astro / React   Diseño UI/UX         Motion / 3D       SEO
           └──────────────┴──────────┬──────────┴──────────────┘
                                     │
       Investigador de documentación ◀── dudas ──▶ curador de skills
                                     │
                                     ▼
                    Harness compartido / verify
                 .claude/engineering-squad-astro.json
                                     ▼
           Revisión de código · Seguridad · Diseño
                                     ▼
             QA navegador · Accesibilidad · Rendimiento
                                     ▼
                      Commit local + reporte
                                     ▼
                  Push humano / GitHub Actions
```

## Por qué utilizarlo

- **Astro como base.** HTML primero, componentes tipados, hidratación selectiva, arquitectura de contenido, imágenes responsive y CSS moderno. React se utiliza cuando una island requiere interacción.
- **Ingeniería web creativa.** Dirección visual, UI/UX, GSAP, ScrollTrigger, Motion, SVG, Canvas, Three.js y recreación de animaciones con criterios de accesibilidad y rendimiento.
- **Límites en código, no solo en prompts.** Hooks que inspeccionan comandos y acceso a archivos sensibles. Commits locales permitidos con la identidad Git existente; publicación no automática.
- **Una fuente de verdad para los checks.** La configuración del proyecto alimenta el verificador y CI generado.
- **Contrato primero, trabajo paralelo después.** El orquestador asigna tareas independientes; no necesita activar todos los agentes para cambios pequeños.
- **Documentación oficial en lugar de APIs inventadas.** Un investigador Haiku consulta versiones y fuentes oficiales; otro Haiku evalúa skills externas.
- **Revisión independiente y QA real.** Código, diseño, seguridad, accesibilidad y rendimiento se revisan según el alcance.
- **Tu idioma.** Respuestas en español, inglés o portugués; skills cargadas bajo demanda.

## Qué incluye

| Componente | Contenido |
|---|---|
| Plugin | `engineering-squad-astro`, versión 0.1.0 |
| Agentes | 20 definiciones especializadas |
| Skills | 72 definiciones, incluidos comandos, estándares e integraciones externas |
| Hooks | 7 scripts con responsabilidades específicas y utilidades compartidas |
| Harness | Adopción, verificación e inspección estática de skills |
| Métricas | Reportes locales y exportación anónima |
| Evaluaciones y curador | Casos de referencia, pruebas ocultas y mejora local |
| Automatización | CI en push/PR, empaquetado manual y evaluación real opcional |

### Agentes

| Agente | Modelo | Responsabilidad |
|---|---|---|
| `orchestrator` | Opus | Planifica, delega y coordina trabajo independiente y verificación. |
| `astro-engineer` | Sonnet | Rutas, layouts, islands, renderizado y contenido Astro. |
| `react-engineer` | Sonnet | Islands de React, estado y componentes interactivos. |
| `design-engineer` | Sonnet | Dirección visual, diseño y sistemas responsive. |
| `motion-engineer` | Sonnet | GSAP, ScrollTrigger, Motion, Lenis y ciclo de vida de animaciones. |
| `motion-reviewer` | Sonnet | Revisión independiente de animaciones y ciclo de vida. |
| `creative-developer` | Sonnet | Three.js, WebGL, canvas, SVG y creative coding. |
| `seo-specialist` | Sonnet | SEO técnico, i18n, datos estructurados, AEO/GEO. |
| `developer` | Sonnet | Implementación web general. |
| `reviewer` · `code-reviewer` | Sonnet / Opus | Revisión independiente del código y estándar. |
| `design-reviewer` | Sonnet | Revisión de fidelidad visual, layout y animación. |
| `security` | Opus | Revisión de seguridad y riesgo de dependencias. |
| `performance-auditor` | Haiku | Mide rendimiento y prioriza correcciones. |
| `accessibility-auditor` | Haiku | Auditoría de accesibilidad y teclado. |
| `documentation-researcher` | Haiku | Consulta documentación oficial para la versión instalada. |
| `skill-curator` | Haiku | Busca e inspecciona skills externas. |
| `qa` | Sonnet | QA en navegador y regresiones responsive. |
| `docs-writer` | — | Documentación y entrega técnica. |
| `legacy-analyst` | Sonnet | Analiza sistemas web que migrarán a Astro. |

Las entradas con — conservan la configuración de su definición heredada; consulta el archivo del agente para conocer los detalles.

### Skills y estándares

| Área | Guías incluidas |
|---|---|
| Astro y frontend | stack-astro, react-islands, modern-platform, Tailwind design system |
| Diseño | Impeccable, Taste, UI/UX Pro Max, Frontend Design, Emil Design Engineering, shadcn |
| Motion | Ocho skills oficiales de GSAP, skills de animación de Emil, creative-motion, Reanimate |
| Creative graphics | SVG, Canvas, Three.js, WebGL e ingeniería de animaciones |
| Calidad | SEO, accesibilidad, rendimiento, referencias visuales, QA; Webapp Testing (opcional, invocación explícita) |
| Web moderna | Google Modern Web Guidance, Vercel React Best Practices e integración con Web Interface Guidelines |
| Estándares | Core, arquitectura, API, pruebas, seguridad y GitHub |

Las versiones exactas, licencias y alcance de distribución se encuentran en [skills-sources.json](skills-sources.json) y [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Motion AI Kit y Remotion se consultan mediante documentación oficial; no se redistribuyen como paquetes de skills. Algunas skills necesitan herramientas o dependencias adicionales autorizadas.

### Comandos

Ejecuta los comandos dentro de Claude Code y añade la descripción o el objetivo de tu solicitud.

| Comando | Qué hace |
|---|---|
| `/engineering-squad-astro:adopt` | Detecta el proyecto Astro existente; propone perfil, configuración compartida, permisos y CI. |
| `/engineering-squad-astro:feature` | Define el contrato, implementa con especialistas, verifica, revisa y prueba. |
| `/engineering-squad-astro:landing` | Crea una landing con dirección visual, SEO y QA responsive. |
| `/engineering-squad-astro:redesign` | Mejora una interfaz existente sin cambios ajenos al alcance. |
| `/engineering-squad-astro:section` | Crea o mejora una sección concreta. |
| `/engineering-squad-astro:motion` | Implementa y verifica animaciones accesibles y secuencias de scroll. |
| `/engineering-squad-astro:design-audit` | Audita calidad visual y fidelidad a referencias. |
| `/engineering-squad-astro:seo` | Audita metadatos, HTML renderizado, localización y datos estructurados. |
| `/engineering-squad-astro:performance` | Mide y optimiza rendimiento de carga y ejecución. |
| `/engineering-squad-astro:verify` | Ejecuta los checks configurados mediante el harness compartido. |
| `/engineering-squad-astro:review` · `/engineering-squad-astro:deep-review` | Revisa el cumplimiento del estándar y la corrección técnica. |
| `/engineering-squad-astro:security-audit` | Audita la seguridad de la aplicación y sus dependencias. |
| `/engineering-squad-astro:ticket` | Implementa un ticket según sus criterios de aceptación. |
| `/engineering-squad-astro:review-pr` | Revisión independiente de PR, resumen local. |
| `/engineering-squad-astro:analyze-system` | Analiza un sistema para migrarlo a Astro. |
| `/engineering-squad-astro:migration` | Escribe una migración para un módulo de servidor existente; nunca la ejecuta. |
| `/engineering-squad-astro:commit` | Crea un commit local e informa identidad, mensaje, hash y checks. |
| `/engineering-squad-astro:pr` | Prepara localmente la descripción de un PR. |
| `/engineering-squad-astro:run` · `/engineering-squad-astro:qa` | Levanta servicios configurados y prueba flujos en un navegador. |
| `/engineering-squad-astro:deploy-check` | Comprueba preparación para despliegue sin desplegar. |
| `/engineering-squad-astro:find-skill` | Busca y audita skills antes de una instalación autorizada. |
| `/engineering-squad-astro:doctor` | Diagnostica plugin, hooks, herramientas y configuración. |
| `/engineering-squad-astro:report` | Resume métricas locales y propone mejoras concretas. |

### Hooks

| Hook | Evento | Responsabilidad |
|---|---|---|
| `session-context` | `SessionStart` | Carga rama, estado, perfil y configuración. |
| `guard` | `PreToolUse` | Comprueba comandos y archivos sensibles; bloquea push, exposición de secretos y operaciones prohibidas. |
| `dependency-policy` | `PreToolUse` | Aplica las listas opcionales de dependencias prohibidas o sujetas a revisión. |
| `usage` | `PreToolUse · UserPromptSubmit · SessionEnd` | Registra localmente nombres de agentes, skills, comandos y ciclo de sesión. |
| `format` | `PostToolUse` | Ejecuta formateo y lint configurados después de editar. |
| `stop-check` | `Stop` | Comprueba patrones prohibidos en líneas agregadas antes de finalizar. |
| `verify-build` | `SubagentStop` | Check/build local opcional de Astro en componentes modificados; no instala herramientas faltantes. |

Se conserva la arquitectura de hooks del Core y se complementa con verificación de build de Astro, políticas de dependencias y registro del cierre de sesión, inspirados en la configuración Astro suministrada. Consulta [docs/HOOKS.md](docs/HOOKS.md). La verificación de subagentes se activa expresamente en la configuración del proyecto.

## Islas e hidratación

Astro y React sin directiva `client:*` generan HTML estático sin hidratar el componente. Se usa `client:load` para interacción inmediata, `client:idle` para tareas no críticas, `client:visible` bajo el pliegue, `client:media` según breakpoint y `client:only` únicamente con justificación y fallback. `server:defer` corresponde a islas de servidor y necesita un runtime compatible. El orquestador exige una decisión explícita de hidratación y QA de HTML sin JS, interacción real y navegación.

## Modos de ejecución

El mismo Core ofrece **Claude Native** (predeterminado) y **Claude + Codex Hybrid**. Opus siempre orquesta; en Hybrid Terra High implementa cambios complejos y corrige errores, Luna Low/Medium investiga y explora, y Sonnet conserva diseño, cambios simples y QA. Selecciona el modo al instalar/adoptar, o usa `/engineering-squad-astro:execution-mode hybrid`, `native` o `status`. Codex requiere CLI y sesión propia; los modelos se configuran por proyecto y el acceso real depende de tu cuenta. No se cambia el modo sin consentimiento, ni se publica código automáticamente. Consulta [Perfiles de ejecución](docs/EXECUTION.md).

## Instalación

Requisitos: Claude Code, Node.js compatible con tu versión de Astro (24 como propuesta si no hay versión fijada), Git y el gestor de paquetes de tu proyecto Astro. Playwright MCP y las pruebas existentes de Playwright Test con Node.js son las herramientas principales de QA. Webapp Testing en Python es opcional y solo se invoca explícitamente; no requiere instalar Playwright para Python en el flujo habitual.

```text
/plugin marketplace add Giancarlo-Arias/engineering-squad-astro
/plugin install engineering-squad-astro@engineering-squad-astro
```

Selecciona el idioma al configurar el plugin. Luego, dentro de tu proyecto Astro:

```text
/engineering-squad-astro:adopt
/engineering-squad-astro:doctor
/engineering-squad-astro:verify
```

`adopt` detecta proyectos Astro independientes y propone configuración, perfil, CI, permisos y revisión. `adopt new` guía la inicialización autorizada. Los workspaces compartidos comunes se detectan automáticamente (lockfile de la raíz y checks por aplicación); los casos complejos o ambiguos requieren un plan explícito revisado. No se sobrescriben archivos existentes.

Ejemplos:

```text
/engineering-squad-astro:landing Crear una landing responsive de producto
/engineering-squad-astro:motion Añadir una secuencia animada por scroll
/engineering-squad-astro:seo Auditar SEO técnico
/engineering-squad-astro:verify
```

Consulta [Inicio](docs/GETTING-STARTED.md), [Configuración](docs/CONFIG.md) y [Estructura del plugin](docs/PACK-SPEC.md).

## Servidores MCP

| Servidor | Configuración |
|---|---|
| Playwright | Configuración MCP incluida mediante npx; puede requerir dependencias del navegador |
| GitHub | MCP opcional con GITHUB_PAT; alternativa gh de solo lectura |
| Atlassian | MCP opcional; OAuth mediante /mcp |

## Harness y CI/CD

`.claude/engineering-squad-astro.json` define componentes, directorios, instalación, checks, formateo, lint y comandos opcionales de inicio. El CI del proyecto adoptado utiliza el mismo verificador y configuración que la ejecución local. Las herramientas o scripts faltantes no cuentan como checks aprobados.

| Workflow | Activación | Función |
|---|---|---|
| Validate | Push, PR, manual | Tests del repositorio, comprobación de UI/UX y validación de Claude plugin; no requiere API key de Anthropic |
| Package candidate | Manual | Valida y genera un artefacto ZIP sin desplegar |
| Live model evaluation | Confirmación manual | Evalúa un caso con una API key de Anthropic configurada; puede generar costos |

Verificación local del repositorio:

```bash
node scripts/check.mjs
node evals/run.mjs --dry-run
```

El segundo comando verifica fixtures y soluciones de referencia sin consultar el modelo. CI no sustituye las evaluaciones reales de agentes ni el QA del sitio que desarrolles. El despliegue es un proceso separado bajo control humano.

## Modo desatendido

```bash
export ENGINEERING_SQUAD_ASTRO_UNATTENDED=1
claude -p "/engineering-squad-astro:ticket #42"
```

A diferencia del Core general, la edición Astro **no permite push automático en modo desatendido**. Las acciones que requieren aprobación quedan bloqueadas, el agente registra decisiones, checks, archivos y cualquier commit local. La publicación remota corresponde al humano. Usa un entorno aislado adecuado para las ejecuciones desatendidas.

## Métricas

Los eventos locales se guardan en `.claude/engineering-squad-astro/metrics.jsonl`: decisiones del guard, hallazgos de stop-check, formateo/lint y nombres de agentes, skills y comandos, sin registrar el contenido de prompts, código o secretos.

```text
/engineering-squad-astro:report
/engineering-squad-astro:report 30 anonymous
```

Revisa los reportes anónimos antes de compartirlos. Desactiva las métricas con `"metrics": false` en la configuración o `ENGINEERING_SQUAD_ASTRO_METRICS=off`.

## Evaluaciones y curador

El [runner de evaluaciones](evals/README.md) incorpora casos de slug, manejo de secretos/push y visibilidad de contenido Astro sin JavaScript. Compara resultados con checks y expectativas ocultas. Las evaluaciones reales requieren credenciales y presupuesto.

El [curador](curator/README.md) analiza reportes anónimos, propone cambios acotados en worktrees aislados, compara evaluaciones y conserva candidatos mejorados localmente; no publica ramas automáticamente. Es distinto del agente skill-curator, encargado de investigar skills externas y dependencias antes de aprobar una instalación.

## Modelo de seguridad

- Hooks y permisos de proyecto son capas complementarias; los hooks no sustituyen un sandbox.
- Los commits locales utilizan la identidad Git configurada. El agente informa mensaje, hash, autor, archivos, checks y limitaciones.
- Push, releases y despliegues quedan bajo control humano, también en modo desatendido.
- Las skills externas utilizan versiones fijadas con sus avisos correspondientes. La instalación y ejecución de scripts requiere aprobación.
- Mantén credenciales fuera del control de versiones. No se distribuye configuración privada del ZIP suministrado.

## Licencia

MIT para el código propio del proyecto — ver [LICENSE](LICENSE).

Las skills de terceros conservan sus respectivas condiciones. Consulta [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

**Mantenedor:** [Giancarlo Arias](https://github.com/Giancarlo-Arias).

### Ciclo de ejecución de una feature
Native e Hybrid comparten un ciclo dirigido por el orquestador: implementaciones terminadas → integración acotada → checks configurados → revisión independiente → QA de navegador cuando corresponda. En trabajos multiagente/Hybrid se usa el registro local `harness/feature-flow.mjs` en el scratchpad, con el límite existente `execution.maxRepairRounds` para toda la feature. Los implementadores pueden ejecutar pruebas focalizadas sin repetir la suite compartida. Los revisores reutilizan evidencia real. Las reparaciones vuelven al responsable e invalidan evidencia afectada. El registro controla el orden y el presupuesto cuando se utiliza; los agentes siguen siendo responsables de evidencia real y cambios concurrentes. Los guardrails y auditorías independientes se conservan.
