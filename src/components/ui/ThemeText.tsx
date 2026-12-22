import { toCommand } from "@/lib/commands";

/**
 * Plain text in the light theme and a shell-style command in the dark one ("Work" and "./work").
 * Screen readers always get the plain text.
 */
export const ThemeText = ({ text }: { text: string }) => (
  <>
    <span className="dark:sr-only">{text}</span>
    <span aria-hidden="true" className="hidden dark:inline">
      {toCommand(text)}
    </span>
  </>
);
