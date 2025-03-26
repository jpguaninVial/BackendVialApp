const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt
const passport = require('passport');
const Key = require('./keys');
const Usurio = require('../models/usuarios');
const Usuarios = require('../models/usuarios');

module.exports = (passport)=>{

    let opts = {};
    opts.jwtFromRequest = ExtractJwt.fromAuthHeaderWithScheme('jwt'); // ✅ Cambio importante
    opts.secretOrKey = Key.secretOrKey;

    passport.use(new JwtStrategy(opts, async (jwt_payload,done)=> {

        try {
            const usuario = await Usuarios.findById(jwt_payload.id);
            
            if (usuario) {
                return done(null, usuario);
            } else {
                return done(null, false);
            }
        } catch (err) {
            return done(err, false);
        }

    }));
}