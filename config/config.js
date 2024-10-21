const mysql=require('mysql');

const db=mysql.createConnection({

    host: 'localhost',
    user: 'root',
    password: '123456789',
    database: 'asistencia_vial_db'

});

db.connect(function(err){

    if(err) throw err;
    console.log('DATABASE CONECTED');

});

module.exports=db;