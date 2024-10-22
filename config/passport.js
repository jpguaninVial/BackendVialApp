const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt
const passport = require('passport');
const Key = require('./keys');
const Usurio = require('../models/usuarios');
const Usuarios = require('../models/usuarios');

module.exports = (passport)=>{

    let opts = {};
    opts.jwtFromRequest = ExtractJwt.fromAuthHeaderWithScheme('jwt');
    opts.secretOrKey = Key.secretOrKey;

    passport.use(new JwtStrategy(opts, (jwt_payload,done)=> {

        Usuarios.findById(jwt_payload.id,(err,usuario)=>{

            if(err){
                return done(err,null);
            }
            if(usuario){
                return done(null,usuario);
            }else{
                return done(null, false);
            }

        });

    }));
}