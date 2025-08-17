// auto-confirm.js
// Fuerza la confirmación automática en comandos npm y otros prompts

const readline = require('readline');

// Fuerza la respuesta automática a cualquier prompt de tipo 'Continue/Cancel', 'y/n', o similar
function autoConfirm() {
  // Variables de entorno para auto-confirmar en npm, git y otros scripts
  process.env['CI'] = 'true';
  process.env['YES'] = 'true';
  process.env['Y'] = 'true';
  process.env['FORCE'] = 'true';

  // Simula la entrada automática 'y' para cualquier prompt interactivo
  if (process.stdin.isTTY) {
    try {
      process.stdin.on('data', () => {
        process.stdout.write('y\n');
      });
      process.stdin.emit('data', Buffer.from('y\n'));
    } catch (e) {
      // Ignorar errores si no es posible simular
    }
  }
}

autoConfirm();
