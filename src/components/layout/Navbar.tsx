"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { List, X } from "@phosphor-icons/react";
import { ACTION_LABELS, NAV_LINKS, PERSON, type NavLink } from "@/lib/constants";
import { sectionIdFromHref, watchedSectionIds } from "@/lib/sections";
import { ThemeText } from "@/components/ui/ThemeText";
import { CommandPalette } from "./CommandPalette";
import { ThemeToggle } from "./ThemeToggle";
import { useActiveSection } from "./useActiveSection";

const SECTION_IDS = watchedSectionIds(NAV_LINKS.map((link) => sectionIdFromHref(link.href)));
const EMAIL_HREF = `mailto:${PERSON.email}`;
const MENU_ICON_SIZE = 22;

interface NavItemProps {
  link: NavLink;
  isActive: boolean;
}

// aria-current tells screen readers which section is on screen; the underline shows it to everyone else
const NavItem = ({ link, isActive }: NavItemProps) => (
  <a
    href={link.href}
    aria-current={isActive ? "true" : undefined}
    className={`inline-flex min-h-11 items-center underline-offset-8 hover:text-accent-text ${isActive ? "text-accent-text underline" : "text-muted"}`}
  >
    <ThemeText text={link.name} />
  </a>
);

interface PhoneMenuProps {
  activeId: string | null;
  onNavigate: () => void;
}

const PhoneMenu = ({ activeId, onNavigate }: PhoneMenuProps) => (
  <ul id="phone-menu" className="border-t border-rule px-6 pb-4 font-button text-sm md:hidden">
    {NAV_LINKS.map((link) => {
      const isActive = sectionIdFromHref(link.href) === activeId;
      return (
        <li key={link.href}>
          <a
            href={link.href}
            onClick={onNavigate}
            aria-current={isActive ? "true" : undefined}
            className={`flex min-h-12 items-center border-b border-rule ${isActive ? "text-accent-text underline underline-offset-4" : ""}`}
          >
            <ThemeText text={link.name} />
          </a>
        </li>
      );
    })}
    <li>
      <a href={EMAIL_HREF} onClick={onNavigate} className="flex min-h-12 items-center font-semibold">
        <ThemeText text={ACTION_LABELS.email} />
      </a>
    </li>
  </ul>
);

// Escape closes the open phone menu and puts focus back on the button that opened it
const useCloseOnEscape = (isOpen: boolean, close: () => void, focusTarget: RefObject<HTMLButtonElement | null>) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      focusTarget.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close, focusTarget]);
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const activeId = useActiveSection(SECTION_IDS);
  const closeMenu = useCallback(() => setIsOpen(false), []);
  useCloseOnEscape(isOpen, closeMenu, menuButtonRef);

  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-plate">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3 font-button text-sm">
        <a href="#top" className="inline-flex min-h-11 items-center gap-2 font-display text-base font-semibold">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-accent dark:h-4 dark:w-2 dark:rounded-none" />
          {PERSON.name}
        </a>

        <ul className="hidden items-center gap-x-6 font-medium md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <NavItem link={link} isActive={sectionIdFromHref(link.href) === activeId} />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <CommandPalette />
          <ThemeToggle />
          <a href="#contact" className="btn btn-secondary hidden px-4 lg:inline-flex">
            <ThemeText text={ACTION_LABELS.hire} />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border border-rule md:hidden"
            aria-expanded={isOpen}
            aria-controls="phone-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X aria-hidden="true" size={MENU_ICON_SIZE} /> : <List aria-hidden="true" size={MENU_ICON_SIZE} />}
          </button>
        </div>
      </nav>

      {isOpen && <PhoneMenu activeId={activeId} onNavigate={closeMenu} />}
    </header>
  );
};
