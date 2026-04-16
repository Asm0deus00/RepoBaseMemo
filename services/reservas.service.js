const patrimonioDAO = require("../dao/patrimonio.dao");
const reservasDAO = require("../dao/reservas.dao");

const registrarReserva = async (reserva) => {
    // Rule 1: The space must exist and be operativo
    const espacio = await patrimonioDAO.getEspacioById(reserva.spaceId);
    if (!espacio) {
        throw new Error("El espacio cultural no existe");
    }
    if (espacio.operationalStatus !== 'operativo') {
        throw new Error("El espacio no está operativo");
    }

    // Rule 2: Requested capacity cannot exceed maxCapacity
    if (reserva.requestedCapacity > espacio.maxCapacity) {
        throw new Error(`El aforo solicitado (${reserva.requestedCapacity}) supera la capacidad máxima (${espacio.maxCapacity})`);
    }

    // Rule 3: No overlapping approved reservation
    const haySolapamiento = await reservasDAO.existeSolapamiento(
        reserva.spaceId,
        reserva.startDate,
        reserva.endDate,
        reserva.startTime,
        reserva.endTime
    );

    if (haySolapamiento) {
        throw new Error("Ya existe una reserva aprobada que se solapa en fecha y horario");
    }

    // If all rules pass, create the reservation
    return await reservasDAO.registrarReserva(reserva);
};

const consultarReserva = async (reservationId) => {
    return await reservasDAO.getReservaById(reservationId);
};

module.exports = {
    registrarReserva,
    consultarReserva
};