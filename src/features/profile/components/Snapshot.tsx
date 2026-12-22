import { SNAPSHOT, STATS } from "@/lib/constants";

/** The production numbers a recruiter scans first, beside the hero text */
export const Snapshot = () => (
  <aside aria-label={SNAPSHOT.label} className="inverse flex flex-col gap-6 rounded-card border border-rule bg-paper p-6 dark:bg-plate lg:col-span-4">
    <div className="label flex flex-wrap items-center justify-between gap-2 text-accent-text">
      <h2 className="uppercase">{SNAPSHOT.label}</h2>
      <span className="text-muted">{SNAPSHOT.period}</span>
    </div>
    <ul className="grid grid-cols-2 gap-4">
      {STATS.map((stat) => (
        <li key={stat.label} className="flex flex-col gap-1 rounded-box border border-rule bg-plate p-4 dark:bg-tint">
          <span className="font-display text-2xl font-semibold tabular-nums">{stat.figure}</span>
          <span className="label text-muted">{stat.label}</span>
        </li>
      ))}
    </ul>
    <div className="label flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-rule pt-4 text-muted">
      <span>{SNAPSHOT.notice}</span>
      <span>{SNAPSHOT.place}</span>
    </div>
  </aside>
);
