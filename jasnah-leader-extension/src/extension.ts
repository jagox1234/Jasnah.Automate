// Usar node-fetch para la petición HTTP
import fetch from 'node-fetch';
// Usar fetch en vez de https para compatibilidad con VS Code

import * as vscode from 'vscode';
import { JasnahPanel } from './panel';
// Declaración para node-fetch si no existe
// @ts-ignore

function checkAndUpdateExtension(context: vscode.ExtensionContext) {
  const extensionId = 'jagox1234.jasnah-leader-extension';
  const currentVersion = vscode.extensions.getExtension(extensionId)?.packageJSON.version;
  // Consulta la última versión publicada en el Marketplace usando fetch
  const body = JSON.stringify({
    filters: [{
      criteria: [{
        filterType: 7,
        value: extensionId
      }]
    }],
    flags: 0x1 | 0x2 | 0x80
  });
  fetch('https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json;api-version=3.0-preview.1'
    },
    body
  })
    .then(async (response: any) => {
      if (!response.ok) throw new Error('No se pudo consultar el Marketplace');
      const result = await response.json();
      const latestVersion = result.results[0]?.extensions[0]?.versions[0]?.version;
      if (latestVersion && currentVersion && latestVersion !== currentVersion) {
        vscode.window.showInformationMessage(`Actualizando Jasnah Leader a la versión ${latestVersion}...`);
        vscode.commands.executeCommand('workbench.extensions.action.updateExtension', extensionId);
      }
    })
    .catch(() => {
      vscode.window.showErrorMessage('No se pudo conectar al Marketplace para verificar la versión.');
    });
}

export function activate(context: vscode.ExtensionContext) {
  // Verificar y actualizar automáticamente la extensión al recargar VS Code
  checkAndUpdateExtension(context);

  // Status bar item siempre visible abajo a la izquierda
  const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
  statusBarItem.text = '$(rocket) Jasnah Leader: Activo';
  statusBarItem.tooltip = 'Panel Jasnah Leader';
  statusBarItem.command = 'jasnahLeader.showPanel';
  statusBarItem.show();
  context.subscriptions.push(statusBarItem);

  let helloDisposable = vscode.commands.registerCommand('jasnahLeader.helloWorld', () => {
    vscode.window.showInformationMessage('¡Jasnah Leader Extension activa!');
    // Barra de estado
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.text = 'Jasnah Leader: Activo';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);
  });
  context.subscriptions.push(helloDisposable);

  let panelDisposable = vscode.commands.registerCommand('jasnahLeader.showPanel', () => {
    JasnahPanel.show(context.extensionUri);
    vscode.window.showInformationMessage('Panel Jasnah Leader abierto');
    // Barra de estado
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.text = 'Jasnah Leader: Panel abierto';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);
  });
  context.subscriptions.push(panelDisposable);
}

export function deactivate() {}
