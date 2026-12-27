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
  highlights: Array<{ title: string; description: string; href: string }>;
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
    title: "Mantenimiento de paneles solares en Torreón y Monterrey",
    eyebrow: "Limpieza y diagnóstico fotovoltaico",
    heroTitle: "¿Por qué mis paneles solares generan menos energía?",
    heroDescription:
      "Enerza TRC ofrece mantenimiento preventivo y correctivo en Torreón, La Laguna y Monterrey. Revisamos paneles, inversores y tableros, incluso si otra empresa instaló el sistema.",
    metaTitle: "Mantenimiento de paneles solares en Torreón y Monterrey",
    metaDescription:
      "Cotiza limpieza y mantenimiento de paneles solares en Torreón y Monterrey. Enerza TRC revisa la generación y diagnostica fallas en inversores y tableros.",
    keywords: [
      "mantenimiento de paneles solares en Torreón",
      "mantenimiento de paneles solares en Monterrey",
      "limpieza de paneles solares",
      "diagnóstico de inversores solares",
    ],
    intro:
      "La suciedad, las sombras y las fallas del inversor pueden reducir la generación. Si el recibo de CFE subió, compara primero los kWh que produjo el sistema en periodos similares. El importe también puede aumentar si usaste más electricidad.",
    highlights: [
      {
        title: "Limpieza de paneles solares en Torreón",
        description:
          "En La Laguna revisamos si la acumulación de polvo coincide con una caída de generación y evaluamos los accesos para cotizar la limpieza.",
        href: "/paneles-solares-torreon",
      },
      {
        title: "Mantenimiento de paneles en Monterrey",
        description:
          "Para una visita en Monterrey, Apodaca o Guadalupe, indica tu municipio, el tipo de inmueble y desde cuándo notas el cambio de rendimiento.",
        href: "/paneles-solares-monterrey",
      },
      {
        title: "Diagnóstico de generación e inversores",
        description:
          "Una captura del monitor con las fechas y las alertas ayuda a distinguir una interrupción de los datos de una caída en la producción de energía.",
        href: "/panel-de-control",
      },
      {
        title: "Mantenimiento preventivo y correctivo",
        description:
          "Una revisión preventiva permite detectar desgaste. Si ya hay una falla, identificamos los componentes afectados y proponemos las acciones correctivas.",
        href: "/cotizar",
      },
    ],
    scope: [
      "Casas con paneles en azotea o techo inclinado",
      "Comercios, oficinas y naves industriales",
      "Sistemas instalados por otros proveedores",
      "Equipos con alertas o caídas de generación",
    ],
    process: [
      "Revisión del historial de generación y las alertas",
      "Inspección de paneles, inversor y tableros",
      "Reporte de hallazgos y propuesta de trabajo",
      "Servicio acordado y revisión del funcionamiento",
    ],
    faq: [
      {
        question: "¿Cuánto cuesta el mantenimiento de paneles solares en Torreón?",
        answer:
          "El precio depende del número de módulos, la altura, el acceso al techo y el tipo de revisión. Para cotizar, comparte tu colonia, cuántos paneles tienes y si necesitas limpieza o has detectado una falla.",
      },
      {
        question: "¿Revisan en Monterrey sistemas que instaló otra empresa?",
        answer:
          "Sí. Enerza TRC revisa instalaciones de otros proveedores. Indica el municipio, la marca del inversor si la conoces y cualquier alerta que aparezca en la aplicación de monitoreo.",
      },
      {
        question: "¿Cada cuánto se deben limpiar los paneles solares?",
        answer:
          "La frecuencia depende del polvo, las condiciones del entorno y el desempeño del sistema. Una caída sostenida frente a periodos de sol similares puede justificar una revisión para determinar si basta una limpieza o hace falta un diagnóstico eléctrico.",
      },
    ],
  },
  tramites: {
    path: "/tramites-cfe-paneles-solares",
    title: "Interconexión de paneles solares con CFE en Torreón y Monterrey",
    eyebrow: "Trámites de generación distribuida",
    heroTitle: "¿Cómo inicio el trámite de interconexión con CFE?",
    heroDescription:
      "Enerza TRC te ayuda a preparar el expediente de tu casa, negocio o nave industrial en Torreón, La Laguna o Monterrey y a dar seguimiento a la solicitud de interconexión.",
    metaTitle: "Interconexión con CFE en Torreón y Monterrey",
    metaDescription:
      "¿Instalarás paneles solares en Torreón o Monterrey? Enerza TRC te ayuda a revisar documentos y dar seguimiento al trámite de interconexión con CFE.",
    keywords: [
      "interconexión de paneles solares con CFE en Torreón",
      "trámite de interconexión con CFE en Monterrey",
      "seguimiento de solicitud de generación distribuida",
    ],
    intro:
      "Para iniciar una solicitud de generación distribuida, acude a tu suministrador de electricidad. El suministrador te asigna un número de solicitud. Enerza TRC te apoya con la revisión técnica y documental. CFE Distribución evalúa la solicitud y determina si procede.",
    highlights: [
      {
        title: "Trámite de interconexión en Torreón",
        description:
          "Para revisar tu proyecto en La Laguna, indica el municipio y si los paneles ya están instalados. Ten a mano el recibo del suministro correspondiente.",
        href: "/paneles-solares-torreon",
      },
      {
        title: "Interconexión de paneles en Monterrey",
        description:
          "Si tu local o nave en el área metropolitana comparte inmueble con otros negocios, identifica qué medidor y suministro corresponden al proyecto.",
        href: "/paneles-solares-monterrey",
      },
      {
        title: "Revisión de documentación técnica",
        description:
          "Comparamos los datos del suministro con la potencia prevista y la información de paneles e inversores para detectar faltantes antes de presentar el expediente.",
        href: "/cotizar",
      },
      {
        title: "Consultar mi solicitud en CFE Distribución",
        description:
          "En el portal oficial de generación distribuida puedes consultar el estado del trámite. Ten a mano el número de solicitud y el acceso al correo registrado.",
        href: "https://app.cfe.mx/Aplicaciones/GeneracionDistribuida/",
      },
    ],
    scope: [
      "Viviendas con paneles solares",
      "Locales y oficinas con suministro propio",
      "Naves y plantas industriales",
      "Instalaciones existentes con documentación pendiente",
    ],
    process: [
      "Identificación del suministro y del punto de interconexión",
      "Revisión de los datos del sistema fotovoltaico",
      "Preparación del expediente para el suministrador",
      "Seguimiento de la solicitud y de las observaciones recibidas",
    ],
    faq: [
      {
        question: "¿Qué datos necesita Enerza para revisar mi trámite en Torreón?",
        answer:
          "Para la revisión inicial nos sirven tu ubicación, el recibo del servicio y los datos disponibles de los paneles y el inversor. El suministrador te indicará los requisitos formales que correspondan a tu proyecto.",
      },
      {
        question: "¿Puedo solicitar únicamente apoyo con la interconexión en Monterrey?",
        answer:
          "Sí. Si ya tienes una instalación en Monterrey o su zona metropolitana, indica qué documentos conservas y si ya recibiste un número de solicitud. Con esos datos podemos cotizar el acompañamiento pendiente.",
      },
      {
        question: "¿Cuánto tarda CFE en aprobar la interconexión?",
        answer:
          "El plazo depende de la revisión del proyecto y de las observaciones que deban atenderse. Enerza TRC puede ayudarte a dar seguimiento, pero la resolución corresponde a CFE Distribución. Consulta el estado de tu solicitud en su portal oficial.",
      },
    ],
  },
  bombeo: {
    path: "/bombeo-solar",
    title: "Bombeo solar para ranchos, pozos y riego agrícola",
    eyebrow: "La Laguna, Coahuila, Durango y Nuevo León",
    heroTitle: "¿Cómo elegir una bomba solar para mi pozo?",
    heroDescription:
      "Enerza TRC evalúa e instala sistemas de bombeo solar para riego, llenado de depósitos y bebederos de ganado en La Laguna, Coahuila, Durango y Nuevo León. Confirma la cobertura de tu predio al cotizar.",
    metaTitle: "Bombeo solar en La Laguna, Coahuila, Durango y Nuevo León",
    metaDescription:
      "Cotiza bombeo solar para ranchos, pozos y riego agrícola en La Laguna, Coahuila, Durango y Nuevo León. Revisamos caudal, desnivel y distancia de bombeo.",
    keywords: [
      "bombeo solar en La Laguna",
      "bombas solares para pozos en Coahuila",
      "riego agrícola con paneles solares en Durango",
      "bombeo solar para ranchos en Nuevo León",
    ],
    intro:
      "Primero calculamos cuánta agua necesitas al día y en cuántas horas debes entregarla. Después revisamos el nivel del agua mientras la bomba trabaja, el desnivel hasta la descarga, la tubería y la presión requerida. Con esos datos estimamos la potencia de la bomba y los paneles.",
    highlights: [
      {
        title: "Riego agrícola en La Laguna",
        description:
          "Para parcelas en Torreón, Gómez Palacio o Lerdo, indica la superficie, el cultivo y si riegas por goteo, aspersión o gravedad. Así podemos revisar el caudal y la presión que necesita cada sector.",
        href: "/paneles-solares-torreon",
      },
      {
        title: "Bombas solares para pozos en Coahuila y Durango",
        description:
          "La profundidad total del pozo y el nivel del agua al bombear son medidas distintas. Si tienes un aforo del pozo, comparte el caudal medido y el nivel del agua durante la prueba.",
        href: "/zonas-de-atencion",
      },
      {
        title: "Bombeo solar para ranchos en Nuevo León",
        description:
          "Para abastecer bebederos, indica el consumo diario de agua, la distancia desde el pozo y la capacidad del depósito. Revisamos si conviene almacenar agua para usarla después de la puesta del sol.",
        href: "/paneles-solares-monterrey",
      },
      {
        title: "Cotización de un sistema de bombeo solar",
        description:
          "Selecciona «Bombeo solar» en el formulario. En el mensaje incluye la ubicación del predio, los litros diarios y la distancia de bombeo. Si ya tienes bomba, indica el modelo.",
        href: "/cotizar",
      },
    ],
    scope: [
      "Extracción de agua de pozo para uso agropecuario",
      "Riego por sectores en parcelas agrícolas",
      "Abastecimiento de bebederos para ganado",
      "Llenado de tanques y depósitos en predios rurales",
    ],
    process: [
      "Estimación del volumen diario y del caudal requerido",
      "Revisión del pozo, la tubería y el punto de descarga",
      "Selección de bomba, controlador y paneles solares",
      "Instalación y comprobación del caudal en el sitio",
    ],
    faq: [
      {
        question: "¿Cuántos paneles solares necesito para una bomba de agua?",
        answer:
          "Depende de la potencia de la bomba, las horas de operación y la energía solar disponible en el predio. Por ejemplo, entregar 12 000 litros en seis horas exige un caudal promedio de 2 000 litros por hora. Para calcular los paneles también necesitamos conocer la altura de bombeo y la presión.",
      },
      {
        question: "¿Puedo usar la bomba que ya tengo en mi rancho?",
        answer:
          "Es posible si sus características eléctricas e hidráulicas son compatibles con el sistema propuesto. Para evaluarlo, comparte el modelo, la potencia, el voltaje y los datos de caudal y altura que tengas disponibles.",
      },
      {
        question: "¿Cuánto cuesta instalar bombeo solar para riego?",
        answer:
          "El costo depende del caudal, la altura de bombeo, la presión de riego y los equipos que se puedan aprovechar. Indica tu municipio en Coahuila, Durango o Nuevo León y las condiciones del predio para revisar la cobertura y determinar si hace falta una visita.",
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
