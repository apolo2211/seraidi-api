// server/middleware/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { jwtSecret } = require('../config/auth');

const protect = async (req, res, next) => {
    let token;
    
    // Vérifier le token dans les headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    // Vérifier le token dans les cookies
    else if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
    }
    
    if (!token) {
        return res.status(401).json({
            success: false,
            error: 'Non autorisé - Token manquant'
        });
    }
    
    try {
        // Vérifier le token
        const decoded = jwt.verify(token, jwtSecret);
        
        // Récupérer l'utilisateur
        req.user = await User.findById(decoded.id).select('-password');
        
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Utilisateur non trouvé'
            });
        }
        
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            error: 'Non autorisé - Token invalide'
        });
    }
};

// Vérifier les rôles
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                error: 'Accès interdit - Rôle insuffisant'
            });
        }
        next();
    };
};

module.exports = { protect, authorize };