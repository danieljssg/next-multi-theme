import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <nav
        aria-label="Choose an experience"
        className="flex w-full max-w-sm flex-col gap-4 sm:flex-row"
      >
        <Link
          className={cn(buttonVariants({ size: "lg" }), "flex-1")}
          href="/construction"
        >
          Construction
        </Link>
        <Link
          className={cn(
            buttonVariants({ size: "lg", variant: "outline" }),
            "flex-1",
          )}
          href="/technology"
        >
          Technology
        </Link>
      </nav>
    </main>
  );
}
