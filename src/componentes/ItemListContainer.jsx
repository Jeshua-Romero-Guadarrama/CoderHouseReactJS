function ItemListContainer({
  mensajeBienvenida,
  cursos,
  onAgregar,
  totalCursos,
  totalPrecio,
  carrito,
  onAumentar,
  onDisminuir,
  onEliminar,
  pagina,
  onNavigate,
  blog,
}) {
  const monto = totalPrecio.toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  });

  const renderInicio = () => (
    <div className="space-y-12">
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-800/60 p-8 shadow-2xl shadow-sky-500/10 ring-1 ring-slate-800/60">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div className="space-y-4">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
              🚀 Business Analytics MX
            </p>
            <h1 className="text-3xl font-bold leading-tight text-white md:text-4xl">
              {mensajeBienvenida}
            </h1>
            <p className="text-slate-300">
              Somos una consultora mexicana que combina estrategia de datos,
              analitica avanzada y diseno conductual para mover metricas de
              negocio. Acompañamos de principio a fin: descubrimiento,
              experimentacion y activacion.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate("catalogo")}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-sky-400"
              >
                Ver catalogo 📺
              </button>
              <button
                onClick={() => onNavigate("contacto")}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-slate-500"
              >
                Hablar con un asesor 🤝
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-emerald-50 shadow-lg shadow-emerald-500/20">
            <p className="text-xs uppercase tracking-[0.25em] text-emerald-200">
              Resumen de tu carrito
            </p>
            <h2 className="text-2xl font-semibold text-white">
              {totalCursos} servicio(s) seleccionado(s)
            </h2>
            <p className="text-lg font-bold text-emerald-100">{monto}</p>
            <p className="mt-2 text-sm text-emerald-100/90">
              Anade servicios del catalogo y revisa tu total aqui mismo.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-900/40">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              📚 Blog de datos
            </p>
            <h3 className="text-xl font-semibold text-white">
              Ideas y guias para tu carrera
            </h3>
          </div>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {blog.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm shadow-slate-900/30"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Blog ✍️
            </p>
              <h4 className="text-lg font-semibold text-white">{post.titulo}</h4>
              <p className="text-sm text-slate-300">{post.bajada}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCatalogo = () => (
    <div className="space-y-6" id="catalogo">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Catalogo de servicios
          </p>
          <h3 className="text-2xl font-semibold text-white">
            Servicios de datos, analytics y behavioral science
          </h3>
        </div>
        <span className="hidden rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-100 md:inline-flex">
          Nuevos grupos cada mes
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {cursos.map((curso) => (
          <article
            key={curso.id}
            className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-xl shadow-slate-900/30"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {curso.nivel} - {curso.duracion}
                </p>
                <h4 className="text-xl font-semibold text-white">
                  {curso.titulo}
                </h4>
              </div>
              <span className="rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-100">
                {curso.formato}
              </span>
            </div>

            <p className="text-sm text-slate-300">{curso.descripcion}</p>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Inversion
                </p>
                <p className="text-lg font-semibold text-white">
                  {curso.precio.toLocaleString("es-MX", {
                    style: "currency",
                    currency: "MXN",
                    maximumFractionDigits: 0,
                  })}
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-orange-400"
                onClick={() => onAgregar(curso)}
              >
                Anadir al carrito
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );

  const renderCarrito = () => (
    <div className="space-y-6" id="carrito">
      <article className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-900/40">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-white">Carrito</h3>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-200">
            {totalCursos} servicio(s)
          </span>
        </div>
        {carrito.length === 0 ? (
          <p className="mt-3 text-sm text-slate-300">
            Aun no has agregado servicios. Selecciona "Anadir al carrito" en el
            catalogo para verlos aqui.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {carrito.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between rounded-2xl border border-slate-800/70 bg-slate-900/60 px-3 py-3 text-sm text-slate-100"
              >
                <div className="space-y-1">
                  <p className="font-semibold text-white">{item.titulo}</p>
                  <p className="text-xs text-slate-400">
                    Cantidad: {item.cantidad}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-xs font-semibold text-slate-100 hover:border-slate-500"
                    onClick={() => onDisminuir(item.id)}
                    aria-label={`Disminuir ${item.titulo}`}
                  >
                    -
                  </button>
                  <button
                    type="button"
                    className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-xs font-semibold text-slate-100 hover:border-slate-500"
                    onClick={() => onAumentar(item.id)}
                    aria-label={`Aumentar ${item.titulo}`}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="rounded-lg border border-orange-500/40 bg-orange-500/10 px-2 py-1 text-xs font-semibold text-orange-100 hover:border-orange-400/60"
                    onClick={() => onEliminar(item.id)}
                    aria-label={`Eliminar ${item.titulo}`}
                  >
                    Eliminar
                  </button>
                  <p className="text-sm font-semibold text-white">
                    {(item.precio * item.cantidad).toLocaleString("es-MX", {
                      style: "currency",
                      currency: "MXN",
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-emerald-50">
          <span className="text-sm font-semibold">Total</span>
          <span className="text-base font-bold">{monto}</span>
        </div>
      </article>
    </div>
  );

  const renderContacto = () => (
    <div
      id="contacto"
      className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl shadow-slate-900/40"
    >
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Contacto
        </p>
        <h3 className="text-2xl font-semibold text-white">
          Agenda una llamada personalizada
        </h3>
        <p className="text-slate-300">
          Aclara dudas sobre rutas de aprendizaje, prerequisitos y proximas
          cohortes. Incluye guia de becas y financiamiento.
        </p>
        <ul className="space-y-2 text-sm text-slate-200">
          <li>- Consultoria rapida sobre tu perfil.</li>
          <li>- Recomendaciones de stack para tu rol.</li>
          <li>- Demo de clases y campus virtual.</li>
        </ul>
      </div>

      <div className="mt-4 rounded-2xl border border-sky-400/30 bg-sky-500/10 p-6 text-sky-50 shadow-lg shadow-sky-500/20">
        <p className="text-xs uppercase tracking-[0.25em] text-sky-200">
          Asesor asignado
        </p>
        <h4 className="text-xl font-semibold text-white">
          Jeshua Romero Guadarrama
        </h4>
        <p className="text-sm text-sky-100/90">
          Contactame para armar tu plan de estudios y acelerar tu carrera en
          datos.
        </p>
        <div className="mt-4 space-y-2 text-sm text-sky-100">
          <p>- Respuesta en menos de 24 horas.</p>
          <p>- Llamada sin costo ni compromiso.</p>
        </div>
        <a
          className="mt-4 inline-flex items-center justify-center rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-sky-400"
          href="mailto:contacto@tiendacursosdatos.com"
        >
          Escribir a Jeshua
        </a>
      </div>
    </div>
  );

  const renderBlog = () => (
    <div className="space-y-6" id="blog">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Blog de consultoria y analitica
          </p>
          <h3 className="text-2xl font-semibold text-white">
            Ideas, experimentos y aprendizajes
          </h3>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {blog.map((post) => (
          <article
            key={post.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm shadow-slate-900/30"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Articulo
            </p>
            <h4 className="text-lg font-semibold text-white">{post.titulo}</h4>
            <p className="text-sm text-slate-300">{post.bajada}</p>
          </article>
        ))}
      </div>
    </div>
  );

  if (pagina === "catalogo") return renderCatalogo();
  if (pagina === "carrito") return renderCarrito();
  if (pagina === "contacto") return renderContacto();
  if (pagina === "blog") return renderBlog();

  return renderInicio();
}

export default ItemListContainer;
