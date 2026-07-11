import { Layout } from "@/components/layout/Layout";
import { siteConfig } from "@/config/siteConfig";
import heroServices from "@/assets/bg-what-we-do.png";
import { getServiceIcon } from "@/components/icons/ServiceIcons";
import {
  HeroSection,
  SectionHeader,
  ServiceCard,
  CTASection,
} from "@/components/sections/StoryBrandSections";

const Services = () => {
  const { services } = siteConfig;

  return (
    <Layout>
      {/* Hero */}
      <HeroSection
        headline="What We Do"
        subheadline="End-to-end Salesforce and RevOps capabilities for energy and industrial organizations. We design, build, and support systems that drive operational efficiency."
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
        backgroundImage={heroServices}
      />

      {/* Services Grid */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            title="Our Capabilities"
            subtitle="From strategy to implementation to ongoing support, we cover the full lifecycle of Salesforce and RevOps excellence."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
        </div>
      </section>

      {/* Detail Sections */}
      <section className="py-20 lg:py-28 bg-card/30">
        <div className="container-wide space-y-16 lg:space-y-24">
          {/* RevOps & Architecture */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-semibold text-foreground mb-4">
                RevOps & Salesforce Architecture
              </h3>
              <p className="text-muted-foreground mb-6">
                We don't just configure Salesforce—we architect end-to-end revenue operations systems that align sales, operations, and finance. Our approach ensures your technology investments scale with your business.
              </p>
              <ul className="space-y-3">
                {[
                  "Revenue lifecycle mapping",
                  "System integration architecture",
                  "Data model design",
                  "Workflow optimization",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-8 border border-border bg-card/50">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border border-primary/20 bg-primary/5 text-center">
                  <div className="text-lg font-semibold text-foreground">Sales</div>
                </div>
                <div className="p-4 border border-primary/20 bg-primary/5 text-center">
                  <div className="text-lg font-semibold text-foreground">Ops</div>
                </div>
                <div className="p-4 border border-primary/20 bg-primary/5 text-center">
                  <div className="text-lg font-semibold text-foreground">Finance</div>
                </div>
                <div className="p-4 border border-primary/20 bg-primary/5 text-center">
                  <div className="text-lg font-semibold text-foreground">Field</div>
                </div>
              </div>
              <div className="mt-4 p-4 border border-primary bg-primary/10 text-center">
                <div className="text-lg font-semibold text-primary">Unified System</div>
              </div>
            </div>
          </div>

          {/* Integrations */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 p-8 border border-border bg-card/50">
              <div className="font-mono text-sm space-y-2">
                <div className="text-muted-foreground">
                  <span className="text-primary">POST</span> /api/salesforce/sync
                </div>
                <div className="text-muted-foreground">
                  <span className="text-primary">↔</span> ERP: SAP, NetSuite, Dynamics
                </div>
                <div className="text-muted-foreground">
                  <span className="text-primary">↔</span> Accounting: QuickBooks, Sage
                </div>
                <div className="text-muted-foreground">
                  <span className="text-primary">↔</span> Operations: Custom systems
                </div>
                <div className="mt-4 pt-4 border-t border-border text-primary">
                  {"{ status: \"synced\", records: 12847 }"}
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="text-2xl lg:text-3xl font-semibold text-foreground mb-4">
                API Integrations
              </h3>
              <p className="text-muted-foreground mb-6">
                We specialize in connecting Salesforce with your existing technology stack. Our API-first approach ensures reliable, maintainable integrations that scale with your business.
              </p>
              <ul className="space-y-3">
                {[
                  "ERP integration (SAP, NetSuite, Dynamics)",
                  "Accounting sync (QuickBooks, Sage)",
                  "Custom operational systems",
                  "Legacy system compatibility",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Need a capability assessment?"
        subtitle="Let's discuss your systems and identify opportunities for improvement."
        primaryCta={{ label: siteConfig.cta.primary, href: "/contact" }}
      />
    </Layout>
  );
};

export default Services;
