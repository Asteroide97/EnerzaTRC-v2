import { createMetadata } from "@/lib/metadata";
import { Container } from "@/components/common/container";
import { CTAButton } from "@/components/common/cta-button";
import { SEOJsonLd } from "@/components/common/seo-json-ld";
import { SectionHeading } from "@/components/common/section-heading";
import { PageHero } from "@/components/pages/page-hero";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { fullFaqs } from "@/data/site-content";
import { getFaqJsonLd } from "@/lib/json-ld";
import { getWhatsAppHref } from "@/lib/contact";

export const metadata = createMetadata({
  title: "Preguntas frecuentes sobre paneles solares",
  description:
    "¿Cuántos paneles solares necesitas? Consulta cómo cotizar con tu recibo de CFE, qué influye en el ahorro y cómo funciona la interconexión con Enerza TRC.",
  path: "/preguntas-frecuentes",
  keywords: [
    "preguntas frecuentes paneles solares",
    "ahorro paneles solares",
    "mantenimiento paneles solares",
    "trámite CFE paneles solares",
  ],
});

const answers = [
  {
    question: "¿Cuántos paneles solares necesito para mi casa?",
    answer:
      "La cantidad depende de tu consumo en kWh, la potencia de cada panel y las condiciones del techo. Para estimarla, Enerza TRC revisa tu recibo de CFE y la ubicación del inmueble. El importe en pesos por sí solo no permite calcular cuántos paneles necesitas.",
  },
  {
    question: "¿Qué necesito para cotizar paneles solares con Enerza TRC?",
    answer:
      "Ten a mano tu recibo de CFE e indica tu ciudad y el servicio que buscas. Especifica si la instalación es para una casa, un negocio o una industria. Si ya tienes paneles, aclara si necesitas mantenimiento o apoyo con la interconexión.",
  },
  ...fullFaqs,
];

export default function PreguntasFrecuentesPage() {
  return (
    <>
      <SEOJsonLd data={getFaqJsonLd(answers)} />
      <PageHero
        eyebrow="Preguntas frecuentes"
        title="Preguntas frecuentes sobre paneles solares"
        description="Respuestas sobre ahorro, CFE, mantenimiento, monitoreo y cotización de sistemas solares."
        actions={
          <>
            <CTAButton href="/cotizar" showArrow>
              Solicitar cotización
            </CTAButton>
            <CTAButton href={getWhatsAppHref()} external variant="outline">
              WhatsApp
            </CTAButton>
          </>
        }
      />
      <Container className="space-y-16 py-16 lg:py-20">
        <section className="space-y-8">
          <SectionHeading
            eyebrow="Respuestas claras"
            title="Lo que necesitas saber antes de cotizar"
            description="Información directa sobre ahorro, interconexión, mantenimiento y monitoreo."
          />
          <FAQAccordion items={answers} />
        </section>

        <section className="cut-corner border border-foreground/12 bg-primary/10 p-8">
          <p className="field-label text-primary">Siguiente paso</p>
          <h2 className="mt-4 max-w-3xl font-heading text-3xl font-semibold tracking-tight">
            Si ya resolviste tus dudas, continúa con cotización o contacto.
          </h2>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/cotizar" showArrow>
              Ir a cotizar
            </CTAButton>
            <CTAButton href="/panel-de-control" variant="outline">
              Ver panel de control
            </CTAButton>
          </div>
        </section>
      </Container>
    </>
  );
}
