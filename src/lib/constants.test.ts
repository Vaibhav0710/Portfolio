import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, expect, test } from "vitest";
import { parse } from "yaml";
import { blockedIn, blockedPhrases, publicFacts, unknownNumbers } from "@/test-utils/truth";
import * as content from "./constants";
import { EXPERIENCE, STATS, VOTE_FLOW, VOTE_FLOW_GUARD } from "./constants";

// Used when the master profile is not on disk (CI, Vercel). This repo is public: confidential names stay in the
// profile and are read from there, never listed here
const FALLBACK_BLOCKED = [
  "40%",
  "82%",
  "99.9",
  "12k",
  "10k",
  "10,000",
  "4,000",
  "150+",
  "3x",
  "AES-256",
  "1000 concurrent",
  "1,000 concurrent",
  "Kubernetes at work",
];

// Links and profile handles ("github.com/Vaibhav0710") carry ids whose digits are not claims
const LINK_PREFIXES = ["http", "mailto:", "tel:", "#", "/", "github.com/", "linkedin.com/"];

// Formatting fields and ordinal card labels ("01"), not claims
const FORMAT_KEYS = new Set(["decimals", "n"]);

const collectText = (value: unknown): string[] => {
  if (typeof value === "string") return [value];
  if (typeof value === "number") return [String(value)];
  if (Array.isArray(value)) return value.flatMap(collectText);
  if (value && typeof value === "object") {
    return Object.entries(value)
      .filter(([key]) => !FORMAT_KEYS.has(key))
      .flatMap(([, child]) => collectText(child));
  }
  return [];
};

const isLink = (text: string) => LINK_PREFIXES.some((prefix) => text.startsWith(prefix));

const allText = collectText(content).filter((text) => !isLink(text)).join("\n");

const findMasterProfile = (start: string): string | null => {
  let folder = start;
  while (true) {
    const candidate = join(folder, "career", "master_profile.yaml");
    if (existsSync(candidate)) return candidate;
    const parent = dirname(folder);
    if (parent === folder) return null;
    folder = parent;
  }
};

const readYaml = (path: string) => parse(readFileSync(path, "utf8")) as Record<string, unknown>;

const masterProfilePath = findMasterProfile(process.cwd());
const profile = masterProfilePath ? readYaml(masterProfilePath) : null;

// The notice period comes from the form-answer bank beside the profile; nothing else from that file is a fact here
const noticePeriod = () => {
  const qaBankPath = join(dirname(masterProfilePath as string), "qa_bank.yaml");
  return existsSync(qaBankPath) ? publicFacts({ notice_period: readYaml(qaBankPath).notice_period }) : "";
};

const facts = profile ? [publicFacts(profile), noticePeriod()].join("\n") : "";

describe("portfolio content", () => {
  test("no never_claim phrase appears", () => {
    const blocked = [...FALLBACK_BLOCKED, ...(profile ? blockedPhrases(profile, facts) : [])];

    const found = blockedIn(allText, blocked);

    expect(found).toEqual([]);
  });

  test("the blocked-phrase check catches a planted claim", () => {
    const found = blockedIn("Cut latency by 40 % and served 1,000 concurrent votes.", FALLBACK_BLOCKED);

    expect(found).toEqual(["40%", "1,000 concurrent"]);
  });

  test("names listed as confidential in the profile are blocked", () => {
    const sample = { never_claim: { confidential: ["client names (e.g. Example Clinic, Sample Care)"] } };

    const found = blockedIn("Built an API for Example Clinic.", blockedPhrases(sample, ""));

    expect(found).toEqual(["Example Clinic"]);
  });

  test("the snapshot shows 400+, 180+, ~2 yrs and 59", () => {
    expect(STATS.map((stat) => stat.figure)).toEqual(["400+", "180+", "~2 yrs", "59"]);
  });

  test("IntelligentDX is one role and no internship is mentioned", () => {
    expect(EXPERIENCE.title).toBe("Junior Software Developer");
    expect(EXPERIENCE.period).toBe("Apr 2025 – present");
    expect(allText).not.toMatch(/\bintern(ship)?\b/i);
  });

  test("the paid role never mentions Java", () => {
    expect(collectText(EXPERIENCE).join("\n")).not.toMatch(/\bjava\b|spring/i);
  });

  test("the highlighted step is part of the vote flow", () => {
    expect(VOTE_FLOW).toContain(VOTE_FLOW_GUARD);
  });
});

describe.skipIf(profile === null)("content against the master profile", () => {
  test("every number appears in the master profile's public facts", () => {
    const missing = unknownNumbers(allText, facts);

    expect(missing).toEqual([]);
  });

  test.each(["82%", "35%", "10,000", "10k", "p95 120 ms"])("the number check rejects %s", (sample) => {
    const missing = unknownNumbers(sample, facts);

    expect(missing.length).toBeGreaterThan(0);
  });

  test("the profile's blocked phrases include its private metrics and confidential names", () => {
    const { confidential } = (profile as { never_claim: { confidential: string[] } }).never_claim;
    const names = blockedPhrases({ never_claim: { confidential } }, facts);

    const blocked = blockedPhrases(profile as Record<string, unknown>, facts);

    expect(names.length).toBeGreaterThanOrEqual(3);
    expect(blocked).toEqual(expect.arrayContaining(["82%", "AES-256", "10k", ...names]));
  });
});
