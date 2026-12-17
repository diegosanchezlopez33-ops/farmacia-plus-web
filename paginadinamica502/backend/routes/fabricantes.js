
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR FABRICANTES
router.get("/", async (req, res) => {
  try {
    const [fabricantes] = await conexion.query(
      `SELECT idfabricante, nombre, pais, fecha_fundacion
       FROM fabricantes
       ORDER BY idfabricante DESC`
    );

    res.json(fabricantes);
  } catch (error) {
    console.error("Error al consultar fabricantes:", error.message);
    res.status(500).json({
      error: "No se pudieron consultar los fabricantes",
      detalle: error.message
    });
  }
});

// AGREGAR FABRICANTE
router.post("/", async (req, res) => {
  try {
    const { nombre, pais, fecha_fundacion } = req.body;

    if (!nombre || !pais) {
      return res.status(400).json({
        error: "El nombre y el país son obligatorios"
      });
    }

    const [resultado] = await conexion.query(
      `INSERT INTO fabricantes
       (nombre, pais, fecha_fundacion)
       VALUES (?, ?, ?)`,
      [
        nombre.trim(),
        pais.trim(),
        fecha_fundacion || null
      ]
    );

    res.status(201).json({
      mensaje: "Fabricante agregado correctamente",
      idfabricante: resultado.insertId
    });
  } catch (error) {
    console.error("Error al agregar fabricante:", error.message);
    res.status(500).json({
      error: "No se pudo agregar el fabricante",
      detalle: error.message
    });
  }
});

// ACTUALIZAR FABRICANTE
router.put("/:id", async (req, res) => {
  try {
    const { nombre, pais, fecha_fundacion } = req.body;
    const { id } = req.params;

    if (!nombre || !pais) {
      return res.status(400).json({
        error: "El nombre y el país son obligatorios"
      });
    }

    const [resultado] = await conexion.query(
      `UPDATE fabricantes
       SET nombre = ?, pais = ?, fecha_fundacion = ?
       WHERE idfabricante = ?`,
      [
        nombre.trim(),
        pais.trim(),
        fecha_fundacion || null,
        id
      ]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        error: "Fabricante no encontrado"
      });
    }

    res.json({
      mensaje: "Fabricante actualizado correctamente"
    });
  } catch (error) {
    console.error("Error al actualizar fabricante:", error.message);
    res.status(500).json({
      error: "No se pudo actualizar el fabricante",
      detalle: error.message
    });
  }
});

// ELIMINAR FABRICANTE
router.delete("/:id", async (req, res) => {
  try {
    const [resultado] = await conexion.query(
      "DELETE FROM fabricantes WHERE idfabricante = ?",
      [req.params.id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        error: "Fabricante no encontrado"
      });
    }

    res.json({
      mensaje: "Fabricante eliminado correctamente"
    });
  } catch (error) {
    console.error("Error al eliminar fabricante:", error.message);
    res.status(500).json({
      error: "No se pudo eliminar el fabricante",
      detalle: error.message
    });
  }
});

module.exports = router;
