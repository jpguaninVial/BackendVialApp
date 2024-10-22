const db=require('../config/config');
const bcrypt=require('bcryptjs');

const Usuarios={};

Usuarios.findById = (id, result) => {

    const sql=`
    
        SELECT
            id,
            Usuario,
            Nombre,
            Apellido,
            Password,
            imagen,
        FORM
            usuarios
        WHERE
            id=?
    
    `;
    db.query(
        sql,
        [
            id
        ], 
        (err,usuario) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Usuario obtenido: ',usuario);
                result(null,usuario); 
            }
        }
    )

}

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

Usuarios.findByUsuario = (usuarios, result) => {

    const sql=`
    
        SELECT
            Id,
            Usuario,
            Nombre,
            Apellido,
            Password,
            Imagen
        FROM
            usuarios
        WHERE
            Usuario=?
    `;
    db.query(
        sql,
        [
            usuarios
        ], 
        (err,myUser) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Usuario obtenido: ',myUser[0]);
                result(null,myUser[0]); 
            }
        }
    )

}

module.exports=Usuarios;