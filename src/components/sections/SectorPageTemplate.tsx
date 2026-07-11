import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
import { TechnologyStrip } from "./TechnologyStrip";
import { TypicalDeliverables } from "./TypicalDeliverables";
import { RelatedSectors } from "./RelatedSectors";
import { SectorConfig, allEnergySectors } from "@/config/energySectorsConfig";
import { cn } from "@/lib/utils";

interface SectorPageTemplateProps {
  config: SectorConfig;
}

export function SectorPageTemplate({ config }: SectorPageTemplateProps) {
  const themeClass = `sector-${config.theme}`;

  return (
    <div className={themeClass}>
      <Layout>
        {/* Breadcrumbs */}
        <div className="pt-16 lg:pt-20">
          <Breadcrumbs
            items={[
              { label: "Industries", href: "/industries" },
              { label: "Energy", href: "/industries/energy" },
              { label: config.title },
            ]}
          />
        </div>

        {/* Hero */}
        <section className="relative py-20 lg:py-28 overflow-hidden">
          {/* Hero background image if provided */}
          {config.hero.backgroundImage && (
            <div
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: `url(${config.hero.backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            />
          )}
          {/* Gradient overlay for text readability */}
          <div className={cn(
            "absolute inset-0 z-[1]",
            config.hero.backgroundImage
              ? "bg-gradient-to-r from-background via-background/80 to-transparent"
              : "bg-gradient-to-b from-background via-background to-primary-pastel/30"
          )} />
          <div className="absolute inset-0 grid-pattern opacity-20 z-[2]" />
          {!config.hero.backgroundImage && (
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full" />
          )}

          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-medium border border-primary/30 bg-primary/10 text-primary rounded-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Energy Sector
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-[1.1] tracking-tight mb-6">
                {config.hero.headline}
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mb-8">
                {config.hero.subheadline}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="glow-primary group">
                  <Link to="/contact">
                    Schedule a Discovery Call
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/case-studies">See Relevant Projects</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Strip */}
        <TechnologyStrip highlighted={config.technologies} />

        {/* Character - Who We Help */}
        <section className="py-20 lg:py-28 bg-primary">
          <div className="container-wide">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-xs text-primary-foreground/70 uppercase tracking-wider mb-4">Who We Help</p>
              <p className="text-xl lg:text-2xl text-primary-foreground leading-relaxed">
                {config.character}
              </p>
            </div>
          </div>
        </section>

        {/* Problems */}
        <section className="py-20 lg:py-28">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                The Problems You're Facing
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <div className="p-6 border border-border bg-card">
                <p className="text-xs text-destructive uppercase tracking-wider mb-3">External</p>
                <p className="text-foreground">{config.problems.external}</p>
              </div>
              <div className="p-6 border border-border bg-card">
                <p className="text-xs text-destructive uppercase tracking-wider mb-3">Internal</p>
                <p className="text-foreground">{config.problems.internal}</p>
              </div>
              <div className="p-6 border border-border bg-card">
                <p className="text-xs text-destructive uppercase tracking-wider mb-3">Philosophical</p>
                <p className="text-foreground italic">{config.problems.philosophical}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Guide */}
        <section className="py-20 lg:py-28 bg-muted/50">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                We Understand Your World
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="p-8 border border-border bg-background">
                <p className="text-xs text-primary uppercase tracking-wider mb-4">Empathy</p>
                <p className="text-lg text-foreground">{config.guide.empathy}</p>
              </div>
              <div className="p-8 border border-primary/40 bg-primary-pastel/50">
                <p className="text-xs text-primary uppercase tracking-wider mb-4">Authority</p>
                <p className="text-lg text-foreground">{config.guide.authority}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Plan */}
        <section className="py-20 lg:py-28">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                The Plan
              </h2>
              <p className="text-muted-foreground">Three steps to operational clarity.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[config.plan.step1, config.plan.step2, config.plan.step3].map((step, index) => (
                <div key={index} className="p-6 border border-border bg-card hover:border-primary/30 transition-all">
                  <div className="text-4xl font-bold text-primary/40 mb-4">0{index + 1}</div>
                  <p className="text-foreground">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section className="py-20 lg:py-28 bg-primary-pastel/30 relative overflow-hidden">
          {config.solutionsBackgroundImage && (
            <div
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: `url(${config.solutionsBackgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            />
          )}
          {config.solutionsBackgroundImage && (
            <div className="absolute inset-0 z-[1] bg-background/75" />
          )}
          <div className="container-wide relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                Solutions We Build
              </h2>
              <p className="text-muted-foreground">Salesforce capabilities tailored for {config.title.toLowerCase()}.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {config.solutions.map((solution, index) => (
                <div
                  key={index}
                  className="p-6 border border-border bg-background hover:border-primary/40 hover:shadow-md transition-all duration-300"
                >
                  <h3 className="text-lg font-semibold text-foreground mb-2">{solution.title}</h3>
                  <p className="text-sm text-muted-foreground">{solution.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Typical Deliverables */}
        <TypicalDeliverables />

        {/* Success & Failure */}
        <section className="py-20 lg:py-28 bg-muted/30">
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {/* Success */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">What Success Looks Like</h2>
                </div>
                <div className="space-y-3">
                  {config.success.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 border border-primary/30 bg-primary-pastel/40">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Failure Avoidance */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <AlertCircle className="w-6 h-6 text-muted-foreground" />
                  <h2 className="text-2xl font-semibold text-foreground">What You'll Avoid</h2>
                </div>
                <div className="space-y-3">
                  {config.failureAvoidance.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 border border-border bg-background">
                      <span className="w-4 h-4 flex items-center justify-center text-muted-foreground">✕</span>
                      <span className="text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-28 relative overflow-hidden bg-primary-pastel/50">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 blur-[100px] rounded-full" />
          <div className="container-wide relative z-10 text-center">
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
              {config.ctaHeadline}
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
              Let's discuss how we can help you build systems that match how you work.
            </p>
            <Button asChild size="lg" className="glow-primary group">
              <Link to="/contact">
                Schedule a Discovery Call
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Related Sectors */}
        <RelatedSectors sectors={allEnergySectors} currentSector={config.title} />
      </Layout>
    </div>
  );
}
