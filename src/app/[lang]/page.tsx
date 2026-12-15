import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Project from "@/components/Project";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";
import SidebarWrapper from "@/components/SidebarWrapper";
import { sections, type Section } from "@/config/sections";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const t = getDictionary(lang);
  const sectionOrder: Section[] = sections.map((s) => ({ ...s, title: t.sections[s.slug] }));
  const section = Object.fromEntries(sectionOrder.map((s) => [s.slug, s])) as Record<Section["slug"], Section>;

  return (
    <div>
      <Hero lang={lang} t={t.hero} />
      <main id="main">
        <AboutMe
          number={section["about-me"].key}
          title={section["about-me"].title}
          summary={t.summary}
          about={t.about}
        />
        <div id="content">
          <Project number={section.projects.key} title={section.projects.title} projects={t.projects} labels={t.labels} />
          <Skills number={section.skills.key} title={section.skills.title} groups={t.skills} />
          <Experience
            number={section.experience.key}
            title={section.experience.title}
            experiences={t.experiences}
          />
          <SidebarWrapper sectionOrder={sectionOrder} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
