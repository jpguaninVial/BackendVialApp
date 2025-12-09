const Rol = require("../models/rol");

module.exports = {
  async getAll(req, res) {
    console.log("📥 [GET ALL ROLES] req.body:", req.body);
    try {
      const roles = await Rol.getAll();

      return res.status(200).json(roles);
    } catch (error) {
      console.error("❌ ERROR en getAllUsuarios:", error);
      return res.status(500).json({
        success: false,
        message: "Error interno del servidor al obtener usuarios.",
        error: error.message,
      });
    }
  },
};
