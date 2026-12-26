import { createMetadata } from "@/lib/metadata";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { PageHero } from "@/components/pages/page-hero";

export const metadata = createMetadata({
  title: "Ingeniería solar en el norte de México",
  description:
    "Conoce a Enerza TRC. Diseñamos, instalamos y mantenemos sistemas solares en Torreón, La Laguna y Monterrey. Descubre cómo trabajamos con tu recibo de CFE.",
  path: "/nosotros",
  keywords: ["Enerza TRC", "empresa de paneles solares", "ingenieria solar regional"],
});

const aboutRows = [
  {
    index: "01",
    title: "Enfoque técnico",
    description:
      "Enerza TRC trabaja proyectos solares para hogares, negocios, industria y operación agrícola con atención en consumo real, seguridad eléctrica y acompañamiento posterior.",
  },
  {
    index: "02",
    title: "Forma de trabajo",
    description:
      "Cada proyecto se revisa desde el recibo CFE, el diagnóstico del inmueble, la propuesta técnica, la instalación y el seguimiento del sistema.",
  },
  {
    index: "03",
    title: "Cobertura regional",
    description:
      "Torreón y La Laguna son zonas principales. Monterrey y Nuevo León también forman parte de la atención activa, junto con proyectos en otras zonas del norte de México.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title="Ingeniería solar con enfoque técnico y cobertura regional"
        description="Enerza TRC trabaja con diseño según consumo real, instalación segura, mantenimiento y seguimiento postventa."
      />
      <Container className="space-y-16 py-16 lg:py-20">
        <section className="grid gap-6 border-y border-foreground/12 py-8">
          {aboutRows.map((item) => (
            <article
              key={item.title}
              className="grid gap-4 border-b border-foreground/12 pb-6 last:border-b-0 last:pb-0 lg:grid-cols-[90px_260px_1fr]"
            >
              <p className="field-label text-primary">{item.index}</p>
              <h2 className="font-heading text-2xl font-semibold">{item.title}</h2>
              <p className="text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <SectionHeading
            eyebrow="Compromiso"
            title="Soluciones solares con criterio técnico"
            description="Cada propuesta debe responder al consumo, al tipo de inmueble y al objetivo del proyecto."
          />
          <div className="cut-corner border border-foreground/12 bg-secondary p-8 text-secondary-foreground">
            <p className="field-label text-primary">Experiencia</p>
            <h2 className="mt-4 font-heading text-2xl font-semibold">
              Instalación, mantenimiento y soporte
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Enerza TRC acompaña proyectos solares con una lectura clara del
              consumo, una ejecución ordenada y seguimiento después de la puesta en
              marcha.
            </p>
          </div>
        </section>
      </Container>
    </>
  );
}
