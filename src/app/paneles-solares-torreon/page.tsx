import { CityLandingTemplate } from "@/components/pages/city-landing-template";
import { cityPages } from "@/data/service-pages";
import { projects } from "@/data/projects";
import { createMetadata } from "@/lib/metadata";

const content = cityPages.torreon;
const relatedProjects = projects.filter((project) =>
  project.relatedCities.some((city) =>
    ["Torreon", "La Laguna", "Gomez Palacio", "Lerdo", "San Pedro"].includes(city),
  ),
);

export const metadata = createMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  keywords: content.keywords,
});

export default function PanelesSolaresTorreonPage() {
  return (
    <CityLandingTemplate
      title={content.title}
      description={content.metaDescription}
      intro={content.intro}
      localFocus={content.localFocus}
      faq={content.faq}
      projects={relatedProjects}
    />
  );
}
