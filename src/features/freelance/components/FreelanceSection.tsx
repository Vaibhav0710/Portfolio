import { Database, PlugsConnected, Robot } from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { SectionRow } from "@/components/ui/SectionRow";
import { FREELANCE_SECTION, SERVICES, type Service } from "@/lib/constants";

const SERVICE_ICONS: Record<Service["icon"], Icon> = { api: PlugsConnected, data: Database, llm: Robot };

const ServiceCard = ({ service }: { service: Service }) => {
  const ServiceIcon = SERVICE_ICONS[service.icon];
  return (
    <li className="card flex flex-col gap-2">
      <ServiceIcon aria-hidden="true" size={22} className="text-accent-text" />
      <h3 className="font-display text-base font-semibold">{service.title}</h3>
      <p className="text-pretty text-[13px] leading-5 text-muted">{service.body}</p>
      <p className="label mt-auto pt-2 text-accent-text">{service.stack}</p>
    </li>
  );
};

export const FreelanceSection = () => (
  <SectionRow id="freelance" heading={FREELANCE_SECTION.heading} intro={FREELANCE_SECTION.intro}>
    <ul className="grid gap-4 md:grid-cols-3">
      {SERVICES.map((service) => (
        <ServiceCard key={service.title} service={service} />
      ))}
    </ul>
  </SectionRow>
);
