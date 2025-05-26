const express = require('express');
const app= express();
const http=require('http');
const server=http.createServer(app);
const logger = require('morgan');
const cors=require('cors');
const passport=require('passport');
const multer = require('multer');
const { config } = require('dotenv');
config();
const IP_NODEJS = process.env.SERVIDOR_NODEJS;


/*
RUTAS IMPORTANTES
*/

const usuarioRoutes = require('./routes/usuarioRoutes')
const rolesRoutes = require('./routes/rolesRoutes');
const peajeRoutes = require('./routes/peajeRoutes');
const estadoRoutes = require('./routes/estadoRoutes');
const turnoRoutes = require('./routes/turnoRoutes');
const movimientoRoutes = require('./routes/movimientoRoutes');
const bovedaRoutes = require('./routes/bovedaRoutes');
const archivosRoutes = require('./routes/archivosRoutes');







app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

app.use(cors());
app.use(passport.initialize());
app.use(passport.session());

require('./config/passport')(passport);

app.disable('x-powered-by');

const port=process.env.PORT || 5000;  

app.set('port',port);

const upload = multer({
    storage: multer.memoryStorage() 
    
});

/* 
LLamadas de RUTAS
*/

usuarioRoutes(app,upload);
rolesRoutes(app);
peajeRoutes(app);
estadoRoutes(app);
turnoRoutes(app);
movimientoRoutes(app);
bovedaRoutes(app);
archivosRoutes(app);




server.listen(port,IP_NODEJS|| 'localhost',function(){

    console.log('Servidor de asistencia vial','Iniciada... ',);
}); 

app.get('/',(req,res)=>{
    res.send('Ruta raiz');
});


app.get('/test',(req,res)=>{
    res.send('Ruta raiz test');
});


app.use((err,req,res,next)=>{
    console.log(err);
    res.status(err.status||500).send(err.stack);
});


//202 RESPUESTA EXISTOSAAAA
//404 LA URL NO EXISTE
//500 ERROR INTERNO DEL SERVIDOR