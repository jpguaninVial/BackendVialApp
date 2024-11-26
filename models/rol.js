const db=require('../config/config');
const Rol={};

Rol.create=(id_usuario,id_rol,result) => {
    const sql=`
        INSERT INTO
            rolusuario(
                IdUsuario,
                IdRol,
                FechaAsignacion
            )
        VALUES(?, ?, ?)
    `;
    db.query(
        sql,
        [
            id_usuario,
            id_rol, 
            new Date()
        ], 
        (err,res) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Id del nuevo rolusuario: ',res.insertId);
                result(null,res.insertId);
            }
        }
    )
}

Rol.update=(id_usuario,id_rol,result) => {
    const sql=`
       UPDATE
        rolusuario
    SET
        IdRol =?,
        FechaAsignacion=?

    WHERE
        IdUsuario = ?
    `;
    db.query(
        sql,
        [
            id_rol, 
            new Date(),
            id_usuario
        ], 
        (err,res) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Id del nuevo rolusuario: ',res.insertId);
                result(null,res.insertId);
            }
        }
    )
}


Rol.getAll = (result) => {
    const sql = `
        SELECT CONVERT(Id,char) AS Id, Nombre, ruta
        FROM roles
    `;

    db.query(sql, (err, res) => {
        if (err) {
            console.log('ERROR: ', err);
            result(err, null);
        } else {
            console.log('Roles obtenidos: ', res);
            result(null, res);
        }
    });
}

module.exports=Rol;