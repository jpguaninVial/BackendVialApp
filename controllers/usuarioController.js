const { token } = require('morgan');
const Rol=require('../models/rol');
const Usuario=require('../models/usuarios');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const keys = require('../config/keys');
const storage=require('../utils/cloud_storage');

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
                    
                    Id: `${myUsuario.Id}`,
                    Usuario: myUsuario.Usuario,
                    Nombre: myUsuario.Nombre,
                    Apellido: myUsuario.Apellido,
                    Telefono: myUsuario.Telefono,
                    Imagen: myUsuario.Imagen,
                    session_token: `JWT ${token}`,
                    Roles: myUsuario.Roles
                }

                return res.status(201).json({
                    success: true,
                    message: 'El usuario fue autenticado',
                    data: data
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

    },  


    async registerWithImage(req,res) {

        

        const usuario = JSON.parse(req.body.usuario); //capturo los datos del cliente

        const files = req.files;

        
        console.log('Archivos recibidos:', files[0]);
        
        if(files.length > 0){
            const path = `image_${Date.now()}`;
            const url = await  storage(files[0],path);

            if(url!=undefined &&  url!=null){

                usuario.Imagen=url;
              

            }
        }else{
            return res.status(501).json({
                success: false,
                message: 'hubo un error con el registro de la imagen',
                error: files
            });
        }

        Usuario.create(usuario,(err,data)=>{

            if(err){
                return res.status(501).json({
                    success: false,
                    message: 'hubo un error con el registro del usuario',
                    error: err
                });
            }

            usuario.Id=`${data}`;
            Rol.create(usuario.Id,1, (err, data) =>{
                if(err){
                    return res.status(501).json({
                        success: false,
                        message: 'hubo un error con el registro del rol usuario',
                        error: err
                    });
                }

                    
                return res.status(201).json({
                    success: true,
                    message: 'El registro se realizo correctamente',
                    error: usuario
                });

            });

            

        });

    },

    async updateWithImage(req,res) {

        

        const usuario = JSON.parse(req.body.usuario); //capturo los datos del cliente

        const files = req.files;

        
        console.log('Archivos recibidos:', files[0]);
        
        if(files.length > 0){
            const path = `image_${Date.now()}`;
            const url = await  storage(files[0],path);

            if(url!=undefined &&  url!=null){

                usuario.Imagen=url;
              

            }
        }else{
            return res.status(501).json({
                success: false,
                message: 'hubo un error con el registro de la imagen',
                error: files
            });
        }

        Usuario.update(usuario,(err,data)=>{

            if(err){
                return res.status(501).json({
                    success: false,
                    message: 'hubo un error con el registro del usuario',
                    error: err
                });
            }

            return res.status(201).json({
                success: true,
                message: 'Se actualizo correctamente',
                error: usuario
            });

            

        });

    },

    async updateWithOutImage(req,res) {

        

        const usuario = req.body; //capturo los datos del cliente

       
        Usuario.updateWithOutImage(usuario,(err,data)=>{

            if(err){
                return res.status(501).json({
                    success: false,
                    message: 'hubo un error con el registro del usuario',
                    error: err
                });
            }

            return res.status(201).json({
                success: true,
                message: 'Se actualizo correctamente',
                error: usuario
            });

            

        });

    }





}


// RESPUESTA 404 LA URL ESTA INCORRECTA
