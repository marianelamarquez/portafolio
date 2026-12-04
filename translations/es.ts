import { Translations } from "./en";

export const es: Translations = {
  nav: {
    projects: "Proyectos",
    experience: "Itinerario",
    stack: "Stack",
    interests: "Intereses",
    contact: "Contacto",
  },
  hero: {
    status: "Disponible para remoto",
    eyebrow: "Ingeniera de Sistemas · Full Stack Developer",
    headline_1: "Antes vendía boletos aéreos.",
    headline_2: "Ahora construyo las apps que los venden.",
    intro:
      "Ingeniera de Sistemas con seis años en la industria de viajes. Trabajo en productos de boletería en producción con React Native, Next.js, TypeScript y Node.js, y tengo una base de QA que me hace cuidar el detalle. Conozco el negocio por dentro —GDS, aerolíneas, emisión y pagos— y quiero seguir creciendo hacia datos, IA y producto.",
    pass: {
      title: "Pase de abordar",
      passenger: "Pasajera",
      from: "Origen",
      to: "Destino",
      from_code: "VIAJES",
      to_code: "CÓDIGO",
      from_city: "Agente de viajes",
      to_city: "Full Stack Developer",
      since: "Desde",
      gate: "Puerta",
      gate_value: "Remoto",
      seat: "Asiento",
      seat_value: "Frontend",
      class: "Clase",
      class_value: "Full Stack",
      base: "Base",
      base_value: "Lechería, VE",
      status: "Estado",
      status_value: "Abordando",
    },
    cv_button: "Descargar CV",
    cv_es: "Español",
    cv_en: "Inglés",
    contact_button: "Hablemos",
  },
  board: {
    title: "Salidas",
    subtitle: "Números reales de productos que construí y llevé a producción.",
    col_value: "Métrica",
    col_label: "Detalle",
    col_status: "Estado",
    rows: [
      { value: "USD 158.7K+", label: "En ventas por los canales de la super app (SDK + white label)", status: "A TIEMPO" },
      { value: "924", label: "Pasajeros a través de la super app", status: "ATERRIZÓ" },
      { value: "657", label: "Reservas emitidas a través de la super app", status: "ATERRIZÓ" },
      { value: "×9", label: "Ventas web tras rediseñar el checkout: 1 boleto cada 3 días → 3 diarios", status: "EN ASCENSO" },
      { value: "2 DÍAS", label: "Para lanzar una nueva marca white label (hasta 1 semana)", status: "ABORDANDO" },
      { value: "+177%", label: "En adquisiciones de la app en Google Play", status: "EN ASCENSO" },
    ],
  },
  projects: {
    kicker: "Trabajo seleccionado",
    title: "Proyectos que llegaron a producción",
    impact: "Impacto",
    role: "Rol",
    confidential: "Hecho para un cliente · pantallas confidenciales",
    sdk_steps: ["Búsqueda", "Reserva", "Pago", "Emisión"],
    items: {
      sdk: {
        title: "SDK de boletería aérea",
        client: "Super app líder en movilidad y delivery · Venezuela",
        role: "Equipo de desarrollo de 2",
        description:
          "El flujo completo de búsqueda, reserva, pago y emisión en React Native, empaquetado como librería nativa para Android (AAR) e iOS para correr dentro de la super app. Del levantamiento al despliegue en aproximadamente un mes.",
        metrics: ["USD 90.8K+ en ventas en 2 meses", "433 reservas emitidas", "563 pasajeros"],
      },
      whitelabel: {
        title: "El Good Trip · Web white label",
        client: "Back 9 · Plataforma en Next.js",
        role: "Frontend y arquitectura",
        description:
          "Construida sobre la web de El Good Trip: cada marca se configura desde base de datos (colores, analítica, encuestas y reglas de negocio). También rediseñé la experiencia de compra y desarrollé los flujos de búsqueda, reserva y pago con Stripe, Zelle y pasarelas nacionales.",
        metrics: ["Nuevo cliente en 2 días a 1 semana", "De 1 boleto cada 3 días a 3 diarios", "GDS KIU y Sabre"],
      },
      app: {
        title: "El Good Trip · App móvil",
        client: "iOS y Android · App Store y Google Play",
        role: "Desarrolladora mobile",
        description:
          "App de venta de boletos construida con React Native y Expo, publicada en ambas tiendas, con medición en Firebase Analytics y un dashboard administrativo de ventas, reservas, cancelaciones y usuarios por canal.",
        metrics: ["USD 23.3K+ en ventas (6 meses)", "157 reservas emitidas", "+52% usuarios activos mensuales"],
      },
      medical: {
        title: "Sistema de citas médicas",
        client: "Trabajo de grado · Universidad de Oriente",
        role: "Full stack",
        description:
          "Sistema web para automatizar el agendamiento de citas y los registros administrativos en el área de salud, desde el modelo de datos hasta la interfaz.",
        metrics: ["−50% en tiempo de agendamiento en pruebas con usuarios"],
      },
    },
    links: {
      appstore: "App Store",
      playstore: "Google Play",
      web: "Visitar web",
      github: "GitHub",
    },
  },
  itinerary: {
    kicker: "Itinerario",
    title: "La ruta hasta ahora",
    subtitle: "Cada tramo aportó algo que el siguiente necesitaba.",
    now: "Ahora",
    legs: [
      {
        code: "BK9",
        role: "Full Stack Developer · enfoque Frontend & Mobile",
        company: "Back 9 · El Good Trip",
        date: "Ago 2025 — Actualidad",
        points: [
          "SDK de reservas para una super app venezolana líder, plataforma white label en Next.js y la app móvil de El Good Trip.",
          "Co-diseñé la arquitectura de los productos y la integración con los GDS KIU y Sabre (Avior, Rutaca, Avianca, LATAM, American Airlines, Iberia, Turkish Airlines…).",
          "Dashboard administrativo de ventas, reservas y pasajeros por canal; medición con Firebase Analytics y Google Tag Manager.",
          "Pruebas funcionales en las apps de Avior y Rutaca, corrigiendo errores críticos de lógica en reservas y estandarizando validaciones GDS.",
        ],
      },
      {
        code: "ORG",
        role: "QA Analyst",
        company: "Organytech Systems, C.A.",
        date: "Jun 2025 — Ago 2025",
        points: [
          "Ejecuté casos de prueba manuales sobre nuevas funcionalidades y documenté más de 50 defectos antes de su paso a producción.",
          "Seguimiento de cada defecto desde su detección hasta su cierre junto al equipo de desarrollo en ClickUp.",
        ],
      },
      {
        code: "VTR",
        role: "Agente de Viajes",
        company: "Vision Travel",
        date: "Jul 2017 — Ene 2024",
        points: [
          "Diseñé más de 300 itinerarios personalizados con 95% de satisfacción.",
          "Gestioné reservas aéreas, cambios y soporte durante el viaje: el conocimiento de negocio detrás de mis productos de boletería.",
        ],
      },
      {
        code: "UDO",
        role: "Ingeniería de Sistemas",
        company: "Universidad de Oriente · Anzoátegui",
        date: "2016 — 2024",
        points: ["Trabajo de grado: sistema full stack de citas médicas en Python y Django."],
      },
    ],
  },
  stack: {
    kicker: "Equipaje de mano",
    title: "Las herramientas con las que viajo",
    groups: [
      { name: "Frontend y Mobile", items: ["React Native", "Expo", "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"] },
      { name: "Backend y datos", items: ["Node.js", "Python", "Django", "MongoDB", "SQL", "Power BI"] },
      { name: "Integraciones", items: ["APIs REST", "Stripe", "Zelle", "Pasarelas nacionales", "KIU", "Sabre"] },
      { name: "QA", items: ["Pruebas funcionales", "Pruebas de regresión", "Casos de prueba", "Seguimiento de defectos", "ClickUp", "Notion"] },
      { name: "Herramientas", items: ["Git", "GitHub", "Postman", "MongoDB Compass", "Google Tag Manager", "Firebase Analytics", "Vercel", "Adobe Illustrator"] },
    ],
    languages_title: "Idiomas",
    languages: ["Español · Nativo", "Inglés · B2 Upper Intermediate (EF SET)"],
  },
  interests: {
    kicker: "Intereses",
    title: "Próximas escalas",
    subtitle:
      "No todo lo que me interesa es experiencia. Estas son las áreas que me gustaría explorar en serio, aunque todavía no tenga un rol formal en ellas.",
    badge: "En el radar",
    items: [
      {
        key: "data",
        code: "DAT",
        title: "Datos & BI",
        description:
          "Me atrae convertir datos en decisiones: dashboards que se entienden, métricas que cuentan una historia y análisis que ayudan a priorizar. Quiero aprender a hacerlo con Power BI, SQL y Python.",
        tags: ["Power BI", "SQL", "Python"],
      },
      {
        key: "ai",
        code: "IA",
        title: "IA aplicada a producto",
        description:
          "Me interesa llevar IA a productos reales con criterio: automatizar tareas, asistir a las personas y medir si de verdad aporta, no solo sumar un chatbot.",
        tags: ["IA aplicada", "Automatización", "Producto"],
      },
      {
        key: "design",
        code: "UX",
        title: "Diseño & UX",
        description:
          "Me interesa cuidar la experiencia y el detalle visual: flujos claros, interfaces que se sienten bien y la ilustración como otra forma de comunicar.",
        tags: ["UI", "UX", "Ilustración"],
      },
      {
        key: "product",
        code: "PRD",
        title: "Producto & negocio",
        description:
          "Me interesa entender por qué un producto funciona: métricas, experimentos y decisiones que conectan lo que necesita el usuario con lo que necesita el negocio.",
        tags: ["Métricas", "Estrategia", "Experimentos"],
      },
      {
        key: "social",
        code: "SOC",
        title: "Impacto social & salud",
        description:
          "Me interesa la tecnología que resuelve problemas reales. Mi sistema de citas médicas fue el primer paso; quiero seguir construyendo en salud e impacto social.",
        tags: ["Salud", "Bien común"],
      },
    ],
    note: "Si tu equipo trabaja en alguna de estas áreas, me encantaría escuchar. También estoy abierta a roles puente entre desarrollo, QA, producto y datos.",
    cta: "Hablemos",
  },
  certs: {
    kicker: "Sellos del pasaporte",
    title: "Certificaciones",
    view: "Ver",
  },
  contact: {
    kicker: "Última llamada",
    title: "¿Tienes un producto que necesita despegar?",
    text: "Estoy abierta a roles remotos de desarrollo full stack, frontend/mobile y QA, y a posiciones donde pueda aprender más de producto o datos. Me gustan los productos donde la lógica de negocio importa tanto como la interfaz.",
    email: "Enviar un correo",
  },
  footer: {
    built: "Diseñado y desarrollado con Next.js",
  },
};
