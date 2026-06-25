import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "./Footer";
import Bubble from "@/app/components/Bubble";
import { MainNavbar } from "@/app/components/MainNavbar";

// ── Where the store / CTA buttons point. Replace with your live AI Grocery URL. ──
const STORE_URL = "https://aigrocerybd.com";

export const metadata: Metadata = {
  title: "The Story — An offline-first POS for a Dhaka grocery",
  description:
    "Why this point-of-sale exists: the challenges a Bangladeshi grocery faces, what it needs, the architecture chosen, and the core features — plus the engineering problems solved along the way.",
  openGraph: {
    title: "The Story behind the POS",
    description:
      "Challenges, requirements, architecture, and core features of an offline-first grocery POS built for Dhaka — and the developer problems solved along the way.",
    type: "website",
  },
};

type TitleDesc = { title: string; desc: string };
type ChallengeSolution = { challenge: string; solution: string };

// ── Content ──
const HERO_CHIPS = ["Offline-first", "Dhaka, Bangladesh", "Point of Sale", "Real-time inventory"];

const CHALLENGES: TitleDesc[] = [
  {
    title: "Unreliable internet",
    desc: "Power cuts and patchy connectivity mean the till can't depend on a live server to ring up a sale.",
  },
  {
    title: "Fast, cash-heavy lanes",
    desc: "Customers expect to be served in seconds — staff can't wait on a spinner to complete a transaction.",
  },
  {
    title: "Manual stock-keeping",
    desc: "Inventory lived on paper, so stockouts and shrinkage went unnoticed until it was too late.",
  },
  {
    title: "No customer records",
    desc: "Regulars and their dues were remembered by the owner alone, with nothing to fall back on.",
  },
  {
    title: "Bengali-first staff",
    desc: "Tools built only in English slow down a team that thinks and speaks in Bangla.",
  },
  {
    title: "Tight hardware budget",
    desc: "The shop runs on a modest desktop and a thermal printer, not enterprise POS terminals.",
  },
];

const NEEDS: string[] = [
  "Keep selling even when the internet drops, then sync automatically when it returns.",
  "Ring up an item in under a second with barcode or quick search.",
  "Track stock in real time and warn before an item runs out.",
  "Hold customer profiles, dues, and purchase history securely.",
  "Print thermal receipts and send OTP-verified updates over SMS.",
  "Work in both Bangla and English without retraining staff.",
];

const FEATURES: TitleDesc[] = [
  { title: "Sales dashboard", desc: "A live view of revenue, top items, and daily totals the owner can read at a glance." },
  { title: "Barcode checkout", desc: "Scan or search to add items; totals, discounts, and change are computed instantly." },
  { title: "Real-time inventory", desc: "Stock levels update on every sale and restock, with low-stock alerts." },
  { title: "Customer ledger", desc: "Profiles, dues, and full purchase history for every regular." },
  { title: "Offline-first sync", desc: "Sales are queued locally and reconciled with the server the moment connectivity returns." },
  { title: "OTP + SMS", desc: "Phone-number verification and order updates delivered through mimSMS." },
  { title: "Daily bookkeeping", desc: "Automatic close-of-day reports that reconcile cash, sales, and stock." },
];

const DEV_STORIES: ChallengeSolution[] = [
  {
    challenge: "Sales had to survive a dropped connection mid-transaction.",
    solution:
      "The client writes every sale to local storage first and treats the server as eventually-consistent, replaying a queue of mutations once the network is back.",
  },
  {
    challenge: "Two cashiers could sell the last unit of the same item at once.",
    solution:
      "Stock decrements run as atomic, conditional updates in the database, so the second sale is rejected and the count never goes negative.",
  },
  {
    challenge: "OTP delivery had to be cheap and reliable on Bangladeshi carriers.",
    solution:
      "Integrated mimSMS with retries and rate-limiting, and cached verified sessions so customers aren't re-prompted needlessly.",
  },
  {
    challenge: "The same UI had to feel native in Bangla and English.",
    solution:
      "All copy lives behind a translation layer with locale-aware number and currency formatting, switchable without a reload.",
  },
];

const STACK: string[] = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "REST API",
  "mimSMS (OTP)",
  "Vercel",
];

// Tri-color accent system — accents rotate per section so none dominates.
type Tone = "green" | "blue" | "amber";

const TONE = {
  green: {
    dot: "bg-emerald-500",
    text: "text-emerald-700 dark:text-emerald-300",
    hoverBorder: "hover:border-emerald-300 dark:hover:border-emerald-400/50",
    hoverShadow: "hover:shadow-[0_14px_40px_-18px_rgba(16,185,129,0.45)]",
    iconBg: "bg-emerald-500",
    softBorder: "border-emerald-200 dark:border-emerald-400/30",
  },
  blue: {
    dot: "bg-blue-500",
    text: "text-blue-700 dark:text-blue-300",
    hoverBorder: "hover:border-blue-300 dark:hover:border-blue-400/50",
    hoverShadow: "hover:shadow-[0_14px_40px_-18px_rgba(59,130,246,0.45)]",
    iconBg: "bg-blue-500",
    softBorder: "border-blue-200 dark:border-blue-400/30",
  },
  amber: {
    dot: "bg-amber-500",
    text: "text-amber-700 dark:text-amber-300",
    hoverBorder: "hover:border-amber-300 dark:hover:border-amber-400/50",
    hoverShadow: "hover:shadow-[0_14px_40px_-18px_rgba(245,158,11,0.45)]",
    iconBg: "bg-amber-500",
    softBorder: "border-amber-200 dark:border-amber-400/30",
  },
} as const satisfies Record<Tone, Record<string, string>>;

function Eyebrow({ children, tone = "green" }: { children: ReactNode; tone?: Tone }) {
  const c = TONE[tone];
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider dark:border-white/10 dark:bg-white/5">
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      <span className={c.text}>{children}</span>
    </span>
  );
}

function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`relative px-6 py-16 lg:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

// Light card shell with a soft shadow and tone-aware hover lift.
function Glass({ children, tone = "green", className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  const c = TONE[tone];
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_-16px_rgba(15,23,42,0.18)] transition duration-300 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_0_60px_-25px_rgba(124,58,237,0.6)] ${c.hoverBorder} ${c.hoverShadow} ${className}`}
    >
      {children}
    </div>
  );
}

// Lucide-style stroke paths for the feature grid.
const FEATURE_ICONS: string[] = [
  "M3 3v18h18M9 17V9m4 8V5m4 12v-6",
  "M3 10h18M7 15h1m4 0h5M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z",
  "M3 17l6-6 4 4 8-8M21 7v6m0-6h-6",
  "M4 4h16v4H4zM4 10h16v10H4zM8 14h8",
  "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  "M3.75 12h16.5M12 3.75v16.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
];

function DownArrow() {
  return (
    <div className="flex justify-center py-1" aria-hidden="true">
      <svg className="h-7 w-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m0 0l-6-6m6 6l6-6" />
      </svg>
    </div>
  );
}

// Horizontal connector for the architecture flow (desktop).
function FlowArrow() {
  return (
    <div className="flex shrink-0 items-center px-1" aria-hidden="true">
      <svg className="h-7 w-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16m0 0l-6-6m6 6l-6 6" />
      </svg>
    </div>
  );
}

export default function StoryPage() {
  return (
  
    <div className="relative min-h-screen overflow-hidden bg-white text-slate-900 dark:bg-[#070712] dark:text-white">
      {/* ── Decorative background layers ── */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="story-grid absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(16,185,129,0.12),transparent)] dark:bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(99,102,241,0.25),transparent)]" />
        <div className="story-orb absolute -left-24 top-24 h-80 w-80 rounded-full bg-emerald-300/30 blur-3xl dark:bg-emerald-600/30" />
        <div className="story-orb story-orb--alt absolute -right-24 top-[34rem] h-96 w-96 rounded-full bg-blue-300/25 blur-3xl dark:bg-blue-600/25" />
        <div className="story-orb absolute left-1/2 top-[80rem] h-80 w-80 -translate-x-1/2 rounded-full bg-amber-300/25 blur-3xl dark:bg-amber-600/20" />
        <div className="story-orb story-orb--alt absolute right-10 top-[120rem] h-80 w-80 rounded-full bg-emerald-300/25 blur-3xl dark:bg-emerald-600/25" />
      </div>

      
      <MainNavbar/>
  
      {/* ── Hero ── */}
      <section className="relative px-6 py-24 text-center lg:py-32">
        {/* Orbit-ring decorative vector */}
        <svg className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 opacity-60" viewBox="0 0 640 640" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <circle cx="320" cy="320" r="150" stroke="url(#ring)" strokeOpacity="0.45" />
          <circle cx="320" cy="320" r="230" stroke="url(#ring)" strokeOpacity="0.28" />
          <circle cx="320" cy="320" r="300" stroke="url(#ring)" strokeOpacity="0.15" />
          <circle cx="170" cy="320" r="4" fill="#10b981" />
          <circle cx="550" cy="320" r="3" fill="#f59e0b" />
          <circle cx="320" cy="90" r="3" fill="#3b82f6" />
        </svg>

        <div className="relative z-10 mx-auto max-w-3xl">
          <Eyebrow>The Story</Eyebrow>
          <p className="mt-4 text-sm text-start text-slate-500 dark:text-slate-400">
            Web development <span className="text-emerald-600 align-text-top dark:text-emerald-400">.</span>
          </p>
          <h1 className="text-3xl md:text-5xl font-bold py-2 text-slate-900 dark:text-white">
            <Bubble text="An offline-first POS, built for a Dhaka grocery" />
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Why this point-of-sale exists — the challenges a Bangladeshi grocery faces, what it needs, and the
            engineering that keeps the till running{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">even when the internet doesn&apos;t</strong>.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {HERO_CHIPS.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              >
                {chip}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-emerald-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400"
            >
              Explore the store
            </a>
            <Link
              href="/"
              className="rounded-xl border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              Back to portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* ── What it is ── */}
      <Section>
        <Glass tone="green" className="mx-auto max-w-3xl p-8 text-center sm:p-10">
          <Eyebrow tone="green">What it is</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">An offline-first POS, built for a real shop</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            AI Grocery is a point-of-sale system made for a family grocery in Dhaka. It rings up sales, tracks
            inventory, and keeps customer records — and it keeps working when the internet doesn&apos;t.
          </p>
        </Glass>
      </Section>

      {/* ── The challenge ── */}
      <Section>
        <div className="max-w-2xl">
          <Eyebrow tone="amber">The challenge</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">What a Dhaka grocery is up against</h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400">Before writing a line of code, these are the realities the system had to respect.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CHALLENGES.map((c, i) => (
            <Glass key={c.title} tone="amber" className="p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-sm font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{c.desc}</p>
            </Glass>
          ))}
        </div>
      </Section>

      {/* ── What the store needs ── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <Eyebrow tone="green">Requirements</Eyebrow>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">What the store actually needs</h2>
            <p className="mt-3 text-slate-500 dark:text-slate-400">The non-negotiables that shaped every decision.</p>
          </div>
          <ul className="space-y-3">
            {NEEDS.map((need) => (
              <li
                key={need}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_4px_16px_-12px_rgba(15,23,42,0.2)] transition hover:border-emerald-300 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-emerald-400/50"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-600 dark:bg-emerald-500">
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{need}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── Solution architecture ── */}
      <Section>
        <div className="max-w-2xl">
          <Eyebrow tone="blue">Architecture</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">The architecture</h2>
          <p className="mt-3 leading-relaxed text-slate-500 dark:text-slate-400">
            A thin, resilient client backed by a managed Postgres database, with SMS and bookkeeping wired in as
            services — read it left to right.
          </p>
        </div>

        {/* Horizontal flow: Client → API → branching data services. Stacks vertically on mobile. */}
        <div className="mt-10 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
          {/* Client */}
          <Glass tone="blue" className="border-blue-300 p-5 dark:border-blue-400/40 lg:w-64 lg:shrink-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">Client</p>
            <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Next.js + React app with a local-first cache; rings up sales offline and syncs on reconnect.
            </p>
          </Glass>

          <div className="hidden lg:block">
            <FlowArrow />
          </div>
          <div className="lg:hidden">
            <DownArrow />
          </div>

          {/* API layer */}
          <Glass tone="blue" className="p-5 lg:w-64 lg:shrink-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">API layer</p>
            <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              REST endpoints handle auth, sales, and inventory mutations with optimistic updates.
            </p>
          </Glass>

          <div className="hidden lg:block">
            <FlowArrow />
          </div>
          <div className="lg:hidden">
            <DownArrow />
          </div>

          {/* Branching data services */}
          <div className="grid gap-3 sm:grid-cols-3 lg:flex-1 lg:grid-cols-1">
            <Glass tone="green" className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Database</p>
              <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                Supabase / PostgreSQL as the source of truth with row-level security.
              </p>
            </Glass>
            <Glass tone="blue" className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">Comms</p>
              <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                mimSMS for OTP verification and order notifications.
              </p>
            </Glass>
            <Glass tone="amber" className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">Bookkeeping</p>
              <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                Automated daily reconciliation of cash, sales, and stock.
              </p>
            </Glass>
          </div>
        </div>
      </Section>

      {/* ── Core features ── */}
      <Section>
        <div className="max-w-2xl">
          <Eyebrow tone="green">Core features</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">What it does</h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const tone = (["green", "blue", "amber"] as const)[i % 3];
            return (
              <Glass key={f.title} tone={tone} className="p-6">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${TONE[tone].iconBg} shadow-lg shadow-slate-900/10`}>
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={FEATURE_ICONS[i % FEATURE_ICONS.length]} />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{f.desc}</p>
              </Glass>
            );
          })}
        </div>
      </Section>

      {/* ── Developer challenges & solutions ── */}
      <Section>
        <div className="max-w-2xl">
          <Eyebrow tone="amber">Under the hood</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Engineering problems solved</h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400">A few of the harder problems behind the smooth checkout.</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {DEV_STORIES.map((s) => (
            <Glass key={s.challenge} tone="amber" className="overflow-hidden">
              <div className="border-b border-slate-200 bg-amber-50 p-5 dark:border-white/10 dark:bg-amber-500/10">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  Challenge
                </p>
                <p className="mt-1.5 font-semibold text-slate-900 dark:text-white">{s.challenge}</p>
              </div>
              <div className="p-5">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Solution
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{s.solution}</p>
              </div>
            </Glass>
          ))}
        </div>
      </Section>

      {/* ── Tech stack ── */}
      <Section>
        <div className="text-center">
          <Eyebrow tone="blue">Built with</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">The tech stack</h2>
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2.5">
            {STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-blue-400/40 dark:hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Closing CTA ── */}
      <Section className="pb-24">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-blue-500 to-amber-500 px-8 py-12 text-center shadow-[0_24px_60px_-24px_rgba(16,185,129,0.5)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.3),transparent_60%)]" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Want to see it in action?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/90">
              Explore the live store, or head back to the rest of the portfolio.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a
                href={STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white px-7 py-3 text-sm font-semibold text-emerald-700 shadow-sm transition hover:bg-emerald-50"
              >
                Explore the store
              </a>
              <Link
                href="/projects"
                className="rounded-xl border border-white/60 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                More projects
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Footer (light variant of the shared footer) ── */}
      <Footer />
    </div>
  );
}
