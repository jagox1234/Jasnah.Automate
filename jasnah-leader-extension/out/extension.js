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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.activate = void 0;
// Usar node-fetch para la petición HTTP
const node_fetch_1 = __importDefault(require("node-fetch"));
// Usar fetch en vez de https para compatibilidad con VS Code
const vscode = __importStar(require("vscode"));
const panel_1 = require("./panel");
// Declaración para node-fetch si no existe
// @ts-ignore
function checkAndUpdateExtension(context) {
    var _a;
    const extensionId = 'jagox1234.jasnah-leader-extension';
    const currentVersion = (_a = vscode.extensions.getExtension(extensionId)) === null || _a === void 0 ? void 0 : _a.packageJSON.version;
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
    (0, node_fetch_1.default)('https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json;api-version=3.0-preview.1'
        },
        body
    })
        .then((response) => __awaiter(this, void 0, void 0, function* () {
        var _b, _c, _d;
        if (!response.ok)
            throw new Error('No se pudo consultar el Marketplace');
        const result = yield response.json();
        const latestVersion = (_d = (_c = (_b = result.results[0]) === null || _b === void 0 ? void 0 : _b.extensions[0]) === null || _c === void 0 ? void 0 : _c.versions[0]) === null || _d === void 0 ? void 0 : _d.version;
        if (latestVersion && currentVersion && latestVersion !== currentVersion) {
            vscode.window.showInformationMessage(`Actualizando Jasnah Leader a la versión ${latestVersion}...`);
            vscode.commands.executeCommand('workbench.extensions.action.updateExtension', extensionId);
        }
    }))
        .catch(() => {
        vscode.window.showErrorMessage('No se pudo conectar al Marketplace para verificar la versión.');
    });
}
function activate(context) {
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