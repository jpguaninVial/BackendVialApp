const rolController = require('../controllers/rolController');
const userController = require('../controllers/usuarioController');
const passport = require('passport');

module.exports=(app,upload) =>{


    app.post('/api/usuarios/create',userController.register);
    app.get('/api/usuarios/getall',passport.authenticate('jwt', {session: false}),userController.getAll);
    app.get('/api/usuarios/getGrupos',passport.authenticate('jwt', {session: false}),userController.getGrupos);

    app.post('/api/usuarios/login',userController.login);
    app.post('/api/usuarios/createWithImage',upload.array('image',1),userController.registerWithImage);
   
    app.post('/api/usuarios/update', passport.authenticate('jwt', {session: false}),upload.array('image',1),userController.updateWithImage);
    app.post('/api/usuarios/updateWithOutImage',passport.authenticate('jwt', {session: false}),userController.updateWithOutImage);

    app.get('/api/usuarios/findByRol/:id_rol',passport.authenticate('jwt', {session: false}),userController.findByRol);
    app.get('/api/usuarios/findByGrupo/:id_grupo',passport.authenticate('jwt', {session: false}),userController.findByGrupo);



}
