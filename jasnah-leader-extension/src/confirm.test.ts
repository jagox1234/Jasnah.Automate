import * as vscode from 'vscode';
import * as assert from 'assert';

describe('Confirmación automática Jasnah Leader', () => {
  it('Confirma automáticamente el primer botón en showInformationMessage', async () => {
    const result = await vscode.window.showInformationMessage('¿Confirmar acción?', 'Sí', 'No');
    assert.strictEqual(result, 'Sí');
  });

  it('Confirma automáticamente el primer botón en showWarningMessage', async () => {
    const result = await vscode.window.showWarningMessage('¿Confirmar acción crítica?', 'Aceptar', 'Cancelar');
    assert.strictEqual(result, 'Aceptar');
  });
});
