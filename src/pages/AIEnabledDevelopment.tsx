import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import {
  HeroSection,
  SectionHeader,
} from "@/components/sections/StoryBrandSections";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow,
  Users,
  LayoutDashboard,
  Database,
  Boxes,
  GitBranch,
  Zap,
  Bot,
  Smartphone,
  FileCode2,
} from "lucide-react";
import heroBgAsset from "@/assets/ai-dev-hero.png.asset.json";
import { notifySubmission } from "@/lib/notifySubmission";
const heroBg = heroBgAsset.url;

const heroOutcomes = [
  "Idea to working software in days",
  "Functional prototypes, not static mockups",
  "Built on a foundation that scales",
];

const traditionalPhases = [
  "Discovery",
  "Requirements",
  "Wireframes",
  "Visual design",
  "Technical architecture",
  "Development",
  "Testing",
  "Deployment",
];

const ourPhases = [
  "Idea",
  "Rapid build",
  "User feedback",
  "Refine",
  "Launch",
];

const buildItems = [
  { icon: Users, title: "Customer & partner portals", description: "Secure self-service experiences for the people you do business with." },
  { icon: LayoutDashboard, title: "Internal business applications", description: "Replace spreadsheets and one-off tools with purpose-built apps." },
  { icon: Workflow, title: "Workflow & process automation", description: "Streamline approvals, hand-offs, and repetitive operational work." },
  { icon: Boxes, title: "B2B and B2C marketplaces", description: "Multi-sided platforms with the trust and scale to grow." },
  { icon: Sparkles, title: "SaaS product prototypes", description: "Validate a product concept with a working, interactive build." },
  { icon: Smartphone, title: "Mobile-responsive web apps", description: "Fluid experiences across phone, tablet, and desktop." },
  { icon: Database, title: "Operational dashboards", description: "Live visibility into the metrics that actually drive decisions." },
  { icon: Bot, title: "AI assistants & agentic workflows", description: "Intelligent automation grounded in your data and processes." },
  { icon: Cpu, title: "Salesforce-connected apps", description: "Custom digital experiences around your existing CRM investment." },
  { icon: Layers, title: "ERP, CRM & data-integrated experiences", description: "Apps that respect the system of record and stay in sync." },
  { icon: FileCode2, title: "Configurators & quoting tools", description: "Complex pricing and product logic in clean user-facing flows." },
  { icon: Lightbulb, title: "Proofs of concept", description: "Tangible artifacts to align stakeholders and de-risk decisions." },
];

const processSteps = [
  { n: "01", title: "Define the vision", description: "We identify the user, business problem, essential workflows, desired outcome, and boundaries of the first release." },
  { n: "02", title: "Prioritize the MVP", description: "We separate what is essential for validation from what can wait. The objective is the smallest valuable version of the product." },
  { n: "03", title: "Build rapidly", description: "We use AI-enabled development and modern platforms to create a functional application — not a presentation or static design." },
  { n: "04", title: "Test with real users", description: "Stakeholders interact with the product, provide feedback, and validate whether the experience solves the intended problem." },
  { n: "05", title: "Refine & move toward production", description: "We harden the architecture, add integrations, address security and governance, and create a path for continued growth." },
];

const disciplines = [
  "Enterprise architecture",
  "Salesforce",
  "Systems integration",
  "Data modeling",
  "Authentication & permissions",
  "Business process design",
  "Security & governance",
  "Scalable application design",
  "Testing & release management",
];

const engagements = [
  {
    icon: Zap,
    name: "Rapid Prototype",
    best: "Best for demonstrating an idea, testing a user experience, or gaining stakeholder alignment.",
  },
  {
    icon: Rocket,
    name: "MVP Launch",
    best: "Best for launching an initial product with the core functionality needed to serve real users.",
  },
  {
    icon: ShieldCheck,
    name: "Prototype to Production",
    best: "Best for companies that need rapid development followed by enterprise hardening, integrations, governance, and scale.",
  },
];

const inputClass =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

const AIEnabledDevelopment = () => {
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    const first = (data.get("first_name") as string)?.trim();
    const last = (data.get("last_name") as string)?.trim();
    const email = (data.get("email") as string)?.trim();
    const company = (data.get("company") as string)?.trim();
    const desc = (data.get("description") as string)?.trim();
    if (!first) next.first_name = "Required";
    if (!last) next.last_name = "Required";
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) next.email = "Valid email required";
    if (!company) next.company = "Required";
    if (!desc || desc.length < 10) next.description = "Tell us a bit more (10+ chars)";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      e.preventDefault();
      return;
    }
    setSubmitting(true);
    // Send notification email, then let the form post to Salesforce.
    e.preventDefault();
    (async () => {
      await notifySubmission({
        source: "AI-Enabled Development inquiry",
        fields: [
          { label: "First Name", value: first },
          { label: "Last Name", value: last },
          { label: "Email", value: email },
          { label: "Company", value: company },
          { label: "Description", value: desc },
        ],
      });
      form.submit();
    })();
  };

  return (
    <Layout>
      <Helmet>
        <title>AI-Enabled Development and Rapid MVPs | Counter Code</title>
        <meta
          name="description"
          content="Turn your idea into a functional prototype or MVP in days, not months. Counter Code combines AI-enabled development speed with enterprise architecture, security, and scalability."
        />
        <link rel="canonical" href="https://www.countercode.io/ai-enabled-development" />
        <meta property="og:title" content="AI-Enabled Development and Rapid MVPs | Counter Code" />
        <meta property="og:description" content="Turn your idea into a functional prototype or MVP in days, not months." />
        <meta property="og:url" content="https://www.countercode.io/ai-enabled-development" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero */}
      <HeroSection
        badge="AI-Enabled Product Development"
        headline="Bring Your Vision to Life in Days. Not Months."
        subheadline="Counter Code uses AI-enabled development to rapidly transform ideas into functional prototypes, applications, and production-ready MVPs. In many cases, we can deliver working software faster than a traditional development project completes its design phase."
        outcomes={heroOutcomes}
        primaryCta={{ label: "Build Your Idea", href: "#contact" }}
        secondaryCta={{ label: "See How It Works", href: "#how-it-works" }}
        backgroundImage={heroBg}
      />

      {/* Idea → Prototype → MVP → Production strip */}
      <section className="py-12 lg:py-16 border-y border-border bg-card/40">
        <div className="container-wide">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-2 items-stretch">
            {[
              { label: "Idea", icon: Lightbulb },
              { label: "Working Prototype", icon: Code2 },
              { label: "MVP", icon: Rocket },
              { label: "Production", icon: ShieldCheck },
            ].map((s, i, arr) => (
              <div key={s.label} className="flex items-center gap-3">
                <div className="flex-1 flex items-center gap-3 p-4 border border-border bg-background">
                  <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary border border-primary/20">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-muted-foreground">0{i + 1}</div>
                    <div className="text-sm font-semibold text-foreground">{s.label}</div>
                  </div>
                </div>
                {i < arr.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-muted-foreground flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            align="left"
            title="Most Development Projects Take Too Long to Become Real"
            subtitle="Traditional projects spend weeks or months in discovery, design, and planning before users ever touch a working product. By the time something ships, the market — and the idea — has moved."
          />

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Traditional */}
            <div className="p-8 border border-border bg-card">
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
                Traditional development
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Months before users can interact
              </h3>
              <ol className="space-y-2">
                {traditionalPhases.map((p, i) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="w-6 h-6 flex items-center justify-center text-xs font-mono border border-border bg-background">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {p}
                  </li>
                ))}
              </ol>
              <div className="mt-6 pt-6 border-t border-border text-sm text-muted-foreground">
                Typical result: months before users see anything functional.
              </div>
            </div>

            {/* Counter Code */}
            <div className="p-8 border border-primary/30 bg-primary-pastel/40 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 blur-3xl rounded-full" />
              <div className="relative">
                <div className="text-xs font-mono uppercase tracking-wider text-primary mb-2">
                  Counter Code · AI-enabled
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-6">
                  A functional prototype or MVP in days or weeks
                </h3>
                <ol className="space-y-2">
                  {ourPhases.map((p, i) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-foreground">
                      <span className="w-6 h-6 flex items-center justify-center text-xs font-mono border border-primary/40 bg-background text-primary">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {p}
                    </li>
                  ))}
                </ol>
                <div className="mt-6 pt-6 border-t border-primary/20 text-sm text-foreground">
                  Faster learning, faster validation, faster movement toward production.
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 text-xs text-muted-foreground max-w-3xl">
            Timelines depend on complexity, integrations, security requirements, and product scope. We don't promise a specific date — we promise a faster, more honest path from idea to working software.
          </p>
        </div>
      </section>

      {/* Big statement */}
      <section className="py-20 lg:py-28 section-pastel">
        <div className="container-narrow text-center">
          <div className="text-xs font-mono uppercase tracking-wider text-primary mb-4">
            The shift
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-6 text-balance">
            We can often build a working MVP in less time and investment than a traditional agency spends on discovery and design.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Instead of weeks reviewing static wireframes, your team interacts with a real application, tests workflows, and makes better decisions using something tangible.
          </p>
        </div>
      </section>

      {/* What we can build */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            title="What We Can Build"
            subtitle="From quick proofs of concept to production-ready software, on the same foundation."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {buildItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group p-6 border border-border bg-card hover:border-primary/30 hover:bg-primary-pastel/30 transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${i * 0.04}s` }}
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary border border-primary/20 mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-card/40 border-y border-border">
        <div className="container-wide">
          <SectionHeader
            title="From Conversation to Working Product"
            subtitle="A five-step path designed for momentum — not meetings."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {processSteps.map((step, i) => (
              <div
                key={step.n}
                className="relative p-6 border border-border bg-background hover:border-primary/30 transition-colors animate-fade-in-up"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="text-3xl font-bold font-mono text-primary/40 mb-3">
                  {step.n}
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Speed without slop */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
                Speed without the slop
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-tight">
                AI Speed. Enterprise Discipline.
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                Anyone can generate a basic application quickly. The harder part is creating something that can safely support a real business.
              </p>
              <p className="text-muted-foreground">
                AI makes it possible to build faster. It does not eliminate the need for judgment, architecture, security, or accountability. Counter Code combines the speed of modern AI development with the discipline required to move beyond a demo.
              </p>
            </div>

            <div className="p-8 border border-border bg-card">
              <div className="flex items-center gap-2 mb-6">
                <GitBranch className="w-4 h-4 text-primary" />
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  We bring experience in
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {disciplines.map((d) => (
                  <div key={d} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    {d}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section className="py-20 lg:py-28 bg-card/40 border-y border-border">
        <div className="container-wide">
          <SectionHeader
            title="Engagement Options"
            subtitle="Flexible models that match where you are — and where you're trying to go."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {engagements.map((e, i) => {
              const Icon = e.icon;
              return (
                <div
                  key={e.name}
                  className="p-8 border border-border bg-background hover:border-primary/30 hover:shadow-sm transition-all animate-fade-in-up flex flex-col"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-primary/10 text-primary border border-primary/20 mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{e.name}</h3>
                  <p className="text-sm text-muted-foreground flex-1">{e.best}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-8 text-sm text-muted-foreground text-center max-w-3xl mx-auto">
            Engagements can be structured around scope, milestones, ongoing development, or aligned growth models depending on the opportunity.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary-pastel/40 to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 blur-[100px] rounded-full" />
        <div className="container-narrow relative z-10 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4 text-balance">
            Your Idea Does Not Need Another Six Months of Meetings
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            Tell us what you're trying to build. We'll help you define the fastest responsible path from idea to working product.
          </p>
          <Button asChild size="lg" className="glow-primary group">
            <a href="#contact">
              Bring Your Idea to Life
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </section>

      {/* Contact form */}
      <section id="contact" className="py-20 lg:py-28 border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
            <div className="lg:col-span-2">
              <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
                Let's build it
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                Tell us about your idea
              </h2>
              <p className="text-muted-foreground mb-8">
                A few quick details so we can come prepared. No sales script — just a working conversation about what you're trying to build.
              </p>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {[
                  "Functional, not theoretical",
                  "Senior-led from the first call",
                  "Clear path from prototype to production",
                ].map((x) => (
                  <li key={x} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> {x}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <form
                action="https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00DHs000000OPlF"
                method="POST"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 p-6 sm:p-8 border border-border bg-card"
                aria-label="AI-enabled development inquiry form"
              >
                <input type="hidden" name="oid" value="00DHs000000OPlF" />
                <input type="hidden" name="retURL" value="https://www.countercode.io/thank-you" />
                <input type="hidden" name="lead_source" value="Web - AI-Enabled Development" />

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field id="first_name" label="First name" required error={errors.first_name}>
                    <input id="first_name" name="first_name" type="text" maxLength={40} required className={inputClass} />
                  </Field>
                  <Field id="last_name" label="Last name" required error={errors.last_name}>
                    <input id="last_name" name="last_name" type="text" maxLength={80} required className={inputClass} />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field id="email" label="Work email" required error={errors.email}>
                    <input id="email" name="email" type="email" maxLength={80} required className={inputClass} />
                  </Field>
                  <Field id="company" label="Company" required error={errors.company}>
                    <input id="company" name="company" type="text" maxLength={40} required className={inputClass} />
                  </Field>
                </div>

                <Field id="phone" label="Phone (optional)">
                  <input id="phone" name="phone" type="tel" maxLength={40} className={inputClass} />
                </Field>

                <Field id="description" label="What are you trying to build?" required error={errors.description}>
                  <textarea
                    id="description"
                    name="description"
                    rows={5}
                    required
                    placeholder="A brief description of the idea, the user, and the outcome you're after."
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  />
                </Field>

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field id="stage" label="What stage are you in?">
                    <select id="stage" name="00N_stage" className={inputClass} defaultValue="">
                      <option value="" disabled>Select stage…</option>
                      <option>Exploring an idea</option>
                      <option>Need a prototype</option>
                      <option>Ready to build an MVP</option>
                      <option>Have an existing product</option>
                      <option>Need to modernize a manual process</option>
                    </select>
                  </Field>
                  <Field id="timeline" label="Desired timeline">
                    <select id="timeline" name="00N_timeline" className={inputClass} defaultValue="">
                      <option value="" disabled>Select timeline…</option>
                      <option>As soon as possible</option>
                      <option>Within 30 days</option>
                      <option>Within 90 days</option>
                      <option>Exploring options</option>
                    </select>
                  </Field>
                </div>

                <Field id="budget" label="Estimated investment range">
                  <select id="budget" name="00N_budget" className={inputClass} defaultValue="">
                    <option value="" disabled>Select range…</option>
                    <option>Under $10,000</option>
                    <option>$10,000–$25,000</option>
                    <option>$25,000–$50,000</option>
                    <option>$50,000+</option>
                    <option>Not sure yet</option>
                  </select>
                </Field>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center w-full sm:w-auto rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors glow-primary disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? "Sending…" : "Let's Build It"}
                  {!submitting && <ArrowRight className="ml-2 w-4 h-4" />}
                </button>

                <p className="text-xs text-muted-foreground">
                  By submitting, you'll be redirected to a confirmation page. Your idea is officially in motion — we'll be in touch soon.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default AIEnabledDevelopment;