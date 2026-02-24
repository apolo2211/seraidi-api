/* app/preload.js - UTF-8 */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('seraidiAPI', {
    sendNotification: (title, body) => ipcRenderer.send('notify', { title, body }),
    getVersion: () => "1.0.0-PRO"
});