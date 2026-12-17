
function Footer() {
  return (
    <footer id="legal" className="bg-green-900 text-white text-center py-8 px-6">
      <h2 className="text-xl font-bold mb-2">
        FARMACIA PLUS
      </h2>

      <p className="text-green-100">
        Tu salud es nuestra prioridad.
      </p>

      <p className="text-sm text-green-200 mt-4">
        © {new Date().getFullYear()} FARMACIA PLUS. Todos los derechos reservados.
      </p>

      <p className="text-sm mt-3">
        Aviso de privacidad: protegemos la información de nuestros clientes.
      </p>
    </footer>
  );
}

export default Footer;
