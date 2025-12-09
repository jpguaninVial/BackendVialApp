const estadoController = require("../controllers/estadoController");
const passport = require("passport");

module.exports = (app) => {
  app.get(
    "/api/estados/getall",
    (req, res, next) => {
      console.log(
        "🔑 [AUTH HEADER] req.headers.authorization:",
        req.headers.authorization
      );
      next();
    },
    passport.authenticate("jwt", { session: false }),
    estadoController.getAll
  );
};
