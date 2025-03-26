const sql = require('mssql');
const Peaje={};
const { executeQuery}  = require('./executeQuery.js');


Peaje.create= async(id_usuario,id_peaje,result) => {
    const query=`
        INSERT INTO
            usuariopeaje(
                IdUsuario,
                IdPeaje,
                FechaAsignacion
            )OUTPUT Inserted.Id 
        VALUES(@id_usuario, @id_peaje, GETDATE())
    `;
    try {
        const result = await executeQuery(query, [
            { name: 'id_usuario', type: sql.Int, value: id_usuario },
            { name: 'id_peaje', type: sql.Int, value: id_peaje }
                ]);
        return result[0] || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
}

Peaje.update=async(id_usuario,id_peaje) => {
    const query=`
       UPDATE
        usuariopeaje
    SET
        IdPeaje =@id_peaje,
        FechaAsignacion=GETDATE()
    WHERE
        IdUsuario = @id_usuario;
    `;
    try {
        const result = await executeQuery(query, [
            { name: 'id_peaje', type: sql.Int, value: id_peaje },
            { name: 'id_usuario', type: sql.Int, value: id_usuario }
                ]);


        return result || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al actualizar peaje:', error);
        throw error;
    }
}


Peaje.getAll = async() => {
    const query = `
        SELECT 
        CAST(Id AS NVARCHAR) AS Id,
        Nombre
        FROM peaje
    `;
    try {
        return executeQuery(query);// Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener peaje:', error);
        throw error;
    }
}

module.exports=Peaje;