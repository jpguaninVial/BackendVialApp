const express = require('express');
const app= express();
const http=require('http');
const server=http.createServer(app);
const logger = require('morgan');
const cors=require('cors');
const passport=require('passport');
const multer = require('multer');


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

const port=process.env.PORT || 3000;    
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



server.listen(3000,'192.168.80.25' || 'localhost',function(){

    console.log('Servidor de asistencia vial ', port,' Iniciada... ');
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