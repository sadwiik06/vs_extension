import * as vscode from 'vscode';
export function activate(context) {
    var command = vscode.commands.registerCommand('wrapSelection.tryCatch', function () {
        vscode.window.showInformationMessage("HELLO");
    });
    context.subscriptions.push(command);
}
