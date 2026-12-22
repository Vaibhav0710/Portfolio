import { COMMAND_PALETTE, PERSON } from "@/lib/constants";

export const Footer = () => (
  <footer className="inverse border-t border-rule bg-paper dark:bg-plate">
    <div className="label mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-6 py-4 text-muted">
      <span>
        {PERSON.name} · {PERSON.location}
      </span>
      <span className="hidden dark:lg:inline">{COMMAND_PALETTE.footerHint}</span>
      <a href={PERSON.sourceCode} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center">
        Source on GitHub
      </a>
    </div>
  </footer>
);
