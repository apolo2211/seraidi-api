/* C:\Users\WIN 10\SERAIDI\server\config\db.js */
const mongoose = require('mongoose');

let connection = null;

const connectDB = async () => {
    try {
        // Si déjà connecté, retourner la connexion existante
        if (connection) {
            return connection;
        }

        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/seraidi';
        
        console.log('🟡 Tentative de connexion à MongoDB...');
        
        const conn = await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 5000, // Timeout après 5 secondes
        });
        
        connection = conn.connection;
        console.log(`✅ MongoDB Connecté: ${conn.connection.host}`);
        
        // Gestion des erreurs après connexion
        mongoose.connection.on('error', (err) => {
            console.error('❌ Erreur MongoDB après connexion:', err);
        });
        
        mongoose.connection.on('disconnected', () => {
            console.log('🟡 MongoDB déconnecté');
            connection = null;
        });
        
        return connection;
        
    } catch (error) {
        console.error('❌ Erreur de connexion MongoDB:', error.message);
        connection = null;
        return null; // Retourner null pour indiquer l'échec
    }
};

// Fonction pour obtenir la connexion (utile pour les routes)
const getDb = () => {
    return connection;
};

module.exports = { connectDB, getDb };