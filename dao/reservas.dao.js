const db = require('../services/mysql.service').reservas;

const registrarReserva = async (reserva) => {
    const sql = `
        INSERT INTO reservation 
        (orgId, spaceId, requestedCapacity, startDate, startTime, endDate, endTime, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.execute(sql, [
        reserva.orgId,
        reserva.spaceId,
        reserva.requestedCapacity,
        reserva.startDate,
        reserva.startTime,
        reserva.endDate,
        reserva.endTime,
        reserva.status || 'pendiente'
    ]);

    return { reservationId: result.insertId, ...reserva };
};

const getReservaById = async (reservationId) => {
    const sql = `SELECT * FROM reservation WHERE reservationId = ?`;
    const [rows] = await db.execute(sql, [reservationId]);
    return rows[0];
};

// Check for overlapping approved reservations
const existeSolapamiento = async (spaceId, startDate, endDate, startTime, endTime) => {
    const sql = `
        SELECT COUNT(*) as count FROM reservation 
        WHERE spaceId = ? 
          AND status = 'aprobada'
          AND (
            (startDate < ? OR (startDate = ? AND startTime < ?)) 
            AND (endDate > ? OR (endDate = ? AND endTime > ?))
          )
    `;   // This is a simplified overlap check - can be improved later

    const [rows] = await db.execute(sql, [spaceId, endDate, endDate, endTime, startDate, startDate, startTime]);
    return rows[0].count > 0;
};

module.exports = {
    registrarReserva,
    getReservaById,
    existeSolapamiento
};