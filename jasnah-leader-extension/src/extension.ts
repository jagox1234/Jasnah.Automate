
import * as vscode from 'vscode';
import { JasnahPanel } from './panel';

export function activate(context: vscode.ExtensionContext) {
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
