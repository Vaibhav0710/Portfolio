"use client";

import { useEffect, useEffectEvent, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { TerminalWindow } from "@phosphor-icons/react";
import { COMMANDS, filterCommands, moveIndex, type Command } from "@/lib/commands";
import { COMMAND_PALETTE } from "@/lib/constants";

const LIST_ID = "command-list";
const optionId = (command: Command) => `command-${command.name}`;

const runCommand = ({ href }: Command) => {
  if (href.startsWith("https://")) window.open(href, "_blank", "noopener,noreferrer");
  else window.location.assign(href);
};

const isPaletteShortcut = (event: globalThis.KeyboardEvent) =>
  (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && event.key.toLowerCase() === "k";

interface CommandListProps {
  commands: Command[];
  activeIndex: number;
  onPick: (command: Command) => void;
}

const CommandList = ({ commands, activeIndex, onPick }: CommandListProps) => (
  <ul id={LIST_ID} role="listbox" aria-label={COMMAND_PALETTE.label} className="flex max-h-80 flex-col gap-1 overflow-y-auto p-2">
    {commands.map((command, i) => (
      <li
        key={command.name}
        id={optionId(command)}
        role="option"
        aria-selected={i === activeIndex}
        onClick={() => onPick(command)}
        className={`flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-box px-3 hover:bg-tint ${i === activeIndex ? "bg-tint text-accent-text" : ""}`}
      >
        <span>./{command.name}</span>
        <span className="text-right text-muted">{command.description}</span>
      </li>
    ))}
  </ul>
);

/** Keyboard navigation in a native modal <dialog>, which traps focus and closes on Escape by itself */
export const CommandPalette = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const commands = filterCommands(COMMANDS, query);
  const active: Command | undefined = commands[activeIndex];

  const search = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
  };
  const open = () => {
    search("");
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const pick = (command: Command) => {
    close();
    runCommand(command);
  };

  const onShortcut = useEffectEvent((event: globalThis.KeyboardEvent) => {
    if (!isPaletteShortcut(event)) return;
    event.preventDefault();
    if (dialogRef.current?.open) close();
    else open();
  });

  useEffect(() => {
    const listener = (event: globalThis.KeyboardEvent) => onShortcut(event);
    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(moveIndex(activeIndex, event.key === "ArrowDown" ? 1 : -1, commands.length));
    }
    if (event.key === "Enter" && active) {
      event.preventDefault();
      pick(active);
    }
  };

  // Only the backdrop has the dialog itself as the click target
  const closeOnBackdrop = (event: MouseEvent) => {
    if (event.target === dialogRef.current) close();
  };

  return (
    <>
      {/* The button belongs to the terminal look; the shortcut works in both themes */}
      <button
        type="button"
        onClick={open}
        aria-label={COMMAND_PALETTE.open}
        className="label hidden min-h-11 cursor-pointer items-center gap-2 rounded-box border border-rule bg-tint px-3 text-muted hover:text-ink dark:lg:inline-flex"
      >
        <TerminalWindow aria-hidden="true" size={16} className="text-accent-text" />
        <kbd>{COMMAND_PALETTE.shortcut}</kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={COMMAND_PALETTE.label}
        onClick={closeOnBackdrop}
        className="label mx-auto mt-20 w-[calc(100%-2rem)] max-w-lg rounded-card border border-rule bg-plate text-ink backdrop:bg-black/60"
      >
        <div className="flex items-center gap-3 border-b border-rule bg-tint px-4">
          <span aria-hidden="true" className="text-accent-text">
            &gt;
          </span>
          <input
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={LIST_ID}
            aria-activedescendant={active && optionId(active)}
            aria-label={COMMAND_PALETTE.label}
            autoComplete="off"
            autoFocus
            value={query}
            placeholder={COMMAND_PALETTE.placeholder}
            onChange={(event) => search(event.target.value)}
            onKeyDown={onKeyDown}
            className="min-h-12 w-full bg-transparent text-base outline-none placeholder:text-muted sm:text-sm"
          />
        </div>
        <CommandList commands={commands} activeIndex={activeIndex} onPick={pick} />
        {commands.length === 0 && <p className="px-5 pb-4 text-muted">{COMMAND_PALETTE.empty}</p>}
        <p className="border-t border-rule px-4 py-3 text-muted">{COMMAND_PALETTE.hint}</p>
      </dialog>
    </>
  );
};
