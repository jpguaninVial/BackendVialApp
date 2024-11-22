const peajeController = require('../controllers/peajeController');
const passport = require('passport');

module.exports=(app) =>{


    app.get('/api/peaje/getall',passport.authenticate('jwt', {session: false}),peajeController.getAll);
    

}