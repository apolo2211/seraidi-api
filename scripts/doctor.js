// scripts/doctor.js
const { execSync } = require('child_process');
const os = require('os');
const fs = require('fs');
const path = require('path');

console.log('\x1b[36m%s\x1b[0m', '🩺 SERAIDI - Docteur du projet');
console.log('\x1b[36m%s\x1b[0m', '================================\n');

// Informations système
console.log('\x1b[33m%s\x1b[0m', '📊 Informations système:');
console.log(`   OS: ${os.type()} ${os.release()}`);
console.log(`   Platform: ${os.platform()}`);
console.log(`   Architecture: ${os.arch()}`);
console.log(`   CPU: ${os.cpus().length} cores`);
console.log(`   RAM: ${Math.round(os.totalmem() / 1024 / 1024 / 1024)} GB\n`);

// Versions
console.log('\x1b[33m%s\x1b[0m', '📦 Versions installées:');
try {
    const nodeVersion = execSync('node --version').toString().trim();
    console.log(`   Node.js: ${nodeVersion}`);
} catch {
    console.log('   ❌ Node.js non trouvé');
}

try {
    const npmVersion = execSync('npm --version').toString().trim();
    console.log(`   npm: ${npmVersion}`);
} catch {
    console.log('   ❌ npm non trouvé');
}

try {
    const gitVersion = execSync('git --version').toString().trim();
    console.log(`   Git: ${gitVersion}`);
} catch {
    console.log('   ⚠️ Git non trouvé');
}

// Vérification des ports
console.log('\n\x1b[33m%s\x1b[0m', '🔌 Vérification des ports:');
if (os.platform() === 'win32') {
    try {
        const port5000 = execSync('netstat -ano | findstr :5000').toString();
        console.log('   ⚠️ Port 5000: Utilisé');
    } catch {
        console.log('   ✅ Port 5000: Libre');
    }
    
    try {
        const port3000 = execSync('netstat -ano | findstr :3000').toString();
        console.log('   ⚠️ Port 3000: Utilisé');
    } catch {
        console.log('   ✅ Port 3000: Libre');
    }
}

// Vérification des fichiers critiques
console.log('\n\x1b[33m%s\x1b[0m', '📁 Vérification des fichiers:');
const filesToCheck = [
    ['server/app.js', 'Backend principal'],
    ['app/index.html', 'Frontend HTML'],
    ['app/renderer.js', 'Frontend JS'],
    ['app/styles/main.css', 'Styles CSS'],
    ['server/.env', 'Configuration'],
    ['server/config/db.js', 'Base de données']
];

filesToCheck.forEach(([filePath, description]) => {
    const fullPath = path.join(__dirname, '..', filePath);
    if (fs.existsSync(fullPath)) {
        console.log(`   ✅ ${description}: trouvé`);
    } else {
        console.log(`   ❌ ${description}: manquant`);
    }
});

console.log('\n\x1b[32m%s\x1b[0m', '✅ Examen terminé!');