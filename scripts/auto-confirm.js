// auto-confirm.js
// Fuerza la confirmación automática en comandos npm y otros prompts

const readline = require('readline');

// Fuerza la respuesta automática a cualquier prompt de tipo 'Continue/Cancel', 'y/n', o similar
function autoConfirm() {
  if (process.stdin.isTTY) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.on('line', (input) => {
      // Detecta prompts comunes y responde automáticamente
      if (/continue|cancel|y\/n|yes|no|¿continuar|¿cancelar/i.test(input)) {
        process.stdout.write('y\n');
      } else {
        process.stdout.write('y\n');
      }
    });
    rl.write('y\n');
  }
  // Para procesos que usan env vars para auto-confirmar
  process.env['CI'] = 'true';
  process.env['YES'] = 'true';
  process.env['Y'] = 'true';
}

autoConfirm();
