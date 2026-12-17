
import { useState, useEffect, useCallback } from "react";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
const API_URL = `${BASE_URL}/api/fabricantes`;



function Fabricantes() {
  const [fabricantes, setFabricantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [pais, setPais] = useState("");
  const [fechaFundacion, setFechaFundacion] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const obtenerFabricantes = useCallback(async () => {
    try {
      setCargando(true);
      setError("");

      const respuesta = await fetch(API_URL);
      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.detalle || datos.error || "Error al cargar fabricantes");
      }

      if (!Array.isArray(datos)) {
        throw new Error("La respuesta del servidor no es válida");
      }

      setFabricantes(datos);
    } catch (err) {
      console.error("Error al obtener fabricantes:", err);
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    obtenerFabricantes();
  }, [obtenerFabricantes]);

  const limpiarFormulario = () => {
    setNombre("");
    setPais("");
    setFechaFundacion("");
    setEditandoId(null);
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();

    if (!nombre.trim() || !pais.trim()) {
      alert("Completa el nombre y el país.");
      return;
    }

    try {
      const respuesta = await fetch(
        editandoId !== null ? `${API_URL}/${editandoId}` : API_URL,
        {
          method: editandoId !== null ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nombre: nombre.trim(),
            pais: pais.trim(),
            fecha_fundacion: fechaFundacion || null
          })
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.detalle || datos.error || "No se pudo guardar");
      }

      alert(
        editandoId !== null
          ? "Fabricante actualizado correctamente."
          : "Fabricante agregado correctamente."
      );

      limpiarFormulario();
      await obtenerFabricantes();
    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    }
  };

  const editarFabricante = (fab) => {
    setEditandoId(fab.idfabricante);
    setNombre(fab.nombre || "");
    setPais(fab.pais || "");

    const fecha = fab.fecha_fundacion
      ? String(fab.fecha_fundacion).split("T")[0]
      : "";

    setFechaFundacion(fecha.startsWith("0000") ? "" : fecha);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminarFabricante = async (fab) => {
    if (!window.confirm(`¿Deseas eliminar a ${fab.nombre}?`)) return;

    try {
      const respuesta = await fetch(
        `${API_URL}/${fab.idfabricante}`,
        { method: "DELETE" }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.detalle || datos.error || "No se pudo eliminar");
      }

      alert("Fabricante eliminado correctamente.");
      await obtenerFabricantes();
    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    }
  };

  const filtrados = fabricantes.filter((fab) => {
    const texto = busqueda.toLowerCase().trim();

    return (
      (fab.nombre || "").toLowerCase().includes(texto) ||
      (fab.pais || "").toLowerCase().includes(texto)
    );
  });

  return (
    <section className="apartado" style={contenedor}>
      <h2 style={titulo}>Administración de Fabricantes</h2>

      <form onSubmit={manejarSubmit} style={formulario}>
        <h3 style={{ textAlign: "center" }}>
          {editandoId !== null ? "Editar fabricante" : "Agregar fabricante"}
        </h3>

        <label>Nombre del fabricante</label>
        <input
          style={estiloInput}
          type="text"
          placeholder="Nombre del fabricante"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <label>País</label>
        <input
          style={estiloInput}
          type="text"
          placeholder="País de origen"
          value={pais}
          onChange={(e) => setPais(e.target.value)}
          required
        />

        <label>Fecha de fundación</label>
        <input
          style={estiloInput}
          type="date"
          value={fechaFundacion}
          onChange={(e) => setFechaFundacion(e.target.value)}
        />

        <button style={boton} type="submit">
          {editandoId !== null ? "Actualizar fabricante" : "Agregar fabricante"}
        </button>

        {editandoId !== null && (
          <button
            style={{ ...boton, background: "#64748b" }}
            type="button"
            onClick={limpiarFormulario}
          >
            Cancelar
          </button>
        )}
      </form>

      <div style={listado}>
        <h3 style={{ textAlign: "center" }}>Fabricantes registrados</h3>

        <input
          style={buscador}
          type="search"
          placeholder="Buscar por nombre o país..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        {cargando ? (
          <p style={{ textAlign: "center" }}>Cargando fabricantes...</p>
        ) : error ? (
          <div style={{ textAlign: "center", color: "#dc2626" }}>
            <p>Error: {error}</p>
            <button style={boton} type="button" onClick={obtenerFabricantes}>
              Intentar nuevamente
            </button>
          </div>
        ) : (
          <>
            <p style={{ textAlign: "center" }}>
              Total de fabricantes: <strong>{filtrados.length}</strong>
            </p>

            <div style={{ overflowX: "auto" }}>
              <table style={tabla}>
                <thead>
                  <tr style={{ background: "#183153", color: "white" }}>
                    <th style={celda}>ID</th>
                    <th style={celda}>Nombre</th>
                    <th style={celda}>País</th>
                    <th style={celda}>Fecha de fundación</th>
                    <th style={celda}>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {filtrados.length === 0 ? (
                    <tr>
                      <td style={celda} colSpan="5">
                        No se encontraron fabricantes.
                      </td>
                    </tr>
                  ) : (
                    filtrados.map((fab) => (
                      <tr key={fab.idfabricante}>
                        <td style={celda}>{fab.idfabricante}</td>
                        <td style={celda}>{fab.nombre}</td>
                        <td style={celda}>{fab.pais}</td>
                        <td style={celda}>
                          {fab.fecha_fundacion
                            ? String(fab.fecha_fundacion).split("T")[0]
                            : "Sin fecha"}
                        </td>
                        <td style={celda}>
                          <button
                            style={{ ...boton, background: "#20a39e", margin: "3px" }}
                            type="button"
                            onClick={() => editarFabricante(fab)}
                          >
                            Editar
                          </button>

                          <button
                            style={{ ...boton, background: "#dc2626", margin: "3px" }}
                            type="button"
                            onClick={() => eliminarFabricante(fab)}
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

const contenedor = {
  padding: "25px",
  color: "#183153"
};

const titulo = {
  textAlign: "center",
  color: "#183153",
  marginBottom: "25px"
};

const formulario = {
  maxWidth: "550px",
  margin: "20px auto 35px",
  padding: "25px",
  background: "#fff",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.10)",
  display: "flex",
  flexDirection: "column",
  gap: "14px"
};

const listado = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
};

const estiloInput = {
  padding: "12px",
  border: "1px solid #cbd5e1",
  borderRadius: "7px",
  fontSize: "15px",
  width: "100%",
  boxSizing: "border-box"
};

const buscador = {
  ...estiloInput,
  maxWidth: "400px",
  display: "block",
  margin: "20px auto"
};

const boton = {
  padding: "11px 18px",
  background: "#183153",
  color: "#fff",
  border: "none",
  borderRadius: "7px",
  cursor: "pointer",
  fontWeight: "bold"
};

const tabla = {
  width: "100%",
  minWidth: "650px",
  borderCollapse: "collapse",
  textAlign: "center"
};

const celda = {
  padding: "12px",
  borderBottom: "1px solid #e2e8f0"
};

export default Fabricantes;
