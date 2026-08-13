import { ArrowRight, HardHat, Ruler, ShieldCheck, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Ironclad Construction",
  description: "Reliable maintenance and construction for demanding sites.",
};

const services = [
  { icon: Wrench, label: "Industrial maintenance" },
  { icon: Ruler, label: "Site planning" },
  { icon: ShieldCheck, label: "Safety-first delivery" },
];

export default function ConstructionPage() {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 py-6 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(135deg,currentColor_0,currentColor_1px,transparent_1px,transparent_12px)]" />
      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl flex-col border-2 bg-background shadow-xl">
        <header className="flex items-center justify-between border-b-2 px-5 py-4 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-3 font-black uppercase tracking-tight"
          >
            <span className="grid size-10 place-items-center border-2 bg-primary shadow-xs">
              <HardHat aria-hidden="true" className="size-5" />
            </span>
            Ironclad
          </Link>
          <span className="hidden border-2 bg-muted px-3 py-1 font-mono text-xs font-bold uppercase sm:block">
            On site since 1987
          </span>
        </header>

        <section className="grid flex-1 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="flex flex-col justify-center border-b-2 p-6 sm:p-10 lg:border-r-2 lg:border-b-0 lg:p-14">
            <p className="mb-5 w-fit border-2 bg-primary px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest shadow-xs">
              Built right. Kept running.
            </p>
            <h1 className="max-w-4xl text-5xl leading-[0.88] font-black tracking-[-0.065em] uppercase sm:text-7xl lg:text-[7.5rem]">
              Work that{" "}
              <span className="text-primary [-webkit-text-stroke:2px_black]">
                holds up.
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed font-medium sm:text-xl">
              From planned maintenance to complex builds, our crews solve hard
              site problems with clear schedules, disciplined safety, and zero
              shortcuts.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="mailto:projects@ironclad.example"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 border-2 px-6 text-base font-black uppercase shadow-md hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-xs",
                )}
              >
                Start a project <ArrowRight aria-hidden="true" />
              </Link>
              <a
                href="#capabilities"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "h-12 border-2 px-6 text-base font-black uppercase shadow-xs",
                )}
              >
                Our capabilities
              </a>
            </div>
          </div>

          <aside
            id="capabilities"
            className="grid content-center gap-4 bg-muted p-6 sm:p-10"
          >
            <div className="mb-2 flex items-end justify-between border-b-2 pb-3">
              <h2 className="text-2xl font-black uppercase">Field notes</h2>
              <span className="font-mono text-xs font-bold">01 / 03</span>
            </div>
            {services.map(({ icon: Icon, label }, index) => (
              <article
                key={label}
                className="flex items-center gap-4 border-2 bg-card p-4 shadow-md"
              >
                <span className="grid size-12 shrink-0 place-items-center border-2 bg-primary">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <div>
                  <p className="font-mono text-xs font-bold">0{index + 1}</p>
                  <h3 className="font-black uppercase">{label}</h3>
                </div>
              </article>
            ))}
            <div className="mt-2 border-2 bg-foreground p-5 text-background shadow-lg">
              <p className="text-4xl font-black tracking-tighter">2,400+</p>
              <p className="mt-1 font-mono text-xs font-bold uppercase tracking-widest">
                Incident-free project days
              </p>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
