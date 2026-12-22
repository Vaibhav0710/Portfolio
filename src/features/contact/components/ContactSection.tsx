import { EnvelopeSimple, GithubLogo, LinkedinLogo, Phone } from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { ThemeText } from "@/components/ui/ThemeText";
import { ACTION_LABELS, CONTACT_LINKS, CONTACT_SECTION, PERSON, type ContactLink } from "@/lib/constants";
import { ContactForm } from "./ContactForm";

const LINK_ICONS: Record<ContactLink["label"], Icon> = {
  Email: EnvelopeSimple,
  Phone,
  LinkedIn: LinkedinLogo,
  GitHub: GithubLogo,
};

// Web links open in a new tab; mailto: and tel: hand off to the visitor's own apps
const linkTarget = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {});

const ContactRow = ({ link }: { link: ContactLink }) => {
  const LinkIcon = LINK_ICONS[link.label];
  return (
    <li>
      <a href={link.href} {...linkTarget(link.href)} className="inline-flex min-h-11 items-center gap-2.5 hover:text-accent-text">
        <LinkIcon aria-hidden="true" size={18} className="shrink-0 text-accent-text" />
        <span className="sr-only">{link.label}: </span>
        <span className="font-label text-[13px] [overflow-wrap:anywhere]">{link.value}</span>
      </a>
    </li>
  );
};

export const ContactSection = () => (
  <section id="contact" aria-labelledby="contact-title" className="inverse border-t border-rule bg-paper dark:bg-transparent">
    <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-12">
      <div className="flex flex-col gap-4 lg:col-span-5">
        <h2 id="contact-title" className="font-display text-[26px] font-semibold leading-8 md:text-4xl md:leading-[42px]">
          <ThemeText text={CONTACT_SECTION.heading} />
        </h2>
        <p className="max-w-prose text-pretty text-muted">{CONTACT_SECTION.intro}</p>
        <p className="font-label text-[13px] text-muted">{CONTACT_SECTION.notice}</p>
        <ul className="flex flex-col">
          {CONTACT_LINKS.map((link) => (
            <ContactRow key={link.label} link={link} />
          ))}
        </ul>
        <a href={PERSON.cv} className="btn btn-secondary self-start">
          <ThemeText text={ACTION_LABELS.cv} />
        </a>
      </div>
      <div className="lg:col-span-7">
        <ContactForm />
      </div>
    </div>
  </section>
);
