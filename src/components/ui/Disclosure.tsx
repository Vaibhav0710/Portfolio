import type { ReactNode } from "react";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";

/** A native <details> panel, so it works without script and find-in-page can open it */
export const Disclosure = ({ label, children }: { label: string; children: ReactNode }) => (
  <details className="disclosure rounded-box border border-rule bg-paper">
    <summary className="rounded-box px-4 font-button text-sm font-semibold hover:bg-tint">
      {label}
      <CaretDown aria-hidden="true" size={16} className="shrink-0 text-accent-text" />
    </summary>
    <div className="border-t border-rule p-4">{children}</div>
  </details>
);
