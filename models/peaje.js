const db=require('../config/config');
const Peaje={};

Peaje.create=(id_usuario,id_peaje,result) => {
    const sql=`
        INSERT INTO
            usuariopeaje(
                IdUsuario,
                IdPeaje,
                FechaAsignacion
            )
        VALUES(?, ?, ?)
    `;
    db.query(
        sql,
        [
            id_usuario,
            id_peaje, 
            new Date()
        ], 
        (err,res) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Id del nuevo peaje-usuario: ',res.insertId);
                result(null,res.insertId);
            }
        }
    )
}

Peaje.update=(id_usuario,id_peaje,result) => {
    const sql=`
       UPDATE
        usuariopeaje
    SET
        IdPeaje =?,
        FechaAsignacion=?

    WHERE
        IdUsuario = ?
    `;
    db.query(
        sql,
        [
            id_peaje, 
            new Date(),
            id_usuario
        ], 
        (err,res) => {
            if(err){
                console.log('ERROR: ',err);
                result(err,null);
            }
            else{
                console.log('Id del nuevo usuario peaje: ',res.insertId);
                result(null,res.insertId);
            }
        }
    )
}


Peaje.getAll = (result) => {
    const sql = `
        SELECT CONVERT(Id,char) AS Id, Nombre
        FROM peaje
    `;

    db.query(sql, (err, res) => {
        if (err) {
            console.log('ERROR: ', err);
            result(err, null);
        } else {
            console.log('Peajes obtenidos: ', res);
            result(null, res);
        }
    });
}

module.exports=Peaje;