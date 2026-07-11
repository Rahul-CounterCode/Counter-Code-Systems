import { Link } from "react-router-dom";
import heroHome from "@/assets/hero-home.png";
import bgClearPath from "@/assets/bg-clear-path.png";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";
import { getServiceIcon, getIndustryIcon } from "@/components/icons/ServiceIcons";
import {
  HeroSection,
  SectionHeader,
  ProblemCard,
  GuidePoint,
  PlanStep,
  ServiceCard,
  IndustryCard,
  CaseStudyCard,
  OutcomesList,
  CTASection,
} from "@/components/sections/StoryBrandSections";
import { ArrowRight } from "lucide-react";

const Index = () => {
  const { home, services, industries, caseStudies } = siteConfig;

  return (
    <Layout>
      {/* Hero Section */}
      <HeroSection
        headline={home.hero.headline}
        subheadline={home.hero.subheadline}
        outcomes={home.hero.outcomes}
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
        secondaryCta={{ label: siteConfig.cta.secondary, href: "/industries" }}
        badge="Salesforce & RevOps Specialists"
        backgroundImage={heroHome}
      />

      {/* Problem Section */}
      <section className="py-20 lg:py-28 relative">
        <div className="absolute inset-0 bg-muted/30" />
        <div className="container-wide relative z-10">
          <SectionHeader
            title={home.problem.title}
            subtitle={home.problem.subtitle}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {home.problem.pains.map((pain, index) => (
              <ProblemCard
                key={index}
                title={pain.title}
                description={pain.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Guide Section */}
      <section className="py-20 lg:py-28 bg-primary-pastel/40">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeader
                title={home.guide.title}
                subtitle={home.guide.subtitle}
                align="left"
              />
              <div className="space-y-6">
                {home.guide.points.map((point, index) => (
                  <GuidePoint
                    key={index}
                    title={point.title}
                    description={point.description}
                    index={index}
                  />
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-card to-muted border border-border p-8 lg:p-12 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                  {[
                    { label: "Implementations", value: "50+" },
                    { label: "Integrations", value: "100+" },
                  ].map((stat, index) => (
                    <div key={index} className="text-center p-4 bg-background border border-border">
                      <div className="text-2xl lg:text-3xl font-bold text-primary">{stat.value}</div>
                      <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                    </div>
                  ))}
                  <div className="col-span-2 text-center p-4 bg-background border border-border">
                    <div className="text-2xl lg:text-3xl font-bold text-primary">1</div>
                    <div className="text-xs text-muted-foreground mt-1">Senior Team</div>
                  </div>
                </div>
              </div>
              {/* Decorative glow */}
              <div className="absolute -inset-4 bg-primary/5 blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Plan Section */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0" style={{ backgroundImage: `url(${bgClearPath})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0 z-[1] bg-background/75" />
        <div className="container-wide relative z-10">
          <SectionHeader
            title={home.plan.title}
            subtitle={home.plan.subtitle}
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-0">
            {home.plan.steps.map((step, index) => (
              <PlanStep
                key={index}
                number={step.number}
                title={step.title}
                description={step.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container-wide">
          <SectionHeader
            title={services.title}
            subtitle={services.subtitle}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
            {services.items.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={getServiceIcon(service.icon)}
                index={index}
              />
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/services">
                View All Services
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            title={industries.title}
            subtitle={industries.subtitle}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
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

      {/* Outcomes Section */}
      <section className="py-20 lg:py-28 bg-primary-pastel/30">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeader
                title={home.outcomes.title}
                subtitle={home.outcomes.subtitle}
                align="left"
              />
              <OutcomesList items={home.outcomes.items} />
            </div>
            <div className="relative">
              <div className="p-8 border border-primary/20 bg-background">
                <div className="text-sm font-mono text-primary mb-4">// system_status.log</div>
                <div className="space-y-2 font-mono text-sm">
                  <div className="text-muted-foreground">
                    <span className="text-primary">[OK]</span> CRM ↔ ERP sync: active
                  </div>
                  <div className="text-muted-foreground">
                    <span className="text-primary">[OK]</span> Quote automation: enabled
                  </div>
                  <div className="text-muted-foreground">
                    <span className="text-primary">[OK]</span> Field dispatch: automated
                  </div>
                  <div className="text-muted-foreground">
                    <span className="text-primary">[OK]</span> Revenue pipeline: real-time
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            title={caseStudies.title}
            subtitle={caseStudies.subtitle}
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {caseStudies.items.map((study, index) => (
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
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/case-studies">
                View All Outcomes
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
        secondaryCta={{ label: "Learn More", href: "/about" }}
      />
    </Layout>
  );
};

export default Index;
