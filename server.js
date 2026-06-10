const express = require('express');
const app= express();
const http=require('http');
const socketio = require('socket.io');

const server=http.createServer(app);
const io = require('socket.io')(server);

const logger = require('morgan');
const cors=require('cors');
const passport=require('passport');
const multer = require('multer');
const { config } = require('dotenv');

config();
const { connectDB } = require('./config/config');
var now = new Date();
const IP_NODEJS = process.env.SERVIDOR_NODEJS;

// Inicializamos los sockets
const turnoSocket=require('./sockets/estodoCajeroSocket.js');

/*
RUTAS IMPORTANTES
*/

const usuarioRoutes = require('./routes/usuarioRoutes')
const rolesRoutes = require('./routes/rolesRoutes');
const peajeRoutes = require('./routes/peajeRoutes');
const estadoRoutes = require('./routes/estadoRoutes');
const turnoRoutes = require('./routes/turnoRoutes');
const movimientoRoutes = require('./routes/movimientoRoutes.js');
const bovedaRoutes = require('./routes/bovedaRoutes');
const archivosRoutes = require('./routes/archivosRoutes');


turnoSocket(io);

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

/*
LLAMANDO A LOS SOCKETS
*/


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




// Haz esto disponible para emitir eventos desde otros archivos
async function startServer() {
    try {
        console.log('🔌 Conectando a la base de datos...');
        await connectDB();
        
        server.listen(port, IP_NODEJS || 'localhost', () => {
            console.log('🚀 Servidor de asistencia vial INICIADO CORRECTAMENTE.');
            console.log(`📡 Escuchando en: http://${IP_NODEJS || 'localhost'}:${port}`);
            console.log(`📅 Hora de inicio: ${new Date().toLocaleString()}`);
            console.log(`📂 Environment: ${process.env.NODE_ENV || 'development'}`);
        });
    } catch (error) {
        console.error('❌ ERROR CRÍTICO AL INICIAR EL SERVIDOR:', error);
        process.exit(1);
    }
}

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ ERROR: El puerto ${port} ya está siendo utilizado por otro proceso.`);
    } else {
        console.error('❌ ERROR en el servidor:', err);
    }
    process.exit(1);
});

startServer();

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