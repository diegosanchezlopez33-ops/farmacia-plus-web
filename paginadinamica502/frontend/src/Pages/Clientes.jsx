import { useState } from "react";

function Clientes() {
  const [utiles, setUtiles] = useState({});

  const marcarUtil = (id) => {
    setUtiles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resenas = [
    {
      id: 1,
      nombre: "María González",
      inicial: "M",
      color: "#1a73e8",
      estrellas: 5,
      fecha: "10 de diciembre de 2026",
      titulo: "Atención personalizada",
      comentario:
        "Nos esforzamos por brindar un trato amable, respetuoso y responsable. Excelente servicio en todo momento, me explicaron cada medicamento con mucha paciencia.",
      votosBase: 14,
    },
    {
      id: 2,
      nombre: "Carlos Mendoza",
      inicial: "C",
      color: "#0b8043",
      estrellas: 5,
      fecha: "2 de diciembre de 2026",
      titulo: "Compromiso con nuestros clientes",
      comentario:
        "Una experiencia de compra sencilla y satisfactoria. Encontré todos los artículos que buscaba a muy buen precio y sin hacer filas largas.",
      votosBase: 9,
    },
    {
      id: 3,
      nombre: "Ana Sofía Ramírez",
      inicial: "A",
      color: "#8e24aa",
      estrellas: 5,
      fecha: "25 de noviembre de 2026",
      titulo: "Tu confianza nos importa",
      comentario:
        "Se nota el compromiso con las personas que visitamos la farmacia. Sin duda mi lugar de confianza para el cuidado de la salud de mi familia.",
      votosBase: 11,
    },
  ];

  const barras = [
    { estrella: 5, porcentaje: "86%" },
    { estrella: 4, porcentaje: "10%" },
    { estrella: 3, porcentaje: "3%" },
    { estrella: 2, porcentaje: "1%" },
    { estrella: 1, porcentaje: "0%" },
  ];

  const estilos = {
    contenedor: {
      maxWidth: "850px",
      margin: "40px auto",
      padding: "24px",
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      boxShadow: "0 2px 10px rgba(0, 0, 0, 0.08)",
      fontFamily: "'Segoe UI', Roboto, Arial, sans-serif",
      color: "#202124",
    },
    encabezado: {
      borderBottom: "1px solid #e8eaed",
      paddingBottom: "20px",
      marginBottom: "24px",
    },
    resumenGrid: {
      display: "flex",
      flexWrap: "wrap",
      gap: "32px",
      alignItems: "center",
      marginTop: "16px",
    },
    numeroGrande: {
      fontSize: "52px",
      fontWeight: "600",
      lineHeight: "1",
      color: "#202124",
    },
    estrellasVerdes: {
      color: "#01875f",
      fontSize: "18px",
      letterSpacing: "2px",
      margin: "6px 0",
    },
    barrasContenedor: {
      flex: 1,
      minWidth: "220px",
    },
    filaBarra: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "4px",
      fontSize: "12px",
      color: "#5f6368",
    },
    fondoBarra: {
      flex: 1,
      height: "8px",
      backgroundColor: "#e8eaed",
      borderRadius: "4px",
      overflow: "hidden",
    },
    tarjetaResena: {
      borderBottom: "1px solid #f1f3f4",
      paddingBottom: "20px",
      marginBottom: "20px",
    },
    usuarioFila: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "8px",
    },
    avatar: (bg) => ({
      width: "36px",
      height: "36px",
      borderRadius: "50%",
      backgroundColor: bg,
      color: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "600",
      fontSize: "15px",
    }),
    botonUtil: (activo) => ({
      padding: "5px 14px",
      borderRadius: "16px",
      border: activo ? "1px solid #01875f" : "1px solid #dadce0",
      backgroundColor: activo ? "#e6f4ea" : "#ffffff",
      color: activo ? "#01875f" : "#5f6368",
      fontSize: "12px",
      cursor: "pointer",
      fontWeight: "500",
    }),
  };

  return (
    <section id="clientes" className="apartado" style={estilos.contenedor}>
      {/* Encabezado estilo Google Play Store */}
      <div style={estilos.encabezado}>
        <h2 style={{ margin: "0 0 6px 0", fontSize: "22px", color: "#0d274d" }}>
          Calificaciones y opiniones de Nuestros Clientes
        </h2>
        <p style={{ margin: 0, color: "#5f6368", fontSize: "14px" }}>
          Nuestros clientes son una parte fundamental de nuestra farmacia.
        </p>

        {/* Bloque de puntuación general + barras */}
        <div style={estilos.resumenGrid}>
          <div style={{ textAlign: "center" }}>
            <div style={estilos.numeroGrande}>4.8</div>
            <div style={estilos.estrellasVerdes}>★★★★★</div>
            <div style={{ fontSize: "12px", color: "#5f6368" }}>
              1,248 opiniones verificadas
            </div>
          </div>

          <div style={estilos.barrasContenedor}>
            {barras.map((item) => (
              <div key={item.estrella} style={estilos.filaBarra}>
                <span style={{ width: "10px" }}>{item.estrella}</span>
                <div style={estilos.fondoBarra}>
                  <div
                    style={{
                      width: item.porcentaje,
                      height: "100%",
                      backgroundColor: "#01875f",
                      borderRadius: "4px",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lista de comentarios individuales */}
      <div>
        {resenas.map((item) => {
          const esUtil = !!utiles[item.id];
          const totalVotos = item.votosBase + (esUtil ? 1 : 0);

          return (
            <div key={item.id} style={estilos.tarjetaResena}>
              <div style={estilos.usuarioFila}>
                <div style={estilos.avatar(item.color)}>{item.inicial}</div>
                <div>
                  <div style={{ fontWeight: "500", fontSize: "14px" }}>
                    {item.nombre}
                  </div>
                  <div style={{ fontSize: "12px", color: "#5f6368" }}>
                    <span style={{ color: "#01875f", marginRight: "8px" }}>
                      {"★".repeat(item.estrellas)}
                    </span>
                    {item.fecha}
                  </div>
                </div>
              </div>

              <h4 style={{ margin: "6px 0 4px 0", fontSize: "15px", color: "#202124" }}>
                {item.titulo}
              </h4>
              <p style={{ margin: "0 0 12px 0", fontSize: "14px", lineHeight: "1.5", color: "#3c4043" }}>
                {item.comentario}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "12px", color: "#5f6368" }}>
                <span>A {totalVotos} personas les resultó útil</span>
                <button
                  type="button"
                  onClick={() => marcarUtil(item.id)}
                  style={estilos.botonUtil(esUtil)}
                >
                  {esUtil ? "✓ Útil" : "Sí"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Clientes;
