import doc4 from "../multimedia/DOC4.jpg";
import farma1 from "../multimedia/doc3.jpg";
import farma3 from "../multimedia/doc5.jpg";
import farma4 from "../multimedia/farma4.jpg";
import farma5 from "../multimedia/farma5.jpg";
import farma6 from "../multimedia/farma6.jpg";

function Galeria() {
  const tarjetas = [
    { id: 1, titulo: "FARMACIA 01", imagen: doc4 },
    { id: 2, titulo: "FARMACIA 02", imagen: farma1 },
    { id: 3, titulo: "FARMACIA 03", imagen: farma3 },
    { id: 4, titulo: "FARMACIA 04", imagen: farma4 },
    { id: 5, titulo: "FARMACIA 05", imagen: farma5 },
    { id: 6, titulo: "FARMACIA 06", imagen: farma6 },
  ];

  const estilos = {
    seccion: {
      maxWidth: "700px",
      margin: "30px auto",
      padding: "20px 16px",
      backgroundColor: "#f3f6f4",
      borderRadius: "12px",
      fontFamily: "'Segoe UI', Roboto, Arial, sans-serif",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(2, 1fr)",
      gap: "16px",
    },
    tarjeta: {
      backgroundColor: "#ffffff",
      borderRadius: "16px",
      padding: "16px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
      textAlign: "center",
    },
    tituloTarjeta: {
      margin: "0 0 12px 0",
      fontSize: "13px",
      fontWeight: "700",
      letterSpacing: "1.5px",
      color: "#0d274d",
      textTransform: "uppercase",
    },
    imagen: {
      width: "100%",
      aspectRatio: "1 / 1",
      objectFit: "cover",
      borderRadius: "12px",
      display: "block",
    },
  };

  return (
    <section id="galeria" className="apartado" style={estilos.seccion}>
      <div style={estilos.grid}>
        {tarjetas.map((item) => (
          <div key={item.id} style={estilos.tarjeta}>
            <h3 style={estilos.tituloTarjeta}>{item.titulo}</h3>
            <img
              src={item.imagen}
              alt={item.titulo}
              style={estilos.imagen}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Galeria;
