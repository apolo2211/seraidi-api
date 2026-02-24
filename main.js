/* app/main.js - UTF-8 */
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 1280,
        height: 800,
        title: "SERAIDI v1.0",
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js')
        }
    });

    // Chargement du fichier
    win.loadFile(path.join(__dirname, 'index.html'));
    
    // Si vous voulez voir les erreurs en direct, décommentez la ligne suivante :
    // win.webContents.openDevTools();
}

app.whenReady().then(createWindow);