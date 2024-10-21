const db=require('../config/config');

const Usuarios={};

Usuarios.create=(usuarios,result) =>{

    const sql=`
        INSERT INTO
            Usuarios(
                Usuario,
                Nombre,
                Apellido,
                Contraseña,
                imagen,
                IdRol,
                Fecha_Creacion,
                Fecha_Actualizado

            )
        VALUES(?, ?, ?, ?, ?, ?, ?, ?)
    `;

}