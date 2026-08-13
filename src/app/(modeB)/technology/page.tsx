import {
  Activity,
  ArrowUpRight,
  Boxes,
  Check,
  Cloud,
  Cpu,
  Database,
  GitBranch,
  Network,
  Radio,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Nexa AI Infrastructure",
  description:
    "The intelligent control plane for shipping reliable AI systems at scale.",
};

const events = [
  {
    icon: GitBranch,
    title: "Deploy completed",
    detail: "inference-api · prod-eu",
    time: "8s",
    tone: "text-emerald-600",
  },
  {
    icon: Sparkles,
    title: "Model route optimized",
    detail: "Cost reduced by 18.4%",
    time: "24s",
    tone: "text-blue-600",
  },
  {
    icon: ShieldCheck,
    title: "Policy check passed",
    detail: "38 controls verified",
    time: "1m",
    tone: "text-violet-600",
  },
];

const chartBars = [
  ["00", 35],
  ["02", 48],
  ["04", 41],
  ["06", 62],
  ["08", 54],
  ["10", 73],
  ["12", 66],
  ["14", 88],
  ["16", 72],
  ["18", 92],
  ["20", 78],
  ["22", 96],
] as const;

const integrations = ["OpenAI", "Vercel", "AWS", "Datadog", "Snowflake"];

export default function TechnologyPage() {
  return (
    <main
      data-module="b"
      className="relative min-h-screen overflow-hidden bg-[#f6faff] text-[#10264f] selection:bg-primary/20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,rgba(47,101,190,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(47,101,190,0.08)_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:url('data:image/svg+xml,%3Csvg_viewBox=%220_0_180_180%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22n%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%221.1%22_numOctaves=%224%22_stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect_width=%22100%25%22_height=%22100%25%22_filter=%22url(%23n)%22_opacity=%22.8%22/%3E%3C/svg%3E')]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-52 left-[18%] size-[34rem] rounded-full bg-cyan-300/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-[-10rem] size-[28rem] rounded-full bg-violet-300/25 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[90rem] px-4 sm:px-7 lg:px-10">
        <header className="flex h-18 items-center justify-between border-b border-blue-200/70">
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Nexa home"
          >
            <span className="relative grid size-9 place-items-center overflow-hidden rounded-lg border border-blue-300/70 bg-blue-100 text-blue-700 shadow-[0_0_24px_rgba(37,99,235,0.22)]">
              <Boxes aria-hidden="true" className="size-5" />
            </span>
            <span className="text-lg font-semibold tracking-[-0.04em]">
              Nexa
            </span>
            <span className="hidden rounded-full border border-blue-200 bg-white/70 px-2 py-0.5 font-mono text-[0.62rem] text-slate-500 sm:inline">
              CONTROL PLANE
            </span>
          </Link>

          <nav
            className="hidden items-center gap-7 text-sm text-slate-500 md:flex"
            aria-label="Primary navigation"
          >
            <a
              className="rounded-sm transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              href="#platform"
            >
              Platform
            </a>
            <a
              className="rounded-sm transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              href="#proof"
            >
              Customers
            </a>
            <span className="flex items-center gap-2 text-xs">
              <span className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]" />
              All systems operational
            </span>
          </nav>

          <Link
            href="mailto:hello@nexa.example"
            className={cn(
              buttonVariants({ size: "sm" }),
              "rounded-full bg-blue-600 px-4 text-white shadow-[0_0_24px_rgba(37,99,235,0.28)] hover:bg-blue-700",
            )}
          >
            Book a demo <ArrowUpRight aria-hidden="true" />
          </Link>
        </header>

        <section className="grid items-center gap-14 py-16 sm:py-20 lg:min-h-[calc(100vh-10rem)] lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-6 flex w-fit items-center gap-2 rounded-full border border-blue-200 bg-white/75 px-3 py-1.5 text-xs font-medium text-blue-700 shadow-[inset_0_0_18px_rgba(59,130,246,0.08)] backdrop-blur">
              <Radio aria-hidden="true" className="size-3.5" />
              Nexa Intelligence Layer is live
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </div>

            <h1 className="text-[clamp(3.4rem,7vw,6.8rem)] leading-[0.89] font-semibold tracking-[-0.075em] text-balance">
              Run AI at the speed of{" "}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 bg-clip-text text-transparent">
                thought.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              One intelligent control plane to deploy models, orchestrate data,
              and keep every workload fast, reliable, and cost-efficient.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="mailto:hello@nexa.example"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-full bg-blue-600 px-6 text-sm text-white shadow-[0_0_32px_rgba(37,99,235,0.3)] hover:bg-blue-700",
                )}
              >
                Start building <ArrowUpRight aria-hidden="true" />
              </Link>
              <a
                href="#platform"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "h-12 rounded-full border-blue-200 bg-white/70 px-6 text-sm text-[#10264f] backdrop-blur hover:bg-blue-50",
                )}
              >
                <Terminal aria-hidden="true" /> View the platform
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
              {["Deploy in minutes", "No credit card", "SOC 2 Type II"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <Check
                      aria-hidden="true"
                      className="size-3.5 text-emerald-600"
                    />
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div
            id="platform"
            className="relative mx-auto w-full max-w-3xl scroll-mt-6 lg:mx-0"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-300/35 via-cyan-200/10 to-violet-300/30 blur-2xl"
            />

            <aside className="absolute -top-6 right-2 z-20 hidden w-48 rounded-xl border border-blue-200 bg-white/85 p-3 shadow-xl shadow-blue-900/10 backdrop-blur-xl sm:block lg:-right-5">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-blue-100 text-blue-700">
                  <Cpu aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <p className="text-xs font-medium">Inference edge</p>
                  <p className="mt-0.5 text-[0.65rem] text-slate-500">
                    12 regions active
                  </p>
                </div>
              </div>
            </aside>

            <aside className="absolute -bottom-6 -left-4 z-20 hidden w-52 rounded-xl border border-emerald-200 bg-white/90 p-3 shadow-xl shadow-blue-900/10 backdrop-blur-xl sm:block">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-medium">
                  <Cloud
                    aria-hidden="true"
                    className="size-4 text-emerald-600"
                  />
                  Global gateway
                </span>
                <span className="size-2 rounded-full bg-emerald-500" />
              </div>
              <p className="mt-2 font-mono text-lg font-semibold">99.999%</p>
              <p className="text-[0.65rem] text-slate-500">
                30-day availability
              </p>
            </aside>

            <div className="relative overflow-hidden rounded-2xl border border-blue-200/90 bg-white/80 shadow-[0_35px_100px_-30px_rgba(37,99,235,0.22)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-blue-100 bg-blue-50/55 px-4 py-3 sm:px-5">
                <div className="flex items-center gap-3">
                  <div aria-hidden="true" className="flex gap-1.5">
                    <span className="size-2 rounded-full bg-violet-500/80" />
                    <span className="size-2 rounded-full bg-cyan-500/80" />
                    <span className="size-2 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="font-mono text-[0.65rem] text-slate-500 sm:text-xs">
                    nexa / production
                  </span>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-1 text-[0.6rem] font-medium text-emerald-700 sm:text-[0.65rem]">
                  <Activity aria-hidden="true" className="size-3" /> LIVE
                </span>
              </div>

              <div className="grid sm:grid-cols-[1.15fr_0.85fr]">
                <div className="border-b border-blue-100 p-4 sm:border-r sm:border-b-0 sm:p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Requests processed
                      </p>
                      <p className="mt-1 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                        24.8M
                      </p>
                    </div>
                    <span className="rounded-md bg-emerald-50 px-2 py-1 font-mono text-[0.65rem] text-emerald-700">
                      +18.2%
                    </span>
                  </div>

                  <div className="mt-7 flex h-28 items-end gap-1.5 border-b border-blue-100 bg-[linear-gradient(to_bottom,rgba(59,130,246,0.1)_1px,transparent_1px)] [background-size:100%_33%] sm:h-36 sm:gap-2">
                    {chartBars.map(([hour, height]) => (
                      <span
                        key={hour}
                        aria-hidden="true"
                        className="min-w-0 flex-1 rounded-t-sm bg-gradient-to-t from-cyan-400 to-blue-600 shadow-[0_0_12px_rgba(37,99,235,0.22)]"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between font-mono text-[0.58rem] text-slate-500">
                    <span>00:00</span>
                    <span>12:00</span>
                    <span>NOW</span>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {[
                      ["31 ms", "P95 latency"],
                      ["$0.42", "per 1K calls"],
                      ["0.003%", "error rate"],
                    ].map(([value, label]) => (
                      <div
                        key={label}
                        className="rounded-lg border border-blue-100 bg-blue-50/45 p-2.5"
                      >
                        <p className="font-mono text-sm font-semibold sm:text-base">
                          {value}
                        </p>
                        <p className="mt-1 text-[0.58rem] leading-tight text-slate-500 sm:text-[0.65rem]">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Live activity</p>
                      <p className="mt-0.5 text-[0.65rem] text-slate-500">
                        Autonomous operations
                      </p>
                    </div>
                    <Workflow
                      aria-hidden="true"
                      className="size-4 text-blue-600"
                    />
                  </div>

                  <div className="mt-5 space-y-4">
                    {events.map(({ icon: Icon, title, detail, time, tone }) => (
                      <article
                        key={title}
                        className="grid grid-cols-[auto_1fr_auto] items-start gap-3"
                      >
                        <span
                          className={cn(
                            "grid size-8 place-items-center rounded-lg border border-blue-100 bg-blue-50/55",
                            tone,
                          )}
                        >
                          <Icon aria-hidden="true" className="size-3.5" />
                        </span>
                        <div className="min-w-0">
                          <h2 className="truncate text-xs font-medium">
                            {title}
                          </h2>
                          <p className="mt-1 truncate text-[0.65rem] text-slate-500">
                            {detail}
                          </p>
                        </div>
                        <time className="font-mono text-[0.6rem] text-slate-400">
                          {time}
                        </time>
                      </article>
                    ))}
                  </div>

                  <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/70 p-3">
                    <div className="flex items-center justify-between text-[0.65rem]">
                      <span className="flex items-center gap-1.5 text-blue-700">
                        <Zap aria-hidden="true" className="size-3" /> Nexa AI
                        insight
                      </span>
                      <span className="font-mono text-slate-500">JUST NOW</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      Shift 14% of traffic to edge-us-east to reduce tail
                      latency.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="proof"
          aria-label="Customer and platform proof"
          className="scroll-mt-6 border-y border-blue-200/70 py-6"
        >
          <div className="grid gap-6 lg:grid-cols-[0.7fr_1fr_0.7fr] lg:items-center">
            <div>
              <p className="text-2xl font-semibold tracking-[-0.04em]">2.4B+</p>
              <p className="mt-1 text-xs text-slate-500">
                AI decisions orchestrated monthly
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-blue-200/70 text-xs font-semibold tracking-wide text-slate-500 lg:justify-center lg:border-x lg:px-5">
              {integrations.map((integration, index) => {
                const Icon = [Sparkles, Boxes, Cloud, Activity, Database][
                  index
                ];
                return (
                  <span key={integration} className="flex items-center gap-2">
                    <Icon aria-hidden="true" className="size-4" /> {integration}
                  </span>
                );
              })}
            </div>
            <div className="lg:text-right">
              <p className="flex items-center gap-2 text-sm font-medium lg:justify-end">
                <Network
                  aria-hidden="true"
                  className="size-4 text-emerald-600"
                />{" "}
                18 global regions
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Built for enterprise scale
              </p>
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Nexa infrastructure for teams building what comes next.</p>
          <p className="font-mono">SECURE BY DEFAULT · DEPLOY ANYWHERE</p>
        </footer>
      </div>
    </main>
  );
}
