import type { ReactNode } from "react";

export default function TechnologyLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div data-module="b" className="min-h-screen bg-background text-foreground">
      {children}
    </div>
  );
}
