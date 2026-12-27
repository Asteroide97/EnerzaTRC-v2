import { servicePages } from "@/data/service-pages";
import { createMetadata } from "@/lib/metadata";
import { ServicePageTemplate } from "@/components/pages/service-page-template";
import { businessConfig } from "@/config/business";
import { SEOJsonLd } from "@/components/common/seo-json-ld";
import { getBreadcrumbJsonLd } from "@/lib/json-ld";

const content = servicePages.industriales;
const url = new URL(content.path, businessConfig.domain).href;
const industrialService = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": url + "#servicio",
  url,
  name: content.title,
  serviceType: "Diseño e instalación de paneles solares industriales",
  description: content.heroDescription,
  provider: { "@id": new URL("/#enerza", businessConfig.domain).href },
  areaServed: ["Torreón, Coahuila", "Monterrey, Nuevo León"].map((name) => ({
    "@type": "City",
    name,
  })),
};

export const metadata = createMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  keywords: content.keywords,
});

export default function PanelesSolaresIndustrialesPage() {
  return (
    <>
      <SEOJsonLd data={industrialService} />
      <SEOJsonLd data={getBreadcrumbJsonLd([
        { name: "Inicio", item: businessConfig.domain + "/" },
        { name: content.title, item: url },
      ])} />
      <ServicePageTemplate content={content} />
    </>
  );
}
