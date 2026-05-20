"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Archive,
  BadgeCheck,
  BookOpenText,
  Bot,
  FileSearch,
  Gavel,
  Landmark,
  LineChart as LineChartIcon,
  MessageSquareText,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Vote
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { archiveDocuments } from "@/data/archive";
import { factCheckClaims } from "@/data/fact-checks";
import { indicatorCaveat, indicatorSeries } from "@/data/indicators";
import { manifestoPromises } from "@/data/manifestos";
import { policies } from "@/data/policies";
import { sentimentTopics } from "@/data/sentiment";
import { sourceDirectory } from "@/data/sources";
import { timelineEvents } from "@/data/timeline";
import { confidenceLabel, formatPercent } from "@/lib/utils";
import { SourceLinks } from "./source-links";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

const navItems = [
  { href: "#timeline", label: "Timeline" },
  { href: "#policy", label: "Policy" },
  { href: "#reality", label: "Reality" },
  { href: "#fact-check", label: "Fact-check" },
  { href: "#assistant", label: "AI" },
  { href: "#archive", label: "Archive" }
];

const quickQuestions = [
  "Why is petrol expensive?",
  "What did the 1991 reforms change?",
  "Which schemes improved education?",
  "What decisions from previous governments still affect India today?"
];

type AssistantResponse = {
  answer: string;
  confidence: number;
  facts: string[];
  opinions: string[];
  opposingViewpoints: string[];
  sources: Array<{ title: string; url: string; publisher: string }>;
};

function Panel({
  id,
  children,
  className = ""
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`border-t border-white/10 py-16 sm:py-20 ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  body
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="mb-9 max-w-3xl">
      <Badge variant="amber">{eyebrow}</Badge>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-ledger-text sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-base leading-7 text-ledger-muted">{body}</p>
    </div>
  );
}

export function BharatLedgerDashboard() {
  const [question, setQuestion] = useState(quickQuestions[0]);
  const [answer, setAnswer] = useState<AssistantResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const latestIndicator = indicatorSeries[indicatorSeries.length - 1];
  const currentPolicy = policies[0];

  async function askAssistant(event?: FormEvent<HTMLFormElement>, nextQuestion?: string) {
    event?.preventDefault();
    const prompt = nextQuestion ?? question;
    setQuestion(prompt);
    setLoading(true);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: prompt })
      });
      const payload = (await response.json()) as AssistantResponse;
      setAnswer(payload);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-ledger-ink text-ledger-text">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ledger-ink/[0.78] backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-md border border-ledger-amber/40 bg-ledger-amber/10">
              <Landmark className="size-5 text-ledger-amber" />
            </span>
            <span className="truncate font-display text-lg font-semibold">Bharat Ledger</span>
          </Link>
          <nav className="hidden items-center gap-5 text-sm text-ledger-muted lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-ledger-text">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#assistant"
            className="inline-flex items-center gap-2 rounded-md border border-ledger-amber/40 px-3 py-2 text-sm font-medium text-ledger-amber transition hover:bg-ledger-amber hover:text-ledger-ink"
          >
            <Bot className="size-4" />
            Ask AI
          </a>
        </div>
      </header>

      <section className="relative flex min-h-[78vh] items-end overflow-hidden pb-12 pt-28">
        <Image
          src="/assets/bharat-ledger-hero.png"
          alt="Historical Indian architecture and records montage"
          fill
          priority
          className="object-cover opacity-70"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ledger-ink via-ledger-ink/[0.82] to-ledger-ink/[0.22]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ledger-ink to-transparent" />
        <div className="container relative z-10 grid items-end gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.7fr)]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Badge variant="amber">Civic intelligence platform</Badge>
            <h1 className="mt-5 max-w-5xl font-display text-5xl font-semibold leading-[0.98] text-balance sm:text-6xl lg:text-7xl">
              Bharat Ledger
            </h1>
            <p className="mt-5 max-w-2xl text-xl leading-8 text-ledger-text/[0.88]">
              See how history, policy, and governance shape your life.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-7 text-ledger-muted">
              Investigative timelines, verified source trails, policy impact analytics, manifesto tracking, and AI research
              with facts separated from opinion.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#reality"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-ledger-text px-4 py-2 text-sm font-semibold text-ledger-ink transition hover:bg-ledger-amber"
              >
                <LineChartIcon className="size-4" />
                View Public Reality
              </a>
              <a
                href="#timeline"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/[0.18] px-4 py-2 text-sm font-semibold text-ledger-text transition hover:border-ledger-amber/60 hover:text-ledger-amber"
              >
                <BookOpenText className="size-4" />
                Explore Governance Timeline
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="grid gap-3"
          >
            {[
              { label: "Evidence sources mapped", value: sourceDirectory.length, icon: ShieldCheck },
              { label: "Policy records indexed", value: policies.length, icon: FileSearch },
              { label: "Timeline eras connected", value: timelineEvents.length, icon: Activity }
            ].map((metric) => (
              <div
                key={metric.label}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-lg border border-white/[0.12] bg-ledger-panel/[0.78] p-4 shadow-ledger backdrop-blur"
              >
                <span className="grid size-11 place-items-center rounded-md bg-white/[0.08]">
                  <metric.icon className="size-5 text-ledger-amber" />
                </span>
                <span className="text-sm text-ledger-muted">{metric.label}</span>
                <span className="font-display text-2xl font-semibold">{metric.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <Panel className="pt-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Evidence over opinion",
              body: "Every record carries source tiers, timestamps, and confidence markers before any summary."
            },
            {
              icon: Scale,
              title: "Neutral by design",
              body: "The answer model must show facts, opinion, and opposing viewpoints as separate blocks."
            },
            {
              icon: Search,
              title: "Multi-source verification",
              body: "Official records, audits, archives, journalism, and public discussion are never mixed as equal proof."
            }
          ].map((principle) => (
            <article key={principle.title} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
              <principle.icon className="size-6 text-ledger-amber" />
              <h3 className="mt-5 font-display text-xl font-semibold">{principle.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ledger-muted">{principle.body}</p>
            </article>
          ))}
        </div>
      </Panel>

      <Panel id="timeline">
        <SectionHeader
          eyebrow="Governance timeline"
          title="Centuries of decisions connected to present-day outcomes"
          body="The timeline links ancient statecraft, colonial extraction, constitutional design, economic reforms, court judgments, elections, and crises into a source-backed civic memory."
        />
        <div className="grid gap-5 lg:grid-cols-[0.65fr_1fr]">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={timelineEvents.map((event, index) => ({ name: event.era, impact: 45 + index * 7 }))}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#a9b0bd", fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip
                  cursor={{ fill: "rgba(213,155,67,0.08)" }}
                  contentStyle={{ background: "#10151f", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 8 }}
                />
                <Bar dataKey="impact" radius={[6, 6, 0, 0]}>
                  {timelineEvents.map((event) => (
                    <Cell key={event.id} fill={event.category === "economic" ? "#63a3ff" : "#d59b43"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="mt-4 text-sm leading-6 text-ledger-muted">
              Impact scores are editorial placeholders until backed by linked datasets and peer-reviewed methodology.
            </p>
          </div>
          <div className="max-h-[430px] space-y-4 overflow-y-auto pr-2 ledger-scrollbar">
            {timelineEvents.map((event) => (
              <article key={event.id} className="rounded-lg border border-white/10 bg-ledger-panel/70 p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant={event.category === "economic" ? "blue" : "amber"}>{event.year}</Badge>
                  <span className="text-sm text-ledger-muted">{event.era}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold">{event.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ledger-muted">{event.context}</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-ledger-amber">Decisions</p>
                    <p className="mt-1 text-sm leading-6 text-ledger-text/[0.85]">{event.decisions.join(", ")}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-ledger-amber">Long-term impact</p>
                    <p className="mt-1 text-sm leading-6 text-ledger-text/[0.85]">{event.longTermImpact}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <SourceLinks sources={event.sources} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </Panel>

      <Panel id="policy">
        <SectionHeader
          eyebrow="Policy impact engine"
          title="Objectives, promises, budgets, audits, criticism, and state-wise outcomes"
          body="Each policy page is structured like an investigation file: what was promised, what was implemented, what changed, and where evidence disagrees."
        />
        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {policies.map((policy) => (
              <article key={policy.id} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Badge variant={policy.status === "Active" ? "green" : "amber"}>{policy.status}</Badge>
                  <span className="text-xs text-ledger-muted">{policy.updates.at(-1)?.date}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{policy.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ledger-muted">{policy.summary}</p>
                <div className="mt-4 space-y-2">
                  {policy.successMetrics.slice(0, 3).map((metric) => (
                    <div key={metric} className="flex items-center gap-2 text-sm text-ledger-text/[0.86]">
                      <BadgeCheck className="size-4 text-ledger-green" />
                      <span>{metric}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="rounded-lg border border-white/10 bg-ledger-panel p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Badge variant="blue">State impact</Badge>
                <h3 className="mt-3 font-display text-2xl font-semibold">{currentPolicy.title}</h3>
              </div>
              <Gavel className="size-6 text-ledger-amber" />
            </div>
            <div className="mt-6 space-y-4">
              {currentPolicy.stateWiseImpact.map((item) => (
                <div key={item.state}>
                  <div className="flex justify-between gap-3 text-sm">
                    <span>{item.state}</span>
                    <span className="text-ledger-muted">{formatPercent(item.impact)}</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-ledger-blue" style={{ width: `${item.impact}%` }} />
                  </div>
                  <p className="mt-1 text-xs leading-5 text-ledger-muted">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      <Panel id="reality">
        <SectionHeader
          eyebrow="Public reality dashboard"
          title="Price, tax, income, and inflation changes citizens actually feel"
          body="The dashboard is built for before-vs-after comparisons across governments, years, and neighboring countries, with inflation-adjusted views and policy overlays."
        />
        <div className="grid gap-5 xl:grid-cols-[1fr_0.42fr]">
          <div className="rounded-lg border border-white/10 bg-white/[0.045] p-4 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-semibold">Fuel and household pressure index</h3>
                <p className="mt-1 text-sm text-ledger-muted">{indicatorCaveat}</p>
              </div>
              <Badge variant="red">Requires live official ingestion</Badge>
            </div>
            <ResponsiveContainer width="100%" height={340}>
              <LineChart data={indicatorSeries}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: "#a9b0bd" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: "#a9b0bd" }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: "#10151f", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 8 }}
                />
                <Line type="monotone" dataKey="petrolDelhi" name="Delhi petrol" stroke="#d59b43" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="petrolNepal" name="Nepal petrol" stroke="#63a3ff" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="cpiInflation" name="CPI inflation" stroke="#6ecf8f" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="grid gap-4">
            {[
              { label: "Delhi petrol index", value: `Rs ${latestIndicator.petrolDelhi}`, delta: "city-wise source required" },
              { label: "Nepal comparison index", value: `Rs ${latestIndicator.petrolNepal}`, delta: "currency and tax normalized" },
              { label: "LPG cylinder index", value: `Rs ${latestIndicator.lpgCylinder}`, delta: "subsidy adjusted view planned" }
            ].map((item) => (
              <article key={item.label} className="rounded-lg border border-white/10 bg-ledger-panel p-5">
                <p className="text-sm text-ledger-muted">{item.label}</p>
                <p className="mt-2 font-display text-3xl font-semibold">{item.value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.1em] text-ledger-amber">{item.delta}</p>
              </article>
            ))}
          </div>
        </div>
      </Panel>

      <Panel id="fact-check">
        <SectionHeader
          eyebrow="Fact-checking system"
          title="Claims labeled with evidence, confidence, and missing context"
          body="Google Fact Check API, PIB, Alt News, BOOM Live, and community reports fit into a single claim-review workflow with transparent labels."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {factCheckClaims.map((claim) => (
            <article key={claim.id} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
              <div className="flex items-center justify-between gap-3">
                <Badge
                  variant={
                    claim.label === "Verified"
                      ? "green"
                      : claim.label === "False"
                        ? "red"
                        : claim.label === "Misleading"
                          ? "amber"
                          : "blue"
                  }
                >
                  {claim.label}
                </Badge>
                <span className="text-xs text-ledger-muted">{confidenceLabel(claim.confidence)} confidence</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{claim.claim}</h3>
              <p className="mt-3 text-sm leading-6 text-ledger-muted">{claim.evidenceSummary}</p>
              <div className="mt-4">
                <SourceLinks sources={claim.sources} />
              </div>
            </article>
          ))}
        </div>
      </Panel>

      <Panel id="manifesto">
        <SectionHeader
          eyebrow="Manifesto tracker"
          title="Promises tracked against actions, budgets, and public response"
          body="The tracker compares political promises across parties while keeping evidence and status methodology visible."
        />
        <div className="overflow-hidden rounded-lg border border-white/10">
          <div className="grid bg-white/[0.06] px-5 py-3 text-xs uppercase tracking-[0.12em] text-ledger-muted md:grid-cols-[0.4fr_1.1fr_0.45fr_0.45fr]">
            <span>Party</span>
            <span>Promise</span>
            <span>Status</span>
            <span>Fulfilled</span>
          </div>
          {manifestoPromises.map((promise) => (
            <div
              key={promise.id}
              className="grid gap-3 border-t border-white/10 px-5 py-4 md:grid-cols-[0.4fr_1.1fr_0.45fr_0.45fr]"
            >
              <span className="font-semibold">{promise.party}</span>
              <span className="text-sm leading-6 text-ledger-muted">{promise.promise}</span>
              <span>
                <Badge variant={promise.status === "Fulfilled" ? "green" : promise.status === "Not Started" ? "red" : "amber"}>
                  {promise.status}
                </Badge>
              </span>
              <span className="font-display text-xl font-semibold">{promise.fulfilledPercent}%</span>
            </div>
          ))}
        </div>
      </Panel>

      <Panel id="assistant">
        <SectionHeader
          eyebrow="AI civic assistant"
          title="Ask complex governance questions without losing the source trail"
          body="The assistant is constrained to summarize evidence, cite sources, compare viewpoints, indicate confidence, and separate fact from opinion."
        />
        <div className="grid gap-5 lg:grid-cols-[0.78fr_1fr]">
          <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
            <form onSubmit={askAssistant} className="space-y-4">
              <label className="block text-sm font-medium text-ledger-muted" htmlFor="question">
                Civic research question
              </label>
              <textarea
                id="question"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                rows={5}
                className="w-full resize-none rounded-md border border-white/[0.12] bg-ledger-ink/[0.72] p-4 text-sm leading-6 text-ledger-text outline-none transition placeholder:text-ledger-muted focus:border-ledger-amber/70"
              />
              <Button type="submit" disabled={loading}>
                <Sparkles className="size-4" />
                {loading ? "Researching" : "Generate evidence summary"}
              </Button>
            </form>
            <div className="mt-5 flex flex-wrap gap-2">
              {quickQuestions.map((item) => (
                <button
                  key={item}
                  onClick={() => void askAssistant(undefined, item)}
                  className="rounded-full border border-white/10 px-3 py-2 text-left text-xs text-ledger-muted transition hover:border-ledger-amber/50 hover:text-ledger-text"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-ledger-panel p-5">
            {answer ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Badge variant="green">Source-bound answer</Badge>
                  <span className="text-sm text-ledger-muted">{confidenceLabel(answer.confidence)} confidence</span>
                </div>
                <p className="mt-4 text-base leading-7 text-ledger-text/90">{answer.answer}</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-ledger-green">Facts</p>
                    <ul className="mt-2 space-y-2 text-sm leading-6 text-ledger-muted">
                      {answer.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-ledger-amber">Viewpoints</p>
                    <ul className="mt-2 space-y-2 text-sm leading-6 text-ledger-muted">
                      {answer.opposingViewpoints.map((viewpoint) => (
                        <li key={viewpoint}>{viewpoint}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {answer.sources.map((source) => (
                    <a
                      key={source.url}
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-ledger-muted hover:text-ledger-text"
                    >
                      {source.publisher}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid min-h-[280px] place-items-center text-center">
                <div>
                  <Bot className="mx-auto size-10 text-ledger-amber" />
                  <h3 className="mt-4 font-display text-2xl font-semibold">Evidence-first AI response</h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-ledger-muted">
                    Responses will include citations, confidence, fact/opinion separation, and opposing viewpoints.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Panel>

      <Panel id="archive">
        <SectionHeader
          eyebrow="History archive"
          title="Searchable primary records and civic documents"
          body="Speeches, parliament records, judgments, budget speeches, RTI documents, policy papers, and historical records are normalized for search and RAG retrieval."
        />
        <div className="grid gap-4 lg:grid-cols-4">
          {archiveDocuments.map((document) => (
            <article key={document.id} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
              <Archive className="size-6 text-ledger-amber" />
              <p className="mt-4 text-xs uppercase tracking-[0.12em] text-ledger-muted">
                {document.type} / {document.year}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold">{document.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ledger-muted">{document.summary}</p>
            </article>
          ))}
        </div>
      </Panel>

      <Panel id="sentiment" className="pb-20">
        <SectionHeader
          eyebrow="Sentiment and public voice"
          title="Public discussion is visible, but it is never treated as proof by itself"
          body="Reddit, YouTube, LinkedIn, and public debate signals are mapped as citizen concerns and sentiment, then compared against official evidence."
        />
        <div className="grid gap-5 lg:grid-cols-[1fr_0.85fr]">
          <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={sentimentTopics}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="topic" tick={{ fill: "#a9b0bd", fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: "#a9b0bd" }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: "#10151f", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 8 }}
                />
                <Area type="monotone" dataKey="trustScore" name="Trust score" stroke="#6ecf8f" fill="rgba(110,207,143,0.16)" />
                <Area type="monotone" dataKey="sentiment" name="Sentiment" stroke="#d8514a" fill="rgba(216,81,74,0.16)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="grid gap-4">
            {sentimentTopics.map((topic) => (
              <article key={topic.id} className="rounded-lg border border-white/10 bg-ledger-panel p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold">{topic.topic}</h3>
                  <MessageSquareText className="size-5 text-ledger-amber" />
                </div>
                <p className="mt-2 text-sm text-ledger-muted">{topic.region}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {topic.concerns.map((concern) => (
                    <Badge key={concern} variant="neutral">
                      {concern}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4">
                  <SourceLinks sources={topic.discussionLinks} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </Panel>

      <footer className="border-t border-white/10 py-8">
        <div className="container flex flex-col gap-4 text-sm text-ledger-muted md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <Vote className="size-4 text-ledger-amber" />
            Bharat Ledger separates evidence, analysis, and public sentiment.
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/policies" className="hover:text-ledger-text">
              Policies
            </Link>
            <Link href="/fact-check" className="hover:text-ledger-text">
              Fact-check
            </Link>
            <Link href="/archive" className="hover:text-ledger-text">
              Archive
            </Link>
            <Link href="/sentiment" className="hover:text-ledger-text">
              Sentiment
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
