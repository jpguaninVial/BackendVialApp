const archivosController = require('../controllers/archivoController');
const passport = require('passport');

module.exports=(app) =>{


    
    app.post('/api/archivos/reporteLiquidacion',passport.authenticate('jwt', {session: false}),archivosController.reporteLiquidacion);

}