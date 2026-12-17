
import faceLogo from "../multimedia/face.png";
import instaLogo from "../multimedia/isnta.jpg";
import whatsLogo from "../multimedia/whatss.png";

function Redes() {

  const redesSociales = [
    {
      nombre: "Facebook",
      descripcion: "Síguenos y conoce nuestras novedades.",
      url: "https://facebook.com",
      icono: faceLogo,
      color: "#1877F2",
      fondo: "#EAF2FF",
    },
    {
      nombre: "Instagram",
      descripcion: "Descubre nuestras publicaciones y contenido.",
      url: "https://instagram.com",
      icono: instaLogo,
      color: "#C13584",
      fondo: "#FCEAF4",
    },
    {
      nombre: "WhatsApp",
      descripcion: "Comunícate con nosotros directamente.",
      url: "https://wa.me",
      icono: whatsLogo,
      color: "#20B76B",
      fondo: "#E6F8EF",
    },
  ];

  return (
    <section
      id="redes"
      className="apartado"
      style={{
        padding: "65px 5%",
        background: "#f4f7fa",
        fontFamily: "Arial, sans-serif",
      }}
    >

      {/* ENCABEZADO */}
      <div
        style={{
          textAlign: "center",
          maxWidth: "750px",
          margin: "0 auto 50px",
        }}
      >

        <span
          style={{
            color: "#079ba8",
            fontSize: "12px",
            fontWeight: "bold",
            letterSpacing: "3px",
          }}
        >
          CONECTA CON NOSOTROS
        </span>

        <h2
          style={{
            color: "#183153",
            fontSize: "clamp(28px, 4vw, 38px)",
            margin: "15px 0",
            fontWeight: "800",
          }}
        >
          Síguenos en nuestras redes
        </h2>

        <p
          style={{
            color: "#718096",
            fontSize: "16px",
            lineHeight: "1.8",
          }}
        >
          Forma parte de nuestra comunidad y mantente
          informado sobre nuestras novedades, productos
          y contenido de Farmacia Plus.
        </p>

      </div>

      {/* TARJETAS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "28px",
          maxWidth: "1050px",
          margin: "0 auto",
        }}
      >

        {redesSociales.map((red) => (

          <div
            key={red.nombre}
            style={{
              background: "#ffffff",
              padding: "38px 25px",
              borderRadius: "16px",
              textAlign: "center",
              boxShadow: "0 8px 28px rgba(24,49,83,0.07)",
              borderTop: `4px solid ${red.color}`,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}

            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 15px 35px rgba(24,49,83,0.14)";
            }}

            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 8px 28px rgba(24,49,83,0.07)";
            }}
          >

            {/* ICONO */}
            <div
              style={{
                width: "85px",
                height: "85px",
                background: red.fondo,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 23px",
              }}
            >

              <img
                src={red.icono}
                alt={red.nombre}
                style={{
                  width: "52px",
                  height: "52px",
                  objectFit: "contain",
                  borderRadius: "50%",
                }}
              />

            </div>

            {/* NOMBRE */}
            <h3
              style={{
                color: "#183153",
                fontSize: "21px",
                marginBottom: "12px",
              }}
            >
              {red.nombre}
            </h3>

            {/* DESCRIPCIÓN */}
            <p
              style={{
                color: "#718096",
                fontSize: "14px",
                lineHeight: "1.7",
                minHeight: "48px",
              }}
            >
              {red.descripcion}
            </p>

            {/* BOTÓN */}
            <a
              href={red.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                background: red.color,
                color: "#ffffff",
                padding: "13px 24px",
                borderRadius: "7px",
                marginTop: "18px",
                textDecoration: "none",
                fontSize: "12px",
                fontWeight: "bold",
                letterSpacing: "1px",
              }}
            >
              VISITAR RED →
            </a>

          </div>

        ))}

      </div>

      {/* MENSAJE INFERIOR */}
      <div
        style={{
          maxWidth: "1050px",
          margin: "55px auto 0",
          padding: "35px 20px",
          background: "linear-gradient(120deg, #102d50, #087f91)",
          borderRadius: "14px",
          textAlign: "center",
          color: "white",
        }}
      >

        <h3 style={{ fontSize: "23px", margin: "0 0 12px" }}>
          ¡Estamos más cerca de ti!
        </h3>

        <p
          style={{
            color: "#dceaf1",
            fontSize: "14px",
            lineHeight: "1.7",
            margin: 0,
          }}
        >
          Farmacia Plus · Tu salud es nuestra prioridad.
        </p>

      </div>

    </section>
  );
}

export default Redes;
