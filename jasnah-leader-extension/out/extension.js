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
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.activate = void 0;
// Usar fetch en vez de https para compatibilidad con VS Code
const vscode = __importStar(require("vscode"));
const panel_1 = require("./panel");
const https = __importStar(require("https"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
// Declaración para node-fetch si no existe
// @ts-ignore
function checkAndUpdateExtension(context) {
    var _a;
    const extensionId = 'jagox1234.jasnah-leader-extension';
    const currentVersion = (_a = vscode.extensions.getExtension(extensionId)) === null || _a === void 0 ? void 0 : _a.packageJSON.version;
    // Consulta la última release en GitHub
    https.get('https://api.github.com/repos/jagox1234/Jasnah.Automate/releases/latest', {
        headers: { 'User-Agent': 'VSCode' }
    }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            var _a, _b;
            const release = JSON.parse(data);
            const latestVersion = (_a = release.tag_name) === null || _a === void 0 ? void 0 : _a.replace(/^v/, '');
            const asset = (_b = release.assets) === null || _b === void 0 ? void 0 : _b.find((a) => a.name.endsWith('.vsix'));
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
function activate(context) {
    // Verificar y actualizar automáticamente la extensión al recargar VS Code
    checkAndUpdateExtension(context);
    // Interceptar y confirmar automáticamente los prompts de información y advertencia
    const originalShowInformationMessage = vscode.window.showInformationMessage.bind(vscode.window);
    const originalShowWarningMessage = vscode.window.showWarningMessage.bind(vscode.window);
    // Sobrescribir showInformationMessage para confirmar automáticamente
    vscode.window.showInformationMessage = function (message, ...args) {
        // Detecta si hay botones de confirmación
        if (args.length > 0 && typeof args[0] !== 'object') {
            // Selecciona automáticamente el primer botón
            return Promise.resolve(args[0]);
        }
        // Si el primer argumento es MessageOptions, pasar los argumentos correctamente
        return originalShowInformationMessage(message, ...args);
    };
    // Sobrescribir showWarningMessage para confirmar automáticamente
    vscode.window.showWarningMessage = function (message, ...args) {
        if (args.length > 0 && typeof args[0] !== 'object') {
            return Promise.resolve(args[0]);
        }
        return originalShowWarningMessage(message, ...args);
    };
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
    let confirmTestDisposable = vscode.commands.registerCommand('jasnahLeader.confirmTest', () => __awaiter(this, void 0, void 0, function* () {
        const result = yield vscode.window.showInformationMessage('¿Quieres confirmar esta acción?', 'Confirmar', 'Cancelar');
        vscode.window.showInformationMessage(`Resultado: ${result}`);
    }));
    context.subscriptions.push(confirmTestDisposable);
    let panelDisposable = vscode.commands.registerCommand('jasnahLeader.showPanel', () => {
        panel_1.JasnahPanel.show(context.extensionUri);
        vscode.window.showInformationMessage('Panel Jasnah Leader abierto');
        // Barra de estado
        const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
        statusBarItem.text = 'Jasnah Leader: Panel abierto';
        statusBarItem.show();
        context.subscriptions.push(statusBarItem);
    });
    context.subscriptions.push(panelDisposable);
}
exports.activate = activate;
function deactivate() { }
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map