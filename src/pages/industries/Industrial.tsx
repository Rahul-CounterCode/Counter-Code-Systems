import { Layout } from "@/components/layout/Layout";
import { siteConfig } from "@/config/siteConfig";
import { industrialConfig } from "@/config/siteConfig";
import {
  HeroSection,
  SectionHeader,
  ProblemCard,
  ServiceCard,
  CaseStudyCard,
  OutcomesList,
  CTASection,
} from "@/components/sections/StoryBrandSections";
import { CheckCircle2, Factory } from "lucide-react";

const IndustrialIndustry = () => {
  return (
    <Layout>
      {/* Hero */}
      <HeroSection
        headline={industrialConfig.hero.headline}
        subheadline={industrialConfig.hero.subheadline}
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
        badge="Industrial & Manufacturing Specialists"
      />

      {/* Segments */}
      <section className="py-12 border-b border-border">
        <div className="container-wide">
          <div className="flex flex-wrap justify-center gap-4 lg:gap-8">
            {industrialConfig.segments.map((segment, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground border border-border bg-card/30"
              >
                <Factory className="w-4 h-4 text-primary" />
                {segment}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            title={industrialConfig.problem.title}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {industrialConfig.problem.pains.map((pain, index) => (
              <ProblemCard
                key={index}
                title={pain.title}
                description={pain.description}
                index={index}
              />
            ))}
          </div>
          <div className="max-w-2xl mx-auto text-center p-6 border border-destructive/30 bg-destructive/5">
            <p className="text-lg text-foreground italic">
              "{industrialConfig.problem.frustration}"
            </p>
          </div>
        </div>
      </section>

      {/* Guide Section */}
      <section className="py-20 lg:py-28 bg-card/30">
        <div className="container-wide">
          <SectionHeader
            title={industrialConfig.guide.title}
          />
          <div className="max-w-3xl mx-auto space-y-6">
            {industrialConfig.guide.points.map((point, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 border border-border bg-card/50 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-foreground">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflows Section */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            title={industrialConfig.workflows.title}
            subtitle="Example end-to-end processes we design and automate."
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {industrialConfig.workflows.items.map((workflow, index) => (
              <div
                key={index}
                className="p-6 border border-primary/20 bg-primary/5 font-mono text-sm text-center"
              >
                {workflow}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 lg:py-28 bg-card/30">
        <div className="container-wide">
          <SectionHeader
            title={industrialConfig.solutions.title}
            subtitle="Capabilities tailored for industrial operations."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industrialConfig.solutions.items.map((solution, index) => (
              <ServiceCard
                key={index}
                title={solution.title}
                description={solution.description}
                icon={<Factory className="w-6 h-6" />}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes Section */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeader
                title={industrialConfig.outcomes.title}
                subtitle="Measurable improvements for industrial operations."
                align="left"
              />
              <OutcomesList items={industrialConfig.outcomes.items} />
            </div>
            <div className="relative p-8 border border-border bg-card/50">
              <div className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full animate-pulse" />
              <div className="text-sm font-mono text-muted-foreground mb-4">
                // manufacturing_dashboard
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Quote-to-Order Time</span>
                    <span className="text-primary">-65%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[85%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Order Accuracy</span>
                    <span className="text-primary">98.5%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[98.5%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Backlog Visibility</span>
                    <span className="text-primary">Real-time</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 lg:py-28 bg-card/30">
        <div className="container-wide">
          <SectionHeader
            title="Industrial Success Stories"
            subtitle="Real results from industrial organizations like yours."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {industrialConfig.caseStudies.map((study, index) => (
              <CaseStudyCard
                key={index}
                industry="Industrial"
                title={study.title}
                problem={study.problem}
                approach={study.approach}
                result={study.result}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to connect your floor to your front office?"
        subtitle="Let's discuss how we can help you build systems that scale with your operations."
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
      />
    </Layout>
  );
};

export default IndustrialIndustry;
