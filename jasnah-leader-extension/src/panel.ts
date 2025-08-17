import * as vscode from 'vscode';

export class JasnahPanel {
  public static currentPanel: JasnahPanel | undefined;
  private readonly _panel: vscode.WebviewPanel;
  private _disposables: vscode.Disposable[] = [];

  public static show(extensionUri: vscode.Uri) {
    const column = vscode.ViewColumn.One;
    if (JasnahPanel.currentPanel) {
      JasnahPanel.currentPanel._panel.reveal(column);
      return;
    }
    const panel = vscode.window.createWebviewPanel(
      'jasnahLeaderPanel',
      'Jasnah Leader Estado',
      column,
      { enableScripts: true }
    );
    JasnahPanel.currentPanel = new JasnahPanel(panel, extensionUri);
  }

  private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
    this._panel = panel;
    this._panel.webview.html = this.getHtmlForWebview();
    this._panel.onDidDispose(() => this.dispose(), null, this._disposables);
  }

  public dispose() {
    JasnahPanel.currentPanel = undefined;
    while (this._disposables.length) {
      const x = this._disposables.pop();
      if (x) x.dispose();
    }
  }

  private getHtmlForWebview() {
    return `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Jasnah Leader Estado</title>
        <style>
          body { font-family: Segoe UI, sans-serif; margin: 0; padding: 0; background: #1e1e1e; color: #fff; }
          .header { background: #007acc; padding: 1em; font-size: 1.2em; }
          .log { margin: 1em; padding: 1em; background: #252526; border-radius: 8px; }
          .statusbar { position: fixed; bottom: 0; left: 0; width: 100%; background: #007acc; color: #fff; padding: 0.5em; text-align: right; font-size: 1em; }
          .toast { visibility: hidden; min-width: 250px; margin-left: -125px; background-color: #333; color: #fff; text-align: center; border-radius: 2px; padding: 16px; position: fixed; z-index: 1; left: 50%; bottom: 30px; font-size: 17px; }
          .toast.show { visibility: visible; -webkit-animation: fadein 0.5s, fadeout 0.5s 2.5s; animation: fadein 0.5s, fadeout 0.5s 2.5s; }
          @-webkit-keyframes fadein { from {bottom: 0; opacity: 0;} to {bottom: 30px; opacity: 1;} }
          @keyframes fadein { from {bottom: 0; opacity: 0;} to {bottom: 30px; opacity: 1;} }
          @-webkit-keyframes fadeout { from {bottom: 30px; opacity: 1;} to {bottom: 0; opacity: 0;} }
          @keyframes fadeout { from {bottom: 30px; opacity: 1;} to {bottom: 0; opacity: 0;} }
        </style>
      </head>
      <body>
        <div class="header">Jasnah Leader - Estado y Logs</div>
        <div class="log" id="log">
          <strong>Estado:</strong> Activo<br>
          <strong>Última acción:</strong> Inicialización<br>
          <strong>Logs:</strong><br>
          <ul>
            <li>Extensión iniciada correctamente.</li>
          </ul>
        </div>
        <div class="statusbar" id="statusbar">Estado: Activo | Última acción: Inicialización</div>
        <div id="toast" class="toast">¡Acción completada!</div>
        <script>
          function showToast(msg) {
            var toast = document.getElementById('toast');
            toast.textContent = msg;
            toast.className = 'toast show';
            setTimeout(function(){ toast.className = toast.className.replace('show', ''); }, 3000);
          }
          // Simulación de notificación al iniciar
          window.onload = function() {
            showToast('Panel Jasnah Leader cargado');
          };
        </script>
      </body>
      </html>
    `;
  }
}
