const patrimonioDAO = require("../dao/patrimonio.dao");

const registrarEspacio = async (espacio) => {
    return await patrimonioDAO.registrarEspacio(espacio);
};

module.exports = {
    registrarEspacio
};