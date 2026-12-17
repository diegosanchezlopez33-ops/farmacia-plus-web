import { useState } from "react";
import logoFarma from "../multimedia/Logotipofarma.png";
import fondoDoc from "../multimedia/doc3.jpg";

function Header() {
  const [mostrar, setMostrar] = useState(false);

  const enlaces = [
    ["Inicio", "/"],
    ["Nosotros", "/sobrenosotros"],
    ["Misión y visión", "/mision"],
    ["Servicios", "/servicios"],
    ["Clientes", "/clientes"],
    ["Galería", "/galeria"],
    ["Testimonios", "/testimonios"],
    ["Contacto", "/contacto"],
    ["Redes", "/redes"],
  ];

  const estiloHeader = {
    backgroundImage: `linear-gradient(rgba(13, 39, 77, 0.80), rgba(13, 39, 77, 0.80)), url(${fondoDoc})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  return (
    <header className="encabezado" style={estiloHeader}>
      <div className="header-contenedor">
        <a href="/" className="logo-farmacia">
          <img
            src={logoFarma}
            alt="Logotipo Farmacia Plus"
            className="logo-icono"
          />

          <div>
            <h1>FARMACIA PLUS</h1>
            <p>Tu salud es nuestra prioridad</p>
          </div>
        </a>

        <nav className="menu-principal">
          {enlaces.map(([nombre, enlace]) => (
            <a href={enlace} key={enlace}>
              {nombre}
            </a>
          ))}

          <div className="administracion">
            <button
              onClick={() => setMostrar(!mostrar)}
              className="boton-admin"
            >
              Administración ▼
            </button>

            {mostrar && (
              <div className="menu-desplegable">
                <a href="/fabricantes" onClick={() => setMostrar(false)}>
                  Fabricantes
                </a>

                <a href="/articulos" onClick={() => setMostrar(false)}>
                  Artículos
                </a>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;

