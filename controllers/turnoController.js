const { get } = require('http');
const Turno = require('../models/turno');

module.exports = {

    async asignar(req, res) {
        try {
            const id_cajero = req.body.IdCajero; // Obtener ID del cajero desde el request
            const turno = req.body;
            const ahora = new Date();
            const hora = ahora.getHours();
    
            // 🕒 Determinar el turno según la hora actual
            if (hora >= 7 && hora < 15) {
                turno.Turno = 2; // Turno 2
            } else if (hora >= 15 && hora < 23) {
                turno.Turno = 3; // Turno 3
            } else {
                turno.Turno = 1; // Turno 1
            }

            console.log('Hora asignacion: ',hora)
            // 🔍 Verificar si el cajero ya tiene un turno asignado
            const existingTurno = await Turno.findTurnoById(id_cajero);
            if (existingTurno && existingTurno.length > 0) {  
                return res.status(400).json({
                    success: false,
                    message: 'El cajero ya tiene un turno asignado',
                });
            }
    
            // ✅ Si no existe, asignar el turno
            const newTurno = await Turno.create(turno);
    
            return res.status(201).json({
                success: true,
                message: 'El turno se asignó correctamente',
                turno: newTurno,
            });
    
        } catch (error) {
            console.error("❌ Error en asignar:", error);
            return res.status(500).json({
                success: false,
                message: 'Error al asignar el turno',
                error: error.message,
            });
        }
    },



    async delete (req, res) {

        try {
          const id_cajero=req.body.IdCajero;

          const turno = await  Turno.delete(id_cajero);
  
          return res.status(200).json(turno);
  
      } catch (error) {
          console.error("❌ ERROR en Turno.deletes:", error);
          return res.status(500).json({
              success: false,
              message: 'Error interno del servidor al obtener turnos.',
              error: error.message
          });
      }
        
    },

    async enviarTurno (req, res) {

        try {
          const id_cajero=req.body.IdCajero;

          const turno = await  Turno.enviarATurno(id_cajero);
  
          return res.status(200).json(turno);
  
      } catch (error) {
          console.error("❌ ERROR en Turno.deletes:", error);
          return res.status(500).json({
              success: false,
              message: 'Error interno del servidor al obtener turnos.',
              error: error.message
          });
      }
        
    },

    async enviarBoveda (req, res) {

        try {
          const id_cajero=req.body.IdCajero;
          const id_turno=req.body.IdTurno;

          const turno = await  Turno.enviarABoveda(id_cajero,id_turno);
  
          return res.status(200).json(turno);
  
      } catch (error) {
          console.error("❌ ERROR en Turno.deletes:", error);
          return res.status(500).json({
              success: false,
              message: 'Error interno del servidor al obtener turnos.',
              error: error.message
          });
      }
        
    },

    async createBatch(req, res) {
      try {
          const turnos = req.body; // Recibir array de turnos desde el request
  
          if (!Array.isArray(turnos) || turnos.length === 0) {
              return res.status(400).json({
                  success: false,
                  message: 'Se esperaba un array de turnos',
              });
          }
  
          // 🕒 Asignar el turno adecuado según la hora actual
          const ahora = new Date();
          const hora = ahora.getHours();
          

                // Verificar si algún cajero ya tiene un turno asignado
        for (const turno of turnos) {
            
            // 🔍 Verificar si el cajero ya tiene un turno asignado
            const existingTurno = await Turno.findTurnoById(turno.IdCajero);
            
            if (existingTurno && existingTurno.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'El cajero ya tiene un turno asignado',
            });
            }
            
            // Asignar el turno adecuado según la hora actual
            if (hora >= 7 && hora < 15) {
            turno.Turno = 2; // Turno 2: 7:00 AM - 3:00 PM
            } else if (hora >= 15 && hora < 23) {
            turno.Turno = 3; // Turno 3: 3:00 PM - 11:00 PM
            } else {
            turno.Turno = 1; // Turno 1: 11:00 PM - 7:00 AM
            }
        }
  


          // 🔹 Insertar los turnos en lote en la base de datos
          const insertedTurnos = await Turno.bulkCreate(turnos);
  
          return res.status(201).json({
              success: true,
              message: 'Los turnos se crearon correctamente',
              data: insertedTurnos,
          });
  
      } catch (error) {
          console.error("❌ Error en createBatch:", error);
          return res.status(500).json({
              success: false,
              message: 'Error al crear los turnos',
              error: error.message,
          });
      }
  },
  
    async getAll(req,res){

        try{
            
            const id_turno=req.body.IdTurno;
            const turno = await Turno.getAll(id_turno);
            return res.status(200).json(turno);

        } catch (error) {
            console.error("❌ ERROR en getAllUsuarios:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al obtener usuarios.',
                error: error.message
            });
        }

    },
    
    async updateVia (req, res) {

   
      try {

        const via=req.body.Via;
        const id_turnocajero=req.body.IdTurno;

        const turno = await  Turno.updateVia(id_turnocajero,via);
        
        return res.status(200).json(turno);

    } catch (error) {
        console.error("❌ ERROR en Turno.deletes:", error);
        return res.status(500).json({
            success: false,
            message: 'Error interno del servidor al obtener turnos.',
            error: error.message
        });
    }
      
  },

 async updateEstado (req, res) {

    try {

      const id_turnocajero=req.body.IdTurno;

      const turno = await  Turno.updateEstado(id_turnocajero);

     

      return res.status(200).json(turno);

  } catch (error) {
      console.error("❌ ERROR en Turno.deletes:", error);
      return res.status(500).json({
          success: false,
          message: 'Error interno del servidor al obtener turnos.',
          error: error.message
      });
  }

},
}
