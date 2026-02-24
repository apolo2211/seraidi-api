/* server/routes/analytics.js - UTF-8 */
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ 
        productivity: "85%", 
        activeUsers: 120, 
        location: "Ksar El Boukhari" 
    });
});

module.exports = router;