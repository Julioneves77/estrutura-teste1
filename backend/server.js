// Servidor backend simples
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Rota de status
app.get('/status', (req, res) => {
    res.json({ ok: true });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

