const Rol = require('../models/rol');

module.exports = {

    getAll (req, res) {

        
        Rol.getAll((err, data) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Error al obtener los roles',
                    error: err
                });
            }
    
            return res.status(200).json(data);
        });
    },


}
