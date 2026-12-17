
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR ARTICULOS
router.get("/", async (req, res) => {
  try {
    const [articulos] = await conexion.query(`
      SELECT
        a.idarticulo,
        a.nombre,
        a.precio,
        a.idfabricante,
        f.nombre AS fabricante
      FROM articulos a
      LEFT JOIN fabricantes f
        ON a.idfabricante = f.idfabricante
      ORDER BY a.idarticulo DESC
    `);

    res.json(articulos);
  } catch (error) {
    console.error("Error al consultar artículos:", error.message);
    res.status(500).json({
      error: "No se pudieron consultar los artículos",
      detalle: error.message
    });
  }
});

// BUSCAR O CREAR FABRICANTE
async function obtenerFabricante(nombre) {
  if (!nombre || !nombre.trim()) {
    return null;
  }

  const [fabricantes] = await conexion.query(
    `SELECT idfabricante
     FROM fabricantes
     WHERE LOWER(nombre) = LOWER(?)
     LIMIT 1`,
    [nombre.trim()]
  );

  if (fabricantes.length > 0) {
    return fabricantes[0].idfabricante;
  }

  const [resultado] = await conexion.query(
    `INSERT INTO fabricantes (nombre, pais, fecha_fundacion)
     VALUES (?, ?, NULL)`,
    [nombre.trim(), "No especificado"]
  );

  return resultado.insertId;
}

// AGREGAR ARTICULO
router.post("/", async (req, res) => {
  try {
    const { nombre, precio, fabricante, idfabricante } = req.body;

    if (!nombre || precio === undefined || precio === "") {
      return res.status(400).json({
        error: "El nombre y el precio son obligatorios"
      });
    }

    const precioNumero = Number(precio);

    if (!Number.isFinite(precioNumero) || precioNumero < 0) {
      return res.status(400).json({
        error: "El precio no es válido"
      });
    }

    let fabricanteId = idfabricante || null;

    if (!fabricanteId && fabricante) {
      fabricanteId = await obtenerFabricante(fabricante);
    }

    const [resultado] = await conexion.query(
      `INSERT INTO articulos
       (nombre, precio, idfabricante)
       VALUES (?, ?, ?)`,
      [nombre.trim(), precioNumero, fabricanteId]
    );

    res.status(201).json({
      mensaje: "Artículo agregado correctamente",
      idarticulo: resultado.insertId
    });
  } catch (error) {
    console.error("Error al agregar artículo:", error.message);
    res.status(500).json({
      error: "No se pudo agregar el artículo",
      detalle: error.message
    });
  }
});

// ACTUALIZAR ARTICULO
router.put("/:id", async (req, res) => {
  try {
    const { nombre, precio, fabricante, idfabricante } = req.body;

    if (!nombre || precio === undefined || precio === "") {
      return res.status(400).json({
        error: "El nombre y el precio son obligatorios"
      });
    }

    const precioNumero = Number(precio);

    if (!Number.isFinite(precioNumero) || precioNumero < 0) {
      return res.status(400).json({
        error: "El precio no es válido"
      });
    }

    let fabricanteId = idfabricante || null;

    if (!fabricanteId && fabricante) {
      fabricanteId = await obtenerFabricante(fabricante);
    }

    const [resultado] = await conexion.query(
      `UPDATE articulos
       SET nombre = ?, precio = ?, idfabricante = ?
       WHERE idarticulo = ?`,
      [nombre.trim(), precioNumero, fabricanteId, req.params.id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        error: "Artículo no encontrado"
      });
    }

    res.json({
      mensaje: "Artículo actualizado correctamente"
    });
  } catch (error) {
    console.error("Error al actualizar artículo:", error.message);
    res.status(500).json({
      error: "No se pudo actualizar el artículo",
      detalle: error.message
    });
  }
});

// ELIMINAR ARTICULO
router.delete("/:id", async (req, res) => {
  try {
    const [resultado] = await conexion.query(
      "DELETE FROM articulos WHERE idarticulo = ?",
      [req.params.id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        error: "Artículo no encontrado"
      });
    }

    res.json({
      mensaje: "Artículo eliminado correctamente"
    });
  } catch (error) {
    console.error("Error al eliminar artículo:", error.message);
    res.status(500).json({
      error: "No se pudo eliminar el artículo",
      detalle: error.message
    });
  }
});

module.exports = router;
