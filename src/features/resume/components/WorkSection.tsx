import { ChipList } from "@/components/ui/ChipList";
import { Disclosure } from "@/components/ui/Disclosure";
import { SectionRow } from "@/components/ui/SectionRow";
import { EXPERIENCE, WORK_SECTION, type RoleBullet } from "@/lib/constants";

const BulletList = ({ bullets }: { bullets: RoleBullet[] }) => (
  <ul className="flex list-disc flex-col gap-3 pl-5 text-muted marker:text-accent-text">
    {bullets.map((bullet) => (
      <li key={bullet.title} className="text-pretty">
        <strong className="font-semibold text-ink">{bullet.title}.</strong> {bullet.text}
      </li>
    ))}
  </ul>
);

export const WorkSection = () => (
  <SectionRow id="work" heading={WORK_SECTION.heading} intro={WORK_SECTION.intro}>
    <article className="card flex flex-col gap-5">
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-xl font-semibold">
          {EXPERIENCE.title} · {EXPERIENCE.company}
        </h3>
        <p className="label tabular-nums text-accent-text">{EXPERIENCE.period}</p>
        <p className="w-full text-[13px] leading-5 text-muted">{EXPERIENCE.description}</p>
      </header>
      <BulletList bullets={EXPERIENCE.highlights} />
      <Disclosure label={WORK_SECTION.more}>
        <BulletList bullets={EXPERIENCE.more} />
      </Disclosure>
      <ChipList label="Stack" items={EXPERIENCE.stack} />
    </article>
  </SectionRow>
);
