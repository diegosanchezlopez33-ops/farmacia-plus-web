

import Header from "./Components/Header.jsx";
import Footer from "./Components/Footer.jsx";

import Inicio from "./Pages/Inicio.jsx";
import Articulos from "./Pages/Articulos.jsx";
import Clientes from "./Pages/Clientes.jsx";
import Contacto from "./Pages/Contacto.jsx";
import Fabricantes from "./Pages/Fabricantes.jsx";
import Galeria from "./Pages/Galeria.jsx";
import Mision from "./Pages/Mision.jsx";
import Redes from "./Pages/Redes.jsx";
import Servicios from "./Pages/Servicios.jsx";
import SobreNosotros from "./Pages/SobreNosotros.jsx";
import Testimonios from "./Pages/Testimonios.jsx";

import "./App.css";

function App() {
  const ruta = window.location.pathname.toLowerCase();

  let contenido;

  switch (ruta) {
    case "/articulos":
      contenido = <Articulos />;
      break;
    case "/clientes":
      contenido = <Clientes />;
      break;
    case "/contacto":
      contenido = <Contacto />;
      break;
    case "/fabricantes":
      contenido = <Fabricantes />;
      break;
    case "/galeria":
      contenido = <Galeria />;
      break;
    case "/mision":
      contenido = <Mision />;
      break;
    case "/redes":
      contenido = <Redes />;
      break;
    case "/servicios":
      contenido = <Servicios />;
      break;
    case "/sobrenosotros":
      contenido = <SobreNosotros />;
      break;
    case "/testimonios":
      contenido = <Testimonios />;
      break;
    default:
      contenido = <Inicio />;
  }

  return (
    <div className="app">
      <Header />
      <main className="contenido-principal">
        {contenido}
      </main>
      <Footer />
    </div>
  );
}

export default App;
