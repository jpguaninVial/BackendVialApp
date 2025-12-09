const Boveda = require("../models/boveda");


module.exports = (io) => {

  io.on('connection', (socket) => {
    console.log('Cliente conectado al socket de estado-cajero');

    socket.on('actualizar_turno', (data) => {
      console.log('Turno recibido para actualizar:', data);
      io.emit('actualizar_turno', data); // Emitimos a todos
    });

   
    socket.on('disconnect', (data) => {
      console.log('Cliente desconectado del socket de turno');
    });

  });

   
};
