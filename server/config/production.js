// server/config/production.js
module.exports = {
    // Configuration production
    mongoURI: process.env.MONGODB_URI,
    jwtSecret: process.env.JWT_SECRET,
    clientURL: process.env.CLIENT_URL,
    
    // Email
    email: {
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    
    // Stockage
    uploadDir: process.env.UPLOAD_DIR || 'uploads',
    
    // Sécurité
    rateLimit: {
        window: 15 * 60 * 1000,
        max: 100
    }
};