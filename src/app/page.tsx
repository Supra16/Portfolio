import { ContactSection } from "@/components/contact-section";
import { CursorBasketball } from "@/components/cursor-basketball";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://suprathik.dev";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Suprathik Vinayakula",
    url: siteUrl,
    jobTitle: "Software Engineer",
    email: "mailto:suprathik639@gmail.com",
    sameAs: ["https://www.linkedin.com/in/svinayakula", "https://github.com/Supra16"],
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Illinois Urbana-Champaign" },
    knowsAbout: ["Distributed systems", "Cloud computing", "Applied AI", "GPU computing"],
  };

  return (
    <>
      <CursorBasketball />
      <a href="#main-content" className="sr-only z-[100] bg-white p-3 text-black focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <footer className="border-t border-white/10 bg-[#0a1119] px-5 py-8 text-center text-sm text-slate-400">
        <p>Designed and built by Suprathik Vinayakula.</p>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
