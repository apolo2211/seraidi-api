/* app/main.js - UTF-8 */
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        backgroundColor: '#f1f5f9', // Couleur de fond pro pendant le chargement
        webPreferences: {
            // Ici, on utilise __dirname pour être sûr du chemin
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    // Puisque main.js est déjà dans /app, on charge directement 'index.html'
    win.loadFile(path.join(__dirname, 'index.html')).catch(e => console.error("Erreur chargement HTML:", e));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});