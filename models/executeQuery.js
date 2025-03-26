const sql = require('mssql');
const bcrypt = require('bcryptjs');
const { connectDB} = require('../config/config.js');
const config = require('../config/config.js').config;


async function executeQuery(query, params = []) {
    try {
        const pool = await connectDB(); // 🔥 Usamos la conexión global
        const request = pool.request();

        // Agregar parámetros si existen
        params.forEach(param => {
            request.input(param.name, param.type, param.value);
        });

        //console.log("Params:",query,params);
        const resultSet = await request.query(query);
        return resultSet.recordset;

    } catch (err) {
        console.error('❌ ERROR en executeQuery:', err);
        throw err;
    }
}

module.exports = { executeQuery };
