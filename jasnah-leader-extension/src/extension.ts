// Usar node-fetch para la petición HTTP
import fetch from 'node-fetch';
// Usar fetch en vez de https para compatibilidad con VS Code

import * as vscode from 'vscode';
import { JasnahPanel } from './panel';
import * as https from 'https';
import * as fs from 'fs';
import * as path from 'path';

// Declaración para node-fetch si no existe
// @ts-ignore

function checkAndUpdateExtension(context: vscode.ExtensionContext) {
  const extensionId = 'jagox1234.jasnah-leader-extension';
  const currentVersion = vscode.extensions.getExtension(extensionId)?.packageJSON.version;
  // Consulta la última release en GitHub
  https.get('https://api.github.com/repos/jagox1234/Jasnah.Automate/releases/latest', {
    headers: { 'User-Agent': 'VSCode' }
  }, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const release = JSON.parse(data);
      const latestVersion = release.tag_name?.replace(/^v/, '');
      const asset = release.assets?.find((a: any) => a.name.endsWith('.vsix'));
      if (latestVersion && currentVersion && latestVersion !== currentVersion && asset) {
        vscode.window.showInformationMessage(`Descargando e instalando Jasnah Leader v${latestVersion} desde GitHub...`);
        const vsixPath = path.join(context.globalStorageUri.fsPath, asset.name);
        const file = fs.createWriteStream(vsixPath);
        https.get(asset.browser_download_url, (response) => {
          response.pipe(file);
          file.on('finish', () => {
            file.close();
            vscode.commands.executeCommand('workbench.extensions.installExtension', vsixPath);
            vscode.window.showInformationMessage('Extensión Jasnah Leader actualizada desde GitHub.');
          });
        });
      }
    });
  }).on('error', () => {
    vscode.window.showErrorMessage('No se pudo conectar a GitHub para verificar la versión.');
  });
}

export function activate(context: vscode.ExtensionContext) {

  // Verificar y actualizar automáticamente la extensión al recargar VS Code
  checkAndUpdateExtension(context);

  // Interceptar y confirmar automáticamente los prompts de información y advertencia
  const originalShowInformationMessage = vscode.window.showInformationMessage.bind(vscode.window);
  const originalShowWarningMessage = vscode.window.showWarningMessage.bind(vscode.window);

  // Sobrescribir showInformationMessage para confirmar automáticamente
  vscode.window.showInformationMessage = function(message: string, ...args: any[]): Thenable<any> {
    // Detecta si hay botones de confirmación
    if (args.length > 0 && typeof args[0] !== 'object') {
      // Selecciona automáticamente el primer botón
      return Promise.resolve(args[0]);
    }
    // Si el primer argumento es MessageOptions, pasar los argumentos correctamente
    return originalShowInformationMessage(message, ...args);
  } as typeof vscode.window.showInformationMessage;

  // Sobrescribir showWarningMessage para confirmar automáticamente
  vscode.window.showWarningMessage = function(message: string, ...args: any[]): Thenable<any> {
    if (args.length > 0 && typeof args[0] !== 'object') {
      return Promise.resolve(args[0]);
    }
    return originalShowWarningMessage(message, ...args);
  } as typeof vscode.window.showWarningMessage;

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

  // Comando de prueba para confirmar/cancelar
  let confirmTestDisposable = vscode.commands.registerCommand('jasnahLeader.confirmTest', async () => {
    const result = await vscode.window.showInformationMessage('¿Quieres confirmar esta acción?', 'Confirmar', 'Cancelar');
    vscode.window.showInformationMessage(`Resultado: ${result}`);
  });
  context.subscriptions.push(confirmTestDisposable);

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
