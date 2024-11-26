const { token } = require('morgan');
const Rol=require('../models/rol');
const Peaje=require('../models/peaje');

const Usuario=require('../models/usuarios');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const keys = require('../config/keys');
const storage=require('../utils/cloud_storage');
const cloud_storage = require('../utils/cloud_storage');

module.exports = {

    getAll (req, res) {

        
        Usuario.getAll((err, data) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Error al obtener los usuarios',
                    error: err
                });
            }
    
            return res.status(200).json(data);
        });
    },

    getGrupos (req, res) {

        
        Usuario.getGrupos((err, data) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Error al obtener los usuarios',
                    error: err
                });
            }
    
            return res.status(200).json(data);
        });
    },

    findByRol (req, res) {
        
        const id_rol=req.params.id_rol;
        
        Usuario.findByRol(id_rol,(err, data) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Error al obtener los usuarios',
                    error: err
                });
            }
    
            return res.status(200).json(data);
        });
    },

    findByGrupo (req, res) {
        
        const id_grupo=req.params.id_grupo;
        
        Usuario.findByGrupo(id_grupo,(err, data) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Error al obtener los usuarios',
                    error: err
                });
            }
    
            return res.status(200).json(data);
        });
    },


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
                    IdPeaje: myUsuario.IdPeaje,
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

            usuario.Id=`${data}`;
            Rol.create(usuario.Id,usuario.IdRol, (err, data) =>{
                if(err){
                    return res.status(501).json({
                        success: false,
                        message: 'hubo un error con el registro del rol usuario',
                        error: err
                    });
                }


            });

            Peaje.create(usuario.Id,usuario.IdPeaje, (err, data) =>{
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
            Rol.create(usuario.Id,usuario.IdRol, (err, data) =>{
                if(err){
                    return res.status(501).json({
                        success: false,
                        message: 'hubo un error con el registro del rol usuario',
                        error: err
                    });
                }


            });

            Peaje.create(usuario.Id,usuario.IdPeaje, (err, data) =>{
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


                Usuario.findById(data, (err, myData) => {
                    if (err) {
                        return res.status(501).json({
                            success: false,
                            message: 'Hubo un error con el registro del usuario',
                            error: err
                        });
                    }
                
                    Rol.update(usuario.Id,usuario.IdRol, (err, data) =>{
                        if(err){
                            return res.status(501).json({
                                success: false,
                                message: 'hubo un error con el registro del rol usuario',
                                error: err
                            });
                        }
        
        
                    });

                Peaje.update(usuario.Id,usuario.IdPeaje, (err, data) =>{
                    if(err){
                        return res.status(501).json({
                            success: false,
                            message: 'hubo un error con el registro del peaje usuario',
                            error: err
                        });
                    }
    
    
                });

                return res.status(201).json({
                    success: true,
                    message: 'El usuario se actualizo correctamente',
                    data: myData
                });
    
            })
       
            


            

        });

    },

    async updateWithOutImage(req,res) {

        

        const usuario = req.body; //capturo los datos del cliente

       
        Usuario.updateWitOutImages(usuario,(err,data)=>{

            if(err){
                return res.status(501).json({
                    success: false,
                    message: 'hubo un error con el registro del usuario',
                    error: err
                });
            }

            Usuario.findById(data, (err, myData) => {
                if (err) {
                    return res.status(501).json({
                        success: false,
                        message: 'Hubo un error con el registro del usuario',
                        error: err
                    });
                }
            
                Rol.update(usuario.Id,usuario.IdRol, (err, data) =>{
                    if(err){
                        return res.status(501).json({
                            success: false,
                            message: 'hubo un error con el registro del rol usuario',
                            error: err
                        });
                    }
    
    
                });

            Peaje.update(usuario.Id,usuario.IdPeaje, (err, data) =>{
                if(err){
                    return res.status(501).json({
                        success: false,
                        message: 'hubo un error con el registro del peaje usuario',
                        error: err
                    });
                }


            });

            return res.status(201).json({
                success: true,
                message: 'El usuario se actualizo correctamente',
                data: myData
            });

        })
   

            

            

            

        });

    }





}


// RESPUESTA 404 LA URL ESTA INCORRECTA
