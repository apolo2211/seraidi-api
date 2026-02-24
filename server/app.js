/* C:\Users\WIN 10\SERAIDI\server\app.js */
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Configuration CORS complète et permissive
app.use(cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'null', '*'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Middleware pour les requêtes OPTIONS (preflight)
app.options('*', cors());

// Middlewares standards
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware pour logger les requêtes (utile pour debug)
app.use((req, res, next) => {
    console.log(`📡 ${req.method} ${req.url}`);
    next();
});

// Middleware pour ajouter les headers CORS manuellement (sécurité)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    next();
});

// Routes
app.get('/', (req, res) => {
    res.json({
        app: "SERAIDI",
        status: "En ligne",
        message: "Bienvenue sur l'API SERAIDI"
    });
});

app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

app.get('/api/status', (req, res) => {
    res.json({
        app: "SERAIDI",
        version: process.env.APP_VERSION || "2.0.0",
        location: "Ksar El Boukhari, Algérie",
        reach: "🌍 Portée mondiale",
        status: "Online",
        database: "disconnected (mode démo)",
        server: {
            port: PORT,
            nodeVersion: process.version,
            platform: process.platform
        },
        cors: "enabled"
    });
});

// Route pour tester le CORS
app.get('/api/test', (req, res) => {
    res.json({
        message: "Connexion CORS réussie !",
        headers: req.headers
    });
});

// Route pour les stats simulées
app.get('/api/stats', (req, res) => {
    res.json({
        users: Math.floor(Math.random() * 1000) + 500,
        requests: Math.floor(Math.random() * 300) + 100,
        messages: Math.floor(Math.random() * 2000) + 500,
        online: Math.floor(Math.random() * 100) + 50
    });
});

// Gestion 404
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Route non trouvée',
        path: req.url
    });
});

// Gestion erreurs
app.use((err, req, res, next) => {
    console.error('❌ Erreur:', err.message);
    res.status(500).json({ 
        error: 'Erreur interne',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Démarrage
const server = app.listen(PORT, () => {
    console.log('\n' + '='.repeat(50));
    console.log('🚀 SERAIDI Server v' + (process.env.APP_VERSION || '2.0.0'));
    console.log('='.repeat(50));
    console.log(`📡 Statut: 🟢 En ligne`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`🔌 CORS: Activé pour http://localhost:3000`);
    console.log(`📍 Localisation: Ksar El Boukhari, Algérie`);
    console.log('='.repeat(50) + '\n');
});

// Gestion arrêt
process.on('SIGINT', () => {
    console.log('\n🟡 Arrêt du serveur...');
    server.close(() => {
        console.log('🔴 Serveur arrêté');
        process.exit(0);
    });
});

module.exports = app;
// ==================== ROUTES POUR LES DEMANDES ====================

// Obtenir toutes les demandes
app.get('/api/requests', (req, res) => {
    res.json({
        success: true,
        requests: [
            {
                id: 1,
                title: "Besoin d'aide pour courses",
                description: "Personne âgée besoin d'aide pour courses",
                category: "shopping",
                urgency: "high",
                location: "Ksar El Boukhari",
                status: "open",
                createdAt: new Date()
            },
            {
                id: 2,
                title: "Aide aux devoirs en mathématiques",
                description: "Élève de 3ème besoin d'aide en maths",
                category: "education",
                urgency: "medium",
                location: "Alger",
                status: "open",
                createdAt: new Date()
            }
        ]
    });
});

// Créer une nouvelle demande
app.post('/api/requests', (req, res) => {
    console.log('📝 Nouvelle demande reçue:', req.body);
    
    // Simuler une création réussie
    res.status(201).json({
        success: true,
        message: 'Demande créée avec succès',
        request: {
            id: Date.now(),
            ...req.body,
            status: 'open',
            createdAt: new Date()
        }
    });
});

// Obtenir une demande par ID
app.get('/api/requests/:id', (req, res) => {
    res.json({
        success: true,
        request: {
            id: req.params.id,
            title: "Demande exemple",
            description: "Description de la demande",
            category: "other",
            urgency: "medium",
            location: "Ksar El Boukhari",
            status: "open",
            createdAt: new Date()
        }
    });
});