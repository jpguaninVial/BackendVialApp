const userController = require('../controllers/usuarioController');

module.exports=(app,upload) =>{


    app.post('/api/usuarios/create',userController.register);
    app.post('/api/usuarios/login',userController.login);
    app.post('/api/usuarios/createWithImage',upload.array('image',1),userController.registerWithImage);
    app.post('/api/usuarios/update',userController.updateWithImage);
    app.post('/api/usuarios/login',upload.array('image',1),userController.login);
    app.post('/api/usuarios/updateWithOutImage',userController.updateWithOutImage);




}
