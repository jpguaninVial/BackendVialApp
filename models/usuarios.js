const sql = require('mssql');
const bcrypt = require('bcryptjs');
const { executeQuery}  = require('./executeQuery.js');

const Usuarios = {};

Usuarios.findById = async (id) => {
    const query = `
        SELECT 
            CAST(u.Id AS NVARCHAR) AS Id,
            u.Usuario,
            u.Nombre,
            u.Apellido,
            u.Password,
            u.Telefono,
            u.Imagen,
            u.Firma,
            '[' + STUFF(( 
                SELECT ',{"Id":"' + CAST(r.Id AS NVARCHAR) + '", "Nombre":"' + r.Nombre + '", "Ruta":"' + r.Ruta + '"}'
                FROM rolusuario ro
                INNER JOIN roles r ON ro.IdRol = r.Id
                WHERE ro.IdUsuario = u.Id
                FOR XML PATH(''), TYPE).value('.', 'NVARCHAR(MAX)'), 1, 1, '') + ']' AS Roles
        FROM usuarios u
        WHERE u.Id = @id;
    `;

    const result = await executeQuery(query, [{ name: 'id', type: sql.Int, value: id }]);
    if (result.length === 0) return null;

    let user = result[0];
    try {
        user.Roles = JSON.parse(user.Roles);
    } catch (error) {
        console.error("❌ Error al parsear JSON en Roles:", error);
        user.Roles = [];
    }
    return user;
};


// 🔹 Crear usuario
Usuarios.create = async (usuarios) => {
    const hash = await bcrypt.hash(usuarios.Password, 10);
    const query = `
        INSERT INTO usuarios (
            Usuario, Nombre, Apellido, Telefono, Password, Imagen, Firma, Grupo, Fecha_Creacion, Fecha_Actualizado
        ) OUTPUT Inserted.Id 
        VALUES (
            @Usuario, @Nombre, @Apellido, @Telefono, @Password, @Imagen, @Firma, @Grupo, GETDATE(), GETDATE()
        );
    `;

    const result = await executeQuery(query, [
        { name: 'Usuario', type: sql.NVarChar, value: usuarios.Usuario },
        { name: 'Nombre', type: sql.NVarChar, value: usuarios.Nombre },
        { name: 'Apellido', type: sql.NVarChar, value: usuarios.Apellido },
        { name: 'Telefono', type: sql.NVarChar, value: usuarios.Telefono },
        { name: 'Password', type: sql.NVarChar, value: hash },
        { name: 'Imagen', type: sql.NVarChar, value: usuarios.Imagen },
        { name: 'Firma', type: sql.NVarChar, value: usuarios.Firma },
        { name: 'Grupo', type: sql.NVarChar, value: usuarios.Grupo }
    ]);
    return result[0].Id;
};

Usuarios.findByUsuario = async (usuario) => {
    console.log("🔍 Valor de usuario recibido:", usuario);

    const query = `
        SELECT 
            CAST(u.Id AS NVARCHAR) AS Id,
            u.Usuario,
            u.Nombre,
            u.Apellido,
            u.Password,
            u.Telefono,
            u.Imagen,
            u.Firma,
            CAST(u.Estado AS NVARCHAR) AS Estado,
            MAX(CAST(pe.IdPeaje AS NVARCHAR)) AS IdPeaje,
            MAX(p.Nombre) AS NombrePeaje,
            '[' + STUFF((  
                SELECT ',{"Id":"' + CAST(r.Id AS NVARCHAR) + '", "Nombre":"' + r.Nombre + '", "Ruta":"' + r.Ruta + '"}'
                FROM roles r
                INNER JOIN rolusuario ro2 ON ro2.IdRol = r.Id
                WHERE ro2.IdUsuario = u.Id
                FOR XML PATH(''), TYPE).value('.', 'NVARCHAR(MAX)'), 1, 1, '') + ']' AS Roles
        FROM usuarios u
        INNER JOIN rolusuario ro ON ro.IdUsuario = u.Id 
        INNER JOIN roles r ON ro.IdRol = r.Id
        INNER JOIN usuariopeaje pe ON pe.IdUsuario = u.Id 
        INNER JOIN peaje p ON pe.IdPeaje = p.Id
        WHERE u.Usuario = @Usuario
        GROUP BY u.Id, u.Usuario, u.Nombre, u.Apellido, u.Password, u.Telefono, u.Imagen, u.Firma, u.Estado;
    `;

    try {
        const result = await executeQuery(query, [{ name: 'Usuario', type: sql.NVarChar, value: usuario }]);

        if (result.length === 0) {
            console.warn("⚠️ Usuario no encontrado:", usuario);
            return null;
        }

        let user = result[0];

        // 🔥 **Corrige la estructura del JSON**
        try {
            user.Roles = JSON.parse(user.Roles);
        } catch (error) {
            console.error("❌ Error al parsear JSON en Roles:", error);
            user.Roles = [];
        }

        console.log("✅ Usuario encontrado:");
        return user;

    } catch (error) {
        console.error("❌ Error en la consulta SQL:", error);
        throw error;
    }
};

Usuarios.findByEstadoTurno = (id_estado,id_peaje) => {

    const query=`
    
     
    SELECT
			CAST(u.Id as nvarchar) AS Id,
            u.Usuario,
            u.Nombre,
            u.Apellido,
            u.Telefono,
            CAST(tc.Estado as NVARCHAR) as Estado,
            CAST(tc.Id as NVARCHAR) as IdTurno,
            CAST(tc.Turno as NVARCHAR) as Turno,
            CAST(tc.Via as NVARCHAR) as Via,
             CAST(u.Grupo as NVARCHAR) AS Grupo,
            CAST(ro.IdRol as NVARCHAR) AS IdRol,
            r.Nombre as NombreRol,
			CAST(pe.IdPeaje as NVARCHAR)AS IdPeaje,
            p.Nombre as NombrePeaje
	            
        FROM
            usuarios as u
		INNER JOIN
			rolusuario as ro ON ro.IdUsuario = u.Id 
        INNER JOIN
			roles as r ON ro.IdRol = r.Id
		INNER JOIN
			usuariopeaje as pe ON pe.IdUsuario = u.Id 
        INNER JOIN
			peaje as p ON pe.IdPeaje = p.Id
		INNER JOIN
			turnocajero as tc ON tc.IdCajero = u.Id
		where 
			tc.Estado=@Estado and p.Id=@Id
      
    `;
    try {
        return executeQuery(query, [
            { name: 'Estado', type: sql.Int, value: id_estado },
            { name: 'Id', type: sql.Int, value: id_peaje }
        ]);
    } catch (error) {
        console.error('❌ ERROR al obtener la usuarios:', error);
        throw error;
    }

}

Usuarios.findByTurno = (id_turno) => {

    const query=`
    
     
    SELECT
			CAST(u.Id as nvarchar) AS Id,
            u.Usuario,
            u.Nombre,
            u.Apellido,
            u.Telefono,
            u.Imagen,
            CAST(tc.Id as NVARCHAR) as IdTurno,
            CAST(tc.Turno as NVARCHAR) as Turno,
            CAST(tc.Via as NVARCHAR) as Via,
             CAST(u.Grupo as NVARCHAR) AS Grupo,
            CAST(ro.IdRol as NVARCHAR) AS IdRol,
            r.Nombre as NombreRol,
			CAST(pe.IdPeaje as NVARCHAR)AS IdPeaje,
            p.Nombre as NombrePeaje
	            
        FROM
            usuarios as u
		INNER JOIN
			rolusuario as ro ON ro.IdUsuario = u.Id 
        INNER JOIN
			roles as r ON ro.IdRol = r.Id
		INNER JOIN
			usuariopeaje as pe ON pe.IdUsuario = u.Id 
        INNER JOIN
			peaje as p ON pe.IdPeaje = p.Id
		INNER JOIN
			turnocajero as tc ON tc.IdCajero = u.Id
		where 
			tc.Id=@Id
      
    `;
    try {
        return executeQuery(query, [
            { name: 'Id', type: sql.Int, value: id_turno }
        ]);
    } catch (error) {
        console.error('❌ ERROR al obtener la usuarios:', error);
        throw error;
    }

}


Usuarios.updateUsuario = async (usuario, incluirImagen,incluirFirma) => {
    let query = `
        UPDATE usuarios SET 
            Nombre = @Nombre,
            Apellido = @Apellido,
            Telefono = @Telefono,
            Grupo = @Grupo,
            Fecha_Actualizado = GETDATE()
    `;

    if (incluirImagen) {
        query += `, Imagen = @Imagen`;
    }
    
    if (incluirFirma) {
        query += `, Firma = @Firma`;
    }

    query += ` WHERE Id = @Id;`;

    const params = [
        { name: 'Nombre', type: sql.NVarChar, value: usuario.Nombre },
        { name: 'Apellido', type: sql.NVarChar, value: usuario.Apellido },
        { name: 'Telefono', type: sql.NVarChar, value: usuario.Telefono },
        { name: 'Grupo', type: sql.Int, value: usuario.Grupo },
        { name: 'Id', type: sql.Int, value: usuario.Id }
    ];

    if (incluirImagen) {
        params.push({ name: 'Imagen', type: sql.NVarChar, value: usuario.Imagen });
    }

    if (incluirFirma) {
        params.push({ name: 'Firma', type: sql.NVarChar, value: usuario.Firma });
    }


    await executeQuery(query, params);
    return usuario.Id;
};

Usuarios.update = async (usuario, result) => {
    return Usuarios.updateUsuario(usuario, true, false, result); // Permite actualizar la imagen
};

Usuarios.updatePeaje = async (usuario, result) => {
    return Usuarios.updateUsuario(usuario, true,false, result); // Permite actualizar la imagen
};

Usuarios.updateWitOutImages = async (usuario, result) => {
    return Usuarios.updateUsuario(usuario, false,false, result); // No actualiza la imagen
};


Usuarios.updateWithSignature = async (usuario, result) => {
    return Usuarios.updateUsuario(usuario, false, true, result); // No actualiza la imagen
};


Usuarios.updateWithSignatureAndImage = async (usuario, result) => {
    return Usuarios.updateUsuario(usuario, true, true, result); // No actualiza la imagen
};

// 🔹 Obtener todos los usuarios
Usuarios.getAll = async () => {
    const query = `
        SELECT 
            CAST(u.Id AS NVARCHAR) AS Id,
            u.Usuario,
            u.Nombre,
            u.Apellido,
            u.Telefono,
            u.Imagen,
            ro.IdRol AS IdRol,
            r.Nombre as NombreRol,
            pe.IdPeaje,
            p.Nombre as NombrePeaje
        FROM usuarios u
        INNER JOIN rolusuario ro ON ro.IdUsuario = u.Id
        INNER JOIN roles r ON ro.IdRol = r.Id
        INNER JOIN usuariopeaje pe ON pe.IdUsuario = u.Id
        INNER JOIN peaje p ON pe.IdPeaje = p.Id;
    `;

    try {
        return executeQuery(query);
    } catch (error) {
        console.error('❌ ERROR al obtener la usuarios:', error);
        throw error;
    }
    

};

Usuarios.findByRol = async (id_rol) => {
    const query = `
        SELECT 
            CAST(u.Id AS NVARCHAR) AS Id,
            u.Usuario,
            u.Nombre,
            u.Apellido,
            u.Telefono,
            u.Imagen,
            CAST(u.Grupo AS NVARCHAR) AS Grupo,
            CAST(ro.IdRol AS NVARCHAR) AS IdRol,
            r.Nombre as NombreRol,
            CAST(pe.IdPeaje AS NVARCHAR) AS IdPeaje,
            p.Nombre as NombrePeaje
        FROM usuarios u
        INNER JOIN rolusuario ro ON ro.IdUsuario = u.Id
        INNER JOIN roles r ON ro.IdRol = r.Id
        INNER JOIN usuariopeaje pe ON pe.IdUsuario = u.Id
        INNER JOIN peaje p ON pe.IdPeaje = p.Id
        WHERE r.Id = @IdRol AND u.Estado = 1
        ORDER BY u.Nombre;
    `;

    try {
        return executeQuery(query, [{ name: 'IdRol', type: sql.Int, value: id_rol }]);
    } catch (error) {
        console.error('❌ ERROR al obtener la usuarios:', error);
        throw error;
    }
    
};



Usuarios.findByGrupo = async (id_grupo, id_peaje) => {
   
        const query = `
            SELECT 
                CAST(u.Id AS NVARCHAR) AS Id,
                u.Usuario,
                u.Nombre,
                u.Apellido,
                u.Telefono,
                u.Imagen,
                CAST(u.Grupo AS NVARCHAR) AS Grupo,
                CAST(ro.IdRol AS NVARCHAR) AS IdRol,
                r.Nombre AS NombreRol,
                CAST(pe.IdPeaje AS NVARCHAR) AS IdPeaje,
                p.Nombre AS NombrePeaje
            FROM usuarios u
            INNER JOIN rolusuario ro ON ro.IdUsuario = u.Id 
            INNER JOIN roles r ON ro.IdRol = r.Id
            INNER JOIN usuariopeaje pe ON pe.IdUsuario = u.Id 
            INNER JOIN peaje p ON pe.IdPeaje = p.Id
            WHERE (r.Id = 3 OR r.Id = 4) AND u.Grupo = @Grupo AND p.Id = @IdPeaje AND u.Estado = 1;
        `;

        try {
            return executeQuery(query, [
                { name: 'Grupo', type: sql.Int, value: id_grupo },
                { name: 'IdPeaje', type: sql.Int, value: id_peaje }
                ]);
            } catch (error) {
            console.error('❌ ERROR al obtener la usuarios:', error);
            throw error;
        }
        

};

Usuarios.getGrupos = async () => {
    const query = `
        SELECT DISTINCT CAST(Grupo AS NVARCHAR) AS Grupo
        FROM usuarios
        WHERE Grupo IS NOT NULL;
    `;

    try {
        return executeQuery(query);
    } catch (error) {
        console.error('❌ ERROR al obtener la usuarios:', error);
        throw error;
    }
    
};


Usuarios.delete = async (id_usuario) => {
    const query = `
        UPDATE usuarios
        SET Estado = 0
        WHERE Id = @IdUsuario;
    `;


    try {
        return executeQuery(query, [
            { name: 'IdUsuario', type: sql.Int, value: id_usuario }
        ]);
    } catch (error) {
        console.error('❌ ERROR al obtener la usuarios:', error);
        throw error;
    }
    
};

module.exports=Usuarios;