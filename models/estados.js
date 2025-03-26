const db=require('../config/config');
const Estados={};
const { executeQuery}  = require('./executeQuery.js');


Estados.getAll = async () => {
    const query = `
        SELECT 
        CAST(Id AS NVARCHAR) AS Id, 
        Nombre
    FROM 
        estados
    WHERE 
        Id <> 4;
    `;
    try {
        const result = await executeQuery(query);
        return result || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
}


module.exports=Estados;