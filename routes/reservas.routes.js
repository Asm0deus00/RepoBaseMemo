const express = require("express");
const router = express.Router();
const reservasService = require("../services/reservas.service");

router.post('/', async (req, res) => {
    try {
        const reserva = await reservasService.registrarReserva(req.body);
        res.status(201).json({
            message: "Reserva registrada exitosamente",
            data: reserva
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const reserva = await reservasService.consultarReserva(req.params.id);
        if (!reserva) {
            return res.status(404).json({ error: "Reserva no encontrada" });
        }
        res.json(reserva);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;