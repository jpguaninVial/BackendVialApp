const rolController = require('../controllers/rolController');
const userController = require('../controllers/usuarioController');
const passport = require('passport');

module.exports=(app,upload) =>{


    app.post('/api/usuarios/create',userController.register);
    app.post('/api/usuarios/delete',passport.authenticate('jwt', {session: false}),userController.delete);
    app.get('/api/usuarios/getall',passport.authenticate('jwt', {session: false}),userController.getAll);
    app.get('/api/usuarios/getGrupos',passport.authenticate('jwt', {session: false}),userController.getGrupos);

    app.post('/api/usuarios/login',userController.login);
    app.post('/api/usuarios/createWithImage',upload.array('image',1),userController.registerWithImage);
    app.post('/api/usuarios/createWithSignature',upload.array('signature',1),userController.createWithSignature);
    app.post('/api/usuarios/updateWithSignature',upload.array('signature',1),userController.updateWithSignature);

    app.post('/api/usuarios/createWithSignatureAndImage',upload.fields([
        { name: 'signature', maxCount: 1 }, // Campo 'signature' para la firma
        { name: 'image', maxCount: 1 }     // Campo 'image' para la imagen de perfil
    ]),userController.createWithSignatureAndImage);

    app.post('/api/usuarios/updateWithSignatureAndImage',upload.fields([
        { name: 'signature', maxCount: 1 }, // Campo 'signature' para la firma
        { name: 'image', maxCount: 1 }     // Campo 'image' para la imagen de perfil
    ]),userController.updateWithSignatureAndImage);

    app.post('/api/usuarios/update', passport.authenticate('jwt', {session: false}),upload.array('image',1),userController.updateWithImage);
    app.post('/api/usuarios/updateWithOutImage',passport.authenticate('jwt', {session: false}),userController.updateWithOutImage);

    app.get('/api/usuarios/findByRol/:id_rol',passport.authenticate('jwt', {session: false}),userController.findByRol);
    app.post('/api/usuarios/findByGrupo',passport.authenticate('jwt', {session: false}),userController.findByGrupo);
    app.post('/api/usuarios/findByEstadoTurno',passport.authenticate('jwt', {session: false}),userController.findByEstadoTurno);
    app.post('/api/usuarios/findByTurno',passport.authenticate('jwt', {session: false}),userController.findByTurno);



}
