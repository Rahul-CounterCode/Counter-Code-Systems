import { CheckCircle2 } from "lucide-react";

const deliverables = [
  "Discovery workshop",
  "Solution blueprint",
  "Integration design",
  "Build + test + deploy",
  "Enablement & training",
];

interface TypicalDeliverablesProps {
  items?: string[];
}

export function TypicalDeliverables({ items = deliverables }: TypicalDeliverablesProps) {
  return (
    <div className="py-12 border-y border-border bg-muted/20">
      <div className="container-wide">
        <p className="text-xs text-muted-foreground text-center mb-6 uppercase tracking-wider">
          Typical Deliverables
        </p>
        <div className="flex flex-wrap justify-center gap-4 lg:gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-sm text-foreground px-4 py-2 bg-background border border-border"
            >
              <CheckCircle2 className="w-4 h-4 text-primary" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
