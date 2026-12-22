import type { ReactNode } from "react";
import { ThemeText } from "./ThemeText";

interface SectionRowProps {
  id: string;
  heading: string;
  intro: string;
  children: ReactNode;
}

/** One row of the index layout: heading and intro on the left, cards on the right, stacked on small screens */
export const SectionRow = ({ id, heading, intro, children }: SectionRowProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className="grid gap-8 border-t border-rule pt-6 lg:grid-cols-12">
    <div className="flex flex-col gap-2 lg:col-span-4">
      <h2
        id={`${id}-title`}
        className="font-display text-[26px] font-semibold leading-8 tracking-[-0.25px] md:text-4xl md:leading-[42px] md:tracking-[-0.5px]"
      >
        <ThemeText text={heading} />
      </h2>
      <p className="max-w-prose text-pretty text-muted">{intro}</p>
    </div>
    <div className="flex min-w-0 flex-col gap-6 lg:col-span-8">{children}</div>
  </section>
);
