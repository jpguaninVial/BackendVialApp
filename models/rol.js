const sql = require('mssql');
const Rol={};
const { executeQuery}  = require('./executeQuery.js');


Rol.create=async (id_usuario,id_rol) => {
    const query=`
        INSERT INTO
            rolusuario(
                IdUsuario,
                IdRol,
                FechaAsignacion
            )
                OUTPUT Inserted.Id
        VALUES(@id_usuario, @id_rol,GETDATE());
    `;
    try {
        const result = await executeQuery(query, [
            { name: 'id_usuario', type: sql.Int, value: id_usuario },
            { name: 'id_rol', type: sql.Int, value: id_rol }
        ]);

        return result[0]?.Id || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al crear rol usuario:', error);
        throw error;
    }
}
Rol.update = async (id_usuario, id_rol) => {
   
        const query = `
            UPDATE rolusuario
            SET IdRol = @IdRol,
                FechaAsignacion = @FechaAsignacion
            WHERE IdUsuario = @IdUsuario
        `;

      

        try {
            const result = await executeQuery(query, [
                { name: 'IdRol', type: sql.Int, value: id_rol },
                { name: 'FechaAsignacion', type: sql.DateTime, value: new Date() },
               { name: 'IdUsuario', type: sql.Int, value: id_usuario }
            ]);
    
            return result || null; // Retorna el ID insertado o null si falla
        } catch (error) {
            console.error('❌ ERROR al crear rol usuario:', error);
            throw error;
        }
};

Rol.getAll = async (result) => {
    try {
        const query = `
            SELECT CAST(Id AS NVARCHAR) AS Id, Nombre, Ruta
            FROM roles
        `;

        const roles = await executeQuery(query);

        return roles;        

    } catch (err) {
        console.error('❌ ERROR en Rol.getAll:', err);
        return err;
    }
};
module.exports=Rol;