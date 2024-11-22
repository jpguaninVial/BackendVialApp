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