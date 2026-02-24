// server/controllers/authController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { jwtSecret, jwtExpire, cookieOptions } = require('../config/auth');

// Générer le token JWT
const generateToken = (id) => {
    return jwt.sign({ id }, jwtSecret, {
        expiresIn: jwtExpire
    });
};

// Inscription
exports.register = async (req, res) => {
    try {
        const { name, email, password, phone, location } = req.body;
        
        // Vérifier si l'utilisateur existe déjà
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                error: 'Cet email est déjà utilisé'
            });
        }
        
        // Créer l'utilisateur
        const user = await User.create({
            name,
            email,
            password,
            phone,
            location
        });
        
        // Générer le token
        const token = generateToken(user._id);
        
        // Définir le cookie
        res.cookie('token', token, cookieOptions);
        
        res.status(201).json({
            success: true,
            token,
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Connexion
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Vérifier si l'utilisateur existe
        const user = await User.findOne({ email }).select('+password');
        
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Email ou mot de passe incorrect'
            });
        }
        
        // Vérifier le mot de passe
        const isMatch = await user.comparePassword(password);
        
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                error: 'Email ou mot de passe incorrect'
            });
        }
        
        // Mettre à jour dernière connexion
        user.lastActive = Date.now();
        await user.save();
        
        // Générer le token
        const token = generateToken(user._id);
        
        // Définir le cookie
        res.cookie('token', token, cookieOptions);
        
        res.json({
            success: true,
            token,
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Déconnexion
exports.logout = (req, res) => {
    res.clearCookie('token');
    res.json({
        success: true,
        message: 'Déconnexion réussie'
    });
};

// Profil actuel
exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        res.json({
            success: true,
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Mettre à jour le profil
exports.updateProfile = async (req, res) => {
    try {
        const updates = {
            name: req.body.name,
            phone: req.body.phone,
            location: req.body.location,
            skills: req.body.skills,
            bio: req.body.bio,
            preferences: req.body.preferences
        };
        
        // Enlever les champs undefined
        Object.keys(updates).forEach(key => 
            updates[key] === undefined && delete updates[key]
        );
        
        const user = await User.findByIdAndUpdate(
            req.user.id,
            updates,
            { new: true, runValidators: true }
        );
        
        res.json({
            success: true,
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};