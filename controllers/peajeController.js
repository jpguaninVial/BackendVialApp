const Peaje = require('../models/peaje');
const Usuario=require('../models/usuarios');


module.exports = {

     async getAll (req, res) {
            try {
                const peajes = await Peaje.getAll();
        
        
                return res.status(200).json(peajes);
        
            } catch (error) {
                console.error("❌ ERROR en getAllUsuarios:", error);
                return res.status(500).json({
                    success: false,
                    message: 'Error interno del servidor al obtener usuarios.',
                    error: error.message
                });
            }
        },

        async updatePeaje(req, res) {
            try {
                const { Id: id_usuario, IdPeaje: id_peaje, Usuario: user, session_token } = req.body;
        
                // Actualizamos el peaje
                await Peaje.update(id_usuario, id_peaje);

                // Buscamos el usuario
                const myData = await Usuario.findByUsuario(user);
        
                if (!myData) {
                    return res.status(404).json({
                        success: false,
                        message: 'No se encontró el peaje para actualizar.',
                        data: []
                    });
                }
        
                // Asignamos el token de sesión al usuario
                myData.session_token = session_token;
                return res.status(200).json({
                    success: true,
                    message: 'El peaje se actualizó correctamente.',
                    data: myData
                });    
            } catch (error) {
                console.error("❌ ERROR en updatePeaje:", error);
                return res.status(500).json({
                    success: false,
                    message: 'Error interno del servidor al actualizar peaje.',
                    error: error.message
                });
            }
        },
}
