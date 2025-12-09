const fs = require("fs");
const path = require("path");

module.exports = {
  reporteLiquidacion(req, res) {
    console.log("📥 [REPORTE LIQUIDACION] req.body:", req.body);
    try {
      const {
        nombreArchivo,
        peaje,
        anio,
        mes,
        fecha,
        turno,
        contenidoPDF,
        metadata,
      } = req.body;

      const tipo = metadata.tipo || 0;
      const pdfBuffer = Buffer.from(contenidoPDF, "base64");

      let directorioDestino = ""; // Declarar fuera del if

      // Comparar correctamente y asignar la ruta según el tipo
      if (tipo == 1) {
        const now = new Date();

        // Si la hora actual del servidor es menor a las 2 a.m.
        let fechaFinal = fecha;
        if (now.getHours() < 2) {
          const ayer = new Date(now);
          ayer.setDate(ayer.getDate() - 1);

          const dia = String(ayer.getDate()).padStart(2, "0");
          const mesAyer = String(ayer.getMonth() + 1).padStart(2, "0");
          const anioAyer = ayer.getFullYear();
          fechaFinal = `${dia}-${mesAyer}-${anioAyer}`;
        }

        directorioDestino = path.join(
          "F:\\COSAD\\VIAL25\\Estado De Excepcion\\Manejo Canje\\VialAPP\\Liquidaciones",
          peaje,
          anio,
          mes,
          fechaFinal,
          turno
        );
      } else if (tipo == 2) {
        const now = new Date();

        // Si la hora actual del servidor es menor a las 2 a.m.
        let fechaFinal = fecha;
        if (now.getHours() < 2) {
          const ayer = new Date(now);
          ayer.setDate(ayer.getDate() - 1);

          const dia = String(ayer.getDate()).padStart(2, "0");
          const mesAyer = String(ayer.getMonth() + 1).padStart(2, "0");
          const anioAyer = ayer.getFullYear();
          fechaFinal = `${dia}-${mesAyer}-${anioAyer}`;
        }

        directorioDestino = path.join(
          //'\\192.168.80.154\cosad\VIAL25\Estado De Excepcion\Manejo Canje\VialAPP\\RecaudacionParcial',
          "F:\\COSAD\\VIAL25\\Estado De Excepcion\\Manejo Canje\\VialAPP\\RecaudacionParcial",
          peaje,
          anio,
          mes,
          fechaFinal
        );
      } else if (tipo == 3) {
        const now = new Date();

        // Obtener fecha en formato dd-mm-yyyy
        const dia = String(now.getDate()).padStart(2, "0");
        const mesActual = String(now.getMonth() + 1).padStart(2, "0");
        const anioActual = now.getFullYear();
        const fechaActual = `${dia}-${mesActual}-${anioActual}`;

        // Verificar la hora para determinar el rango horario
        const hora = now.getHours();
        const horario = hora > 8 ? "20h_8h" : "8h_20h";

        const carpetaFecha = `${fechaActual}_${horario}`;

        directorioDestino = path.join(
          //'\\192.168.80.154\cosad\VIAL25\Estado De Excepcion\Manejo Canje\VialAPP\\Boveda',
          "F:\\COSAD\\VIAL25\\Estado De Excepcion\\Manejo Canje\\VialAPP\\Boveda",
          peaje,
          anio,
          mes
        );
      } else {
        return res.status(400).json({
          success: false,
          message: "Tipo de reporte no reconocido",
        });
      }

      // Crear directorio si no existe
      if (!fs.existsSync(directorioDestino)) {
        fs.mkdirSync(directorioDestino, { recursive: true });
      }

      const nombreFinal = `${nombreArchivo}`;
      const rutaCompleta = path.join(directorioDestino, nombreFinal);

      fs.writeFileSync(rutaCompleta, pdfBuffer);

      return res.status(200).json({
        success: true,
        message: "Reporte guardado exitosamente",
        data: {
          ruta: rutaCompleta,
          nombreArchivo: nombreFinal,
        },
      });
    } catch (error) {
      console.log(`❌ Error al guardar el reporte: ${error}`);
      return res.status(501).json({
        success: false,
        message: "Error al guardar el reporte",
        error: error.message,
      });
    }
  },
};
