import type { Project } from "@/types";

const losAngelesPhotos = [
  ["panoramica", "Vista general de los paneles sobre la cubierta metálica en Ampliación Los Ángeles, Torreón"],
  ["soportes", "Soportes fijados a la lámina antes de colocar los módulos solares"],
  ["montaje", "Paneles colocados junto a la sección de cubierta con soportes aún visibles"],
  ["instaladores", "Personal de instalación junto a los módulos sobre el techo de lámina"],
  ["inversor", "Inversor instalado en una columna bajo la cubierta, con sus cajas de conexión"],
  ["filas", "Filas de módulos fotovoltaicos con las azoteas de Torreón al fondo"],
  ["trabajo-al-atardecer", "Instalador junto a los paneles a contraluz durante el atardecer"],
  ["modulos-al-atardecer", "Detalle de los módulos con el reflejo del cielo y las montañas al fondo"],
].map(([file, alt]) => ({ src: `/images/projects/ampliacion-los-angeles/${file}.jpg`, alt }));

const montebelloPanelCount = 22;
const montebelloPanelWatts = 620;
const montebelloCapacityKwp = montebelloPanelCount * montebelloPanelWatts / 1000;
const montebelloHeading = `Instalación de ${montebelloPanelCount} paneles solares en Montebello`;
const montebelloDescription = `Proyecto fotovoltaico de Enerza con ${montebelloPanelCount} paneles solares de ${montebelloPanelWatts} W, para una capacidad nominal instalada de ${montebelloCapacityKwp} kWp DC.`;

const montebelloPhotos = [
  "Vista general de los paneles instalados sobre la azotea de Montebello bajo cielo despejado",
  "Vista lateral de la fila de módulos y sus soportes sobre la cubierta roja",
  "Conjunto fotovoltaico visto desde el extremo de la azotea bajo cielo nublado",
  "Parte inferior de los módulos con los cables y las patas de la estructura de montaje",
  "Gabinete metálico cerrado bajo los paneles con canalización en la parte inferior",
  "Equipo eléctrico y elementos de protección en un gabinete de cubierta transparente",
  "Instrumento de medición sostenido frente a los módulos solares en la azotea",
].map((alt, index) => ({ src: `/images/projects/montebello/gallery-0${index + 1}.webp`, alt }));

export const projects: Project[] = [
  {
    id: "monterrey-proyecto-reciente",
    slug: "proyecto-solar-monterrey-nuevo-leon",
    seo: {
      title: "Proyecto fotovoltaico en Monterrey, Nuevo León | Enerza TRC",
      description: "Conoce una instalación de paneles solares de Enerza TRC en Monterrey, Nuevo León. Consulta el proyecto y solicita una evaluación para tu inmueble.",
    },
    title: "Nuevo proyecto en Monterrey, Nuevo León",
    location: "Monterrey, Nuevo León",
    state: "Nuevo Leon",
    city: "Monterrey",
    clientType: "comercial",
    serviceType: "Instalacion de sistema solar fotovoltaico",
    capacityKwp: undefined,
    panelCount: undefined,
    inverter: "Por confirmar",
    installationTime: "Por confirmar",
    estimatedSavings: undefined,
    challenge:
      "Disenar una solucion solar adaptada al consumo y a las condiciones del inmueble.",
    solution:
      "Evaluacion tecnica, dimensionamiento del sistema e instalacion profesional.",
    results:
      "Proyecto reciente en Monterrey que confirma atencion activa en Nuevo Leon.",
    coverImage: "/images/projects/monterrey-proyecto-reciente.jpeg",
    gallery: [{ src: "/images/projects/monterrey-proyecto-reciente.jpeg", alt: "Instalación fotovoltaica en Monterrey, Nuevo León" }],
    featured: true,
    relatedCities: ["Monterrey", "Nuevo Leon", "Norte de Mexico"],
  },
  {
    id: "real-del-nogalar",
    slug: "real-del-nogalar-paneles-solares",
    seo: {
      title: "18 paneles solares en Real del Nogalar | Enerza TRC",
      description: "Conoce la instalación residencial de 18 paneles solares en Real del Nogalar, Coahuila. Consulta el proyecto de Enerza TRC y cotiza un sistema para tu casa.",
    },
    title: "Real del Nogalar",
    location: "Real del Nogalar, Coahuila",
    state: "Coahuila",
    city: "Real del Nogalar",
    clientType: "residencial",
    serviceType: "Instalacion de sistema solar fotovoltaico",
    capacityKwp: undefined,
    panelCount: 18,
    inverter: undefined,
    installationTime: undefined,
    estimatedSavings: undefined,
    challenge:
      "Resolver un proyecto residencial con datos tecnicos parciales sin inventar metricas no confirmadas.",
    solution:
      "Instalacion del sistema y puesta en marcha con seguimiento tecnico posterior.",
    results:
      "Proyecto residencial de Enerza TRC con 18 paneles instalados.",
    coverImage: "/images/projects/real-del-nogalar.jpeg",
    gallery: [{ src: "/images/projects/real-del-nogalar.jpeg", alt: "Instalación fotovoltaica en Real del Nogalar, Coahuila" }],
    featured: true,
    relatedCities: ["Torreon", "La Laguna", "Coahuila", "Norte de Mexico"],
  },
  {
    id: "ampliacion-senderos",
    slug: "ampliacion-senderos-paneles-solares",
    seo: {
      title: "6 paneles solares en Ampliación Senderos | Enerza TRC",
      description: "Explora el proyecto residencial de Enerza TRC en Ampliación Senderos, Coahuila. Esta instalación cuenta con 6 paneles solares para una vivienda.",
    },
    title: "Ampliación Senderos",
    location: "Ampliación Senderos, Coahuila",
    state: "Coahuila",
    city: "Ampliacion Senderos",
    clientType: "residencial",
    serviceType: "Instalacion de sistema solar fotovoltaico",
    capacityKwp: undefined,
    panelCount: 6,
    inverter: undefined,
    installationTime: undefined,
    estimatedSavings: undefined,
    challenge:
      "Presentar el caso con datos confirmados y aclarar que Ampliacion Senderos es el nombre de la zona del proyecto.",
    solution:
      "Instalacion solar en la zona Ampliacion Senderos con seguimiento tecnico del sistema.",
    results:
      "Proyecto residencial en Ampliacion Senderos con 6 paneles instalados.",
    coverImage: "/images/projects/ampliacion-senderos.jpeg",
    gallery: [{ src: "/images/projects/ampliacion-senderos.jpeg", alt: "Instalación fotovoltaica en Ampliación Senderos, Coahuila" }],
    featured: true,
    relatedCities: ["Torreon", "La Laguna", "Coahuila", "Norte de Mexico"],
  },
  {
    id: "ampliacion-los-angeles",
    slug: "instalacion-solar-ampliacion-los-angeles-torreon",
    seo: {
      title: "Instalación solar en Ampliación Los Ángeles, Torreón | Enerza TRC",
      description: "Consulta las fotos del montaje de paneles solares en Ampliación Los Ángeles, Torreón, desde los soportes sobre la cubierta metálica hasta el inversor.",
    },
    title: "Instalación solar en Ampliación Los Ángeles",
    location: "Ampliación Los Ángeles, Torreón, Coahuila",
    city: "Torreón",
    state: "Coahuila",
    serviceType: "Instalación de sistema solar fotovoltaico",
    coverImage: losAngelesPhotos[0].src,
    gallery: losAngelesPhotos,
    featured: true,
    relatedCities: ["Torreón", "La Laguna", "Coahuila", "Norte de México"],
  },
  {
    id: "montebello",
    slug: "instalacion-solar-montebello",
    title: "Instalación solar en Montebello",
    heading: montebelloHeading,
    introduction: montebelloDescription,
    seo: {
      title: `Instalación solar de ${montebelloCapacityKwp} kWp en Montebello | Enerza TRC`,
      description: montebelloDescription,
      canonical: "https://www.enerzatrc.com.mx/proyectos/instalacion-solar-montebello",
    },
    location: "Montebello",
    city: "",
    state: "",
    serviceType: "Instalación de sistema solar fotovoltaico",
    panelCount: montebelloPanelCount,
    panelWatts: montebelloPanelWatts,
    capacityKwp: montebelloCapacityKwp,
    coverImage: "/images/projects/montebello/cover.webp",
    gallery: montebelloPhotos,
    featured: true,
    relatedCities: [],
  },
];

export const monterreyFeaturedProject = projects.find(
  (project) => project.id === "monterrey-proyecto-reciente",
);

export const featuredProjects = [...projects].sort((a, b) => {
  if (a.id === "monterrey-proyecto-reciente") {
    return -1;
  }

  if (b.id === "monterrey-proyecto-reciente") {
    return 1;
  }

  return 0;
});

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: Project, limit = 2) {
  return projects.filter((item) => item.slug !== project.slug).slice(0, limit);
}
