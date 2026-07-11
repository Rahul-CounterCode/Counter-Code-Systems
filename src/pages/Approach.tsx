import { Layout } from "@/components/layout/Layout";
import { siteConfig } from "@/config/siteConfig";
import bgPrinciples from "@/assets/bg-principles.png";
import {
  HeroSection,
  SectionHeader,
  PlanStep,
  CTASection,
} from "@/components/sections/StoryBrandSections";
import { CheckCircle2 } from "lucide-react";

const Approach = () => {
  const { approach } = siteConfig;

  const principles = [
    {
      title: "Senior-Led Delivery",
      description: "You work directly with experienced architects and developers—not a rotating cast of juniors.",
    },
    {
      title: "Practical Over Perfect",
      description: "We build systems that work reliably, not over-engineered solutions that are hard to maintain.",
    },
    {
      title: "Integration-First",
      description: "Every design decision considers how systems connect and data flows across your organization.",
    },
    {
      title: "Scalable Architecture",
      description: "We build for where you're going, not just where you are today.",
    },
  ];

  return (
    <Layout>
      {/* Hero */}
      <HeroSection
        headline={approach.title}
        subheadline={approach.subtitle}
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
        badge="Our Process"
      />

      {/* Phases */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            title="Four Phases to Success"
            subtitle="A structured approach that delivers consistent results."
          />
          <div className="space-y-8 lg:space-y-12">
            {approach.phases.map((phase, index) => (
              <div
                key={index}
                className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-start animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="lg:col-span-1">
                  <div className="text-4xl lg:text-5xl font-bold text-primary/20 font-mono">
                    {phase.number}
                  </div>
                </div>
                <div className="lg:col-span-4">
                  <h3 className="text-xl lg:text-2xl font-semibold text-foreground mb-2">
                    {phase.title}
                  </h3>
                  <p className="text-muted-foreground">{phase.description}</p>
                </div>
                <div className="lg:col-span-7">
                  <div className="p-6 border border-border bg-card/30">
                    <div className="text-sm font-medium text-muted-foreground mb-3">Deliverables</div>
                    <div className="flex flex-wrap gap-3">
                      {phase.deliverables.map((deliverable, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 px-3 py-1.5 text-sm border border-primary/20 bg-primary/5 text-foreground"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                          {deliverable}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgPrinciples})` }}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="container-wide relative z-10">
          <SectionHeader
            title="Our Principles"
            subtitle="What guides every engagement."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {principles.map((principle, index) => (
              <div
                key={index}
                className="p-6 border border-border bg-card/50 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">{principle.title}</h3>
                <p className="text-muted-foreground text-sm">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <SectionHeader
              title="What to Expect"
              subtitle="Transparency from day one."
            />
            <div className="space-y-6">
              {[
                {
                  question: "How long do projects take?",
                  answer: "Typical implementations range from 8-16 weeks depending on scope. We'll provide a detailed timeline during discovery.",
                },
                {
                  question: "Who will we work with?",
                  answer: "Senior consultants lead every engagement. You'll have a dedicated point of contact and direct access to our technical team.",
                },
                {
                  question: "What about ongoing support?",
                  answer: "We offer managed enhancement packages for ongoing optimization and support after go-live.",
                },
                {
                  question: "How do you handle integrations?",
                  answer: "We take an API-first approach, building reliable, maintainable integrations that scale with your business.",
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="p-6 border border-border bg-card/30 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="text-lg font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to see our approach in action?"
        subtitle="Let's discuss your specific challenges and how we can help."
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
      />
    </Layout>
  );
};

export default Approach;
