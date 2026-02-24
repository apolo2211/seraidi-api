/* server/routes/projects.js - UTF-8 */
const express = require('express');
const router = express.Router();

// Liste des projets d'entreprise mondiaux
router.get('/', (req, res) => {
    res.json([
        { id: 1, name: "Expansion SERAIDI v1", status: "In Progress" },
        { id: 2, name: "Global Connectivity", status: "Planning" }
    ]);
});

module.exports = router;