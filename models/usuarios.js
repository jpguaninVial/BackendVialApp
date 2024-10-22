const db=require('../config/config');
const bcrypt=require('bcryptjs');

const Usuarios={};

Usuarios.create= async (usuarios,result) =>{

    const hash = await bcrypt.hash(usuarios.Password, 10);

    const sql=`
        INSERT INTO
            usuarios(
                Usuario,
                Nombre,
                Apellido,
                telefono,
                Password,
                imagen,
                IdRol,
                Fecha_Creacion,
                Fecha_Actualizado

            )
        VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            usuarios.Usuario,
            usuarios.Nombre,
            usuarios.Apellido,
            usuarios.Telefono,
            hash,
            usuarios.Imagen,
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