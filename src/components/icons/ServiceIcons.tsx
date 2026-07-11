import {
  Workflow,
  Building2,
  Cpu,
  Database,
  BarChart3,
  Sparkles,
  Headphones,
  Zap,
  Factory,
  Wrench,
  FileCode,
  Server,
  ArrowRightLeft,
  Gauge,
  Shield,
  Users,
} from "lucide-react";

export function getServiceIcon(iconKey: string) {
  const icons: Record<string, JSX.Element> = {
    architecture: <Workflow className="w-6 h-6" />,
    build: <Building2 className="w-6 h-6" />,
    quote: <FileCode className="w-6 h-6" />,
    integration: <ArrowRightLeft className="w-6 h-6" />,
    analytics: <BarChart3 className="w-6 h-6" />,
    ai: <Sparkles className="w-6 h-6" />,
    support: <Headphones className="w-6 h-6" />,
  };
  return icons[iconKey] || <Cpu className="w-6 h-6" />;
}

export function getIndustryIcon(iconKey: string) {
  const icons: Record<string, JSX.Element> = {
    energy: <Zap className="w-8 h-8" />,
    industrial: <Factory className="w-8 h-8" />,
  };
  return icons[iconKey] || <Building2 className="w-8 h-8" />;
}

export {
  Workflow,
  Building2,
  Cpu,
  Database,
  BarChart3,
  Sparkles,
  Headphones,
  Zap,
  Factory,
  Wrench,
  FileCode,
  Server,
  ArrowRightLeft,
  Gauge,
  Shield,
  Users,
};
