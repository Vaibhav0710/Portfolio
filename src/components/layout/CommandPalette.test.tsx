import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { PERSON } from "@/lib/constants";
import { CommandPalette } from "./CommandPalette";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined;
}

const press = (target: EventTarget, init: KeyboardEventInit) =>
  act(() => void target.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init })));

describe("CommandPalette", () => {
  let container: HTMLDivElement;
  let root: Root;

  const dialog = () => container.querySelector("dialog") as HTMLDialogElement;
  const input = () => container.querySelector("input") as HTMLInputElement;
  const selected = () => container.querySelector("[aria-selected='true']")?.id;

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    // jsdom has no modal dialogs; the open attribute is all the component reads
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function () {
      this.open = false;
    };
    container = document.createElement("div");
    document.body.append(container);
    root = createRoot(container);
    act(() => root.render(<CommandPalette />));
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.restoreAllMocks();
  });

  test("Ctrl+K opens the palette and closes it again", () => {
    press(document, { key: "k", ctrlKey: true });
    expect(dialog().open).toBe(true);

    press(document, { key: "k", ctrlKey: true });
    expect(dialog().open).toBe(false);
  });

  test("arrow keys move the selection and wrap to the last command", () => {
    press(document, { key: "k", ctrlKey: true });
    expect(selected()).toBe("command-work");

    press(input(), { key: "ArrowUp" });

    expect(selected()).toBe("command-linkedin");
    expect(input().getAttribute("aria-activedescendant")).toBe("command-linkedin");
  });

  test("Enter opens the selected profile in a new tab and closes the palette", () => {
    const openWindow = vi.spyOn(window, "open").mockReturnValue(null);
    press(document, { key: "k", ctrlKey: true });
    press(input(), { key: "ArrowUp" });

    press(input(), { key: "Enter" });

    expect(openWindow).toHaveBeenCalledWith(PERSON.linkedin, "_blank", "noopener,noreferrer");
    expect(dialog().open).toBe(false);
  });
});
