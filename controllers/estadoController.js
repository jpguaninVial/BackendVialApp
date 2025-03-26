const Estados = require('../models/estados');

module.exports = {

    async getAll (req, res) {

    
      try {
        const estado = await Estados.getAll();

      

        return res.status(200).json(estado);

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Error interno del servidor al obtener turnos.',
            error: error.message
        });
    }
      
    },


}
