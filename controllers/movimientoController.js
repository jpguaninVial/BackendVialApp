const Movimientos = require('../models/movimientos');



module.exports = {

    async create (req,res){
        try {
            const movimiento = req.body;

            const movimientos = await Movimientos.create(movimiento);
    
    
            return res.status(201).json({
                success: true,
                message: 'El movimiento se registro correctamente',
                movimiento: movimientos,
            });

    
        } catch (error) {
            console.error("❌ ERROR en create movimientos:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }
       
    },

    async getApertura (req, res) {
        try {
            const id_turno=req.body.IdTurno;

            const movimientos = await Movimientos.getApertura(id_turno);
    
           
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en getApertura:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }     
    },

    async getFaltante (req, res) {
    
        try {
            const id_turno=req.body.IdTurno;

            const movimientos = await Movimientos.getFaltante(id_turno);
    
            
    
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en getFaltante:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }
         
    },

    async updateApertura(req,res) {
        try {
            const movimiento = req.body; //capturo los datos del cliente

            const movimientos = await Movimientos.updateApertura(movimiento);
    
          
    
            return res.status(201).json({
                success: true,
                message: 'La apertura se actualizo correctamente',
                data: movimientos
            });

    
        } catch (error) {
            console.error("❌ ERROR en updateApertura:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }     
    
    },

    async updateLiquidacion(req,res) {
    
        try {
            const movimiento = req.body; //capturo los datos del cliente

            const movimientos = await Movimientos.updateLiquidacion(movimiento);
    
    
            return res.status(201).json({
                success: true,
                message: 'La liquidacion se actualizo correctamente',
                data: movimientos
            });

    
        } catch (error) {
            console.error("❌ ERROR en updateLiquidacion:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }     
},

    async updateLiquidacionCompleta(req,res) {
        
        try {
            const movimiento = req.body; //capturo los datos del cliente

            const movimientos = await Movimientos.updateLiquidacionTurno(movimiento);


            return res.status(201).json({
                success: true,
                message: 'La liquidacion completa se actualizo correctamente',
                data: movimientos
            });


        } catch (error) {
            console.error("❌ ERROR en updateLiquidacion:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }     
    },

    async getTipoMovimiento (req, res) {

        try {
            const movimientos = await Movimientos.getTipoMovimiento();
    
            
    
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en getTipoMovimiento:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }    
        
        
    },

    async findByTipoMovimiento (req, res) {

        try {
            const id_tipomovimiento = req.body.id_tipomovimiento;
            const id_peaje = req.body.id_peaje;
    
            // Validar que los parámetros estén presentes
            if (!id_tipomovimiento || !id_peaje) {
                return res.status(400).json({
                    success: false,
                    message: 'Los parámetros id_tipomovimiento e id_peaje son requeridos.'
                });
            }

            // Obtener la fecha y hora actual en la zona horaria local
            const now = new Date();
            const offset = now.getTimezoneOffset() * 60000; // Convertir el offset a milisegundos
            const localTime = new Date(now.getTime() - offset);

            // Establecer fecha_inicio según la hora actual
            const currentHour = localTime.getUTCHours();
            let fecha_inicio = new Date(localTime);

            if (currentHour >= 2 && currentHour < 9) {
                const yesterday = new Date(now);
                yesterday.setDate(yesterday.getDate() - 1); // Ir al día anterior
                yesterday.setUTCHours(23, 0, 0, 0); // Establecer hora a 00:00:00
                fecha_inicio = yesterday;
            } else if (currentHour >= 9 && currentHour < 17) {
                fecha_inicio.setUTCHours(7, 0, 0, 0); // 08:00 local
            } else if (currentHour >= 17) {
                fecha_inicio.setUTCHours(15, 0, 0, 0); // 16:00 local
            }else{
                const yesterday = new Date(now);
                yesterday.setDate(yesterday.getDate() - 1); // Ir al día anterior
                yesterday.setUTCHours(15, 0, 0, 0); // Establecer hora a 00:00:00
                fecha_inicio = yesterday;
            }

            // Fecha fin es la hora actual en la zona horaria local
            const fecha_fin = localTime;
            
            console.log("Fecha inicio:",fecha_inicio,"Fecha fin",fecha_fin);
            // Llamar a la función que realiza la consulta SQL
            const movimientos = await Movimientos.findByDateTipoMovimiento(
                fecha_inicio,
                fecha_fin,
                id_tipomovimiento,
                id_peaje
            );
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en findByTipoMovimiento:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }    
        
    },

    async findByDateTipoMovimiento (req, res) {
    
        try {

            const fecha_inicio= new Date(req.body.fecha_inicio);
            const fecha_fin=new Date (req.body.fecha_fin);
            const id_tipomovimiento=req.body.id_tipomovimiento;
            const id_peaje=req.body.id_peaje;

            
          

    
            const movimientos = await  Movimientos.findByDateTipoMovimiento(fecha_inicio,fecha_fin,id_tipomovimiento,id_peaje);
    
            
    
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en findByDateTipoMovimiento:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }  
      

   
    },

    async findByTurno (req, res) {

        try {

            const id_turno=req.body.IdTurno;
            const movimientos = await  Movimientos.findByTurno(id_turno);
    
          
    
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en findByTurno:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }  
            
    },

    async updateApertura(req,res) {
    
        try {

            const movimiento = req.body; //capturo los datos del cliente
            const movimientos = await  Movimientos.updateApertura(movimiento);
    
        
            return res.status(201).json({
                success: true,
                message: 'La apertura se actualizo correctamente',
                data: movimientos
            });

    
        } catch (error) {
            console.error("❌ ERROR en updateApertura:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }  
    },

    async updateEstadoMovimiento(req,res) {
    
        try {

            const movimiento = req.body; //capturo los datos del cliente
            const movimientos = await  Movimientos.updateEstadoMovimiento(movimiento);
    
        
            return res.status(201).json({
                success: true,
                message: 'La apertura se actualizo correctamente',
                data: movimientos
            });

    
        } catch (error) {
            console.error("❌ ERROR en updateApertura:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }  
    },

    async getRetirosParciales (req, res) {

        try {

            const id_turno=req.body.IdTurno;
            const movimientos = await  Movimientos.getRetirosParciales(id_turno);
    
    
    
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en getRetirosParciales:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }  
    },
    
    async getRetirosParcialesByDate (req, res) {
    
        try {

            const id_peaje = req.body.id_peaje;

        const now = new Date();

        // 🕒 Ajustar la fecha a la zona horaria local (-5 horas para UTC-5, por ejemplo)
        const offset = now.getTimezoneOffset() / 60; // Diferencia con UTC en horas
        const localNow = new Date(now.getTime() - offset * 60 * 60 * 1000);

        // Establecer fecha_inicio según la hora actual
        const currentHour = localTime.getUTCHours();
        let fecha_inicio = new Date(localTime);

        
        if (currentHour >= 0 && currentHour < 8) {
            fecha_inicio.setUTCHours(0, 0, 0, 0); // 00:00 local
        } else if (currentHour >= 8 && currentHour < 16) {
            fecha_inicio.setUTCHours(8, 0, 0, 0); // 08:00 local
        } else {
            fecha_inicio.setUTCHours(16, 0, 0, 0); // 16:00 local
        }
    
        const fecha_fin = localNow; // Fecha fin es la hora actual en local

            
            const movimientos = await  Movimientos.getRetirosParcialesByDate(id_peaje,fecha_inicio,fecha_fin);
    
          
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en getRetirosParcialesByDate:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }  
       
        
        
    },

    async getRetirosParcialesByDateActual (req, res) {

        try {

            const id_peaje = req.body.id_peaje;
            const now = new Date();
            const offset = now.getTimezoneOffset() * 60000; // Convertir el offset a milisegundos
            const localTime = new Date(now.getTime() - offset);

            // Establecer fecha_inicio según la hora actual
            const currentHour = localTime.getUTCHours();
            let fecha_inicio = new Date(localTime);

            if (currentHour >= 1 && currentHour < 9) {
                fecha_inicio.setUTCHours(1, 0, 0, 0); // 00:00 local
            } else if (currentHour >= 9 && currentHour < 17) {
                fecha_inicio.setUTCHours(9, 0, 0, 0); // 08:00 local
            } else {
                fecha_inicio.setUTCHours(17, 0, 0, 0); // 16:00 local
            }

            // Fecha fin es la hora actual en la zona horaria local
            const fecha_fin = localTime;
            

            console.log('Fecha inicio: ',fecha_inicio,'Fecha fin: ',fecha_fin);

            const movimientos = await   Movimientos.getRetirosParcialesByDate(id_peaje,fecha_inicio,fecha_fin);
    

            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en getRetirosParcialesByDateActual:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }  
    
       
    },

    async getAperturasByDate (req, res) {

        try {
            const id_peaje = req.body.id_peaje;

        // Obtener la fecha y hora actual en la zona horaria local
        const now = new Date();

        // Ajustar la fecha a la zona horaria local
        const offset = now.getTimezoneOffset() * 60000; // Convertir el offset a milisegundos
        const localTime = new Date(now.getTime() - offset);

        // Formatear la fecha en YYYY-MM-DDTHH:mm:ss
     

        const fecha_fin = localTime; // Fecha fin es la hora actual local

        // Restar 8 horas a la hora actual local para obtener fecha_inicio
        const eightHoursAgo = new Date(localTime.getTime() - 9 * 60 * 60 * 1000);
        const fecha_inicio = eightHoursAgo;


        console.log("Fecha Inicio: ",fecha_inicio);

            const movimientos = await Movimientos.getAperturasByDate(id_peaje,fecha_inicio,fecha_fin);
  
    
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en getAperturasByDate:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }         
        
    },

    async getLiquidacionesByDate (req, res) {
    
        try {

            const id_peaje = req.body.id_peaje;

            const now = new Date();
            const offset = now.getTimezoneOffset() * 60000; // Convertir el offset a milisegundos
            const localTime = new Date(now.getTime() - offset);
            const fecha_fin = localTime;

            // Establecer fecha_inicio según la hora actual
            const currentHour = localTime.getUTCHours();
            let fecha_inicio = new Date(localTime);

            if (currentHour >= 1 && currentHour < 9) {
                fecha_inicio.setUTCHours(1, 0, 0, 0); // 00:00 local
            } else if (currentHour >= 9 && currentHour < 17) {
                fecha_inicio.setUTCHours(9, 0, 0, 0); // 08:00 local
            } else {
                fecha_inicio.setUTCHours(18, 0, 0, 0); // 16:00 local
            }

            // Fecha fin es la hora actual en la zona horaria local


            const movimientos = await Movimientos.getLiquidacionesByDate(id_peaje,fecha_inicio,fecha_fin);
    
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en getLiquidacionesByDate:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }    
            
    },

    async getFortiusByDate (req, res) {
     
        try {

            const id_peaje=req.body.id_peaje;

            const now = new Date();
            const offset = now.getTimezoneOffset() * 60000; // Convertir el offset a milisegundos
            const localTime = new Date(now.getTime() - offset);

            // Establecer fecha_inicio según la hora actual
            const currentHour = localTime.getUTCHours();
            let fecha_inicio = new Date(localTime);
              
                if (currentHour >= 8 && currentHour < 19) {
                    // Si está entre las 8am y 7pm, fecha de inicio es el día anterior desde las 00:00
                    const yesterday = new Date(now);
                    yesterday.setDate(yesterday.getDate() - 1); // Ir al día anterior
                    yesterday.setUTCHours(0, 0, 0, 0); // Establecer hora a 00:00:00
                    fecha_inicio = yesterday;
                } else {
                    // Si está entre las 8pm y 8am, fecha de inicio es hace 16 horas desde ahora
                    const sixteenHoursAgo = new Date(now.getTime() - 16 * 60 * 60 * 1000); // Restar 16 horas
                    fecha_inicio = sixteenHoursAgo;
                }
                
    
                  
            const movimientos = await Movimientos.getFortiusByDate(id_peaje,fecha_inicio,fecha_fin);
    
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en getFortiusByDate:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }    
       
    },

    async getFortiusByDateActual (req, res) {
    
        try {

            const id_peaje = req.body.id_peaje;

            // Obtener la fecha y hora actual en la zona horaria local
            const now = new Date();
            const offset = now.getTimezoneOffset() * 60000; // Convertir el offset a milisegundos
            const localTime = new Date(now.getTime() - offset);

            // Establecer fecha_inicio según la hora actual
            let currentHour = localTime.getUTCHours();
            let fecha_inicio = new Date(localTime);

        // Validar si la hora actual es menor a las 08:40
        if (currentHour < 9) {

            const yesterday = new Date(now);
            yesterday.setDate(yesterday.getDate() - 1); 
            yesterday.setUTCHours(8, 0, 0, 0);
            fecha_inicio = yesterday;
        } else {
            // Si es después de las 08:40, fecha_inicio es el mismo día a las 08:00
            const todayAt8AM = new Date(now);
            todayAt8AM.setHours(3, 0, 0, 0);
            fecha_inicio = todayAt8AM;
        }

        const fecha_fin = localTime; // Fecha fin es la hora actual en local

       
        console.log("Fecha inicio FORTIUS:",fecha_inicio,"Fecha fin: ",fecha_fin);

            const movimientos = await  Movimientos.getFortiusByDate(id_peaje,fecha_inicio,fecha_fin);
    
            return res.status(200).json(movimientos);

    
        } catch (error) {
            console.error("❌ ERROR en getFortiusByDateActual:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al registrar movimientos.',
                error: error.message
            });
        }  

    },







    async getMovimientosReporteRetiros(req, res) {
        try {
            const id_peaje = req.body.id_peaje;
            const now = new Date();
            const offset = now.getTimezoneOffset() * 60000; // Convertir el offset a milisegundos
            const localTime = new Date(now.getTime() - offset);

            // Establecer fecha_inicio según la hora actual
            const currentHour = localTime.getUTCHours();
            let fecha_inicio = new Date(localTime);
            const fecha_fin = localTime;

    
            // 🕒 Si la hora actual es menor que 08:00 currentHour >= 8 && currentHour < 19
            if (currentHour < 2) {
                fecha_inicio.setDate(fecha_inicio.getDate() - 1); // Día anterior
                fecha_inicio.setUTCHours(1, 30, 0, 0); // 00:30 AM
                fecha_fin.setUTCHours(1, 30, 0, 0); // Día actual hasta 00:30 AM
            } else {
                // 🕒 Si la hora actual es mayor o igual a 08:00
                fecha_inicio.setUTCHours(1, 30, 0, 0); // Mismo día a las 00:30 AM
                // fecha_fin se mantiene con la hora actual
                console.log('POR AQUI PASO',fecha_inicio,fecha_fin);

            }
    

           
            const movimientos = await Movimientos.getMovimientosReporteRetiros(id_peaje, fecha_inicio, fecha_fin);
            return res.status(200).json(movimientos);
    
        } catch (error) {
            console.error("❌ ERROR en getMovimientosReporteRetiros:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al obtener movimientos.',
                error: error.message
            });
        }
    }

     

    
}