
import videoFarmacia from "../multimedia/video.mp4";

function Inicio() {
  return (
    <section
      id="inicio"
      style={{
        background: "#f4f7fa",
        fontFamily: "Arial, sans-serif",
        color: "#183153",
        padding: "25px 5%",
      }}
    >

      {/* PORTADA */}
      <div
        style={{
          background: "linear-gradient(120deg, #102d50, #087f91)",
          borderRadius: "18px",
          padding: "65px 7%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "35px",
          color: "white",
          boxShadow: "0 12px 30px rgba(16,45,80,0.15)",
        }}
      >

        <div style={{ flex: "1 1 350px" }}>

          <span
            style={{
              color: "#65e0d8",
              fontSize: "12px",
              fontWeight: "bold",
              letterSpacing: "3px",
            }}
          >
            BIENVENIDO A FARMACIA PLUS
          </span>

          <h1
            style={{
              fontSize: "clamp(38px, 5vw, 62px)",
              lineHeight: "1.12",
              margin: "22px 0",
              fontWeight: "800",
            }}
          >
            Tu salud,
            <br />
            nuestra mayor
            <br />
            prioridad.
          </h1>

          <p
            style={{
              color: "#dceaf1",
              fontSize: "16px",
              lineHeight: "1.8",
              maxWidth: "480px",
            }}
          >
            Descubre una nueva experiencia de cuidado.
            Encuentra productos para tu salud, higiene
            personal y bienestar familiar.
          </p>

          <a
            href="#articulos"
            style={{
              display: "inline-block",
              background: "#48d1c7",
              color: "#102d50",
              padding: "15px 25px",
              borderRadius: "6px",
              marginTop: "20px",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "12px",
              letterSpacing: "1px",
            }}
          >
            EXPLORAR PRODUCTOS →
          </a>

        </div>

        {/* ELEMENTO DECORATIVO */}
        <div
          style={{
            flex: "0 1 240px",
            height: "240px",
            border: "2px solid rgba(255,255,255,0.25)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255,255,255,0.07)",
            margin: "auto",
          }}
        >
          <span
            style={{
              fontSize: "170px",
              fontWeight: "200",
              color: "#ffffff",
            }}
          >
            +
          </span>
        </div>

      </div>

      {/* PRESENTACIÓN */}
      <div
        style={{
          textAlign: "center",
          maxWidth: "800px",
          margin: "75px auto 45px",
        }}
      >

        <span
          style={{
            color: "#079ba8",
            fontWeight: "bold",
            fontSize: "12px",
            letterSpacing: "3px",
          }}
        >
          CONOCE FARMACIA PLUS
        </span>

        <h2
          style={{
            fontSize: "34px",
            color: "#183153",
            margin: "15px 0",
          }}
        >
          Cuidamos lo que más importa
        </h2>

        <p
          style={{
            color: "#718096",
            fontSize: "16px",
            lineHeight: "1.9",
          }}
        >
          Somos una farmacia comprometida con el bienestar
          de las familias. Queremos ofrecerte diferentes
          opciones para el cuidado personal, la higiene
          y la salud.
        </p>

      </div>

      {/* VIDEO */}
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto 75px",
          background: "white",
          padding: "15px",
          borderRadius: "15px",
          boxShadow: "0 10px 35px rgba(24,49,83,0.10)",
        }}
      >

        <div style={{ padding: "15px 15px 22px" }}>

          <span
            style={{
              color: "#079ba8",
              fontSize: "11px",
              fontWeight: "bold",
              letterSpacing: "3px",
            }}
          >
            NUESTRA FARMACIA
          </span>

          <h2
            style={{
              fontSize: "27px",
              color: "#183153",
              margin: "10px 0",
            }}
          >
            Conoce más sobre nosotros
          </h2>

          <p style={{ color: "#718096", lineHeight: "1.6" }}>
            Trabajamos para brindarte opciones de cuidado
            y bienestar para toda tu familia.
          </p>

        </div>

        <video
          src={videoFarmacia}
          controls
          muted
          loop
          playsInline
          preload="metadata"
          style={{
            width: "100%",
            maxHeight: "500px",
            display: "block",
            borderRadius: "10px",
            background: "#102d50",
          }}
        />

      </div>

      {/* TARJETAS DE SERVICIOS */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "35px",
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
          FARMACIA PLUS
        </span>

        <h2 style={{ fontSize: "30px", marginTop: "12px" }}>
          Todo para tu bienestar
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "22px",
          maxWidth: "1100px",
          margin: "0 auto 75px",
        }}
      >

        {[
          {
            icono: "✚",
            titulo: "Cuidado de la salud",
            texto: "Productos para apoyar el cuidado de tu salud.",
          },
          {
            icono: "♡",
            titulo: "Bienestar familiar",
            texto: "Opciones para el cuidado de toda la familia.",
          },
          {
            icono: "✧",
            titulo: "Higiene personal",
            texto: "Artículos esenciales para tu cuidado diario.",
          },
        ].map((item, index) => (

          <div
            key={index}
            style={{
              background: "white",
              padding: "35px 22px",
              textAlign: "center",
              borderRadius: "12px",
              boxShadow: "0 6px 22px rgba(24,49,83,0.07)",
              borderBottom: "4px solid #16b8b5",
            }}
          >

            <div
              style={{
                width: "65px",
                height: "65px",
                borderRadius: "50%",
                background: "#e5f6f7",
                color: "#079ba8",
                fontSize: "35px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
              }}
            >
              {item.icono}
            </div>

            <h3 style={{ color: "#183153", fontSize: "18px" }}>
              {item.titulo}
            </h3>

            <p
              style={{
                color: "#718096",
                fontSize: "14px",
                lineHeight: "1.7",
              }}
            >
              {item.texto}
            </p>

          </div>

        ))}

      </div>

      {/* MENSAJE FINAL */}
      <div
        style={{
          background: "#e5f1f5",
          padding: "45px 20px",
          borderRadius: "14px",
          textAlign: "center",
          marginBottom: "25px",
        }}
      >

        <h2 style={{ color: "#183153", fontSize: "28px" }}>
          FARMACIA PLUS
        </h2>

        <p style={{ color: "#079ba8", fontWeight: "bold" }}>
          Tu salud es nuestra prioridad.
        </p>

        <p style={{ color: "#718096" }}>
          Gracias por formar parte de nuestra comunidad.
        </p>

      </div>

    </section>
  );
}

export default Inicio;
