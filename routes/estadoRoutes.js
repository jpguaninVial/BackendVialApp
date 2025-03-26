const estadoController = require('../controllers/estadoController');
const passport = require('passport');

module.exports=(app) =>{


    app.get('/api/estados/getall',passport.authenticate('jwt', {session: false}),estadoController.getAll);
    

}