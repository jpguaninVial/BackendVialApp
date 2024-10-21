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

    db.query(
        sql,
        [
            usuarios.Usuarios,
            usuarios.Nombre,
            usuarios.Apellido,
            usuarios.Contraseña,
            usuario.Imagen,
            1,
            new Date(),
            new Date()
        ], 
        (err,res) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Id del nuevo usuario: ',res.insertarId);
                result(null,res.insertarId);
            }
        }
    )

}

module.exports=Usuarios;