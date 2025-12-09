const movimientoController = require("../controllers/movimientoController");
const passport = require("passport");

module.exports = (app) => {
  app.post(
    "/api/movimientos/create",
    passport.authenticate("jwt", { session: false }),
    movimientoController.create
  );
  app.post(
    "/api/movimientos/updateApertura",
    passport.authenticate("jwt", { session: false }),
    movimientoController.updateApertura
  );
  app.post(
    "/api/movimientos/getApertura",
    passport.authenticate("jwt", { session: false }),
    movimientoController.getApertura
  );
  app.post(
    "/api/movimientos/getFaltante",
    passport.authenticate("jwt", { session: false }),
    movimientoController.getFaltante
  );
  app.post(
    "/api/movimientos/findByTipoMovimiento",
    passport.authenticate("jwt", { session: false }),
    movimientoController.findByTipoMovimiento
  );
  app.post(
    "/api/movimientos/findByDateTipoMovimiento",
    passport.authenticate("jwt", { session: false }),
    movimientoController.findByDateTipoMovimiento
  );

  app.post(
    "/api/movimientos/findByTurno",
    passport.authenticate("jwt", { session: false }),
    movimientoController.findByTurno
  );
  app.post(
    "/api/movimientos/getRetirosParciales",
    passport.authenticate("jwt", { session: false }),
    movimientoController.getRetirosParciales
  );
  app.post(
    "/api/movimientos/getRetirosParcialesByDate",
    passport.authenticate("jwt", { session: false }),
    movimientoController.getRetirosParcialesByDate
  );
  app.post(
    "/api/movimientos/getRetirosParcialesByDateActual",
    passport.authenticate("jwt", { session: false }),
    movimientoController.getRetirosParcialesByDateActual
  );
  app.post(
    "/api/movimientos/getAperturasByDate",
    passport.authenticate("jwt", { session: false }),
    movimientoController.getAperturasByDate
  );
  app.post(
    "/api/movimientos/getLiquidacionesByDate",
    passport.authenticate("jwt", { session: false }),
    movimientoController.getLiquidacionesByDate
  );
  app.post(
    "/api/movimientos/getFortiusByDate",
    passport.authenticate("jwt", { session: false }),
    movimientoController.getFortiusByDate
  );
  app.post(
    "/api/movimientos/getFortiusByDateActual",
    passport.authenticate("jwt", { session: false }),
    movimientoController.getFortiusByDateActual
  );

  app.post(
    "/api/movimientos/updateLiquidacion",
    passport.authenticate("jwt", { session: false }),
    movimientoController.updateLiquidacion
  );
  app.post(
    "/api/movimientos/updateEstadoMovimiento",
    passport.authenticate("jwt", { session: false }),
    movimientoController.updateEstadoMovimiento
  );
  app.post(
    "/api/movimientos/updateLiquidacionCompleta",
    passport.authenticate("jwt", { session: false }),
    movimientoController.updateLiquidacionCompleta
  );

  app.post(
    "/api/movimientos/getMovimientosReporteRetiros",
    passport.authenticate("jwt", { session: false }),
    movimientoController.getMovimientosReporteRetiros
  );
  app.get(
    "/api/movimientos/getTipoMovimiento",
    (req, res, next) => {
      console.log(
        "🔑 [AUTH HEADER] req.headers.authorization:",
        req.headers.authorization
      );
      next();
    },
    passport.authenticate("jwt", { session: false }),
    movimientoController.getTipoMovimiento
  );
};
