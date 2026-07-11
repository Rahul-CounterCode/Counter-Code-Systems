import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
// ponytail: original hero-industrial.png couldn't be transferred from Lovable
// (binary asset, corrupts through the MCP file API). Falls back to hero-home.png so
// the project builds; restore the original asset from Lovable's GitHub export if needed.
import heroImage from "@/assets/hero-home.png";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  outcomes?: string[];
  badge?: string;
  className?: string;
  backgroundImage?: string;
}

export function HeroSection({
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  outcomes,
  badge,
  className,
  backgroundImage,
}: HeroSectionProps) {
  return (
    <section
      className={cn(
        "relative min-h-[90vh] flex items-center pt-20 lg:pt-24 overflow-hidden",
        className
      )}
    >
      {/* Hero background image - full width */}
      <div
        className="absolute inset-0 bg-no-repeat bg-center bg-cover"
        style={{ backgroundImage: `url(${backgroundImage || heroImage})` }}
      />
      {/* Light overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/40" />

      {/* Grid pattern background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      {/* Subtle glow effect */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[300px] bg-primary/5 blur-[100px] rounded-full" />

      <div className="container-wide relative z-10">
        <div className="max-w-4xl">
          {badge && (
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-medium border border-primary/30 bg-primary/10 text-foreground rounded-sm animate-fade-in">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {badge}
            </div>
          )}

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-foreground leading-[1.1] tracking-tight mb-6 animate-fade-in-up">
            {headline}
          </h1>

          <p className="text-lg sm:text-xl text-foreground max-w-2xl mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {subheadline}
          </p>

          {outcomes && outcomes.length > 0 && (
            <div className="flex flex-wrap gap-4 mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              {outcomes.map((outcome, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            {primaryCta && (
              <Button asChild size="lg" className="glow-primary group">
                <Link to={primaryCta.href}>
                  {primaryCta.label}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            )}
            {secondaryCta && (
              <Button asChild variant="outline" size="lg">
                <Link to={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({ title, subtitle, align = "center", className }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 lg:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-foreground max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface ProblemCardProps {
  title: string;
  description: string;
  index?: number;
}

export function ProblemCard({ title, description, index = 0 }: ProblemCardProps) {
  return (
    <div
      className="group p-6 border border-border bg-card hover:border-destructive/40 hover:shadow-sm transition-all duration-300 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="w-10 h-10 flex items-center justify-center bg-destructive/10 text-destructive mb-4">
        <span className="text-lg font-mono">✕</span>
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

interface GuidePointProps {
  title: string;
  description: string;
  index?: number;
}

export function GuidePoint({ title, description, index = 0 }: GuidePointProps) {
  return (
    <div
      className="flex gap-4 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-primary/10 text-primary border border-primary/20">
        <CheckCircle2 className="w-5 h-5" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

interface PlanStepProps {
  number: string;
  title: string;
  description: string;
  deliverables?: string[];
  index?: number;
}

export function PlanStep({ number, title, description, deliverables, index = 0 }: PlanStepProps) {
  return (
    <div
      className="relative group animate-fade-in-up"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="p-8 border border-border bg-card hover:border-primary/30 hover:shadow-sm transition-all duration-300 h-full">
        <div className="text-4xl lg:text-5xl font-bold text-primary/30 font-mono mb-4 group-hover:text-primary/50 transition-colors">
          {number}
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground mb-4">{description}</p>
        {deliverables && deliverables.length > 0 && (
          <ul className="space-y-2">
            {deliverables.map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-1 h-1 bg-primary rounded-full" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
      {/* Connector line */}
      <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-border group-last:hidden" />
    </div>
  );
}

interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  index?: number;
}

export function ServiceCard({ title, description, icon, index = 0 }: ServiceCardProps) {
  return (
    <div
      className="group p-6 border border-border bg-card hover:bg-primary-pastel/30 hover:border-primary/30 transition-all duration-300 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="w-12 h-12 flex items-center justify-center bg-primary/10 text-primary mb-4 group-hover:bg-primary/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

interface IndustryCardProps {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
  index?: number;
}

export function IndustryCard({ title, description, href, icon, index = 0 }: IndustryCardProps) {
  return (
    <Link
      to={href}
      className="group block p-8 border border-border bg-card hover:bg-primary-pastel/30 hover:border-primary/30 hover:shadow-md transition-all duration-300 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="w-16 h-16 flex items-center justify-center bg-primary/10 text-primary mb-6 group-hover:bg-primary/20 group-hover:scale-105 transition-all">
        {icon}
      </div>
      <h3 className="text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground mb-4">{description}</p>
      <span className="inline-flex items-center text-primary text-sm font-medium">
        Learn more
        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </span>
    </Link>
  );
}

interface CaseStudyCardProps {
  industry: string;
  title: string;
  problem: string;
  approach: string;
  result: string;
  index?: number;
}

export function CaseStudyCard({ industry, title, problem, approach, result, index = 0 }: CaseStudyCardProps) {
  return (
    <div
      className="group p-6 lg:p-8 border border-border bg-card hover:border-primary/30 hover:shadow-sm transition-all duration-300 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="text-xs font-medium text-primary mb-3">{industry}</div>
      <h3 className="text-xl font-semibold text-foreground mb-4">{title}</h3>
      <div className="space-y-4 text-sm">
        <div>
          <span className="text-muted-foreground font-medium">Challenge:</span>
          <p className="text-muted-foreground mt-1">{problem}</p>
        </div>
        <div>
          <span className="text-muted-foreground font-medium">Approach:</span>
          <p className="text-muted-foreground mt-1">{approach}</p>
        </div>
        <div className="pt-2 border-t border-border">
          <span className="text-primary font-medium">Result:</span>
          <p className="text-foreground mt-1">{result}</p>
        </div>
      </div>
    </div>
  );
}

interface OutcomesListProps {
  items: string[];
}

export function OutcomesList({ items }: OutcomesListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {items.map((item, index) => (
        <div
          key={index}
          className="flex items-center gap-3 p-4 border border-border bg-card animate-fade-in-up"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
          <span className="text-foreground">{item}</span>
        </div>
      ))}
    </div>
  );
}

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function CTASection({
  title = "Ready to transform your operations?",
  subtitle = "Let's discuss how we can help you build systems that work.",
  primaryCta,
  secondaryCta,
}: CTASectionProps) {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary-pastel/40 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 blur-[100px] rounded-full" />

      <div className="container-wide relative z-10 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
          {title}
        </h2>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
          {subtitle}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="glow-primary group">
            <Link to={primaryCta.href}>
              {primaryCta.label}
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          {secondaryCta && (
            <Button asChild variant="outline" size="lg">
              <Link to={secondaryCta.href}>{secondaryCta.label}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
