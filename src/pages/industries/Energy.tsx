import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowDown, AlertTriangle, Cloud, Headphones, Calculator, Wrench, Users, Cable, Database, BarChart3, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { allEnergySectors } from "@/config/energySectorsConfig";
import { CTASection } from "@/components/sections/StoryBrandSections";
import heroEnergy from "@/assets/hero-energy.png";

const challenges = [
  {
    title: "Disjointed Systems",
    description: "CRM, ERP, scheduling, ticketing, SCADA/CIS/billing, and spreadsheets don't match.",
  },
  {
    title: "Field-to-Office Friction",
    description: "Critical updates live in texts, email threads, and tribal knowledge.",
  },
  {
    title: "Contract + Compliance Complexity",
    description: "Renewals, audit trails, approvals, and regulatory reporting are manual.",
  },
  {
    title: "Limited Visibility",
    description: "Leadership can't see pipeline + operational execution in one place.",
  },
  {
    title: "Customer Experience Gaps",
    description: "Slow response times and inconsistent handoffs cost renewals and margin.",
  },
];

const platformCapabilities = [
  {
    name: "Sales Cloud",
    description: "Manage accounts, opportunities, and complex stakeholder maps.",
    icon: <Cloud className="w-6 h-6" />,
  },
  {
    name: "Service Cloud",
    description: "Manage customer requests, SLAs, case routing, and escalation paths.",
    icon: <Headphones className="w-6 h-6" />,
  },
  {
    name: "CPQ",
    description: "Standardize quoting, approvals, and pricing exceptions.",
    icon: <Calculator className="w-6 h-6" />,
  },
  {
    name: "Field Service",
    description: "Dispatch work, capture completion data, and close the loop to billing.",
    icon: <Wrench className="w-6 h-6" />,
  },
  {
    name: "Experience Cloud",
    description: "Partner/JV/customer portals and self-service.",
    icon: <Users className="w-6 h-6" />,
  },
  {
    name: "MuleSoft",
    description: "Connect Salesforce to ERP, billing/CIS, scheduling, ticketing, and data sources.",
    icon: <Cable className="w-6 h-6" />,
  },
  {
    name: "Data Cloud",
    description: "Unify customer + operational data into one profile.",
    icon: <Database className="w-6 h-6" />,
  },
  {
    name: "CRM Analytics / Tableau",
    description: "Margin, throughput, churn, utilization, and performance dashboards.",
    icon: <BarChart3 className="w-6 h-6" />,
  },
  {
    name: "Einstein AI",
    description: "Forecasting, summarization, next-best-action, and classification.",
    icon: <Sparkles className="w-6 h-6" />,
  },
];

const EnergyIndustry = () => {
  const scrollToSectors = () => {
    const element = document.getElementById("sector-grid");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Layout>
      {/* Breadcrumbs */}
      <div className="pt-16 lg:pt-20">
        <Breadcrumbs
          items={[
            { label: "Industries", href: "/industries" },
            { label: "Energy" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroEnergy})` }}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background/80" />

        <div className="container-wide relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-medium border border-primary/30 bg-primary/10 text-primary rounded-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Energy Industry
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-foreground leading-[1.1] tracking-tight mb-6">
              Salesforce Solutions Built for Energy
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mb-8">
              Counter Code helps energy companies unify commercial + operations, integrate core systems, and make faster decisions with Salesforce, MuleSoft, Analytics, and AI.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="glow-primary group">
                <Link to="/contact">
                  Schedule a Discovery Call
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" onClick={scrollToSectors}>
                Explore Energy Sectors
                <ArrowDown className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container-wide">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
              The Energy Reality
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Energy organizations face unique operational challenges.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {challenges.map((challenge, index) => (
              <div
                key={index}
                className="p-6 border border-border bg-card hover:border-destructive/30 hover:shadow-sm transition-all duration-300"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-destructive/10 text-destructive mb-4">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{challenge.title}</h3>
                <p className="text-sm text-muted-foreground">{challenge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Capabilities */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
              How Energy Leaders Use the Salesforce Platform
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete ecosystem for energy operations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {platformCapabilities.map((capability, index) => (
              <div
                key={index}
                className="group p-6 border border-border bg-card hover:border-primary/30 hover:bg-primary-pastel/30 transition-all duration-300"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-primary/10 text-primary mb-4 group-hover:bg-primary/20 transition-colors">
                  {capability.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{capability.name}</h3>
                <p className="text-sm text-muted-foreground">{capability.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sector Grid */}
      <section id="sector-grid" className="py-20 lg:py-28 bg-primary-pastel/30">
        <div className="container-wide">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
              Energy Sectors We Serve
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Deep expertise across the energy value chain.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allEnergySectors.map((sector, index) => (
              <div
                key={index}
                className="group p-8 border border-border bg-background hover:border-primary/30 hover:shadow-md transition-all duration-300 flex flex-col"
              >
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {sector.title}
                </h3>
                <p className="text-muted-foreground mb-6 flex-grow">
                  {sector.description}
                </p>
                <Button asChild variant="outline" className="w-full group-hover:border-primary/50">
                  <Link to={sector.href}>
                    Explore {sector.title.split(' ')[0]}
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Build a platform that matches how energy actually works."
        subtitle="We bring sector-specific process + Salesforce engineering to deliver adoption, outcomes, and clean data."
        primaryCta={{ label: "Schedule a Discovery Call", href: "/contact" }}
      />
    </Layout>
  );
};

export default EnergyIndustry;
