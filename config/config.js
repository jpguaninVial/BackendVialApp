const sql = require('mssql');

const config = {
  user: '', 
  password: '', 
  server: '',
  database: '', 
  options: {
    encrypt: false, // Deshabilitar cifrado (si no es Azure)
    trustServerCertificate: true, // Ignorar errores de certificado (útil en entornos de desarrollo)
    instanceName: '' // Nombre de la instancia
  },
  pool: {
    max: 13, // 🔥 Aumentar si es necesario
    min: 2,
    idleTimeoutMillis: 30000
}
};
// 🔥 Crear una única conexión global
let poolPromise = null;

async function connectDB() {
    if (!poolPromise) {
        poolPromise = sql.connect(config)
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