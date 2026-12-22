import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProfileSection } from "@/features/profile";
import { WorkSection, SkillsSection } from "@/features/resume";
import { ProjectsSection } from "@/features/projects";
import { FreelanceSection } from "@/features/freelance";
import { ContactSection } from "@/features/contact";

export default function Home() {
  return (
    <>
      <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-16">
          <ProfileSection />
          <WorkSection />
          <ProjectsSection />
          <FreelanceSection />
          <SkillsSection />
        </div>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
