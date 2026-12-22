import { Fragment } from "react";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Disclosure } from "@/components/ui/Disclosure";
import {
  JOURNEY,
  LEAD_PROJECT,
  PROOF,
  VOTE_FLOW,
  VOTE_FLOW_GUARD,
  VOTING_REPOS,
  VOTING_SECTIONS,
} from "@/lib/constants";
import { VoteDemo } from "./VoteDemo";

const lead = LEAD_PROJECT;

const VoteFlow = () => (
  <div className="flex flex-col gap-2.5 rounded-box border border-rule bg-tint p-4">
    <h4 className="label uppercase text-muted">{VOTING_SECTIONS.flowLabel}</h4>
    <ol className="label flex flex-wrap items-center gap-2">
      {VOTE_FLOW.map((node, i) => (
        <Fragment key={node}>
          {i > 0 && (
            <li aria-hidden="true">
              <ArrowRight size={12} className="text-accent-text" />
            </li>
          )}
          <li
            className={`rounded-box border bg-paper px-2 py-1 ${node === VOTE_FLOW_GUARD ? "border-accent font-bold text-accent-text" : "border-rule"}`}
          >
            {node}
          </li>
        </Fragment>
      ))}
    </ol>
  </div>
);

const ProofGrid = () => (
  <div className="flex flex-col gap-3">
    <h4 className="font-display text-base font-semibold">{VOTING_SECTIONS.proofHeading}</h4>
    <ul className="grid gap-3 sm:grid-cols-2">
      {PROOF.map((proof) => (
        <li key={proof.title} className="flex flex-col gap-1 rounded-box border border-rule p-4">
          <span className="font-display text-2xl font-semibold tabular-nums text-accent-text">{proof.figure}</span>
          <h5 className="font-display text-sm font-semibold">{proof.title}</h5>
          <p className="text-[13px] leading-5 text-muted">{proof.body}</p>
        </li>
      ))}
    </ul>
  </div>
);

const RepoLinks = () => (
  <div>
    <h5 className="label text-muted">{VOTING_SECTIONS.reposHeading}</h5>
    <ul className="flex flex-wrap gap-x-5">
      {VOTING_REPOS.map((repo) => (
        <li key={repo.link}>
          <a href={repo.link} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center text-sm">
            {repo.name}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const Breakdown = () => (
  <div className="flex flex-col gap-5">
    <ol className="flex flex-col gap-4">
      {JOURNEY.map((step) => (
        <li key={step.n} className="flex gap-4">
          <span className="label pt-1 tabular-nums text-accent-text">{step.n}</span>
          <div className="flex flex-col gap-1">
            <h5 className="font-display text-base font-semibold">{step.title}</h5>
            <p className="whitespace-pre-line text-muted">{step.body}</p>
            <p className="label text-accent-text">{step.tech}</p>
          </div>
        </li>
      ))}
    </ol>
    <RepoLinks />
  </div>
);

/** The lead project: summary, the path of a vote and the test results, with details and a demo on demand */
export const VotingProject = () => (
  <article className="card flex flex-col gap-5">
    <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 className="font-display text-xl font-semibold">{lead.title}</h3>
      <p className="label tabular-nums text-accent-text">{lead.period}</p>
      <p className="label w-full text-muted">{lead.stack}</p>
    </header>
    <p className="text-pretty text-muted">{lead.summary}</p>
    <VoteFlow />
    <ProofGrid />
    <div className="flex flex-col gap-3">
      <Disclosure label={VOTING_SECTIONS.breakdownToggle}>
        <Breakdown />
      </Disclosure>
      <Disclosure label={VOTING_SECTIONS.demoToggle}>
        <div className="flex flex-col gap-4">
          <p className="text-muted">{VOTING_SECTIONS.demoIntro}</p>
          <VoteDemo />
        </div>
      </Disclosure>
    </div>
    <a href={lead.link} target="_blank" rel="noreferrer" className="btn btn-secondary self-start">
      {VOTING_SECTIONS.codeButton}
      <ArrowUpRight aria-hidden="true" size={16} />
    </a>
  </article>
);
