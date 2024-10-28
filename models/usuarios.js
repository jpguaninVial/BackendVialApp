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
                Fecha_Creacion,
                Fecha_Actualizado

            )
        VALUES(?, ?, ?, ?, ?, ?, ?, ?)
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
            new Date(),
            new Date()
        ], 
        (err,res) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Id del nuevo usuario: ',res.insertId);
                result(null,res.insertId);
            }
        }
    )

}

Usuarios.findByUsuario = (usuarios, result) => {

    const sql=`
    
        SELECT
			u.Id,
            u.Usuario,
            u.Nombre,
            u.Apellido,
            u.Password,
            u.Telefono,
            u.Imagen,
            JSON_ARRAYAGG(
				json_object(
					'Id', CONVERT(r.Id,char),
                    'Nombre', r.Nombre,
                    'Ruta', r.Ruta
                )
            ) as Roles
        FROM
            usuarios as u
		INNER JOIN
			rolusuario as ro ON ro.IdUsuario = u.Id 
        INNER JOIN
			roles as r ON ro.IdRol = r.Id
        WHERE
            Usuario=?
		group by
			u.Id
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

Usuarios.update = (usuario,result)=> {

    const sql=`
    
    UPDATE
        usuarios
    SET
        Nombre =?,
        Apellido= ?,
        Telefono=?,
        Imagen=?,
        Fecha_Actualizado=?

    WHERE
        Id = ?

    `;
    db.query(
        sql,
        [
            usuario.Nombre,
            usuario.Apellido,
            usuario.Telefono,
            usuario.Imagen,
            new Date(),
            usuario.Id
        ], 
        (err,res) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Id del usuario actualizado: ',usuario.Id);
                result(null,usuario.Id);
            }
        }
    )
}

Usuarios.updateWitOutImage = (usuario,result)=> {

    const sql=`
    
    UPDATE
        usuarios
    SET
        Nombre =?,
        Apellido= ?,
        Telefono=?,
        Fecha_Actualizado=?

    WHERE
        Id = ?

    `;
    db.query(
        sql,
        [
            usuario.Nombre,
            usuario.Apellido,
            usuario.Telefono,
            new Date(),
            usuario.Id
        ], 
        (err,res) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Id del usuario actualizado: ',usuario.Id);
                result(null,usuario.Id);
            }
        }
    )
}

module.exports=Usuarios;