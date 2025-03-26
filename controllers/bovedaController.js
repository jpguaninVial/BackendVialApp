const Boveda = require('../models/boveda');
module.exports = {

async getAll (req, res) {

    const id_peaje=req.body.id_peaje;

        try {
            const boveda = await Boveda.getAll(id_peaje);

          

            return res.status(200).json(boveda);

        } catch (error) {
            console.error("❌ ERROR en getAllUsuarios:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al obtener boveda.',
                error: error.message
            });
        }

    },

    async getSecreBoveda (req, res) {

        const id_peaje=req.body.id_peaje;
    
        try {
            const boveda = await Boveda.getSecreBoveda(id_peaje);

            
            return res.status(200).json(boveda);

        } catch (error) {
            console.error("❌ ERROR en getAllUsuarios:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al obtener boveda.',
                error: error.message
            });
        }
    },

    async depositoBoveda (req, res) {

        try {
            const id_peaje = req.body.id_peaje;
    
            // Actualizar depósito en la bóveda
            await Boveda.updateDeposito(id_peaje);
    
            // Crear nueva bóveda
            const nuevaBoveda = await Boveda.crearBoveda(id_peaje);
    
            return res.status(201).json({
                success: true,
                message: 'La bóveda se actualizó correctamente',
                data: nuevaBoveda
            });
    
        } catch (error) {
            console.error('❌ ERROR en depositoBoveda:', error);
            return res.status(500).json({
                success: false,
                message: 'Error al actualizar la bóveda',
                error: error.message
            });
        }
    },

    async modificarBoveda (req, res) {

        try {
            const boveda = req.body; // Capturar datos de la solicitud
    
            // Llamar al método que modifica la bóveda en la base de datos
            const resultado = await Boveda.modificarBoveda(boveda);
    
            return res.status(201).json({
                success: true,
                message: 'La bóveda se modifico correctamente',
                data: resultado // Devolver la información actualizada
            });
    
        } catch (error) {
            console.error('❌ ERROR en modificarBoveda:', error);
            return res.status(500).json({
                success: false,
                message: 'Hubo un error al actualizar la bóveda',
                error: error.message
            });
        }
    },

}