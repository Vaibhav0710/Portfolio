import { MINOR_PROJECTS, OTHER_PROJECTS, PROJECT_CARDS, type MinorProject, type Project } from "@/lib/constants";

const ProjectCard = ({ project }: { project: Project }) => (
  <article className="card flex flex-col gap-3">
    <p className="label tabular-nums text-accent-text">{project.period}</p>
    <h3 className="font-display text-xl font-semibold">{project.title}</h3>
    <p className="text-pretty text-muted">{project.summary}</p>
    <div className="mt-auto flex flex-col">
      <p className="label pt-1 text-muted">{project.stack}</p>
      <a
        href={project.link}
        target="_blank"
        rel="noreferrer"
        className="link inline-flex min-h-11 items-center self-start font-button text-sm font-semibold"
      >
        {OTHER_PROJECTS.codeLink}
        <span className="sr-only">: {project.title}</span>
      </a>
    </div>
  </article>
);

const MinorRow = ({ project }: { project: MinorProject }) => (
  <li className="flex flex-col border-t border-rule pt-3">
    <h4 className="font-display text-base font-semibold">{project.name}</h4>
    <p className="text-muted">{project.description}</p>
    <p className="flex flex-wrap gap-x-5 font-button text-sm">
      {project.links.map((link) => (
        <a key={link.link} href={link.link} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center">
          {link.name}
        </a>
      ))}
    </p>
  </li>
);

/** The smaller project cards, then the training projects */
export const OtherProjects = () => (
  <>
    <div className="grid gap-6 md:grid-cols-2">
      {PROJECT_CARDS.map((project) => (
        <ProjectCard key={project.link} project={project} />
      ))}
    </div>
    <div className="card flex flex-col gap-4">
      <h3 className="font-display text-xl font-semibold">{OTHER_PROJECTS.earlierHeading}</h3>
      <ul className="flex flex-col gap-3">
        {MINOR_PROJECTS.map((project) => (
          <MinorRow key={project.name} project={project} />
        ))}
      </ul>
    </div>
  </>
);
