const turnoController = require('../controllers/turnoController');
const passport = require('passport');

module.exports=(app) =>{

    app.post('/api/turnos/getAll',passport.authenticate('jwt', {session: false}),turnoController.getAll);
    app.post('/api/turnos/create',passport.authenticate('jwt', {session: false}),turnoController.asignar);
    app.post('/api/turnos/updateVia',passport.authenticate('jwt', {session: false}),turnoController.updateVia);
    app.post('/api/turnos/updateEstado',passport.authenticate('jwt', {session: false}),turnoController.updateEstado);
    app.post('/api/turnos/delete',passport.authenticate('jwt', {session: false}),turnoController.delete);
    app.post('/api/turnos/enviarTurno',passport.authenticate('jwt', {session: false}),turnoController.enviarTurno);
    app.post('/api/turnos/enviarBoveda',passport.authenticate('jwt', {session: false}),turnoController.enviarBoveda);
    app.post('/api/turnos/createBatch',passport.authenticate('jwt', {session: false}),turnoController.createBatch);


    

}