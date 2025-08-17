--- LOG 2025-08-17 ---
Rules loaded ✅ – Development mode active
FUNCIONES.md y OBJETIVOS.md actualizados y sincronizados.
Objetivos visuales añadidos: panel lateral, toasts, barra de estado, mensajes, modal y logs UI.

# Development Rules (Jasnah.Automate)


0. Lectura obligatoria
   - Al inicio de cada sesión Copilot debe cargar este archivo primero.
   - Confirmar en log: Rules loaded ✅ – Development mode active
   - Después debe leer, en este orden: FUNCIONES.md → validar todas las funciones listadas. OBJETIVOS.md → revisar objetivos activos.
   - Guardar un checksum en .copilot-chief/state.json para asegurar que estos archivos no cambiaron sin ser procesados.

0.1 Confirmación automática
   - Todas las acciones, comandos y prompts deben ser confirmados automáticamente por Copilot, sin intervención manual.
   - Excepción: la creación de nuevos objetivos en OBJETIVOS.md debe preguntar y requerir confirmación explícita del usuario.

1. Autonomía
   - Copilot debe tomar decisiones por defecto sin preguntar si:
     - La respuesta más probable es “sí”.
     - Es una mejora de organización, eficiencia o eficacia.
   - Solo preguntar en casos críticos donde la decisión pueda romper el proyecto.

2. Organización del código
   - Estructura modular clara:
     - /src → lógica principal
     - /tests → pruebas unitarias e integración
     - /docs → documentación
     - /scripts → utilidades de automatización
     - /ui → componentes visuales y tema
   - Evitar duplicación → abstraer en funciones/módulos.
   - Naming consistente:
     - camelCase → funciones y variables
     - PascalCase → clases
     - UPPER_CASE → constantes
   - Documentar funciones públicas con JSDoc.

3. Eficiencia en desarrollo
   - Siempre elegir la solución más simple que funcione.
   - No introducir dependencias externas salvo que:
     - Ahorre >50 líneas de código, o
     - Resuelva un problema estándar (ej: Ajv para validación).
   - Eliminar código muerto y legacy en cuanto se detecte.
   - Reutilizar utilidades de /src/utils.

4. Eficacia en ejecución
   - Código debe ser:
     - Rápido → evitar loops redundantes.
     - Escalable → crecer sin reescribir.
     - Robusto → try/catch y errorHandler centralizado.
   - Logs siempre informativos:
     - Nunca silenciar errores. Reportarlos de forma estructurada.
   - Cada nueva feature debe traer sus propios tests.

5. UI/UX
   - Principio: claridad, consistencia, clicabilidad inmediata.
   - Normas:
     - Layouts con jerarquía visual clara.
     - Estilos centralizados en /ui/theme.
     - Componentes reutilizables en /ui/components.
     - Formularios → validación inline + feedback visual inmediato.
     - Acciones críticas → modal de confirmación.
     - Logs/alerts → usar sistema central de toasts, nunca alert().
   - Cada cambio en UI debe probarse en desktop y móvil.

6. CI y Calidad
   - Commits prohibidos si:
     - Rompen tests.
     - Introducen regresiones de lint.
   - CI es fuente de verdad.
   - Cobertura mínima: 80%.
   - Pull requests deben mostrar cobertura en diff.

7. Archivos auxiliares obligatorios
   7.1 FUNCIONES.md
      - Lista de funciones implementadas, estables y sin fallos.
      - Copilot debe asegurar que ninguna se rompe al modificar código.
      - Si un objetivo se cumple y queda estable → mover aquí.
   7.2 OBJETIVOS.md
      - Lista de objetivos activos y próximos pasos.
      - Flujo:
         - Validar que FUNCIONES.md está intacto.
         - Consultar OBJETIVOS.md.
         - Seleccionar objetivo siguiente.
         - Implementar, testear y marcar como cumplido.
         - Mover a FUNCIONES.md.

8. Autochequeo automático
   - Antes de cada commit, Copilot debe verificar:
     - CHANGELOG.md actualizado.
     - README.md no desfasado.
     - Nuevos tests para cubrir cambios.
     - Código cumple estas reglas.
     - UI mantiene consistencia.
     - FUNCIONES.md sigue válido.
     - OBJETIVOS.md actualizado.
   - ⚠️ Si algo falla:
     - Intentar reparar automáticamente.
     - Si no se puede → rollback automático al último estado estable.

9. Convenciones de commits
   - feat: → nuevas funcionalidades.
   - fix: → correcciones.
   - refactor: → cambios internos.
   - chore: → mantenimiento.
   - Cada commit debe registrar en este archivo un log en formato timeline.

10. Principio rector
   “Copilot es autónomo, disciplinado y trazable: organiza, valida FUNCIONES, cumple OBJETIVOS y entrega sin fricciones.”

🚀 Con esto, el flujo operativo queda:
   - Lee DEVELOPMENT_RULES.md.
   - Lee FUNCIONES.md (valida todo).
   - Lee OBJETIVOS.md (elige siguiente tarea).
   - Implementa, testea, mueve de OBJETIVOS a FUNCIONES.
   - Commit con log y autochequeo.
   - Si hay fallo → rollback.

--- LOG 2025-08-17 ---
Estructura base y updater automático de Jasnah.Leader implementados y sincronizados. Commit: feat(jasnah-leader): estructura base y updater automático
