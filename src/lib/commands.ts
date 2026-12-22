import { ACTION_LABELS, NAV_LINKS, PERSON } from "./constants";

export interface Command {
  name: string;
  description: string;
  href: string;
}

/** Text as a shell-style command for the dark theme: "Email Vaibhav" becomes "./email-vaibhav" */
export const toCommand = (text: string): string =>
  `./${text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;

export const COMMANDS: Command[] = [
  ...NAV_LINKS.map((link) => ({ name: link.name.toLowerCase(), description: `Jump to ${link.name}`, href: link.href })),
  { name: "cv", description: ACTION_LABELS.cv, href: PERSON.cv },
  { name: "email", description: ACTION_LABELS.email, href: `mailto:${PERSON.email}` },
  { name: "github", description: "Open GitHub profile", href: PERSON.github },
  { name: "linkedin", description: "Open LinkedIn profile", href: PERSON.linkedin },
];

export const filterCommands = (commands: Command[], query: string): Command[] => {
  const wanted = query.trim().toLowerCase().replace(/^\.\//, "");
  return commands.filter(
    ({ name, description }) => name.includes(wanted) || description.toLowerCase().includes(wanted),
  );
};

/** The next highlighted row, wrapping at both ends; 0 when the list is empty */
export const moveIndex = (index: number, step: 1 | -1, count: number): number =>
  count === 0 ? 0 : (index + step + count) % count;
