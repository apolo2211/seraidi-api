// scripts/backup.js
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('\x1b[36m%s\x1b[0m', '💾 SERAIDI - Outil de sauvegarde');
console.log('\x1b[36m%s\x1b[0m', '================================\n');

const backupDir = path.join(__dirname, '..', 'backups');
if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir);
}

const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const backupName = `seraidi-backup-${timestamp}`;
const backupPath = path.join(backupDir, backupName);

console.log(`📁 Dossier de sauvegarde: ${backupPath}\n`);

rl.question('📦 Que voulez-vous sauvegarder? (1=Tout, 2=Code, 3=Config) ', (answer) => {
    fs.mkdirSync(backupPath);
    
    const foldersToBackup = [];
    
    if (answer === '1' || answer === '2') {
        foldersToBackup.push('server', 'app', 'scripts');
    }
    if (answer === '1' || answer === '3') {
        foldersToBackup.push('.env', 'package.json');
    }
    
    console.log('\n🔄 Sauvegarde en cours...');
    
    foldersToBackup.forEach(folder => {
        const source = path.join(__dirname, '..', folder);
        const dest = path.join(backupPath, folder);
        
        if (fs.existsSync(source)) {
            if (fs.lstatSync(source).isDirectory()) {
                fs.cpSync(source, dest, { recursive: true });
                console.log(`   ✅ ${folder} sauvegardé`);
            } else {
                fs.copyFileSync(source, dest);
                console.log(`   ✅ ${folder} sauvegardé`);
            }
        }
    });
    
    console.log(`\n✨ Sauvegarde terminée: ${backupName}`);
    console.log(`📊 Taille: ${getFolderSize(backupPath)} Mo\n`);
    
    rl.close();
});

function getFolderSize(folderPath) {
    let totalSize = 0;
    const files = fs.readdirSync(folderPath, { withFileTypes: true });
    
    files.forEach(file => {
        const filePath = path.join(folderPath, file.name);
        if (file.isDirectory()) {
            totalSize += getFolderSize(filePath);
        } else {
            totalSize += fs.statSync(filePath).size;
        }
    });
    
    return Math.round(totalSize / 1024 / 1024 * 100) / 100;
}