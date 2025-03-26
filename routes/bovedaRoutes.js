const bovedaController = require('../controllers/bovedaController');
const passport = require('passport');

module.exports=(app) =>{


    app.post('/api/boveda/getall',passport.authenticate('jwt', {session: false}),bovedaController.getAll);
    app.post('/api/boveda/getSecreBoveda',passport.authenticate('jwt', {session: false}),bovedaController.getSecreBoveda);
    app.post('/api/boveda/depositoBoveda',passport.authenticate('jwt', {session: false}),bovedaController.depositoBoveda);

    app.post('/api/boveda/modificarBoveda',passport.authenticate('jwt', {session: false}),bovedaController.modificarBoveda);

    

}