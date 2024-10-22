const { token } = require('morgan');
const Usuario=require('../models/usuarios');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const keys = require('../config/keys');

module.exports = {


    login(req,res){

        const usuario = req.body.Usuario;
        const password = req.body.Password;


        Usuario.findByUsuario(usuario, async (err,myUsuario)=>{

            if(err){
                return res.status(501).json({
                    success: false,
                    message: 'hubo un error con el registro del usuario!',
                    error: err
                });
            }

            if(!myUsuario){

                return res.status(401).json({
                    success: false,
                    message: 'El usuario no fue encontrado'
                });

            }

            const isPasswordValid = await bcrypt.compare(password,myUsuario.Password);

            if(isPasswordValid){
                const token = jwt.sign({id: myUsuario.Id, usuario: myUsuario.Usuario}, keys.secretOrKey, {});
                
                const data={
                    Id: myUsuario.Id,
                    Usuario: myUsuario.Usuario,
                    Nombre: myUsuario.Nombre,
                    Apellido: myUsuario.Apellido,
                    Telefono: myUsuario.Telefono,
                    Imagen: myUsuario.Imagen,
                    session_token: `JWT ${token}`
                }

                return res.status(201).json({
                    success: true,
                    message: 'El usuario fue autenticado',
                    error: myUsuario
                });
    
            }else{

                return res.status(401).json({
                    success: false,
                    message: 'Contraseña Incorrecta!'
                });


            }


            
        });


    },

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