const db=require('../config/config');
const bcrypt=require('bcryptjs');

const Usuarios={};

Usuarios.findById = (id, result) => {

    const sql=`
    
        SELECT
			CONVERT(u.Id,char) AS Id,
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
            u.Id=?
		group by
			u.Id
    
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
                console.log('Usuario obtenido: ',usuario[0]);
                result(null,usuario[0]); 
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
        Grupo=?,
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
            usuario.Grupo,
            usuario.Imagen,
            new Date(),
            usuario.Id
        ], 
        (err,usuario) => {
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

Usuarios.updateWitOutImages = (usuario,result)=> {

    const sql=`
    
    UPDATE
        usuarios
    SET
        Nombre =?,
        Apellido= ?,
        Telefono=?,
        Grupo=?,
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
            usuario.Grupo,
            new Date(),
            usuario.Id
        ], 
        (err,usuario) => {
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

Usuarios.getAll = (result) => {

    const sql=`
    
        SELECT
			CONVERT(u.Id,char) AS Id,
            u.Usuario,
            u.Nombre,
            u.Apellido,
            u.Telefono,
            u.Imagen,
            ro.IdRol AS IdRol,
            r.Nombre as NombreRol,
			pe.IdPeaje,
            p.Nombre as NombrePaeje
	            
        FROM
            usuarios as u
		INNER JOIN
			rolusuario as ro ON ro.IdUsuario = u.Id 
        INNER JOIN
			roles as r ON ro.IdRol = r.Id
		INNER JOIN
			usuariopeaje as pe ON pe.IdUsuario = u.Id 
        INNER JOIN
			peaje as p ON pe.IdPeaje = p.Id;
    
    `;
    db.query(sql,(err,usuarios) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Usuarios obtenidos: ',usuarios);
                result(null,usuarios); 
            }
        }
    )

}

Usuarios.findByRol = (id_rol, result) => {

    const sql=`
    
    SELECT
			CONVERT(u.Id,char) AS Id,
            u.Usuario,
            u.Nombre,
            u.Apellido,
            u.Telefono,
            u.Imagen,
            CONVERT(u.Grupo,char) AS Grupo,
            CONVERT(ro.IdRol,char) AS IdRol,
            r.Nombre as NombreRol,
			CONVERT(pe.IdPeaje,char)AS IdPeaje,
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
		where 
			r.Id =?    
      
    `;
    db.query(
        sql,
        [
            id_rol
        ], 
        (err,myUser) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Usuario obtenido: ',myUser);
                result(null,myUser); 
            }
        }
    )

}

Usuarios.findByGrupo = (id_grupo, result) => {

    const sql=`
    
     SELECT
			CONVERT(u.Id,char) AS Id,
            u.Usuario,
            u.Nombre,
            u.Apellido,
            u.Telefono,
            u.Imagen,
             CONVERT(u.Grupo,char) AS Grupo,
            CONVERT(ro.IdRol,char) AS IdRol,
            r.Nombre as NombreRol,
			CONVERT(pe.IdPeaje,char)AS IdPeaje,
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
		where 
			r.Id =3 && u.Grupo=?     
      
    `;
    db.query(
        sql,
        [
            id_grupo
        ], 
        (err,myUser) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Usuario obtenido: ',myUser);
                result(null,myUser); 
            }
        }
    )

}

Usuarios.getGrupos = (result) => {

    const sql=`
    
        SELECT DISTINCT CONVERT(grupo,char) AS Grupo
			FROM usuarios where Grupo Is not null; 
          
    
    `;
    db.query(sql,(err,grupos) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Grupos obtenidos: ',grupos);
                result(null,grupos); 
            }
        }
    )

}

module.exports=Usuarios;