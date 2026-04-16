const express = require("express");
const router = express.Router();
const patrimonioService = require("../services/patrimonio.service");

router.post('/', async (req, res) => {
    try {
        const espacio = await patrimonioService.registrarEspacio(req.body);
        res.status(201).json({
            message: "Espacio cultural registrado exitosamente",
            data: espacio
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;