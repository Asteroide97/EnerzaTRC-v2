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
  highlights: Array<string | { title: string; description: string; href: string }>;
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
    title: "Paneles solares residenciales en Torreón y Monterrey",
    eyebrow: "Energía solar para casa",
    heroTitle: "¿Cuántos paneles solares necesita mi casa?",
    heroDescription:
      "Enerza TRC diseña e instala paneles solares para casas en Torreón, La Laguna y Monterrey. Revisamos tu recibo de CFE y el espacio de la azotea para preparar una cotización.",
    metaTitle: "Paneles solares residenciales en Torreón y Monterrey",
    metaDescription:
      "Cotiza paneles solares para casa en Torreón y Monterrey. Enerza TRC revisa tu consumo de CFE, las sombras y el espacio del techo para calcular cuántos necesitas.",
    keywords: [
      "paneles solares residenciales en Torreón",
      "paneles solares residenciales en Monterrey",
      "paneles solares para casa",
    ],
    intro:
      "La cantidad se estima dividiendo los kWh que quieres cubrir entre la generación prevista de un panel en el mismo periodo. Después revisamos la orientación, las sombras y el espacio útil del techo para saber cuántos módulos se pueden instalar.",
    highlights: [
      {
        title: "Paneles solares para casa en Torreón",
        description:
          "Si usas aire acondicionado en verano, comparamos esos meses con los de menor consumo para estimar cuánta energía necesita tu hogar durante el año.",
        href: "/paneles-solares-torreon",
      },
      {
        title: "Instalación residencial en Monterrey",
        description:
          "Revisamos el espacio que dejan los tinacos, las sombras de edificios vecinos y las zonas de paso en tu azotea.",
        href: "/paneles-solares-monterrey",
      },
      {
        title: "Una instalación de 6 paneles en Ampliación Senderos",
        description:
          "Conoce este proyecto residencial en Coahuila. Para comparar con tu casa, considera el consumo de tu familia y el espacio disponible.",
        href: "/proyectos/ampliacion-senderos-paneles-solares",
      },
      {
        title: "Una instalación de 18 paneles en Real del Nogalar",
        description:
          "Consulta otro ejemplo de instalación residencial en Coahuila. La cantidad de paneles por sí sola no indica cuánto bajará tu recibo.",
        href: "/proyectos/real-del-nogalar-paneles-solares",
      },
    ],
    scope: [
      "Casas con azotea o techo inclinado",
      "Viviendas con alto consumo de aire acondicionado",
      "Hogares que incorporarán nuevos equipos eléctricos",
      "Casas en construcción o ampliación",
    ],
    process: [
      "Revisión del historial de consumo en kWh",
      "Evaluación del techo, la orientación y las sombras",
      "Propuesta de instalación y generación estimada",
      "Instalación, revisión y apoyo con la interconexión ante CFE",
    ],
    faq: [
      {
        question: "¿Qué necesito para cotizar paneles solares en mi casa en Torreón?",
        answer:
          "Comparte tu colonia y un recibo de CFE que muestre el historial de consumo. Si acabas de instalar un minisplit, indica cuántas horas lo usas y en qué meses para tomarlo en cuenta en la propuesta.",
      },
      {
        question: "¿Puedo instalar paneles si mi techo en Monterrey tiene sombra?",
        answer:
          "Depende de la superficie que recibe sol y del horario de las sombras. Una foto de la azotea ayuda a identificar obstáculos. La revisión del sitio permite evaluar la distribución de los paneles y estimar la generación.",
      },
      {
        question: "¿De qué depende el precio de los paneles solares para casa?",
        answer:
          "El precio depende de la potencia del sistema, el inversor, la estructura de montaje y las adecuaciones eléctricas. Al comparar cotizaciones, revisa también la generación estimada en kWh y qué incluye el trámite ante CFE.",
      },
    ],
  },
  comerciales: {
    path: "/paneles-solares-comerciales",
    title: "Paneles solares comerciales en Torreón y Monterrey",
    eyebrow: "Negocios, locales y oficinas",
    heroTitle: "¿Cómo se estima el ahorro de un negocio?",
    heroDescription:
      "Enerza TRC diseña e instala paneles solares para negocios en Torreón, La Laguna y Monterrey. Evaluamos tu tarifa de CFE, los horarios de apertura y el consumo de los equipos.",
    metaTitle: "Paneles solares comerciales en Torreón y Monterrey",
    metaDescription:
      "Cotiza paneles solares para negocios en Torreón y Monterrey. Revisamos tu tarifa de CFE y los horarios de tu local, oficina o bodega para estimar el ahorro.",
    keywords: [
      "paneles solares comerciales en Torreón",
      "paneles solares comerciales en Monterrey",
      "paneles solares para negocios",
      "sistemas fotovoltaicos para locales y oficinas",
    ],
    intro:
      "Comparamos el consumo por horario con la generación solar prevista y revisamos los cargos de tu tarifa de CFE. Una oficina que cierra a las seis y una tienda con refrigeradores encendidos toda la noche pueden necesitar sistemas distintos aunque paguen lo mismo.",
    highlights: [
      {
        title: "Paneles solares para negocios en Torreón",
        description:
          "En tiendas y restaurantes de La Laguna revisamos cuánto cambia el consumo de refrigeración y aire acondicionado durante los meses de calor.",
        href: "/paneles-solares-torreon",
      },
      {
        title: "Locales y oficinas en Monterrey",
        description:
          "Comparamos los días laborables con los fines de semana para estimar qué parte de la generación coincide con la actividad del negocio.",
        href: "/paneles-solares-monterrey",
      },
      {
        title: "Interconexión del local con CFE",
        description:
          "Revisamos qué medidor corresponde al negocio y qué documentación se necesita para preparar la solicitud de interconexión.",
        href: "/tramites-cfe-paneles-solares",
      },
      {
        title: "Mantenimiento durante la operación",
        description:
          "Coordinamos la revisión de paneles e inversores según los accesos al inmueble y las horas de menor actividad comercial.",
        href: "/mantenimiento-paneles-solares",
      },
    ],
    scope: [
      "Tiendas y restaurantes con refrigeración",
      "Oficinas con climatización diurna",
      "Bodegas y locales comerciales",
      "Negocios en expansión",
    ],
    process: [
      "Análisis del recibo de CFE y horarios de operación",
      "Revisión del área de montaje y la instalación eléctrica",
      "Propuesta de generación, inversión y ahorro estimado",
      "Instalación y seguimiento del sistema",
    ],
    faq: [
      {
        question: "¿Cómo cotizo paneles solares comerciales en Torreón?",
        answer:
          "Comparte la ubicación del local, tu recibo de CFE y los días y horarios de apertura. Indica qué equipos funcionan después del cierre y si planeas incorporar refrigeradores, hornos o aires acondicionados.",
      },
      {
        question: "¿Puedo instalar paneles en un local rentado en Monterrey?",
        answer:
          "Primero conviene confirmar con el propietario qué área de la azotea puedes usar y si autoriza el montaje. También revisamos el medidor del local, la duración prevista del arrendamiento y las condiciones del inmueble.",
      },
      {
        question: "¿Cuánto cuesta instalar paneles solares en un negocio?",
        answer:
          "La inversión depende de la potencia requerida, la estructura de montaje, la distancia al tablero y las adecuaciones eléctricas. Para estimarla revisamos el consumo de tu negocio y las condiciones del sitio.",
      },
      {
        question: "¿Es necesario cerrar el negocio durante la instalación?",
        answer:
          "Depende de los trabajos eléctricos y de los accesos al sitio. Podemos planear la instalación por etapas y acordar horarios de menor actividad para las tareas que requieran una interrupción.",
      },
    ],
  },
  industriales: {
    path: "/paneles-solares-industriales",
    title: "Paneles solares industriales en Torreón y Monterrey",
    eyebrow: "Naves y plantas de producción",
    heroTitle: "¿Cuántos paneles necesita una nave industrial?",
    heroDescription:
      "Enerza TRC diseña e instala sistemas fotovoltaicos para naves y plantas en La Laguna y el área metropolitana de Monterrey. Cotiza con tu recibo de CFE y los horarios de producción.",
    metaTitle: "Paneles solares industriales en Torreón y Monterrey",
    metaDescription:
      "Cotiza paneles solares industriales en Torreón y Monterrey con Enerza TRC. Evaluamos el consumo por turno, el espacio de la nave y tus planes de expansión.",
    keywords: [
      "paneles solares industriales en Torreón",
      "paneles solares industriales en Monterrey",
      "paneles solares para naves industriales",
      "sistemas fotovoltaicos para plantas de producción",
    ],
    intro:
      "La cantidad depende del consumo en kWh que buscas cubrir y de la generación estimada por panel en el mismo periodo. Después revisamos si los módulos caben en la cubierta, qué zonas reciben sombra y cuánta energía consume la planta durante las horas de sol.",
    highlights: [
      {
        title: "Naves industriales en Torreón y La Laguna",
        description:
          "Comparamos los meses de mayor uso de climatización con el resto del año para distinguir el consumo de verano del de la maquinaria.",
        href: "/paneles-solares-torreon",
      },
      {
        title: "Plantas en Monterrey y su zona metropolitana",
        description:
          "Para una planta en Monterrey, Apodaca o Guadalupe, revisamos qué equipos operan de día y cuáles siguen activos en el turno nocturno.",
        href: "/paneles-solares-monterrey",
      },
      {
        title: "Interconexión de la nave con CFE",
        description:
          "Revisamos los datos del suministro y la instalación eléctrica para preparar la documentación del proyecto de interconexión.",
        href: "/tramites-cfe-paneles-solares",
      },
      {
        title: "Mantenimiento de paneles industriales",
        description:
          "El polvo, los accesos al techo y los horarios de producción ayudan a definir cuándo revisar los paneles y los inversores.",
        href: "/mantenimiento-paneles-solares",
      },
    ],
    scope: [
      "Naves industriales con maquinaria de uso diurno",
      "Plantas de producción con varios turnos",
      "Bodegas con refrigeración o climatización",
      "Instalaciones que ampliarán su capacidad de producción",
    ],
    process: [
      "Revisión de recibos de CFE y horarios de operación",
      "Evaluación de cubierta, sombras e instalación eléctrica",
      "Propuesta de potencia, distribución y generación estimada",
      "Instalación, pruebas y seguimiento de la generación",
    ],
    faq: [
      {
        question: "¿Qué influye en el costo de instalar paneles solares industriales?",
        answer:
          "El costo depende de la potencia del sistema, la estructura de montaje y las adecuaciones eléctricas. Para comparar propuestas, revisa cuántos kWp incluye cada una, qué generación anual estima en kWh y qué trabajos de instalación y mantenimiento cubre.",
      },
      {
        question: "¿Qué necesito para cotizar paneles solares industriales en Torreón?",
        answer:
          "Comparte la ubicación de la nave, tu recibo de CFE y los turnos de trabajo. Si el uso de climatización cambia en verano, los recibos de varios meses ayudan a estimar el consumo anual de la planta.",
      },
      {
        question: "¿Cómo se evalúa una planta con turno nocturno en Monterrey?",
        answer:
          "Separamos el consumo diurno del nocturno y comparamos el primero con la generación solar prevista. Dos plantas con el mismo consumo mensual pueden necesitar propuestas distintas si una concentra la producción de noche.",
      },
      {
        question: "¿Puedo ampliar el sistema si agrego una línea de producción?",
        answer:
          "Depende del espacio disponible, la instalación eléctrica y las condiciones de interconexión. Indica qué equipos planeas añadir y cuántas horas funcionarán para evaluar una ampliación por etapas.",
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
        question: "¿Qué necesito para cotizar paneles solares para mi negocio en Torreón?",
        answer:
          "Comparte tu recibo de CFE, la ubicación del local en La Laguna y los horarios de apertura. Indica si los refrigeradores u otros equipos funcionan también durante la noche.",
      },
      {
        question: "¿Instalan paneles solares industriales en Torreón y La Laguna?",
        answer:
          "Sí. Atendemos naves y plantas en Torreón, Gómez Palacio y Lerdo. Revisamos el consumo de maquinaria y climatización, los turnos y la superficie útil de la cubierta para preparar la propuesta.",
      },
      {
        question: "¿Cómo influye el verano al elegir paneles solares para casa en Torreón?",
        answer:
          "El uso de aire acondicionado puede aumentar el consumo de verano. Revisamos el historial de CFE de varios meses para calcular la demanda anual y después evaluamos el espacio disponible en el techo.",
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
        question: "¿Dónde instalan paneles solares residenciales en Monterrey?",
        answer:
          "Atendemos casas en Monterrey, Guadalupe, Apodaca, San Nicolás y San Pedro Garza García. Comparte tu colonia y tu recibo de CFE para confirmar la cobertura y evaluar el consumo de tu hogar.",
      },
      {
        question: "¿Cómo cotizo paneles solares para mi negocio en Monterrey?",
        answer:
          "Comparte tu recibo de CFE, el municipio y los horarios del negocio. Si tienes refrigeradores u otros equipos que funcionan de noche, indícalo para evaluar el consumo fuera de las horas de sol.",
      },
      {
        question: "¿Cómo cotizo paneles solares industriales en Monterrey?",
        answer:
          "Indica el municipio de la nave, comparte tu recibo de CFE y detalla los turnos de producción. En Monterrey, Apodaca y Guadalupe también evaluamos el espacio de la cubierta y las ampliaciones previstas.",
      },
    ],
  },
};
