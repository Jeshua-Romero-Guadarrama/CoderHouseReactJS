import { useMemo, useState } from "react";
import "./App.css";
import NavBar from "./componentes/NavBar";
import ItemListContainer from "./componentes/ItemListContainer";

const cursos = [
  // Behavioral science y diseno conductual
  {
    id: "investigacion-comportamiento",
    titulo: "Investigacion del comportamiento",
    descripcion:
      "Analizamos decisiones de usuarios/consumidores y barreras clave con metodos cualitativos y cuantitativos.",
    nivel: "Servicio especializado",
    duracion: "Proyecto a medida",
    formato: "Consultoria + research",
    precio: 68000,
  },
  {
    id: "barreras-comportamiento",
    titulo: "Diagnostico de barreras",
    descripcion:
      "Mapeamos fricciones y sesgos cognitivos que limitan conversion, adherencia o retencion.",
    nivel: "Servicio especializado",
    duracion: "4 semanas",
    formato: "Consultoria",
    precio: 52000,
  },
  {
    id: "nudges",
    titulo: "Diseno de intervenciones (nudges)",
    descripcion:
      "Arquitectura de eleccion, incentivos y mensajes persuasivos para guiar decisiones clave.",
    nivel: "Servicio avanzado",
    duracion: "6 semanas",
    formato: "Consultoria + diseno",
    precio: 78000,
  },
  {
    id: "evaluacion-experimental",
    titulo: "Evaluacion experimental / A-B testing",
    descripcion:
      "Disenamos y ejecutamos experimentos controlados para medir impacto en conversion y engagement.",
    nivel: "Servicio profesional",
    duracion: "4 semanas",
    formato: "Consultoria + setup",
    precio: 49000,
  },
  {
    id: "psicologia-producto",
    titulo: "Psicologia aplicada a producto",
    descripcion:
      "UX basada en sesgos cognitivos, mensajes y arquitectura de eleccion para mejorar experiencia.",
    nivel: "Servicio profesional",
    duracion: "5 semanas",
    formato: "Consultoria",
    precio: 53000,
  },
  {
    id: "auditoria-conductual",
    titulo: "Auditoria conductual",
    descripcion:
      "Auditoria integral de journeys, procesos y comunicacion para detectar mejoras conductuales.",
    nivel: "Servicio ejecutivo",
    duracion: "3 semanas",
    formato: "Assessment",
    precio: 42000,
  },
  {
    id: "cambio-habitos",
    titulo: "Programas de cambio de habitos",
    descripcion:
      "Diseno de incentivos y recompensas para adherencia, salud financiera o bienestar.",
    nivel: "Servicio especializado",
    duracion: "8 semanas",
    formato: "Consultoria + piloto",
    precio: 64000,
  },
  {
    id: "behavioral-politicas",
    titulo: "Behavioral en politicas publicas",
    descripcion:
      "Intervenciones conductuales para programas publicos y cultura organizacional.",
    nivel: "Servicio especializado",
    duracion: "Proyecto a medida",
    formato: "Consultoria",
    precio: 72000,
  },
  {
    id: "behavioral-capacitacion",
    titulo: "Capacitacion en behavioral science",
    descripcion:
      "Talleres y formacion para equipos en diseno conductual, nudges y experimentacion.",
    nivel: "Formacion",
    duracion: "Programa segun equipo",
    formato: "Workshops en vivo",
    precio: 38000,
  },
  {
    id: "culture-behavior",
    titulo: "Cultura y riesgos conductuales",
    descripcion:
      "Identificamos riesgos conductuales en organizaciones y diseno de programas de mejora cultural.",
    nivel: "Servicio ejecutivo",
    duracion: "5 semanas",
    formato: "Consultoria",
    precio: 56000,
  },
  {
    id: "finanzas-conductual",
    titulo: "Productos financieros conductuales",
    descripcion:
      "Disenamos productos financieros aplicando economia conductual para decision y adherencia.",
    nivel: "Servicio especializado",
    duracion: "6 semanas",
    formato: "Consultoria",
    precio: 67000,
  },
  {
    id: "journey-decision",
    titulo: "Modelos de decision en journeys",
    descripcion:
      "Modelamos puntos criticos del journey del cliente para mejorar conversion y satisfaccion.",
    nivel: "Servicio profesional",
    duracion: "4 semanas",
    formato: "Consultoria",
    precio: 45000,
  },
  // Estrategia de datos y analitica
  {
    id: "estrategia-datos",
    titulo: "Estrategia de datos y analitica",
    descripcion:
      "Definimos vision, roadmap y casos de uso prioritarios para capturar valor con datos.",
    nivel: "Servicio ejecutivo",
    duracion: "4 semanas",
    formato: "Consultoria",
    precio: 65000,
  },
  {
    id: "gobierno-datos",
    titulo: "Gobierno y calidad de datos",
    descripcion:
      "Politicas de calidad, catalogo, lineage y controles para decisiones confiables.",
    nivel: "Servicio especializado",
    duracion: "8 semanas",
    formato: "Consultoria",
    precio: 72000,
  },
  {
    id: "integracion-arquitectura",
    titulo: "Integracion y arquitectura analitica",
    descripcion:
      "Ingestion, orquestacion y arquitectura moderna con lakes/warehouses y pipelines robustos.",
    nivel: "Servicio avanzado",
    duracion: "Proyecto a medida",
    formato: "Consultoria + delivery",
    precio: 89000,
  },
  {
    id: "bi-reporting",
    titulo: "Automatizacion de BI y reporting",
    descripcion:
      "Implementacion de Power BI, Tableau o Looker; dashboards, alertas y KPI accionables.",
    nivel: "Servicio profesional",
    duracion: "6 semanas",
    formato: "Consultoria + capacitacion",
    precio: 58000,
  },
  {
    id: "modelos-analiticos",
    titulo: "Modelos estadisticos y predictivos",
    descripcion:
      "Analisis descriptivo, diagnostico y prescriptivo; ML para puntos criticos del journey.",
    nivel: "Servicio especializado",
    duracion: "8 semanas",
    formato: "Consultoria + acompanamiento",
    precio: 76000,
  },
  {
    id: "madurez-analitica",
    titulo: "Diagnostico de madurez analitica",
    descripcion:
      "Evaluacion integral de capacidades, KPIs, procesos y cultura de datos.",
    nivel: "Servicio ejecutivo",
    duracion: "3 semanas",
    formato: "Assessment",
    precio: 42000,
  },
  {
    id: "plataformas-datos",
    titulo: "Plataformas de datos",
    descripcion:
      "Implementacion de data lakes/warehouses y activacion de datos para analitica avanzada.",
    nivel: "Servicio avanzado",
    duracion: "Proyecto a medida",
    formato: "Consultoria + implementacion",
    precio: 98000,
  },
  {
    id: "marketing-analytics",
    titulo: "Analitica de marketing y ventas",
    descripcion:
      "Segmentacion, comportamiento de clientes y optimizacion de conversion con datos.",
    nivel: "Servicio profesional",
    duracion: "6 semanas",
    formato: "Consultoria",
    precio: 54000,
  },
  {
    id: "forecast-finanzas",
    titulo: "Analisis financiero y forecast",
    descripcion:
      "Modelos financieros, pronosticos y optimizacion de recursos basada en datos.",
    nivel: "Servicio profesional",
    duracion: "5 semanas",
    formato: "Consultoria",
    precio: 56000,
  },
  {
    id: "tiempo-real",
    titulo: "Analitica en tiempo real",
    descripcion:
      "Alertas, monitoreo y sistemas de decision en tiempo real para procesos criticos.",
    nivel: "Servicio avanzado",
    duracion: "Proyecto a medida",
    formato: "Consultoria + delivery",
    precio: 90000,
  },
  {
    id: "transformacion-digital",
    titulo: "Transformacion digital basada en datos",
    descripcion:
      "Consultoria integral para modernizar procesos, cultura y stack tecnologico.",
    nivel: "Servicio ejecutivo",
    duracion: "8 semanas",
    formato: "Consultoria",
    precio: 82000,
  },
  {
    id: "capacitacion-analytics",
    titulo: "Capacitacion en analitica y BI",
    descripcion:
      "Formacion en analitica, BI, cultura de datos y experimentacion para equipos internos.",
    nivel: "Formacion",
    duracion: "Programa segun equipo",
    formato: "Workshops en vivo",
    precio: 36000,
  },
  {
    id: "soporte-operacional",
    titulo: "Soporte operacional de analitica",
    descripcion:
      "Equipo extendido para asegurar continuidad, calidad y mejoras continuas en analitica.",
    nivel: "Servicio profesional",
    duracion: "Retainer mensual",
    formato: "Soporte continuo",
    precio: 45000,
  },
];

function App() {
  const [carrito, setCarrito] = useState([]);
  const [pagina, setPagina] = useState("inicio");

  const agregarAlCarrito = (curso) => {
    setCarrito((prev) => {
      const existente = prev.find((item) => item.id === curso.id);
      if (existente) {
        return prev.map((item) =>
          item.id === curso.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: curso.id,
          titulo: curso.titulo,
          precio: curso.precio,
          cantidad: 1,
        },
      ];
    });
  };

  const aumentarCantidad = (id) => {
    setCarrito((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
      )
    );
  };

  const disminuirCantidad = (id) => {
    setCarrito((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, cantidad: Math.max(0, item.cantidad - 1) }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  };

  const { totalCursos, totalPrecio } = useMemo(() => {
    const totalCursos = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    const totalPrecio = carrito.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );
    return { totalCursos, totalPrecio };
  }, [carrito]);

  const blog = [
    { id: "blog-estrategia-datos", titulo: "Estrategia de datos en 90 dias", bajada: "Como priorizar casos de uso y roadmap accionable." },
    { id: "blog-gobierno", titulo: "Gobierno de datos pragmatica", bajada: "Lineage, calidad y ownership sin burocracia." },
    { id: "blog-barreras", titulo: "Barreras conductuales en conversion", bajada: "Detecta fricciones y sesgos en tu funnel." },
    { id: "blog-nudges", titulo: "Nudges en productos digitales", bajada: "Intervenciones simples que elevan la adherencia." },
    { id: "blog-ab-testing", titulo: "A/B testing bien hecho", bajada: "Diseno, poder estadistico y decisiones confiables." },
    { id: "blog-analytics-stack", titulo: "Stack analitico moderno", bajada: "Arquitectura base para BI y ML escalable." },
    { id: "blog-kpis", titulo: "KPIs que mueven el negocio", bajada: "Evita metricas vanity y mide lo que importa." },
    { id: "blog-mlops", titulo: "MLOps sin dolor", bajada: "Versionado, CI/CD y monitoreo para modelos en vivo." },
    { id: "blog-dashboards", titulo: "Dashboards ejecutivos utiles", bajada: "Como contar una historia clara con datos." },
    { id: "blog-ux-bias", titulo: "UX con sesgos cognitivos", bajada: "Disena flujos que reduzcan friccion y error." },
    { id: "blog-marketing", titulo: "Marketing data-driven", bajada: "Segmentacion, experimentos y atribucion." },
    { id: "blog-ventas", titulo: "Ventas asistidas por datos", bajada: "Playbooks basados en insights y scoring." },
    { id: "blog-finanzas", titulo: "Forecast financiero confiable", bajada: "Modelos, escenarios y comunicacion al board." },
    { id: "blog-tiempo-real", titulo: "Alertas en tiempo real", bajada: "Casos de uso y diseno de reglas efectivas." },
    { id: "blog-cultura", titulo: "Cultura de datos que funciona", bajada: "Tacticas para adopcion y accountability." },
    { id: "blog-producto", titulo: "Decision science en producto", bajada: "Arquitectura de eleccion aplicada al journey." },
    { id: "blog-biqs", titulo: "BI vs Analytics vs Science", bajada: "Que rol necesitas y cuando." },
    { id: "blog-data-contracts", titulo: "Data contracts en la practica", bajada: "Evita rupturas entre equipos de datos." },
    { id: "blog-habitos", titulo: "Programas de cambio de habitos", bajada: "Incentivos y diseno para adherencia." },
    { id: "blog-transformacion", titulo: "Transformacion digital realista", bajada: "Enfocate en capacidades antes que en herramientas." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <NavBar
        totalCursos={totalCursos}
        totalPrecio={totalPrecio}
        onNavigate={setPagina}
        paginaActual={pagina}
      />
      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-14 pt-10">
        <ItemListContainer
          mensajeBienvenida="Business Analytics MX: consultora en analitica y diseno conductual desde Mexico."
          cursos={cursos}
          onAgregar={agregarAlCarrito}
          onAumentar={aumentarCantidad}
          onDisminuir={disminuirCantidad}
          onEliminar={eliminarDelCarrito}
          totalCursos={totalCursos}
          totalPrecio={totalPrecio}
          carrito={carrito}
          pagina={pagina}
          onNavigate={setPagina}
          blog={blog}
        />
      </main>
    </div>
  );
}

export default App;
