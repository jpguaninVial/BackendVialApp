const rolController = require('../controllers/rolController');
const passport = require('passport');

module.exports=(app) =>{


    app.get('/api/roles/getall',passport.authenticate('jwt', {session: false}),rolController.getAll);
    

}