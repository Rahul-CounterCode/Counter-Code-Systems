import { Layout } from "@/components/layout/Layout";
import { siteConfig } from "@/config/siteConfig";
import {
  HeroSection,
  SectionHeader,
  CTASection,
} from "@/components/sections/StoryBrandSections";
import { CheckCircle2 } from "lucide-react";

const About = () => {
  const { about } = siteConfig;

  return (
    <Layout>
      {/* Hero */}
      <HeroSection
        headline={about.title}
        subheadline={about.subtitle}
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
      />

      {/* Story */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <SectionHeader
              title="Our Story"
              align="left"
            />
            <div className="space-y-6">
              {about.story.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-lg text-muted-foreground animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-card/30">
        <div className="container-wide">
          <SectionHeader
            title="What We Stand For"
            subtitle="The principles that guide our work."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {about.values.map((value, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 border border-border bg-card/50 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <SectionHeader
              title="Why Counter Code?"
            />
            <div className="grid gap-6">
              {[
                {
                  title: "We're operators, not just consultants",
                  description: "Our team has worked in and with industrial and energy companies. We understand the operational realities you face every day.",
                },
                {
                  title: "Senior talent on every project",
                  description: "You won't be handed off to junior developers. Our experienced team leads every engagement from start to finish.",
                },
                {
                  title: "Integration is in our DNA",
                  description: "We don't just configure Salesforce—we architect how it connects to your entire technology ecosystem.",
                },
                {
                  title: "We build for the long term",
                  description: "Our solutions are designed to scale, adapt, and evolve with your business. No technical debt, no throw-away work.",
                },
              ].map((point, index) => (
                <div
                  key={index}
                  className="p-6 border border-border bg-card/30 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="text-lg font-semibold text-foreground mb-2">{point.title}</h3>
                  <p className="text-muted-foreground">{point.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Let's work together"
        subtitle="Ready to build systems that match how you actually operate?"
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
      />
    </Layout>
  );
};

export default About;
