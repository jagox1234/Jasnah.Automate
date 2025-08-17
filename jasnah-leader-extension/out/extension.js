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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const panel_1 = require("./panel");
function activate(context) {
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
function deactivate() { }
//# sourceMappingURL=extension.js.map