const JwtStrategy = require("passport-jwt").Strategy;
const ExtractJwt = require("passport-jwt").ExtractJwt;
const passport = require("passport");
const Key = require("./keys");
const Usurio = require("../models/usuarios");
const Usuarios = require("../models/usuarios");

module.exports = (passport) => {
  let opts = {};
  opts.jwtFromRequest = ExtractJwt.fromAuthHeaderWithScheme("JWT"); // Extrae el token después de 'JWT '
  opts.secretOrKey = Key.secretOrKey;

  passport.use(
    new JwtStrategy(opts, async (jwt_payload, done) => {
      console.log("🔐 [JWT STRATEGY] jwt_payload:", jwt_payload);
      try {
        const usuario = await Usuarios.findById(jwt_payload.id);
        console.log(
          "🔐 [JWT STRATEGY] usuario encontrado:",
          usuario ? "Sí" : "No"
        );
        if (usuario) {
          return done(null, usuario);
        } else {
          return done(null, false);
        }
      } catch (err) {
        console.log("🔐 [JWT STRATEGY] error:", err);
        return done(err, false);
      }
    })
  );
};
