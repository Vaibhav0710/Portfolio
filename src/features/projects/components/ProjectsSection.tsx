import { SectionRow } from "@/components/ui/SectionRow";
import { PROJECTS_SECTION } from "@/lib/constants";
import { OtherProjects } from "./OtherProjects";
import { VotingProject } from "./VotingProject";

export const ProjectsSection = () => (
  <SectionRow id="projects" heading={PROJECTS_SECTION.heading} intro={PROJECTS_SECTION.intro}>
    <VotingProject />
    <OtherProjects />
  </SectionRow>
);
