import { Layout } from "@/components/layout/Layout";
import bgNumbers from "@/assets/bg-numbers.png";
import { siteConfig } from "@/config/siteConfig";
import {
  HeroSection,
  SectionHeader,
  CaseStudyCard,
  CTASection,
} from "@/components/sections/StoryBrandSections";
import { energyConfig, industrialConfig } from "@/config/siteConfig";

const CaseStudies = () => {
  const { caseStudies } = siteConfig;

  const allCaseStudies = [
    ...caseStudies.items,
    ...energyConfig.caseStudies.map((cs) => ({ ...cs, industry: "Energy" })),
    ...industrialConfig.caseStudies.map((cs) => ({ ...cs, industry: "Industrial" })),
  ];

  return (
    <Layout>
      {/* Hero */}
      <HeroSection
        headline="Proven Results"
        subheadline="See how we've helped energy and industrial organizations transform their operations with Salesforce systems that actually work."
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
        badge="Outcomes"
      />

      {/* Case Studies Grid */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            title="Success Stories"
            subtitle="Real results from organizations like yours."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {allCaseStudies.map((study, index) => (
              <CaseStudyCard
                key={index}
                industry={study.industry}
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

      {/* Metrics */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgNumbers})` }}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="container-wide relative z-10">
          <SectionHeader
            title="By the Numbers"
            subtitle="Aggregate outcomes across our client base."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { value: "50%", label: "Average reduction in manual processes" },
              { value: "3x", label: "Faster order processing" },
              { value: "99%", label: "Integration uptime" },
              { value: "< 8 wks", label: "Time to first value" },
            ].map((metric, index) => (
              <div
                key={index}
                className="p-6 border border-border bg-card/50 text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {metric.value}
                </div>
                <div className="text-sm text-muted-foreground">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Want results like these?"
        subtitle="Let's discuss how we can deliver similar outcomes for your organization."
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
      />
    </Layout>
  );
};

export default CaseStudies;
