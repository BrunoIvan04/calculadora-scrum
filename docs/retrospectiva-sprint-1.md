# Retrospectiva del Sprint 1

**Fecha:** 07/12/2026 · **Participantes:** Kevin López (Scrum Master), Bruno Santos (Product Owner)
**Formato:** ¿Qué funcionó? / ¿Qué nos frenó? / Acciones de mejora

## ¿Qué funcionó?

- Separar la lógica (`src/logic`) de la interfaz permitió probarla con Jest sin abrir la app.
- Una rama por subtarea y commits con la clave de Jira facilitaron rastrear cada cambio.
- La revisión cruzada de PRs detectó el `calculator.js` duplicado antes de llegar a `develop`.
- Se completaron las 3 historias comprometidas (10 SP).

## ¿Qué nos frenó?

- Las pruebas solo se ejecutaban en la computadora de cada quien; nadie sabía si un PR rompía algo hasta revisarlo a mano.
- Los PRs #4, #5 y #6 se abrieron contra la rama del PR anterior y no contra `develop`, lo que generó conflictos y retrabajo.
- No había criterios comunes para dar una tarea por terminada; el tablero se actualizó casi todo al final del sprint.

## Acciones de mejora (aplicadas en el Sprint 2)

| # | Acción | Responsable | Tarea en Jira |
| --- | --- | --- | --- |
| 1 | Pipeline de CI con GitHub Actions que instala, compila, ejecuta ESLint y las pruebas en cada PR | Bruno | SCRUM-24 |
| 2 | Definition of Done escrita y plantilla de PR con la lista de verificación (base `develop`) | Bruno | SCRUM-25 |
| 3 | Mover las tarjetas en Jira al abrir el PR (En revisión) y al integrarlo (Finalizado), no al final del sprint | Ambos | — |
