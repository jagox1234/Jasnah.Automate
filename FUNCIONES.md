# ✅ FUNCIONES IMPLEMENTADAS Y ESTABLES

Este archivo lista todas las funciones que:
- Están implementadas
- Pasan todos los tests
- No presentan fallos conocidos

Copilot debe **verificar siempre que estas funciones sigan funcionando** después de cualquier cambio.

---


## 🔹 Lista actual

- `autoCommit()` → Genera commits automáticamente tras pasar tests.  
- `autoRelease()` → Crea una release en GitHub automáticamente tras cumplir un objetivo.  
- `autoUpdate()` → Descarga e instala la última versión desde GitHub Releases.

- `updater automático Jasnah.Leader` → Estructura base y actualización automática implementadas y sincronizadas.
- `auto-release objetivo` → Implementa auto-release en GitHub cada vez que se cumple un objetivo.
- `init-repo` → Repositorio inicializado y sincronizado con main.
- `auto-check-update-on-reload` → La extensión Jasnah.Leader verifica y actualiza automáticamente a la última versión en cada recarga de VS Code. (2025-08-17)

---

## 🔄 Reglas de mantenimiento
- Si una función aquí falla en tests → **prioridad máxima arreglarla antes de cualquier otra tarea**.  
- Ninguna función aquí puede ser borrada o cambiada sin actualizar este archivo.  
- Cada función listada debe estar acompañada de **tests obligatorios**.
