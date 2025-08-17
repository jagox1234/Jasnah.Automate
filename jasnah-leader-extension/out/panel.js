"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.JasnahPanel = void 0;
const vscode = __importStar(require("vscode"));
class JasnahPanel {
    static show(extensionUri) {
        const column = vscode.ViewColumn.One;
        if (JasnahPanel.currentPanel) {
            JasnahPanel.currentPanel._panel.reveal(column);
            return;
        }
        const panel = vscode.window.createWebviewPanel('jasnahLeaderPanel', 'Jasnah Leader Estado', column, { enableScripts: true });
        JasnahPanel.currentPanel = new JasnahPanel(panel, extensionUri);
    }
    constructor(panel, extensionUri) {
        this._disposables = [];
        this._panel = panel;
        this._panel.webview.html = this.getHtmlForWebview();
        this._panel.onDidDispose(() => this.dispose(), null, this._disposables);
    }
    dispose() {
        JasnahPanel.currentPanel = undefined;
        while (this._disposables.length) {
            const x = this._disposables.pop();
            if (x)
                x.dispose();
        }
    }
    getHtmlForWebview() {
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
exports.JasnahPanel = JasnahPanel;
//# sourceMappingURL=panel.js.map