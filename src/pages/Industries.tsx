import { Layout } from "@/components/layout/Layout";
import { siteConfig } from "@/config/siteConfig";
import { getIndustryIcon } from "@/components/icons/ServiceIcons";
import {
  HeroSection,
  SectionHeader,
  IndustryCard,
  ProblemCard,
  CTASection,
} from "@/components/sections/StoryBrandSections";

const Industries = () => {
  const { industries } = siteConfig;

  const crossIndustryChallenges = [
    {
      title: "Systems don't talk",
      description: "CRM, ERP, and operational systems operate in silos with no shared data.",
    },
    {
      title: "Manual processes persist",
      description: "Spreadsheets and workarounds still drive critical business processes.",
    },
    {
      title: "Reporting is unreliable",
      description: "Different systems show different numbers, making decisions difficult.",
    },
    {
      title: "Growth strains systems",
      description: "What worked at $10M doesn't scale to $50M or $100M.",
    },
  ];

  return (
    <Layout>
      {/* Hero */}
      <HeroSection
        headline="Salesforce built for industrial and energy realities."
        subheadline="We specialize in complex operations where sales, field execution, and finance intersect. Our systems are designed for how you actually work—not generic business processes."
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
        badge="Industry Specialists"
      />

      {/* Industries */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            title={industries.title}
            subtitle={industries.subtitle}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {industries.items.map((industry, index) => (
              <IndustryCard
                key={index}
                title={industry.title}
                description={industry.description}
                href={industry.href}
                icon={getIndustryIcon(industry.icon)}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Industry Challenges */}
      <section className="py-20 lg:py-28 bg-card/30">
        <div className="container-wide">
          <SectionHeader
            title="Common Challenges We Solve"
            subtitle="Whether energy or industrial, these pain points sound familiar."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {crossIndustryChallenges.map((challenge, index) => (
              <ProblemCard
                key={index}
                title={challenge.title}
                description={challenge.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Vertical Focus */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-6">
              Why Vertical Focus Matters
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Generic Salesforce implementations fail in complex industries because they're designed for simple sales cycles. We understand that your "customer" might be a project, an asset, a service agreement, or a long-term relationship that spans multiple transactions.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 text-left">
              {[
                {
                  title: "Faster Implementation",
                  description: "We already know your workflows. No learning curve.",
                },
                {
                  title: "Better Architecture",
                  description: "Data models designed for your industry from day one.",
                },
                {
                  title: "Lasting Results",
                  description: "Systems that scale with your business, not against it.",
                },
              ].map((point, index) => (
                <div key={index} className="p-6 border border-border bg-card/30">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{point.title}</h3>
                  <p className="text-sm text-muted-foreground">{point.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Which industry are you in?"
        subtitle="Let's discuss how we can tailor our approach to your specific operational needs."
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
      />
    </Layout>
  );
};

export default Industries;
