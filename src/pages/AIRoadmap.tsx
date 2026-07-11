import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  ArrowRight,
  Minus,
  Search,
  Target,
  Map,
  GraduationCap,
  Calendar,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  HeroSection,
  SectionHeader,
  CTASection,
} from "@/components/sections/StoryBrandSections";
import heroBg from "@/assets/bg-clear-path.png";

const heroStats = [
  { value: "4–6 wks", label: "Engagement" },
  { value: "7", label: "Deliverables" },
  { value: "Senior", label: "Led delivery" },
];

const heroIncludes = [
  "AI Opportunity Assessment",
  "Prioritized Use Case Backlog",
  "6–12 Month Execution Roadmap",
];

const problems = [
  {
    n: "02",
    title: "Too many tools, not enough direction",
    description: "Stacks keep growing while measurable impact stays flat.",
  },
  {
    n: "03",
    title: "Pilots that never scale",
    description: "Promising experiments stall before they reach production.",
  },
  {
    n: "01",
    title: "Pressure without a path",
    description:
      "Leadership wants AI results — but no one owns the plan, the priorities, or the trade-offs. Teams stall while quarters tick by.",
    featured: true,
  },
];

const capturing = [
  "Faster quoting and pricing decisions",
  "Automated data entry across ERP, CRM, and field systems",
  "Better forecasting and demand planning",
  "Reduced manual work across operations and finance",
];

const leaving = [
  "Fragmented data nobody owns",
  "Teams that aren't trained on the tools",
  "Initiatives that aren't prioritized",
  "AI that becomes noise instead of leverage",
];

const guidePoints = [
  {
    title: "Practical, near-term wins",
    description: "Opportunities that produce measurable value in months, not years.",
  },
  {
    title: "Minimal disruption",
    description: "Recommendations that work with your current systems, data, and team capacity.",
  },
  {
    title: "Executable plans",
    description: "Roadmaps your team can actually run — with clear ownership and sequencing.",
  },
];

const comparison = [
  { row: "Timeline", trad: "6–18 months", us: "4–6 weeks" },
  { row: "Deliverable", trad: "Slide decks and frameworks", us: "Executable roadmap with owners" },
  { row: "Team model", trad: "Junior consultants, partner oversight", us: "Senior operators, hands-on" },
  { row: "Engagement model", trad: "Open-ended T&M", us: "Fixed scope, defined timeline" },
];

const planSteps = [
  {
    n: "01",
    week: "Week 1–2",
    title: "Assess",
    icon: Search,
    description:
      "We analyze your business processes, workflows, and current technology stack.",
    outputs: [
      "CRM, ERP, and field systems",
      "Sales, operations, and finance workflows",
      "Data flows and bottlenecks",
    ],
    chips: [
      "Stakeholder interviews",
      "Systems audit",
      "Process map",
      "Data inventory",
    ],
  },
  {
    n: "02",
    week: "Week 2–4",
    title: "Identify & Prioritize",
    icon: Target,
    description: "We pinpoint high-impact, low-friction AI opportunities.",
    outputs: [
      "Quick wins with measurable ROI",
      "Automation opportunities across teams",
      "AI use cases that fit your reality",
    ],
    chips: [
      "Use case backlog",
      "ROI scoring",
      "Effort vs. impact matrix",
      "Quick-win shortlist",
    ],
  },
  {
    n: "03",
    week: "Week 4–6",
    title: "Build the Roadmap",
    icon: Map,
    description: "We deliver a clear execution plan you can run.",
    outputs: [
      "Prioritized initiatives",
      "Required tools and architecture",
      "Timeline, ownership, and resourcing",
    ],
    chips: [
      "6–12 month roadmap",
      "Architecture sketch",
      "Owner & RACI",
      "Executive deck",
    ],
  },
];

const deliverableGroups = [
  {
    label: "Diagnostic",
    icon: Search,
    items: [
      { name: "AI Opportunity Assessment Report", sample: true },
      { name: "Current State Process & System Map" },
    ],
  },
  {
    label: "Strategic",
    icon: Map,
    items: [
      { name: "Prioritized AI Use Case Backlog (ranked by ROI and effort)", sample: true },
      { name: "Recommended AI + Automation Architecture" },
      { name: "6–12 Month Execution Roadmap" },
    ],
  },
  {
    label: "Enablement",
    icon: GraduationCap,
    items: [
      { name: "Internal Enablement Plan (how to upskill your team)" },
      { name: "Executive Briefing Deck for leadership alignment" },
    ],
  },
];

const beforeItems = [
  "Scattered AI experiments without ownership",
  "Endless tool evaluations, no decisions",
  "Leadership asking for ROI, no answers",
  "Teams unsure where to invest time",
];

const afterItems = [
  "Faster decisions with better data",
  "Reduced manual work across teams",
  "Clear ROI-driven AI initiatives",
  "A roadmap your team can actually follow",
];

const includes = [
  "End-to-end assessment",
  "Opportunity identification & prioritization",
  "Full roadmap and supporting deliverables",
  "Executive alignment session",
];

const addOns = [
  "Implementation support",
  "Team training & enablement",
  "Quarterly roadmap reviews",
  "Embedded AI advisor",
];

const trustBadges = [
  "No long-term commitment",
  "Senior-led delivery",
  "Fixed scope, no creep",
];

const afterBooking = [
  { icon: PhoneCall, label: "Intro call", desc: "30-min fit & discovery" },
  { icon: Calendar, label: "Scoping", desc: "Stakeholders & access" },
  { icon: Rocket, label: "Kickoff", desc: "Engagement begins" },
];

const faqs = [
  {
    q: "We're already exploring AI tools. Do we still need this?",
    a: "Yes. Most teams explore tools without a clear strategy. We help you prioritize what actually matters and avoid wasted spend.",
  },
  {
    q: "Do we need clean data first?",
    a: "Not perfect data. We identify opportunities that work within your current constraints and outline what needs to improve over time.",
  },
  {
    q: "Is this just strategy, or do you help implement?",
    a: "This package is focused on strategy and roadmap. We can support execution afterward if needed.",
  },
  {
    q: "How involved does our team need to be?",
    a: "We require access to key stakeholders and systems, but we keep the process efficient and focused.",
  },
];

const Eyebrow = ({ num, label }: { num: string; label: string }) => (
  <div className="flex items-center justify-center gap-3 mb-4">
    <span className="text-xs font-mono text-primary tracking-widest">{num}</span>
    <span className="w-8 h-px bg-primary/40" />
    <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
      {label}
    </span>
  </div>
);

const Divider = () => (
  <div className="container-wide">
    <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
  </div>
);

const AIRoadmap = () => {
  const [activePhase, setActivePhase] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shouldFocusRef = useRef(false);

  useEffect(() => {
    if (shouldFocusRef.current && activePhase >= 0) {
      tabRefs.current[activePhase]?.focus();
      shouldFocusRef.current = false;
    }
  }, [activePhase]);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = planSteps.length - 1;
    let next = activePhase;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = activePhase >= last ? 0 : activePhase + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = activePhase <= 0 ? last : activePhase - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    e.preventDefault();
    shouldFocusRef.current = true;
    setActivePhase(next);
  };

  const activeStep = planSteps[activePhase] ?? planSteps[0];
  const liveAnnouncement = activeStep
    ? `Phase ${activeStep.n} of ${planSteps.length}: ${activeStep.title}, ${activeStep.week}. ${activeStep.description} What you'll get: ${activeStep.chips.join(", ")}.`
    : "";

  return (
    <Layout>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center pt-20 lg:pt-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-no-repeat bg-center bg-cover"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[300px] bg-primary/5 blur-[100px] rounded-full" />

        <div className="container-wide relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-medium border border-primary/30 bg-primary/10 text-foreground rounded-sm animate-fade-in">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                AI Strategy, Roadmap & Execution Plan
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-foreground leading-[1.05] tracking-tight mb-6 animate-fade-in-up">
                AI is moving fast. Most industrial companies don't have a plan.
              </h1>
              <p
                className="text-lg sm:text-xl text-foreground max-w-2xl mb-8 animate-fade-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                We help energy and industrial teams identify high-impact AI opportunities, upskill
                their people, and build a roadmap they can actually execute.
              </p>

              <div
                className="flex flex-wrap gap-4 mb-10 animate-fade-in-up"
                style={{ animationDelay: "0.2s" }}
              >
                <Button asChild size="lg" className="glow-primary group">
                  <Link to="/contact">
                    Book a Strategy Call
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>

              {/* Stat strip */}
              <div
                className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-8 border-t border-border/60 animate-fade-in-up"
                style={{ animationDelay: "0.3s" }}
              >
                {heroStats.map((s, i) => (
                  <div key={i} className="flex items-baseline gap-2">
                    <span className="text-xl font-semibold text-foreground">{s.value}</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating accent card */}
            <div
              className="hidden lg:block lg:col-span-5 animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-primary/20 to-transparent blur-2xl rounded-2xl" />
                <div className="relative p-8 border border-border/80 bg-card/80 backdrop-blur-sm shadow-lg">
                  <div className="flex items-center gap-2 text-xs font-mono text-primary uppercase tracking-widest mb-4">
                    <Sparkles className="w-3.5 h-3.5" />
                    What's included
                  </div>
                  <ul className="space-y-4">
                    {heroIncludes.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 pb-4 border-b border-border/50 last:border-0 last:pb-0">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground text-sm">{item}</span>
                      </li>
                    ))}
                    <li className="text-xs text-muted-foreground pt-1">+ 4 more deliverables</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </section>

      {/* PROBLEM */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <Eyebrow num="01" label="The Problem" />
          <SectionHeader
            title="You know AI matters. But it's unclear where to start."
            subtitle="Most industrial and energy teams are stuck in one of three places."
          />

          <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {/* Featured */}
            <div className="lg:row-span-2 group p-8 lg:p-10 border border-border bg-card hover:border-destructive/40 hover:shadow-sm transition-all duration-300 animate-fade-in-up flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs font-mono text-destructive tracking-widest">{problems[2].n}</span>
                  <span className="w-8 h-px bg-destructive/40" />
                </div>
                <div className="w-14 h-14 flex items-center justify-center bg-gradient-to-br from-destructive/15 to-destructive/5 text-destructive mb-6">
                  <span className="text-2xl font-mono">!</span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-semibold text-foreground mb-4">
                  {problems[2].title}
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {problems[2].description}
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-border text-sm text-muted-foreground">
                Quarters tick by. Competitors close the gap.
              </div>
            </div>

            {[problems[0], problems[1]].map((p, i) => (
              <div
                key={i}
                className="group p-6 border border-border bg-card hover:border-destructive/40 hover:shadow-sm transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${(i + 1) * 0.08}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono text-destructive tracking-widest">{p.n}</span>
                  <span className="w-8 h-px bg-destructive/40" />
                </div>
                <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-destructive/15 to-destructive/5 text-destructive mb-4">
                  <span className="text-lg font-mono">✕</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.description}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-muted-foreground max-w-2xl mx-auto mt-12">
            Companies that don't operationalize AI will lose efficiency, margin, and speed to
            competitors who do.
          </p>
        </div>
      </section>

      <Divider />

      {/* STAKES — dark accent */}
      <section className="relative py-20 lg:py-28 bg-foreground text-background overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--background)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--background)) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/10 blur-[120px] rounded-full" />

        <div className="container-wide relative z-10">
          <div className="text-center mb-4">
            <span className="text-xs font-mono text-primary tracking-widest uppercase">02 — Why Now</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-background text-center mb-4 max-w-4xl mx-auto">
            AI is not a future bet. It's an operational advantage right now.
          </h2>
          <p className="text-lg text-background/70 text-center max-w-2xl mx-auto mb-6 italic">
            "The gap between AI explorers and AI operators is widening every quarter."
          </p>

          <div className="grid lg:grid-cols-2 gap-px bg-background/10 max-w-6xl mx-auto mt-12 border border-background/10">
            {/* Capturing */}
            <div className="p-8 lg:p-10 bg-foreground">
              <div className="flex items-center gap-2 mb-6">
                <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-primary/20 text-primary border border-primary/30">
                  Capturing value
                </span>
              </div>
              <h3 className="text-xl font-semibold text-background mb-6">What AI is already driving</h3>
              <ul className="space-y-4">
                {capturing.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-background/80">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Leaving on table */}
            <div className="p-8 lg:p-10 bg-foreground">
              <div className="flex items-center gap-2 mb-6">
                <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-destructive/20 text-destructive border border-destructive/30">
                  Leaving it on the table
                </span>
              </div>
              <h3 className="text-xl font-semibold text-background mb-6">Why most companies aren't capturing it</h3>
              <ul className="space-y-4">
                {leaving.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-background/60">
                    <Minus className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* GUIDE */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <Eyebrow num="03" label="The Guide" />
          <SectionHeader
            title="You don't need a 3-year transformation. You need a clear path."
            subtitle="Counter Code works differently than traditional consulting firms."
          />

          <div className="max-w-5xl mx-auto">
            <div className="p-8 lg:p-12 border border-border bg-gradient-to-br from-primary-pastel/40 via-card to-card">
              <div className="grid md:grid-cols-3 gap-8">
                {guidePoints.map((p, i) => (
                  <div
                    key={i}
                    className="flex gap-4 animate-fade-in-up"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-primary/10 text-primary border border-primary/20">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">{p.title}</h3>
                      <p className="text-muted-foreground text-sm">{p.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-center text-foreground font-medium mt-12 mb-12 text-lg">
              You don't need theory. You need traction.
            </p>

            {/* Comparison */}
            <div className="border border-border bg-card overflow-hidden">
              <div className="grid grid-cols-3 border-b border-border bg-muted/40">
                <div className="p-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">
                  How we're different
                </div>
                <div className="p-4 text-xs font-mono text-muted-foreground uppercase tracking-widest border-l border-border">
                  Traditional Consulting
                </div>
                <div className="p-4 text-xs font-mono text-primary uppercase tracking-widest border-l border-border bg-primary-pastel/30">
                  Counter Code
                </div>
              </div>
              {comparison.map((c, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-3 ${i !== comparison.length - 1 ? "border-b border-border" : ""}`}
                >
                  <div className="p-4 text-sm font-medium text-foreground">{c.row}</div>
                  <div className="p-4 text-sm text-muted-foreground border-l border-border">{c.trad}</div>
                  <div className="p-4 text-sm text-foreground border-l border-border bg-primary-pastel/20">
                    {c.us}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* PLAN — timeline */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container-wide">
          <Eyebrow num="04" label="The Plan" />
          <SectionHeader
            title="Here's how we get you there"
            subtitle="A focused 4–6 week engagement, structured in three phases."
          />

          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {liveAnnouncement}
          </div>

          <div className="relative max-w-6xl mx-auto">
            {/* Week ruler — desktop only */}
            <div className="hidden lg:block mb-4 px-4">
              <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                {["Week 1","Week 2","Week 3","Week 4","Week 5","Week 6"].map((w, i) => {
                  // weeks covered by active phase: 0 -> 1-2, 1 -> 2-4, 2 -> 4-6
                  const ranges = [[1,2],[2,4],[4,6]];
                  const [a,b] = ranges[activePhase];
                  const weekNum = i + 1;
                  const inActive = weekNum >= a && weekNum <= b;
                  return (
                    <span key={i} className={`transition-colors ${inActive ? "text-primary font-semibold" : ""}`}>{w}</span>
                  );
                })}
              </div>
              <div className="mt-2 flex justify-between">
                {Array.from({ length: 6 }).map((_, i) => {
                  const ranges = [[1,2],[2,4],[4,6]];
                  const [a,b] = ranges[activePhase];
                  const weekNum = i + 1;
                  const inActive = weekNum >= a && weekNum <= b;
                  return <span key={i} className={`w-px h-2 transition-colors ${inActive ? "bg-primary" : "bg-border"}`} />;
                })}
              </div>
            </div>

            {/* Desktop interactive timeline rail */}
            <div
              className="hidden lg:block relative mb-10"
              role="tablist"
              aria-label="Engagement phases timeline"
              aria-orientation="horizontal"
            >
              <div className="absolute left-0 right-0 top-6 h-1 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-primary/70 transition-all duration-500 ease-out"
                  style={{ width: `${((activePhase + 1) / planSteps.length) * 100}%` }}
                />
              </div>
              <div className="relative grid grid-cols-3">
                {planSteps.map((step, i) => {
                  const isActive = i === activePhase;
                  const isComplete = i < activePhase;
                  return (
                    <div key={i} className="flex justify-center">
                      <button
                        type="button"
                        ref={(el) => {
                          tabRefs.current[i] = el;
                        }}
                        role="tab"
                        id={`plan-tab-${i}`}
                        aria-selected={isActive}
                        aria-controls={`plan-panel-${i}`}
                        tabIndex={isActive ? 0 : -1}
                        onKeyDown={handleTabKeyDown}
                        onClick={() => setActivePhase(i)}
                        aria-label={`Show ${step.title} (${step.week})`}
                        className="group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md p-1"
                      >
                        <div
                          className={`relative w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
                            isActive
                              ? "bg-primary border-2 border-primary scale-110"
                              : isComplete
                              ? "bg-primary/80 border-2 border-primary"
                              : "bg-background border-2 border-border group-hover:border-primary/60"
                          }`}
                        >
                          <span
                            className={`text-sm font-mono font-semibold transition-colors ${
                              isActive || isComplete ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary"
                            }`}
                          >
                            {step.n}
                          </span>
                          {isActive && (
                            <div className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
                          )}
                        </div>
                        <div
                          className={`mt-3 px-3 py-1 text-[10px] font-mono uppercase tracking-widest rounded-sm transition-all duration-300 ${
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "bg-background border border-border text-muted-foreground group-hover:text-foreground group-hover:border-primary/40"
                          }`}
                        >
                          {step.week}
                        </div>
                        <div
                          className={`mt-2 text-xs font-medium transition-colors ${
                            isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                          }`}
                        >
                          {step.title}
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active phase detail card — desktop */}
            <div className="hidden lg:block">
              {planSteps.map((step, i) => {
                const Icon = step.icon;
                if (i !== activePhase) return null;
                return (
                  <div
                    key={i}
                    role="tabpanel"
                    id={`plan-panel-${i}`}
                    aria-labelledby={`plan-tab-${i}`}
                    tabIndex={0}
                    className="relative p-8 lg:p-10 border border-primary/30 bg-card shadow-lg animate-fade-in"
                  >
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-card border-l border-t border-primary/30" />
                    <div className="grid lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-5">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 flex items-center justify-center bg-primary/10 text-primary border border-primary/20">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="text-xs font-mono text-primary uppercase tracking-widest">
                              Phase {step.n} · {step.week}
                            </div>
                            <h3 className="text-2xl font-semibold text-foreground">{step.title}</h3>
                          </div>
                        </div>
                        <p className="text-muted-foreground">{step.description}</p>
                        <div className="mt-6">
                          <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3">
                            What you'll get
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {step.chips.map((chip, j) => (
                              <span
                                key={`${step.n}-${chip}`}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border border-primary/30 bg-primary/5 text-foreground rounded-full animate-fade-in"
                                style={{ animationDelay: `${j * 0.05}s` }}
                              >
                                <span className="w-1 h-1 rounded-full bg-primary" />
                                {chip}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="lg:col-span-7 lg:border-l lg:border-border lg:pl-8">
                        <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
                          Outputs at this stage
                        </div>
                        <ul className="space-y-3">
                          {step.outputs.map((item, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-3 text-sm text-foreground animate-fade-in-up"
                              style={{ animationDelay: `${j * 0.08}s` }}
                            >
                              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setActivePhase((p) => Math.max(0, p - 1))}
                        disabled={activePhase === 0}
                        className="text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        ← Previous phase
                      </button>
                      <div className="flex gap-1.5">
                        {planSteps.map((_, j) => (
                          <span
                            key={j}
                            className={`h-1.5 rounded-full transition-all ${
                              j === activePhase ? "w-6 bg-primary" : "w-1.5 bg-border"
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setActivePhase((p) => Math.min(planSteps.length - 1, p + 1))}
                        disabled={activePhase === planSteps.length - 1}
                        className="text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        Next phase →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile: vertical interactive accordion timeline */}
            <div className="lg:hidden relative">
              <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-primary to-primary/40" />
              <div className="space-y-4">
                {planSteps.map((step, i) => {
                  const Icon = step.icon;
                  const isActive = i === activePhase;
                  return (
                    <div key={i} className="relative pl-16">
                      <button
                        type="button"
                        onClick={() => setActivePhase(isActive ? -1 : i)}
                        className={`absolute left-0 top-2 w-12 h-12 rounded-full flex items-center justify-center shadow-md z-10 transition-all ${
                          isActive
                            ? "bg-primary border-2 border-primary scale-110"
                            : "bg-background border-2 border-border"
                        }`}
                        aria-pressed={isActive}
                        aria-label={`Toggle ${step.title}`}
                      >
                        <span className={`text-sm font-mono font-semibold ${isActive ? "text-primary-foreground" : "text-muted-foreground"}`}>
                          {step.n}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActivePhase(isActive ? -1 : i)}
                        className={`w-full text-left p-5 border bg-card transition-all ${
                          isActive ? "border-primary/40 shadow-md" : "border-border"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest rounded-sm ${
                            isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                          }`}>
                            {step.week}
                          </span>
                          <Icon className={`w-4 h-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                        {isActive && (
                          <div className="mt-4 pt-4 border-t border-border animate-fade-in">
                            <p className="text-sm text-muted-foreground mb-4">{step.description}</p>
                            <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-2">
                              What you'll get
                            </div>
                            <div className="flex flex-wrap gap-1.5 mb-4">
                              {step.chips.map((chip) => (
                                <span
                                  key={chip}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium border border-primary/30 bg-primary/5 text-foreground rounded-full"
                                >
                                  <span className="w-1 h-1 rounded-full bg-primary" />
                                  {chip}
                                </span>
                              ))}
                            </div>
                            <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-2">
                              Outputs
                            </div>
                            <ul className="space-y-2">
                              {step.outputs.map((item, j) => (
                                <li key={j} className="flex items-start gap-2 text-sm text-foreground">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-1 flex-shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* End marker */}
            <div className="hidden lg:flex items-center justify-center gap-3 mt-10">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/40" />
              <div className="flex items-center gap-2 px-4 py-2 border border-primary/30 bg-primary/5 text-xs font-mono uppercase tracking-widest text-primary">
                <Rocket className="w-3.5 h-3.5" />
                Roadmap delivered
              </div>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/40" />
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <Eyebrow num="05" label="Deliverables" />
          <SectionHeader
            title="What you walk away with"
            subtitle="You don't just get ideas. You get a plan you can execute."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {deliverableGroups.map((group, gi) => {
              const Icon = group.icon;
              return (
                <div
                  key={gi}
                  className="p-8 border border-border bg-gradient-to-b from-primary-pastel/20 to-card hover:border-primary/30 transition-colors animate-fade-in-up"
                  style={{ animationDelay: `${gi * 0.1}s` }}
                >
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                    <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary border border-primary/20">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-primary uppercase tracking-widest">
                        {String(gi + 1).padStart(2, "0")}
                      </div>
                      <h3 className="text-base font-semibold text-foreground">{group.label}</h3>
                    </div>
                  </div>
                  <ul className="space-y-4">
                    {group.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <span className="text-sm text-foreground block">{item.name}</span>
                          {item.sample && (
                            <span className="inline-block mt-2 px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-primary/10 text-primary border border-primary/20">
                              Sample available on call
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Divider />

      {/* OUTCOMES — before/after */}
      <section className="py-20 lg:py-28 bg-primary-pastel/40">
        <div className="container-wide">
          <Eyebrow num="06" label="Outcomes" />
          <SectionHeader title="What this unlocks for your business" />

          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-4 items-stretch">
              {/* Before */}
              <div className="p-8 border border-border bg-card/60">
                <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
                  Before this engagement
                </div>
                <h3 className="text-xl font-semibold text-muted-foreground mb-6">AI curiosity</h3>
                <ul className="space-y-3">
                  {beforeItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <Minus className="w-4 h-4 text-destructive/60 flex-shrink-0 mt-1" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Arrow */}
              <div className="hidden lg:flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6" />
                </div>
              </div>
              <div className="lg:hidden flex justify-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center rotate-90">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>

              {/* After */}
              <div className="p-8 border border-primary/40 bg-card shadow-sm">
                <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">
                  After this engagement
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-6">AI execution</h3>
                <ul className="space-y-3">
                  {afterItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <Eyebrow num="07" label="The Offer" />
          <SectionHeader
            title="A clear, fixed-scope engagement"
            subtitle="Defined timeline. Executive-ready deliverables. Senior-led from day one."
          />

          <div className="max-w-3xl mx-auto">
            {/* Gradient border wrapper */}
            <div className="relative p-[1px] bg-gradient-to-br from-primary via-primary/40 to-transparent">
              <div className="bg-card p-8 lg:p-12">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="text-xs font-mono text-primary uppercase tracking-widest mb-2">
                      Package
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-semibold text-foreground">
                      AI Strategy, Roadmap & Execution Plan
                    </h3>
                  </div>
                  <span className="px-3 py-1 text-xs font-mono uppercase tracking-widest bg-primary/10 text-primary border border-primary/30">
                    Fixed scope
                  </span>
                </div>

                <div className="flex items-baseline gap-3 mb-8 pb-8 border-b border-border">
                  <span className="text-5xl lg:text-6xl font-semibold text-foreground">4–6 weeks</span>
                  <span className="text-muted-foreground">· Fixed scope</span>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <div className="text-xs font-mono text-foreground uppercase tracking-widest mb-4">
                      Includes
                    </div>
                    <ul className="space-y-3">
                      {includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
                      Optional add-ons
                    </div>
                    <ul className="space-y-3">
                      {addOns.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                          <span className="w-1 h-1 bg-muted-foreground rounded-full mt-2 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Button asChild size="lg" className="glow-primary group w-full sm:w-auto">
                  <Link to="/contact">
                    Book a Strategy Call
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>

                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6">
                  {trustBadges.map((badge, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                      <span>{badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* After-booking timeline */}
            <div className="mt-12">
              <div className="text-center text-xs font-mono text-muted-foreground uppercase tracking-widest mb-6">
                What happens after you book
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {afterBooking.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div key={i} className="flex items-center gap-4 p-5 border border-border bg-card">
                      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-primary/10 text-primary border border-primary/20">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">
                          {String(i + 1).padStart(2, "0")} · {step.label}
                        </div>
                        <div className="text-xs text-muted-foreground">{step.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* FAQ */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container-wide">
          <Eyebrow num="08" label="FAQ" />
          <SectionHeader title="Common questions" />
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left text-foreground font-medium">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 text-center text-sm text-muted-foreground">
              Still have questions?{" "}
              <Link to="/contact" className="text-primary font-medium story-link">
                Book a 20-min intro
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CTASection
        title="If AI is on your roadmap, this is where to start."
        subtitle="Don't waste months experimenting without direction. Get a clear plan, know where to invest, and move fast with confidence. Limited availability each quarter."
        primaryCta={{ label: "Book a Strategy Call", href: "/contact" }}
      />
    </Layout>
  );
};

export default AIRoadmap;
