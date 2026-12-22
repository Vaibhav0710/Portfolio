import { ArrowUpRight, DownloadSimple, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { ThemeText } from "@/components/ui/ThemeText";
import { ACTION_LABELS, HERO, PERSON } from "@/lib/constants";
import { Snapshot } from "./Snapshot";

const PHOTO_SIZE = 72;
const ICON_SIZE = 18;

// The photo comes from our own /api route and is small, so next/image would add nothing
const Portrait = ({ src, themeClass }: { src: string; themeClass: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={src}
    alt={`Portrait of ${PERSON.name}`}
    width={PHOTO_SIZE}
    height={PHOTO_SIZE}
    className={`size-18 shrink-0 rounded-card border border-rule object-cover ${themeClass}`}
  />
);

// Both photos are in the page and the "dark" class on <html> shows one, so the theme toggle swaps them instantly
const Intro = () => (
  <>
    <div className="flex items-center gap-4">
      <Portrait src={PERSON.photo.light} themeClass="dark:hidden" />
      <Portrait src={PERSON.photo.dark} themeClass="hidden dark:block" />
      <p className="label inline-flex items-center gap-2 rounded-pill border border-rule bg-plate px-3 py-1.5">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-ok" />
        {HERO.badge}
      </p>
    </div>
    <div className="flex flex-col gap-2">
      <p className="hidden items-center gap-2 font-label text-sm font-bold text-accent-text dark:flex">
        <span aria-hidden="true">{HERO.prompt} —</span>
        {PERSON.role}
        <span aria-hidden="true" className="cursor" />
      </p>
      <h1
        id="hero-title"
        className="text-balance font-display text-[32px] font-bold leading-[38px] tracking-[-0.5px] md:text-[52px] md:leading-[58px] md:tracking-[-1px]"
      >
        {HERO.headline}
      </h1>
    </div>
    <p className="max-w-[62ch] text-pretty text-lg leading-7 text-muted">{HERO.pitch}</p>
  </>
);

const Actions = () => (
  <div className="flex flex-wrap items-center gap-3">
    <a href={`mailto:${PERSON.email}`} className="btn btn-primary">
      <EnvelopeSimple aria-hidden="true" size={ICON_SIZE} />
      <ThemeText text={ACTION_LABELS.email} />
    </a>
    <a href={PERSON.cv} className="btn btn-secondary">
      <DownloadSimple aria-hidden="true" size={ICON_SIZE} />
      <ThemeText text={ACTION_LABELS.cv} />
    </a>
    {[
      { label: ACTION_LABELS.github, href: PERSON.github },
      { label: ACTION_LABELS.linkedin, href: PERSON.linkedin },
    ].map(({ label, href }) => (
      <a
        key={href}
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center gap-1 px-2 font-button text-sm font-semibold text-muted hover:text-accent-text"
      >
        {label}
        <ArrowUpRight aria-hidden="true" size={14} />
      </a>
    ))}
  </div>
);

export const ProfileSection = () => (
  <section id="top" aria-labelledby="hero-title" className="grid items-start gap-8 lg:grid-cols-12">
    <div className="flex flex-col gap-6 lg:col-span-8">
      <Intro />
      <Actions />
    </div>
    <Snapshot />
  </section>
);
