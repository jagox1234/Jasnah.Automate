import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  let disposable = vscode.commands.registerCommand('jasnahLeader.helloWorld', () => {
    vscode.window.showInformationMessage('¡Jasnah Leader Extension activa!');
  });
  context.subscriptions.push(disposable);
}

export function deactivate() {}
