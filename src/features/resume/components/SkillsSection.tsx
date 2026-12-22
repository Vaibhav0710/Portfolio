import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ChipList } from "@/components/ui/ChipList";
import { SectionRow } from "@/components/ui/SectionRow";
import {
  CERTIFICATIONS,
  EDUCATION,
  EDUCATION_SECTION,
  SKILLS_SECTION,
  type Certification,
  type EducationItem,
} from "@/lib/constants";
import { SkillFilter } from "./SkillFilter";

const EducationCard = ({ item }: { item: EducationItem }) => (
  <article className="card flex flex-col gap-2 p-4">
    <p className="label tabular-nums text-accent-text">{item.period}</p>
    <h4 className="font-display text-base font-semibold">{item.degree}</h4>
    <p className="text-[13px] leading-5 text-muted">{[item.institution, item.grade].filter(Boolean).join(" · ")}</p>
    {item.note && <p className="text-[13px] leading-5 text-muted">{item.note}</p>}
    {item.modules && <ChipList label="Modules" items={item.modules} />}
  </article>
);

const CertificationRow = ({ cert }: { cert: Certification }) => {
  const text = (
    <span>
      {cert.name} <span className="text-muted">· {[cert.issuer, cert.date].filter(Boolean).join(", ")}</span>
    </span>
  );
  const row = "flex min-h-11 items-center justify-between gap-3 border-b border-rule py-2";

  return (
    <li>
      {cert.link ? (
        <a href={cert.link} target="_blank" rel="noreferrer" className={`${row} hover:text-accent-text`}>
          {text}
          <span className="sr-only">, {EDUCATION_SECTION.certificateLink}</span>
          <ArrowUpRight aria-hidden="true" size={16} className="shrink-0" />
        </a>
      ) : (
        <div className={row}>{text}</div>
      )}
    </li>
  );
};

export const SkillsSection = () => (
  <SectionRow id="skills" heading={SKILLS_SECTION.heading} intro={SKILLS_SECTION.intro}>
    <SkillFilter />
    <div className="flex flex-col gap-3">
      <h3 className="font-display text-xl font-semibold">{EDUCATION_SECTION.heading}</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {EDUCATION.map((item) => (
          <EducationCard key={item.degree} item={item} />
        ))}
      </div>
    </div>
    <div className="flex flex-col gap-1">
      <h3 className="font-display text-xl font-semibold">{EDUCATION_SECTION.certificationsHeading}</h3>
      <ul>
        {CERTIFICATIONS.map((cert) => (
          <CertificationRow key={cert.name} cert={cert} />
        ))}
      </ul>
    </div>
  </SectionRow>
);
