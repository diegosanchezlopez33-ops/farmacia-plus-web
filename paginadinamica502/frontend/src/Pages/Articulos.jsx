
import { useState, useEffect } from "react";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
const API_URL = `${BASE_URL}/api/articulos`;

function Articulos() {
  const [articulos, setArticulos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [fabricante, setFabricante] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // CONSULTAR ARTICULOS DE MYSQL
  const obtenerArticulos = async () => {
    try {
      setCargando(true);
      setError("");

      const respuesta = await fetch(API_URL);

      if (!respuesta.ok) {
        throw new Error("Error al consultar los artículos");
      }

      const datos = await respuesta.json();

      if (!Array.isArray(datos)) {
        throw new Error("La API no devolvió una lista de artículos");
      }

      setArticulos(datos);
    } catch (error) {
      console.error("Error:", error);
      setError("No se pudieron cargar los artículos. Revisa el backend.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerArticulos();
  }, []);

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setFabricante("");
    setEditandoId(null);
  };

  // AGREGAR O ACTUALIZAR
  const guardarArticulo = async (e) => {
    e.preventDefault();

    if (!nombre.trim() || precio === "" || !fabricante.trim()) {
      alert("Completa todos los campos");
      return;
    }

    const articulo = {
      nombre: nombre.trim(),
      precio: Number(precio),
      fabricante: fabricante.trim(),
    };

    try {
      const url = editandoId
        ? `${API_URL}/${editandoId}`
        : API_URL;

      const respuesta = await fetch(url, {
        method: editandoId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(articulo),
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo guardar el artículo");
      }

      limpiarFormulario();
      await obtenerArticulos();
    } catch (error) {
      console.error(error);
      alert("Error al guardar. Revisa la conexión con el backend.");
    }
  };

  // PREPARAR EDICION
  const editarArticulo = (articulo) => {
    setNombre(articulo.nombre);
    setPrecio(articulo.precio);
    setFabricante(articulo.fabricante);
    setEditandoId(articulo.idarticulo);
  };

  // ELIMINAR
  const eliminarArticulo = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este artículo?")) {
      return;
    }

    try {
      const respuesta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo eliminar");
      }

      await obtenerArticulos();
    } catch (error) {
      console.error(error);
      alert("Error al eliminar el artículo");
    }
  };

  // BUSCADOR
  const articulosFiltrados = articulos.filter((articulo) =>
    `${articulo.nombre} ${articulo.fabricante}`
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );

  return (
    <div style={estilos.contenedor}>
      <h1 style={estilos.titulo}>Gestión de artículos</h1>
      <p style={estilos.subtitulo}>
        FARMACIA PLUS | Inventario conectado a MySQL
      </p>

      <form onSubmit={guardarArticulo} style={estilos.formulario}>
        <h2>{editandoId ? "Editar artículo" : "Agregar artículo"}</h2>

        <input
          style={estilos.input}
          type="text"
          placeholder="Nombre del artículo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          style={estilos.input}
          type="number"
          min="0"
          step="0.01"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />

        <input
          style={estilos.input}
          type="text"
          placeholder="Fabricante"
          value={fabricante}
          onChange={(e) => setFabricante(e.target.value)}
        />

        <div style={estilos.botones}>
          <button style={estilos.guardar} type="submit">
            {editandoId ? "Actualizar" : "Guardar artículo"}
          </button>

          {editandoId && (
            <button
              style={estilos.cancelar}
              type="button"
              onClick={limpiarFormulario}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div style={estilos.lista}>
        <h2>Artículos registrados en la base de datos</h2>

        <input
          style={estilos.busqueda}
          type="text"
          placeholder="Buscar por artículo o fabricante..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <button
          style={estilos.actualizar}
          onClick={obtenerArticulos}
          type="button"
        >
          Actualizar lista
        </button>

        {cargando ? (
          <p>Cargando artículos...</p>
        ) : error ? (
          <div>
            <p style={{ color: "red" }}>{error}</p>
            <button onClick={obtenerArticulos}>Intentar nuevamente</button>
          </div>
        ) : articulosFiltrados.length === 0 ? (
          <p>No hay artículos para mostrar.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={estilos.tabla}>
              <thead>
                <tr>
                  <th style={estilos.th}>ID</th>
                  <th style={estilos.th}>Artículo</th>
                  <th style={estilos.th}>Precio</th>
                  <th style={estilos.th}>Fabricante</th>
                  <th style={estilos.th}>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {articulosFiltrados.map((articulo) => (
                  <tr key={articulo.idarticulo}>
                    <td style={estilos.td}>
                      {articulo.idarticulo}
                    </td>
                    <td style={estilos.td}>
                      {articulo.nombre}
                    </td>
                    <td style={estilos.td}>
                      ${Number(articulo.precio).toFixed(2)}
                    </td>
                    <td style={estilos.td}>
                      {articulo.fabricante}
                    </td>
                    <td style={estilos.td}>
                      <button
                        style={estilos.editar}
                        onClick={() => editarArticulo(articulo)}
                      >
                        Editar
                      </button>

                      <button
                        style={estilos.eliminar}
                        onClick={() =>
                          eliminarArticulo(articulo.idarticulo)
                        }
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p style={estilos.total}>
          Total de artículos: {articulos.length}
        </p>
      </div>
    </div>
  );
}

const estilos = {
  contenedor: {
    maxWidth: "1100px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    color: "#183153",
  },
  titulo: {
    textAlign: "center",
    color: "#183153",
  },
  subtitulo: {
    textAlign: "center",
    color: "#60758a",
    marginBottom: "30px",
  },
  formulario: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
    marginBottom: "30px",
  },
  input: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    margin: "12px 0",
    border: "1px solid #ccd6e0",
    borderRadius: "7px",
    fontSize: "15px",
  },
  botones: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  guardar: {
    background: "#087e8b",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "7px",
    cursor: "pointer",
  },
  cancelar: {
    background: "#64748b",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "7px",
    cursor: "pointer",
  },
  lista: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
  },
  busqueda: {
    padding: "12px",
    width: "100%",
    boxSizing: "border-box",
    border: "1px solid #ccd6e0",
    borderRadius: "7px",
    marginBottom: "12px",
  },
  actualizar: {
    background: "#183153",
    color: "white",
    padding: "10px 18px",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    marginBottom: "15px",
  },
  tabla: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px",
  },
  th: {
    background: "#183153",
    color: "white",
    padding: "13px",
    textAlign: "left",
  },
  td: {
    padding: "13px",
    borderBottom: "1px solid #e2e8f0",
  },
  editar: {
    background: "#e6a23c",
    color: "white",
    border: "none",
    padding: "8px 10px",
    borderRadius: "5px",
    cursor: "pointer",
    marginRight: "5px",
  },
  eliminar: {
    background: "#dc3545",
    color: "white",
    border: "none",
    padding: "8px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  total: {
    textAlign: "right",
    fontWeight: "bold",
    marginTop: "20px",
  },
};

export default Articulos;
