import {
  Cloud,
  Headphones,
  Calculator,
  Wrench,
  Users,
  Cable,
  Database,
  BarChart3,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

export type TechnologyKey =
  | "sales-cloud"
  | "service-cloud"
  | "cpq"
  | "field-service"
  | "experience-cloud"
  | "mulesoft"
  | "data-cloud"
  | "analytics"
  | "einstein";

interface Technology {
  key: TechnologyKey;
  name: string;
  icon: React.ReactNode;
}

const technologies: Technology[] = [
  { key: "sales-cloud", name: "Sales Cloud", icon: <Cloud className="w-5 h-5" /> },
  { key: "service-cloud", name: "Service Cloud", icon: <Headphones className="w-5 h-5" /> },
  { key: "cpq", name: "CPQ", icon: <Calculator className="w-5 h-5" /> },
  { key: "field-service", name: "Field Service", icon: <Wrench className="w-5 h-5" /> },
  { key: "experience-cloud", name: "Experience Cloud", icon: <Users className="w-5 h-5" /> },
  { key: "mulesoft", name: "MuleSoft", icon: <Cable className="w-5 h-5" /> },
  { key: "data-cloud", name: "Data Cloud", icon: <Database className="w-5 h-5" /> },
  { key: "analytics", name: "CRM Analytics", icon: <BarChart3 className="w-5 h-5" /> },
  { key: "einstein", name: "Einstein AI", icon: <Sparkles className="w-5 h-5" /> },
];

interface TechnologyStripProps {
  highlighted: TechnologyKey[];
  className?: string;
}

export function TechnologyStrip({ highlighted, className }: TechnologyStripProps) {
  const activeTechnologies = technologies.filter(t => highlighted.includes(t.key));

  return (
    <section className={cn("py-8 border-y border-border bg-muted/30", className)}>
      <div className="container-wide">
        <p className="text-xs text-muted-foreground text-center mb-6 uppercase tracking-wider">
          Technology We Use
        </p>
        <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
          {activeTechnologies.map((tech) => (
            <div
              key={tech.key}
              className="flex items-center gap-2 px-4 py-2 text-sm text-foreground border border-primary/30 bg-primary-pastel/50"
            >
              <span className="text-primary">{tech.icon}</span>
              {tech.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
