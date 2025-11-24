import CartWidget from "./CartWidget";

function NavBar({ totalCursos, totalPrecio, onNavigate, paginaActual }) {
  const enlaces = [
    { etiqueta: "Inicio", id: "inicio" },
    { etiqueta: "Catalogo", id: "catalogo" },
    { etiqueta: "Blog", id: "blog" },
    { etiqueta: "Carrito", id: "carrito" },
    { etiqueta: "Contacto", id: "contacto" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-400/40 bg-sky-500/15 text-lg font-bold text-sky-200">
            🤖
          </span>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Consultora de Analitica
            </p>
            <p className="text-lg font-semibold text-white">
              Business Analytics MX
            </p>
          </div>
        </div>

        <nav aria-label="Navegacion principal" className="hidden md:block">
          <ul className="flex items-center gap-3 text-sm font-medium">
            {enlaces.map((enlace) => (
              <li key={enlace.id}>
                <button
                  className={`rounded-xl px-4 py-2 transition ${
                    paginaActual === enlace.id
                      ? "bg-slate-800 text-white"
                      : "text-slate-200 hover:bg-slate-800 hover:text-white"
                  }`}
                  type="button"
                  onClick={() => onNavigate(enlace.id)}
                >
                  {enlace.etiqueta}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <CartWidget totalCursos={totalCursos} totalPrecio={totalPrecio} />
        </div>
      </div>
    </header>
  );
}

export default NavBar;
