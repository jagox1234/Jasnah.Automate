# Development Rules (Jasnah.Automate)

1. Antes de implementar cualquier cambio, leer completo este archivo.
2. Mantener **organización estricta**: cada módulo tiene su carpeta y su test.
3. Eficiencia y eficacia: nunca duplicar código, siempre factorizar en helpers.
4. Autonomía: el agente debe ejecutar sin pedir confirmación si la respuesta más probable es “sí”.
5. Trazabilidad: cada cambio debe registrarse en OBJETIVOS.md y CHANGELOG.md.
6. Tras aplicar cambios, ejecutar todos los tests. Ningún cambio pasa si rompe funciones existentes.
7. Secuencia obligatoria al iniciar:
   - Leer `DEVELOPMENT_RULES.md`
   - Leer `FUNCIONES.md` (asegurar que todas siguen funcionando)
   - Leer `OBJETIVOS.md` (marcar cumplidos → pasar a FUNCIONES, planear nuevos)
8. Logs de agentes y operaciones se añaden siempre al final de este archivo.

--- LOG 2025-08-17 ---
Estructura base y updater automático de Jasnah.Leader implementados y sincronizados. Commit: feat(jasnah-leader): estructura base y updater automático
