import type { ReactNode } from "react";

export default function ConstructionLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div data-module="a" className="min-h-screen bg-background text-foreground">
      {children}
    </div>
  );
}
