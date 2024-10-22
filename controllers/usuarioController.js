const Usuario=require('../models/usuarios');

module.exports = {

    register(req,res){

        const usuario = req.body; //capturo los datos del cliente
        Usuario.create(usuario,(err,data)=>{

            if(err){
                return res.status(501).json({
                    success: false,
                    message: 'hubo un error con el registro del usuario',
                    error: err
                });
            }

            return res.status(201).json({
                success: true,
                message: 'El registro se realizo correctamente',
                error: data
            });
            
        });

    }


    

}