import { homeFaqs } from "@/data/site-content";

export type ServicePageContent = {
  path: string;
  title: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  highlights: string[];
  scope: string[];
  process: string[];
  faq: {
    question: string;
    answer: string;
  }[];
};

export const generalServicesPage = {
  title: "Servicios solares para hogares, negocios e industria",
  description:
    "Instalación, mantenimiento, diseño, diagnóstico, bombeo solar e interconexión CFE con cobertura regional desde La Laguna hacia Monterrey y otras zonas del norte de México.",
};

export const servicePages: Record<string, ServicePageContent> = {
  residenciales: {
    path: "/paneles-solares-residenciales",
    title: "Paneles solares residenciales",
    eyebrow: "Hogares y casas",
    heroTitle: "Sistemas solares diseñados para el consumo real de tu hogar",
    heroDescription:
      "Evaluamos tu recibo CFE, hábitos de uso y condiciones del sitio para plantear una instalación residencial segura y clara.",
    metaTitle: "Paneles solares para casa | Instalación residencial",
    metaDescription:
      "Cotiza paneles solares para casa en Torreón, La Laguna o Monterrey. Revisamos tu recibo de CFE y el espacio del techo para calcular cuántos paneles necesitas.",
    keywords: [
      "paneles solares residenciales",
      "paneles solares para casa",
      "paneles solares para hogares",
    ],
    intro:
      "El objetivo no es llenar el techo de paneles, sino construir un sistema coherente con tu consumo, tu presupuesto y la operación real del inmueble.",
    highlights: [
      "Revisión de recibo CFE y patrón de consumo",
      "Dimensionamiento responsable",
      "Instalación con enfoque en seguridad",
      "Acompañamiento en trámites y puesta en marcha",
    ],
    scope: [
      "Viviendas unifamiliares",
      "Casas con alto consumo de climatización",
      "Residencias en desarrollo o ampliación de obra",
      "Clientes que buscan reducir dependencia de la red",
    ],
    process: [
      "Levantamiento de datos de consumo",
      "Evaluación del techo o área disponible",
      "Propuesta técnica y económica",
      "Instalación y revisión final",
    ],
    faq: [
      homeFaqs[4],
      homeFaqs[5],
      {
        question: "¿Cuántos paneles solares necesita mi casa?",
        answer:
          "Depende de los kWh que consumes, la generación estimada por panel y el área del techo que recibe sol. Para calcularlo, revisamos tu historial de consumo de CFE y las sombras del inmueble.",
      },
    ],
  },
  comerciales: {
    path: "/paneles-solares-comerciales",
    title: "Paneles solares para comercios y oficinas",
    eyebrow: "Negocios y operación",
    heroTitle: "¿Cómo se calcula el ahorro de un negocio?",
    heroDescription:
      "Enerza TRC diseña e instala sistemas solares para locales, oficinas y bodegas en Torreón, La Laguna y Monterrey. Planeamos los trabajos según tus horarios de operación.",
    metaTitle: "Paneles solares para negocios y oficinas",
    metaDescription:
      "Cotiza paneles solares para comercios en Torreón, La Laguna y Monterrey. Revisamos tu recibo de CFE y tus horarios para diseñar el sistema de tu negocio.",
    keywords: [
      "paneles solares para negocio",
      "paneles solares comerciales",
      "sistemas solares para locales",
    ],
    intro:
      "Revisamos cuánta electricidad consume tu negocio y en qué horarios. Después comparamos ese consumo con la generación solar estimada y tu tarifa de CFE. Dos locales que pagan lo mismo pueden necesitar sistemas distintos si uno opera principalmente de día y el otro de noche.",
    highlights: [
      "Planeación de instalación por ventanas operativas",
      "Diagnóstico de consumo y horarios de carga",
      "Preparación para interconexión y documentación",
      "Soporte técnico posterior",
    ],
    scope: [
      "Locales comerciales",
      "Oficinas",
      "Bodegas con consumo relevante",
      "Negocios en expansión",
    ],
    process: [
      "Lectura del historial de consumo",
      "Revisión técnica del sitio",
      "Diseño y propuesta por etapas si aplica",
      "Instalación y seguimiento",
    ],
    faq: [
      {
        question: "¿Qué datos necesito para cotizar paneles solares para mi negocio?",
        answer:
          "Comparte tu recibo de CFE, la ciudad y los horarios de apertura. Indica si hay equipos que siguen funcionando después del cierre, como refrigeradores, y si planeas ampliar el local. Estos datos ayudan a estimar la demanda y a preparar la revisión del inmueble.",
      },
      homeFaqs[5],
      homeFaqs[6],
      {
        question: "¿Pueden instalar sin detener completamente la operación?",
        answer:
          "Depende del sitio y del alcance eléctrico, pero la planeación del proyecto busca reducir afectaciones y coordinar trabajos por etapas cuando es necesario.",
      },
    ],
  },
  industriales: {
    path: "/paneles-solares-industriales",
    title: "Paneles solares industriales para naves y plantas",
    eyebrow: "Naves, plantas y alto consumo",
    heroTitle: "¿Cuántos paneles necesita una nave industrial?",
    heroDescription:
      "Enerza TRC diseña e instala sistemas fotovoltaicos para naves y plantas en Torreón, La Laguna y Monterrey. Evaluamos los turnos de producción, el consumo eléctrico y la cubierta disponible.",
    metaTitle: "Paneles solares para naves industriales y plantas",
    metaDescription:
      "Cotiza paneles solares industriales en Torreón, La Laguna y Monterrey. Evaluamos el consumo de tu planta, los turnos y el espacio disponible en la nave.",
    keywords: [
      "paneles solares industriales",
      "sistemas solares industriales",
      "energia solar para industria",
    ],
    intro:
      "La cantidad depende del consumo en kilovatios hora (kWh), los horarios de producción, la generación estimada por panel y el espacio útil de la cubierta. Para dimensionar el sistema, contrastamos el historial de consumo con las condiciones de la nave y el crecimiento previsto de la planta.",
    highlights: [
      "Análisis técnico previo a la propuesta",
      "Lectura de cargas y crecimiento esperado",
      "Implementación con enfoque en seguridad",
      "Ruta de mantenimiento para continuidad operativa",
    ],
    scope: [
      "Naves industriales",
      "Procesos con demanda constante",
      "Operaciones con espacios amplios de cubierta",
      "Instalaciones con necesidad de escalabilidad",
    ],
    process: [
      "Revisión de consumo y restricciones técnicas",
      "Diagnóstico del sitio",
      "Propuesta solar con alcance definido",
      "Instalación, pruebas y seguimiento",
    ],
    faq: [
      {
        question: "¿Qué influye en el costo de instalar paneles solares industriales?",
        answer:
          "El costo depende de la potencia que necesita la planta, la estructura de montaje y las adecuaciones eléctricas del sitio. Para preparar una propuesta, comparte tu recibo de CFE, la ubicación de la nave y los turnos de trabajo. La revisión técnica permite precisar el alcance.",
      },
      homeFaqs[6],
      {
        question: "¿Trabajan proyectos fuera de La Laguna?",
        answer:
          "Sí. Enerza TRC presenta cobertura regional y puede atender proyectos industriales en Monterrey, Nuevo León, Coahuila, Durango y otras zonas del norte de México.",
      },
      {
        question: "¿La propuesta puede contemplar crecimiento futuro?",
        answer:
          "Sí. Cuando el sitio y la operación lo permiten, la ingeniería puede plantearse para escalar por etapas.",
      },
    ],
  },
  mantenimiento: {
    path: "/mantenimiento-paneles-solares",
    title: "Mantenimiento de paneles solares",
    eyebrow: "Limpieza, revisión y diagnóstico",
    heroTitle: "Mantenimiento preventivo y correctivo para sistemas solares",
    heroDescription:
      "Atención para limpieza, revisión eléctrica, diagnóstico de fallas, inversores, tableros y recuperación de desempeño.",
    metaTitle: "Mantenimiento de paneles solares",
    metaDescription:
      "Solicita mantenimiento de paneles solares en Torreón, La Laguna o Monterrey. Revisamos la generación, los inversores y los tableros para detectar fallas.",
    keywords: [
      "mantenimiento de paneles solares",
      "mantenimiento de sistemas solares",
      "diagnostico paneles solares",
    ],
    intro:
      "Si tus paneles generan menos energía, compara periodos similares en el monitor y revisa si hay alertas del inversor. Enerza TRC puede diagnosticar la causa y proponer mantenimiento preventivo o correctivo.",
    highlights: [
      "Limpieza controlada",
      "Diagnóstico de componentes críticos",
      "Revisión visual, eléctrica y funcional",
      "Ruta de mantenimiento sugerida",
    ],
    scope: [
      "Sistemas residenciales",
      "Instalaciones comerciales",
      "Sistemas instalados por terceros",
      "Casos con caída de producción aparente",
    ],
    process: [
      "Evaluación del estado general",
      "Inspección y pruebas disponibles",
      "Reporte de hallazgos y acciones",
      "Mantenimiento preventivo o correctivo",
    ],
    faq: [
      homeFaqs[2],
      {
        question: "¿Cada cuánto se recomienda revisar un sistema solar?",
        answer:
          "La frecuencia depende de polvo, ambiente, acceso y comportamiento del sistema. Una revisión periódica ayuda a detectar desviaciones antes de que escalen.",
      },
      {
        question: "¿También revisan inversores y tableros?",
        answer:
          "Sí. El mantenimiento contempla componentes clave del sistema, no solo la limpieza superficial de los paneles.",
      },
    ],
  },
  tramites: {
    path: "/tramites-cfe-paneles-solares",
    title: "Trámite CFE para paneles solares",
    eyebrow: "Interconexión y documentación",
    heroTitle: "Acompañamiento técnico y documental para trámite CFE",
    heroDescription:
      "Enerza TRC ayuda a ordenar la documentación del proyecto y avanzar en la ruta de interconexión con una visión práctica.",
    metaTitle: "Interconexión de paneles solares con CFE",
    metaDescription:
      "Solicita apoyo para el trámite de interconexión de paneles solares con CFE. Revisamos el proyecto y la documentación de tu casa, negocio o planta industrial.",
    keywords: [
      "tramite cfe paneles solares",
      "interconexion cfe paneles solares",
      "cfe paneles solares",
    ],
    intro:
      "Enerza TRC revisa los datos de la instalación y te ayuda a preparar la documentación para la interconexión. CFE evalúa la solicitud y determina si procede.",
    highlights: [
      "Orden documental del proyecto",
      "Acompañamiento sobre interconexión",
      "Seguimiento alineado con la instalación",
      "Comunicación clara sobre lo que depende del cliente y del proveedor",
    ],
    scope: [
      "Proyectos residenciales",
      "Instalaciones comerciales",
      "Proyectos industriales",
      "Casos con documentación incompleta",
    ],
    process: [
      "Revisión del tipo de proyecto",
      "Integración documental",
      "Seguimiento a la ruta de interconexión",
      "Coordinación con puesta en marcha",
    ],
    faq: [
      homeFaqs[3],
      {
        question: "¿Puedo cotizar solo el apoyo con trámite CFE?",
        answer:
          "Sí. Enerza TRC puede revisar el caso y definir si el alcance es acompañamiento documental, regularización o trámite ligado a una instalación nueva.",
      },
      {
        question: "¿El trámite reemplaza la evaluación técnica?",
        answer:
          "No. La instalación, el dimensionamiento y la documentación deben estar alineados.",
      },
    ],
  },
  bombeo: {
    path: "/bombeo-solar",
    title: "Bombeo solar",
    eyebrow: "Agrícola y rural",
    heroTitle: "Bombeo solar para ranchos, pozos y operación agrícola",
    heroDescription:
      "Soluciones para llevar energía útil a operación rural con revisión de demanda, sitio y condiciones de trabajo.",
    metaTitle: "Bombeo solar para riego, pozos y ranchos",
    metaDescription:
      "Bombeo solar para ranchos, agricultura, pozos y zonas rurales en Coahuila, Durango, Monterrey y otras zonas del norte de México.",
    keywords: ["bombeo solar", "paneles solares para pozo", "bombeo solar agricola"],
    intro:
      "Para dimensionar el bombeo solar para riego, revisamos cuánta agua necesitas al día, la altura desde el punto de extracción hasta la descarga y las horas disponibles para bombear.",
    highlights: [
      "Evaluación del uso esperado",
      "Dimensionamiento del arreglo y bombeo",
      "Enfoque en operación rural",
      "Cobertura regional para proyectos agrícolas",
    ],
    scope: [
      "Ranchos",
      "Pozos",
      "Agricultura",
      "Sitios rurales con acceso energético limitado",
    ],
    process: [
      "Diagnóstico de demanda",
      "Revisión técnica del punto de trabajo",
      "Propuesta solar y de bombeo",
      "Instalación y validación operativa",
    ],
    faq: [
      {
        question: "¿El bombeo solar aplica solo para zonas remotas?",
        answer:
          "No necesariamente. También puede ser útil cuando se busca una operación más eficiente o independiente en entornos agrícolas y rurales.",
      },
      {
        question: "¿Atienden proyectos agrícolas fuera de Torreón?",
        answer:
          "Sí. Enerza TRC comunica cobertura regional en Coahuila, Durango, Monterrey, Nuevo León y otras zonas del norte de México según el proyecto.",
      },
      {
        question: "¿Se requiere visita para cotizar?",
        answer:
          "En muchos casos sí, porque el dimensionamiento depende de variables del sitio y del requerimiento de operación.",
      },
    ],
  },
};

export const cityPages = {
  torreon: {
    path: "/paneles-solares-torreon",
    title: "Paneles solares en Torreón y La Laguna",
    metaTitle: "Paneles solares en Torreón y La Laguna",
    metaDescription:
      "Instalación, mantenimiento y trámite CFE para paneles solares en Torreón y La Laguna. Sistemas residenciales, comerciales e industriales.",
    keywords: [
      "paneles solares Torreón",
      "paneles solares en Torreón",
      "instalación de paneles solares Torreón",
      "mantenimiento de paneles solares Torreón",
      "paneles solares La Laguna",
      "paneles solares Gómez Palacio",
    ],
    intro:
      "En Torreón y La Laguna, el uso de aire acondicionado puede elevar el consumo en verano. Revisamos el historial de tu recibo de CFE y el espacio del techo para dimensionar la instalación.",
    localFocus: [
      "Atención en Torreón, Gómez Palacio, Lerdo, Matamoros y San Pedro",
      "Proyectos para hogares, negocios e industria en la región lagunera",
      "Mantenimiento y diagnóstico para sistemas ya instalados",
      "Cobertura principal en La Laguna con atención activa en Monterrey y Nuevo León",
    ],
    faq: [
      {
        question: "¿Atienden solo Torreón?",
        answer:
          "No. La cobertura también contempla La Laguna en su conjunto, incluyendo Gómez Palacio, Lerdo, Matamoros y otras zonas cercanas.",
      },
      {
        question: "¿Enerza TRC también trabaja en Monterrey y Nuevo León?",
        answer:
          "Sí. También instalamos paneles solares en Monterrey y su zona metropolitana. Comparte tu municipio para confirmar la cobertura.",
      },
      {
        question: "¿El clima de La Laguna influye en el diseño?",
        answer:
          "Sí. Las condiciones térmicas, el polvo y los patrones de consumo cambian la forma en que debe plantearse un sistema solar y su mantenimiento.",
      },
      {
        question: "¿Pueden revisar paneles ya instalados en La Laguna?",
        answer:
          "Sí. Revisamos sistemas instalados por Enerza TRC o por otros proveedores. Según el diagnóstico, proponemos mantenimiento preventivo o correctivo.",
      },
    ],
  },
  monterrey: {
    path: "/paneles-solares-monterrey",
    title: "Paneles solares en Monterrey y Nuevo León",
    metaTitle: "Paneles solares en Monterrey y Nuevo León",
    metaDescription:
      "Cotiza paneles solares en Monterrey y su zona metropolitana. Diseñamos, instalamos y damos mantenimiento a sistemas para casas, negocios y naves industriales.",
    keywords: [
      "paneles solares Monterrey",
      "paneles solares en Monterrey",
      "instalación de paneles solares Monterrey",
      "paneles solares Nuevo León",
    ],
    intro:
      "Para cotizar paneles solares en Monterrey, comparte tu municipio, el tipo de inmueble y tu recibo de CFE. Si es un negocio o una planta, indica también los horarios de operación para estimar qué parte del consumo coincide con la generación solar.",
    localFocus: [
      "Atención en Monterrey, Guadalupe, Apodaca, San Nicolás y San Pedro Garza García",
      "Evaluación del consumo y del espacio disponible para instalar paneles",
      "Instalación fotovoltaica documentada en Monterrey",
      "Mantenimiento de sistemas residenciales, comerciales e industriales",
    ],
    faq: [
      {
        question: "¿Enerza TRC tiene proyectos en Monterrey?",
        answer:
          "Sí. En la sección de proyectos puedes consultar una instalación fotovoltaica de Enerza TRC en Monterrey, Nuevo León.",
      },
      {
        question: "¿Atienden la zona metropolitana?",
        answer:
          "Sí. Atendemos Monterrey, Guadalupe, Apodaca, San Nicolás y San Pedro Garza García. Confirma la disponibilidad para tu ubicación al solicitar la cotización.",
      },
      {
        question: "¿Cómo cotizo paneles solares para mi negocio en Monterrey?",
        answer:
          "Comparte tu recibo de CFE, el municipio y los horarios del negocio. Si tienes refrigeradores u otros equipos que funcionan de noche, indícalo para evaluar el consumo fuera de las horas de sol.",
      },
      {
        question: "¿Qué datos necesitan para evaluar una nave industrial en Nuevo León?",
        answer:
          "El historial de consumo, los turnos de producción y la superficie disponible en la cubierta ayudan a estimar el tamaño del sistema. Indica también si planeas ampliar la planta.",
      },
    ],
  },
};
