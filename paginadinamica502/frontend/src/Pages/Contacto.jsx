function Contacto() {
  return (
    <section id="contacto" className="apartado">

      <center>
        <h2>Contacto</h2>
      </center>

      <p>
        Escríbenos directamente o visítanos en nuestras
        plataformas oficiales.
      </p>



      <form
        action="https://formspree.io/f/TU_ID"
        method="POST"
      >

        <div className="form-group">
          <label htmlFor="nombre">
            Nombre Completo
          </label>

          <input
            type="text"
            id="nombre"
            name="nombre"
            placeholder="Introduce tu nombre completo"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">
            Correo Electrónico
          </label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="ejemplo@correo.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="mensaje">
            Mensaje o Solicitud
          </label>

          <textarea
            id="mensaje"
            name="mensaje"
            placeholder="¿En qué podemos ayudarte hoy?"
            required
          />
        </div>

        <button type="submit">
          Enviar Mensaje
        </button>

      </form>

     
      <div className="ubicacion">
        <h3>¿Dónde nos encontramos?</h3>

        <p>
          Encuéntranos en San Felipe del Progreso,
          Estado de México.
        </p>

        <div className="mapa-contenedor">
          <iframe
            src="https://www.google.com/maps?q=San%20Felipe%20del%20Progreso%2C%20Estado%20de%20Mexico&output=embed"
            title="Ubicación de Athletic House"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      </div>

    </section>
  );
}

export default Contacto;

