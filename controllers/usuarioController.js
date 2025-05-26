const { token } = require('morgan');
const Rol=require('../models/rol');
const Peaje=require('../models/peaje');

const Usuario=require('../models/usuarios');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const keys = require('../config/keys');
const storage=require('../utils/cloud_storage');
const cloud_storage = require('../utils/cloud_storage');
const Usuarios = require('../models/usuarios');

module.exports = {

    async getAll (req, res) {
        try {
            const usuarios = await Usuarios.getAll();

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

    async getGrupos (req, res) {

        try {
            // Llama a Usuario.getAll y espera a que se resuelva la promesa
            const data = await Usuario.getGrupos();

            // Si hay datos, devuelve una respuesta exitosa
            return res.status(200).json(data);
        } catch (err) {
            // Captura cualquier error lanzado por executeQuery
            console.error('❌ ERROR en getAll:', err);
            return res.status(500).json({
                success: false,
                message: 'Error al obtener los usuarios',
                error: err.message // Devuelve el mensaje de error
            });
        }
        
    },

    async findByRol (req, res) {
        

        try {
            const id_rol=req.params.id_rol;

            const usuarios = await Usuarios.findByRol(id_rol);
  
            return res.status(200).json(usuarios);
    
        } catch (error) {
            console.error("❌ ERROR en getAllUsuarios:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al obtener usuarios.',
                error: error.message
            });
        }
        
        
    },

    async findByGrupo (req, res) {

        try {

            const id_grupo=req.body.id_grupo;
            const id_peaje=req.body.id_peaje;

            const usuarios = await Usuarios.findByGrupo(id_grupo,id_peaje);
    
            return res.status(200).json(usuarios);
    
        } catch (error) {
            console.error("❌ ERROR en getAllUsuarios:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al obtener usuarios.',
                error: error.message
            });
        }
        
    },

    async findByEstadoTurno (req, res) {
        
        try {

            const id_estado=req.body.id_estado;
            const id_peaje=req.body.id_peaje;

            const usuarios = await Usuarios.findByEstadoTurno(id_estado,id_peaje);
    
            return res.status(200).json(usuarios);
    
        } catch (error) {
            console.error("❌ ERROR en getAllUsuarios:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al obtener usuarios.',
                error: error.message
            });
        }       
    },

    async findByTurno (req, res) {
        
        try {

            const id_turno=req.body.id_turno;

            const usuarios = await Usuarios.findByTurno(id_turno);
    
            return res.status(200).json(usuarios);
    
        } catch (error) {
            console.error("❌ ERROR en getAllUsuarios:", error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor al obtener usuarios.',
                error: error.message
            });
        }       
    },



    async login(req, res) {
        try {
            const usuario = req.body.Usuario;
            const password = req.body.Password;
    
            console.log("🔍 Buscando usuario:", usuario);
    
            const myUsuario = await Usuario.findByUsuario(usuario); // Usa await aquí
    
            if (!myUsuario) {
                return res.status(401).json({
                    success: false,
                    message: "El usuario no fue encontrado"
                });
            }
    
            // Verificar contraseña con bcrypt
            const isPasswordValid = await bcrypt.compare(password, myUsuario.Password);
            if (!isPasswordValid) {
                return res.status(401).json({
                    success: false,
                    message: "Contraseña Incorrecta!"
                });
            }
    
            // Generar token
            const token = jwt.sign({id: myUsuario.Id, usuario: myUsuario.Usuario}, keys.secretOrKey, {});

    
            // Asegurar que `Roles` sea un array válido
            const roles = Array.isArray(myUsuario.Roles) ? myUsuario.Roles : [];
    
            // Construir respuesta
            const data = {
                Id: `${myUsuario.Id}`,
                Usuario: myUsuario.Usuario,
                Nombre: myUsuario.Nombre,
                Apellido: myUsuario.Apellido,
                Telefono: myUsuario.Telefono,
                Imagen: myUsuario.Imagen,
                Firma: myUsuario.Firma,
                IdPeaje: myUsuario.IdPeaje,
                Estado: myUsuario.Estado,
                NombrePeaje: myUsuario.NombrePeaje,
                session_token: `JWT ${token}`,
                Roles: roles // Ahora es un array seguro
            };
    
            return res.status(201).json({
                success: true,
                message: "El usuario fue autenticado",
                data:data,
            });
    
        } catch (error) {
            console.error("❌ Error en login:", error);
            return res.status(500).json({
                success: false,
                message: "Error interno del servidor",
                error: error.message
            });
        }
    },
    

    async register(req,res){
        try {
            const usuario = req.body; // Capturar datos del usuario desde la solicitud
    
            // 1️⃣ Insertar el usuario en la base de datos
            const nuevoUsuario = await Usuario.create(usuario);
            usuario.Id = nuevoUsuario; // Asignar el ID generado
    
            // 2️⃣ Asignar el rol al usuario
            await Rol.create(usuario.Id, usuario.IdRol);
    
            // 3️⃣ Asociar el usuario con el peaje
            await Peaje.create(usuario.Id, usuario.IdPeaje);
    
            // ✅ Si todo fue exitoso, devolver respuesta exitosa
            return res.status(201).json({
                success: true,
                message: 'El registro se realizó correctamente',
                data: usuario
            });
    
        } catch (error) {
            console.error('❌ ERROR en register:', error);
            return res.status(500).json({
                success: false,
                message: 'Hubo un error con el registro del usuario',
                error: error.message
            });
        }

    },  


    async registerWithImage(req,res) {

        try {
            const usuario = JSON.parse(req.body.usuario); // Capturar los datos del usuario
            const files = req.files;
    
            console.log('Archivos recibidos:', files[0]);
    
            // 📌 Subir imagen si se recibió
            if (files.length > 0) {
                const path = `image_${Date.now()}`;
                const url = await storage(files[0], path);
    
                if (url) {
                    usuario.Imagen = url;
                } else {
                    return res.status(500).json({
                        success: false,
                        message: 'Hubo un error al subir la imagen'
                    });
                }
            } else {
                return res.status(400).json({
                    success: false,
                    message: 'No se recibió una imagen'
                });
            }
    
            // 1️⃣ Insertar usuario en la base de datos
            const nuevoUsuario = await Usuario.create(usuario);
            usuario.Id = nuevoUsuario;
    
            // 2️⃣ Asignar el rol al usuario
            await Rol.create(usuario.Id, usuario.IdRol);
    
            // 3️⃣ Asociar el usuario con el peaje
            await Peaje.create(usuario.Id, usuario.IdPeaje);
    
            // ✅ Si todo fue exitoso, devolver respuesta exitosa
            return res.status(201).json({
                success: true,
                message: 'El registro se realizó correctamente',
                data: usuario
            });
    
        } catch (error) {
            console.error('❌ ERROR en registerWithImage:', error);
            return res.status(500).json({
                success: false,
                message: 'Hubo un error con el registro del usuario',
                error: error.message
            });
        }
    },

    async updateWithImage(req,res) {

        try {
            const usuario = JSON.parse(req.body.usuario); // Captura los datos del cliente
            const files = req.files;
    
            console.log('Archivos recibidos:', files[0]);
    
            // 🔹 Si hay imagen, la subimos
            if (files.length > 0) {
                const path = `image_${Date.now()}`;
                const url = await storage(files[0], path);
    
                if (!url) {
                    return res.status(500).json({
                        success: false,
                        message: 'Error al subir la imagen',
                    });
                }
    
                usuario.Imagen = url;
            }
    
            // 🔹 Actualizamos el usuario
            await Usuario.update(usuario);
    
            // 🔹 Obtenemos el usuario actualizado
            const myData = await Usuario.findById(usuario.Id);
    
            if (!myData) {
                return res.status(404).json({
                    success: false,
                    message: 'Usuario no encontrado después de la actualización',
                });
            }
    
            // 🔹 Actualizamos Rol y Peaje en paralelo para optimizar
            await Promise.all([
                Rol.update(usuario.Id, usuario.IdRol),
                Peaje.update(usuario.Id, usuario.IdPeaje),
            ]);
    
            return res.status(200).json({
                success: true,
                message: 'El usuario se actualizó correctamente',
                data: myData,
            });
    
        } catch (err) {
            console.error('❌ ERROR en updateWithImage:', err);
            return res.status(500).json({
                success: false,
                message: 'Error en la actualización del usuario',
                error: err.message,
            });
        }

    },

    async updateWithSignature(req,res) {

        try {
            const usuario = JSON.parse(req.body.usuario); // Captura los datos del cliente
            const files = req.files;
    
            console.log('Archivos recibidos:', files[0]);
    
            // 🔹 Si hay imagen, la subimos
            if (files.length > 0) {
                const path = `firma_${Date.now()}`;
                const url = await storage(files[0], path);
    
                if (!url) {
                    return res.status(500).json({
                        success: false,
                        message: 'Error al subir la imagen',
                    });
                }
    
                usuario.Firma = url;
            }
    
            // 🔹 Actualizamos el usuario
            await Usuario.updateWithSignature(usuario);
    
            // 🔹 Obtenemos el usuario actualizado
            const myData = await Usuario.findById(usuario.Id);
    
            if (!myData) {
                return res.status(404).json({
                    success: false,
                    message: 'Usuario no encontrado después de la actualización',
                });
            }
    
            // 🔹 Actualizamos Rol y Peaje en paralelo para optimizar
            await Promise.all([
                Rol.update(usuario.Id, usuario.IdRol),
                Peaje.update(usuario.Id, usuario.IdPeaje),
            ]);
    
            return res.status(200).json({
                success: true,
                message: 'El usuario se actualizó correctamente',
                data: myData,
            });
    
        } catch (err) {
            console.error('❌ ERROR en updateWithImage:', err);
            return res.status(500).json({
                success: false,
                message: 'Error en la actualización del usuario',
                error: err.message,
            });
        }

    },

    async updateWithSignatureAndImage(req,res) {

        try {
            const usuario = JSON.parse(req.body.usuario); // Captura los datos del cliente
            const files = req.files;
    
    
                // Procesar firma
            if (files.signature && files.signature.length > 0) {
                const pathSignature = `firma_${Date.now()}`;
                const urlSignature = await storage(files.signature[0], pathSignature);

                if (urlSignature) {
                    usuario.Firma = urlSignature;
                } else {
                    return res.status(501).json({
                        success: false,
                        message: 'Hubo un error al guardar la firma'
                    });
                }
            }

            // Procesar imagen
            if (files.image && files.image.length > 0) {
                const pathImage = `imagen_${Date.now()}`;
                const urlImage = await storage(files.image[0], pathImage);

                if (urlImage) {
                    usuario.Imagen = urlImage;
                } else {
                    return res.status(501).json({
                        success: false,
                        message: 'Hubo un error al guardar la imagen'
                    });
                }
            }
    
            // 🔹 Actualizamos el usuario
            await Usuario.updateWithSignatureAndImage(usuario);
    
            // 🔹 Obtenemos el usuario actualizado
            const myData = await Usuario.findById(usuario.Id);
    
            if (!myData) {
                return res.status(404).json({
                    success: false,
                    message: 'Usuario no encontrado después de la actualización',
                });
            }
    
            // 🔹 Actualizamos Rol y Peaje en paralelo para optimizar
            await Promise.all([
                Rol.update(usuario.Id, usuario.IdRol),
                Peaje.update(usuario.Id, usuario.IdPeaje),
            ]);
    
            return res.status(200).json({
                success: true,
                message: 'El usuario se actualizó correctamente',
                data: myData,
            });
    
        } catch (err) {
            console.error('❌ ERROR en updateWithImage:', err);
            return res.status(500).json({
                success: false,
                message: 'Error en la actualización del usuario',
                error: err.message,
            });
        }

    },

    async updateWithOutImage(req,res) {
        try {
            const usuario = req.body; // Captura los datos del cliente
    
            // 🔹 Actualizar usuario sin imágenes
            await Usuario.updateWitOutImages(usuario);
    
            // 🔹 Obtener usuario actualizado
            const myData = await Usuario.findById(usuario.Id);
    
            if (!myData) {
                return res.status(404).json({
                    success: false,
                    message: 'Usuario no encontrado después de la actualización',
                });
            }
    
            // 🔹 Actualizar Rol y Peaje en paralelo
            await Promise.all([
                Rol.update(usuario.Id, usuario.IdRol),
                Peaje.update(usuario.Id, usuario.IdPeaje),
            ]);
    
            return res.status(200).json({
                success: true,
                message: 'El usuario se actualizó correctamente',
                data: myData,
            });
    
        } catch (err) {
            console.error('❌ ERROR en updateWithoutImages:', err);
            return res.status(500).json({
                success: false,
                message: 'Error en la actualización del usuario',
                error: err.message,
            });
        }

    },

    async delete (req, res) {
    
        try {
            const id_usuario=req.body.IdUsuario;

            // Llama a Usuario.getAll y espera a que se resuelva la promesa
            const data = await Usuario.delete(id_usuario);
    
            // Si no hay datos, devuelve un error
            if (!data || data.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'No se encontraron usuarios',
                    data: [] // Devuelve un array vacío
                });
            }
    
            return res.status(200).json(data);

        } catch (err) {
            // Captura cualquier error lanzado por executeQuery
            console.error('❌ ERROR en getAll:', err);
            return res.status(500).json({
                success: false,
                message: 'Error al obtener los usuarios',
                error: err.message // Devuelve el mensaje de error
            });
        }

           
    },


    async createWithSignature(req,res) {
        try {
            const usuario = JSON.parse(req.body.usuario); // Captura los datos del cliente
            const files = req.files;
    
            console.log('Archivos recibidos:', files?.[0]);
    
            // 🔹 Subir la firma si hay archivos adjuntos
            if (files.length > 0) {
                const path = `firma_${Date.now()}`;
                const url = await storage(files[0], path);
    
                if (url) {
                    usuario.Firma = url;
                }
            } else {
                return res.status(400).json({
                    success: false,
                    message: 'Error: No se recibió una imagen válida para la firma',
                });
            }
    
            // 🔹 Crear el usuario en la base de datos
            const data = await Usuario.create(usuario);
            usuario.Id = data; // Asigna el ID generado
    
            // 🔹 Crear el Rol y el Peaje en paralelo
            await Promise.all([
                Rol.create(usuario.Id, usuario.IdRol),
                Peaje.create(usuario.Id, usuario.IdPeaje),
            ]);
    
            return res.status(201).json({
                success: true,
                message: 'El registro se realizó correctamente',
                data: usuario,
            });
    
        } catch (err) {
            console.error('❌ ERROR en registerWithSignature:', err);
            return res.status(500).json({
                success: false,
                message: 'Error en el registro del usuario',
                error: err.message,
            });
        }

    },


    async createWithSignatureAndImage(req,res) {

        

        const usuario = JSON.parse(req.body.usuario); //capturo los datos del cliente
        const files = req.files;
        console.log('Archivos recibidos:', files);


        if (!files || Object.keys(files).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No se recibieron archivos'
            });
        }

        // Procesar firma
        if (files.signature && files.signature.length > 0) {
            const pathSignature = `firma_${Date.now()}`;
            const urlSignature = await storage(files.signature[0], pathSignature);

            if (urlSignature) {
                usuario.Firma = urlSignature;
            } else {
                return res.status(501).json({
                    success: false,
                    message: 'Hubo un error al guardar la firma'
                });
            }
        }

        // Procesar imagen
        if (files.image && files.image.length > 0) {
            const pathImage = `imagen_${Date.now()}`;
            const urlImage = await storage(files.image[0], pathImage);

            if (urlImage) {
                usuario.Imagen = urlImage;
            } else {
                return res.status(501).json({
                    success: false,
                    message: 'Hubo un error al guardar la imagen'
                });
            }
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




}


// RESPUESTA 404 LA URL ESTA INCORRECTA
