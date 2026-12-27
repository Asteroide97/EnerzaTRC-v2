import { CityLandingTemplate } from "@/components/pages/city-landing-template";
import { cityPages } from "@/data/service-pages";
import {
  featuredProjects,
  monterreyFeaturedProject,
  projects,
} from "@/data/projects";
import { createMetadata } from "@/lib/metadata";

const content = cityPages.monterrey;
const regionalSupportProjects = [
  ...featuredProjects.filter((project) => project.id !== "monterrey-proyecto-reciente"),
  ...projects.filter(
    (project) =>
      project.id !== "monterrey-proyecto-reciente" && !project.featured,
  ),
].slice(0, 3);

export const metadata = createMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  keywords: content.keywords,
});

export default function PanelesSolaresMonterreyPage() {
  return (
    <CityLandingTemplate
      title={content.title}
      description={content.metaDescription}
      intro={content.intro}
      localFocus={content.localFocus}
      faq={content.faq}
      projects={regionalSupportProjects}
      featuredProject={monterreyFeaturedProject}
    />
  );
}
