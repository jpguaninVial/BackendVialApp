const rolController = require("../controllers/rolController");
const passport = require("passport");

module.exports = (app) => {
  app.get(
    "/api/roles/getall",
    (req, res, next) => {
      console.log(
        "🔑 [AUTH HEADER] req.headers.authorization:",
        req.headers.authorization
      );
      next();
    },
    passport.authenticate("jwt", { session: false }),
    rolController.getAll
  );
};
