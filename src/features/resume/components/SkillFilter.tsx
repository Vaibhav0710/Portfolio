"use client";

import { useState } from "react";
import { SKILL_FILTERS, SKILL_GROUPS, SKILLS_SECTION, type Skill, type SkillGroup } from "@/lib/constants";
import { isDimmed, type SkillFilterValue } from "@/lib/skills";

interface FilterButtonsProps {
  filter: SkillFilterValue;
  onPick: (value: SkillFilterValue) => void;
}

const FilterButtons = ({ filter, onPick }: FilterButtonsProps) => (
  <div role="group" aria-label={SKILLS_SECTION.filterLabel} className="flex flex-wrap gap-2">
    {SKILL_FILTERS.map((option) => {
      const pressed = option.id === filter;
      return (
        <button
          key={option.id}
          type="button"
          aria-pressed={pressed}
          onClick={() => onPick(option.id)}
          className={`btn px-4 font-label text-xs font-normal ${pressed ? "btn-primary" : "btn-secondary"}`}
        >
          {option.label}
        </button>
      );
    })}
  </div>
);

// Dimmed chips stay in the list and are still read out; only their opacity drops
const SkillChip = ({ skill, dimmed }: { skill: Skill; dimmed: boolean }) => (
  <li className={`chip gap-2 px-3 py-1.5 text-ink transition-opacity ${dimmed ? "opacity-55" : ""}`}>
    <span
      aria-hidden="true"
      className={`size-2 shrink-0 rounded-full border border-accent-text ${skill.where === "work" ? "bg-accent-text" : ""}`}
    />
    {skill.name}
    <span className="sr-only"> ({skill.where === "work" ? SKILLS_SECTION.workNote : SKILLS_SECTION.projectsNote})</span>
  </li>
);

const SkillRow = ({ group, filter }: { group: SkillGroup; filter: SkillFilterValue }) => (
  <div className="flex flex-col gap-2">
    <h3 className="label text-muted">{group.category}</h3>
    <ul className="flex flex-wrap gap-2">
      {group.items.map((skill) => (
        <SkillChip key={skill.name} skill={skill} dimmed={isDimmed(skill, filter)} />
      ))}
    </ul>
  </div>
);

/** The filter buttons, then one row of chips per skill group */
export const SkillFilter = () => {
  const [filter, setFilter] = useState<SkillFilterValue>("all");

  return (
    <div className="flex flex-col gap-5">
      <FilterButtons filter={filter} onPick={setFilter} />
      {SKILL_GROUPS.map((group) => (
        <SkillRow key={group.category} group={group} filter={filter} />
      ))}
      <p className="text-[13px] leading-5 text-muted">{SKILLS_SECTION.legend}</p>
    </div>
  );
};
