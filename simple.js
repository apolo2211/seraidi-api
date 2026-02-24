/* C:\Users\WIN 10\SERAIDI\server\app-simple.js */
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: "SERAIDI API - Mode simple", status: "OK" });
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK', time: new Date() });
});

app.listen(PORT, () => {
    console.log(`✅ Serveur SERAIDI démarré sur http://localhost:${PORT}`);
});