# Definition of Done (DoD)

Acordada en la retrospectiva del Sprint 1 y aplicada desde el Sprint 2.

## Subtarea terminada

1. El código está en una rama `feature/SCRUM-<n>-<descripcion>` por historia o tarea (o `bugfix/SCRUM-<n>-...` por bug) creada desde `develop`.
2. Cada commit empieza con la clave de la subtarea de Jira que avanza.
3. El pipeline de CI pasa completo: `npm ci` y compilación (`expo export`), ESLint sin errores ni advertencias, y todas las pruebas de Jest.
4. La lógica nueva o modificada tiene pruebas unitarias.
5. El Pull Request apunta a `develop`, usa la plantilla y fue aprobado por el otro integrante.
6. El PR se integró a `develop` y la subtarea se movió a **Finalizado** en Jira con el enlace al PR.

## Historia de usuario terminada

1. Todas sus subtareas cumplen la DoD anterior.
2. Cada escenario Gherkin de la historia tiene una prueba automática que pasa en CI.
3. El Product Owner verificó los criterios de aceptación en la app (Expo Go).
4. No hay bugs abiertos vinculados a la historia.
5. La historia está en **Finalizado** y se presentó en el Sprint Review.

## Bug terminado

1. Se documentaron pasos para reproducirlo, resultado esperado y resultado obtenido.
2. Existe una prueba automática que falla antes de la corrección y pasa después.
3. La corrección pasó por PR aprobado y CI en verde.
4. Se validó en la app y se cerró en Jira con el comentario de validación.
