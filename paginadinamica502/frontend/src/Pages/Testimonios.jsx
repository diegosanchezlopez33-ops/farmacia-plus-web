function Testimonios() {
  const experiencias = [
    {
      id: 1,
      cita: "Siempre encuentro mis medicamentos completos y el personal me explica con mucha claridad cómo tomar cada tratamiento. Se siente un trato humano y muy profesional.",
      autor: "Elena Morales",
      detalle: "Paciente frecuente · Surtido de recetas",
      iniciales: "EM",
    },
    {
      id: 2,
      cita: "La rapidez en caja y el orden de la farmacia hacen toda la diferencia cuando uno va con prisa o con niños enfermos. Precios justos y excelente orientación.",
      autor: "Roberto Domínguez",
      detalle: "Padre de familia · Cuidado infantil",
      iniciales: "RD",
    },
    {
      id: 3,
      cita: "Me ayudaron a conseguir un medicamento especializado en menos de un día y me avisaron por mensaje en cuanto llegó. Definitivamente mi farmacia de confianza.",
      autor: "Patricia Navarro",
      detalle: "Cliente verificada · Pedidos especiales",
      iniciales: "PN",
    },
  ];

  const estilos = {
    seccion: {
      maxWidth: "1000px",
      margin: "40px auto",
      padding: "40px 24px",
      fontFamily: "'Segoe UI', Roboto, Arial, sans-serif",
      color: "#1e293b",
    },
    encabezado: {
      textAlign: "center",
      maxWidth: "620px",
      margin: "0 auto 36px auto",
    },
    etiquetaSuperior: {
      display: "inline-block",
      backgroundColor: "#e0f2fe",
      color: "#0d274d",
      fontSize: "12px",
      fontWeight: "700",
      letterSpacing: "1px",
      textTransform: "uppercase",
      padding: "5px 14px",
      borderRadius: "20px",
      marginBottom: "10px",
    },
    titulo: {
      fontSize: "28px",
      color: "#0d274d",
      margin: "0 0 10px 0",
    },
    subtitulo: {
      fontSize: "15px",
      color: "#64748b",
      margin: 0,
      lineHeight: "1.6",
    },
    gridTarjetas: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "24px",
    },
    tarjeta: {
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      padding: "28px 24px",
      border: "1px solid #e2e8f0",
      borderTop: "4px solid #0d274d",
      boxShadow: "0 4px 12px rgba(13, 39, 77, 0.06)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    },
    comillas: {
      fontSize: "42px",
      lineHeight: "1",
      color: "#0d274d",
      opacity: 0.25,
      fontFamily: "Georgia, serif",
      marginBottom: "8px",
    },
    textoCita: {
      fontSize: "15px",
      lineHeight: "1.65",
      color: "#334155",
      fontStyle: "italic",
      margin: "0 0 24px 0",
    },
    pieAutor: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      borderTop: "1px solid #f1f5f9",
      paddingTop: "16px",
    },
    avatar: {
      width: "42px",
      height: "42px",
      borderRadius: "50%",
      backgroundColor: "#0d274d",
      color: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "600",
      fontSize: "14px",
      flexShrink: 0,
    },
  };

  return (
    <section id="testimonios" className="apartado" style={estilos.seccion}>
      <div style={estilos.encabezado}>
        <span style={estilos.etiquetaSuperior}>Experiencias Reales</span>
        <h2 style={estilos.titulo}>Testimonios de nuestros pacientes</h2>
        <p style={estilos.subtitulo}>
          La confianza de quienes cuidan su salud con nosotros es nuestra mejor carta de presentación.
        </p>
      </div>

      <div style={estilos.gridTarjetas}>
        {experiencias.map((item) => (
          <article key={item.id} style={estilos.tarjeta}>
            <div>
              <div style={estilos.comillas}>“</div>
              <p style={estilos.textoCita}>{item.cita}</p>
            </div>

            <div style={estilos.pieAutor}>
              <div style={estilos.avatar}>{item.iniciales}</div>
              <div>
                <div style={{ fontWeight: "600", fontSize: "15px", color: "#0d274d" }}>
                  {item.autor}
                </div>
                <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>
                  {item.detalle}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonios;
