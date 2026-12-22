import { describe, expect, test } from "vitest";
import { COMMANDS, filterCommands, moveIndex, toCommand } from "./commands";

describe("toCommand", () => {
  test.each([
    ["Work", "./work"],
    ["Email Vaibhav", "./email-vaibhav"],
    ["Hire / Contact", "./hire-contact"],
    ["Skills & Education", "./skills-education"],
  ])("turns %s into %s", (text, command) => {
    expect(toCommand(text)).toBe(command);
  });
});

describe("filterCommands", () => {
  test("an empty query keeps every command", () => {
    expect(filterCommands(COMMANDS, "  ")).toEqual(COMMANDS);
  });

  test("matches by name, ignoring case and a leading ./", () => {
    expect(filterCommands(COMMANDS, "./GitHub").map((command) => command.name)).toEqual(["github"]);
  });

  test("matches by description", () => {
    expect(filterCommands(COMMANDS, "download").map((command) => command.name)).toEqual(["cv"]);
  });

  test("gives nothing for an unknown command", () => {
    expect(filterCommands(COMMANDS, "sudo")).toEqual([]);
  });
});

describe("moveIndex", () => {
  test("wraps at both ends", () => {
    expect(moveIndex(2, 1, 3)).toBe(0);
    expect(moveIndex(0, -1, 3)).toBe(2);
  });

  test("stays at 0 in an empty list", () => {
    expect(moveIndex(0, 1, 0)).toBe(0);
  });
});
