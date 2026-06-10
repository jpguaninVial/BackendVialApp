const Estados = require("../models/estados");

module.exports = {
  async getAll(req, res) {
    console.log("📥 [GET ALL ESTADOS] req.body:", req.body);

    try {
      const estado = await Estados.getAll();
      console.log("📤 [GET ALL ESTADOS] response:", estado);

      return res.status(200).json(estado);
    } catch (error) {
      console.error("❌ ERROR en getAllEstados:", error);
      return res.status(500).json({
        success: false,
        message: "Error interno del servidor al obtener estados.",
        error: error.message,
      });
    }
  },
};
