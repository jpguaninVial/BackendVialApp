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

module.exports=Rol;