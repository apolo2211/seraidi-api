/* server/routes/users.js - UTF-8 */
const express = require('express');
const router = express.Router();

// Récupérer le profil utilisateur
router.get('/profile', (req, res) => {
    res.json({ 
        name: "Ouerd Seraidi", 
        location: "Ksar El Boukhari", 
        role: "Administrator" 
    });
});

module.exports = router;