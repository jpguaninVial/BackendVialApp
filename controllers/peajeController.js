const Peaje = require('../models/peaje');

module.exports = {

    getAll (req, res) {

        
        Peaje.getAll((err, data) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Error al obtener los peajes',
                    error: err
                });
            }
    
            return res.status(200).json(data);
        });
    },


}
