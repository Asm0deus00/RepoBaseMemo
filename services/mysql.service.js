const mysql = require('mysql2/promise');
const config = require('../env/mysqlConfig');


const patrimonioPool = mysql.createPool(config.patrimonio);
const reservasPool = mysql.createPool(config.reservas);

console.log('Connected to DBpatrimonio');
console.log('Connected to DBreservas');

module.exports = {
    patrimonio: patrimonioPool,
    reservas: reservasPool
};