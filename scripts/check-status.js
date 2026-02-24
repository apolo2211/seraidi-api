// scripts/check-status.js
const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

console.log('\x1b[36m%s\x1b[0m', '========================================');
console.log('\x1b[36m%s\x1b[0m', '   SERAIDI - Diagnostic du projet');
console.log('\x1b[36m%s\x1b[0m', '========================================\n');

// Vérifier le serveur backend
console.log('\x1b[33m%s\x1b[0m', '[1/4] Vérification du serveur backend...');
const req = http.get('http://localhost:5000/health', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        if (res.statusCode === 200) {
            console.log('\x1b[32m%s\x1b[0m', '   ✅ Backend: Connecté sur port 5000');
        } else {
            console.log('\x1b[31m%s\x1b[0m', '   ❌ Backend: Réponse inattendue');
        }
        checkFrontend();
    });
}).on('error', () => {
    console.log('\x1b[31m%s\x1b[0m', '   ❌ Backend: Non accessible (port 5000)');
    checkFrontend();
});

function checkFrontend() {
    console.log('\x1b[33m%s\x1b[0m', '\n[2/4] Vérification du frontend...');
    
    // Vérifier si le fichier index.html existe
    const indexPath = path.join(__dirname, '..', 'app', 'index.html');
    if (fs.existsSync(indexPath)) {
        console.log('\x1b[32m%s\x1b[0m', '   ✅ Frontend: index.html trouvé');
    } else {
        console.log('\x1b[31m%s\x1b[0m', '   ❌ Frontend: index.html manquant');
    }
    
    checkNodeModules();
}

function checkNodeModules() {
    console.log('\x1b[33m%s\x1b[0m', '\n[3/4] Vérification des dépendances...');
    
    const rootModules = path.join(__dirname, '..', 'node_modules');
    const serverModules = path.join(__dirname, '..', 'server', 'node_modules');
    
    if (fs.existsSync(rootModules)) {
        console.log('\x1b[32m%s\x1b[0m', '   ✅ Node_modules (racine): présent');
    } else {
        console.log('\x1b[31m%s\x1b[0m', '   ❌ Node_modules (racine): manquant');
    }
    
    if (fs.existsSync(serverModules)) {
        console.log('\x1b[32m%s\x1b[0m', '   ✅ Node_modules (server): présent');
    } else {
        console.log('\x1b[31m%s\x1b[0m', '   ❌ Node_modules (server): manquant');
    }
    
    showCommands();
}

function showCommands() {
    console.log('\x1b[33m%s\x1b[0m', '\n[4/4] Commandes utiles:');
    console.log('\x1b[36m%s\x1b[0m', '   ┌─────────────────────────────────────┐');
    console.log('\x1b[36m%s\x1b[0m', '   │ npm run dev        - Tout lancer    │');
    console.log('\x1b[36m%s\x1b[0m', '   │ npm run server-dev - Backend only   │');
    console.log('\x1b[36m%s\x1b[0m', '   │ npm run client-open - Frontend only  │');
    console.log('\x1b[36m%s\x1b[0m', '   │ npm run install-all - Réinstaller    │');
    console.log('\x1b[36m%s\x1b[0m', '   │ npm run doctor     - Diagnostic      │');
    console.log('\x1b[36m%s\x1b[0m', '   └─────────────────────────────────────┘');
    
    console.log('\n\x1b[32m%s\x1b[0m', '✅ Diagnostic terminé!');
}