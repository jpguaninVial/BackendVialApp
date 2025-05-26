const { config } = require('dotenv');
config();
const user = process.env.USER;
const password=process.env.PASSWORD;
const server=process.env.SERVIDOR_DB;
const database=process.env.DB;
const instanceName= process.env.INSTANCE;


const sql = require('mssql');

const config2 = {
  user: user, 
  password: password, 
  server: server,
  database: database, 
  options: {
    encrypt: false, // Deshabilitar cifrado (si no es Azure)
    trustServerCertificate: true, // Ignorar errores de certificado (útil en entornos de desarrollo)
    instanceName: instanceName, // Nombre de la instancia
  },
  pool: {
    max: 13, // Aumentar si es necesario
    min: 2,
    idleTimeoutMillis: 30000
    }
};


let poolPromise = null;

async function connectDB() {
    if (!poolPromise) {
        poolPromise = sql.connect(config2)
            .then(pool => {
                console.log('✅ Conectado a SQL Server');
                return pool;
            })
            .catch(err => {
                console.error('❌ Error al conectar a SQL Server:', err);
                poolPromise = null;
                throw err;
            });
    }
    return poolPromise;
}

// Exportar la función de conexión
module.exports = { connectDB };