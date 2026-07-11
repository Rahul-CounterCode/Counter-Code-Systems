// Counter Code Site Configuration
// Edit this file to update content across the site

export const siteConfig = {
  // Global site info
  name: "Counter Code",
  tagline: "Salesforce & RevOps for Energy & Industrial",
  description: "We design, implement, and integrate Salesforce systems for energy and industrial organizations.",

  // Contact & CTAs
  cta: {
    primary: "Schedule a Discovery Call",
    secondary: "See Relevant Projects",
    contact: "Get in Touch",
  },

  // Contact info
  contact: {
    email: "hello@countercode.io",
    phone: "",
    calendlyUrl: "#book-call",
  },

  // Navigation
  nav: {
    links: [
      { label: "Services", href: "/services" },
      { label: "AI Roadmap", href: "/services/ai-strategy-roadmap" },
      { label: "AI-Enabled Development", href: "/ai-enabled-development" },
      {
        label: "Industries",
        href: "/industries",
        children: [
          { label: "— Energy / Industrial —", href: "#", isCategory: true },
          { label: "Energy (Overview)", href: "/industries/energy" },
          { label: "Upstream Energy", href: "/industries/energy/upstream" },
          { label: "Midstream", href: "/industries/energy/midstream" },
          { label: "Oilfield Services", href: "/industries/energy/oilfield-services" },
          { label: "Refining", href: "/industries/energy/refining" },
          { label: "Fuels Distribution & Retail", href: "/industries/energy/fuels-distribution-retail" },
          { label: "Retail Power", href: "/industries/energy/retail-power" },
          { label: "Renewables", href: "/industries/energy/renewables" },
          { label: "Industrial & Manufacturing", href: "/industries/industrial" },
        ],
      },
      { label: "Approach", href: "/approach" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },

  // Homepage content
  home: {
    hero: {
      headline: "Salesforce systems built for complex industrial and energy operations.",
      subheadline: "We design, integrate, and automate Salesforce so energy and industrial teams can move faster with clean data and reliable workflows.",
      outcomes: [
        "Faster quote-to-cash",
        "Reliable system integrations",
        "Real-time operational visibility",
      ],
    },
    problem: {
      title: "Sound Familiar?",
      subtitle: "Complex operations deserve systems that keep up.",
      pains: [
        {
          title: "Salesforce doesn't reflect reality",
          description: "Your CRM doesn't match how your operations actually run.",
        },
        {
          title: "Systems don't sync",
          description: "ERP, accounting, and field systems operate in silos.",
        },
        {
          title: "Manual processes slow you down",
          description: "Revenue and operations bottleneck on spreadsheets and workarounds.",
        },
        {
          title: "Reporting is unreliable",
          description: "Inconsistent data makes forecasting impossible.",
        },
      ],
    },
    guide: {
      title: "Your Partner in Operational Systems",
      subtitle: "We bring deep expertise where it matters most.",
      points: [
        {
          title: "Salesforce + Integration Specialists",
          description: "We architect end-to-end systems, not just CRM configurations.",
        },
        {
          title: "Industrial & Energy Expertise",
          description: "We understand complex workflows—projects, assets, equipment, field ops.",
        },
        {
          title: "Senior-Led Delivery",
          description: "Direct access to experienced architects, not a rotating cast of juniors.",
        },
      ],
    },
    plan: {
      title: "A Clear Path Forward",
      subtitle: "Three phases to operational clarity.",
      steps: [
        {
          number: "01",
          title: "Align",
          description: "Map your workflows, systems, and integration architecture.",
        },
        {
          number: "02",
          title: "Build",
          description: "Configure Salesforce and integrations to match how you operate.",
        },
        {
          number: "03",
          title: "Launch",
          description: "Test, deploy, and optimize for lasting performance.",
        },
      ],
    },
    outcomes: {
      title: "Operational Impact",
      subtitle: "Results that move the needle.",
      items: [
        "Shorter sales cycles",
        "Automated order handoffs",
        "Fewer manual reconciliations",
        "Better forecasting and margin visibility",
      ],
    },
  },

  // Services
  services: {
    title: "What We Do",
    subtitle: "End-to-end Salesforce and RevOps capabilities.",
    items: [
      {
        title: "RevOps & Salesforce Architecture",
        description: "Strategic system design that aligns sales, operations, and finance.",
        icon: "architecture",
      },
      {
        title: "Salesforce Implementation & Optimization",
        description: "Clean builds and improvements that scale with your business.",
        icon: "build",
      },
      {
        title: "CPQ & Quoting Automation",
        description: "Complex pricing and configuration made reliable.",
        icon: "quote",
      },
      {
        title: "API Integrations",
        description: "Connect Salesforce with ERP, QuickBooks, and custom systems.",
        icon: "integration",
      },
      {
        title: "Data & Analytics",
        description: "Dashboards and reports that drive decisions.",
        icon: "analytics",
      },
      {
        title: "AI-Assisted Workflows",
        description: "Intelligent automation for repetitive processes.",
        icon: "ai",
      },
      {
        title: "Managed Enhancements",
        description: "Ongoing support and continuous improvement.",
        icon: "support",
      },
    ],
  },

  // Industries overview
  industries: {
    title: "Built for Your Industry",
    subtitle: "We design Salesforce systems tailored to the realities of industrial and energy operations.",
    items: [
      {
        title: "Energy",
        description: "Upstream, midstream, downstream. Oil & gas services. Renewables and energy transition.",
        href: "/industries/energy",
        icon: "energy",
      },
      {
        title: "Industrial & Manufacturing",
        description: "Manufacturers, distributors, OEMs, and industrial services.",
        href: "/industries/industrial",
        icon: "industrial",
      },
    ],
  },

  // Case studies
  caseStudies: {
    title: "Proven Results",
    subtitle: "See how we've helped organizations like yours.",
    items: [
      {
        industry: "Energy Services",
        title: "Automated Field Dispatch",
        problem: "Manual handoffs between sales and field teams caused delays and errors.",
        approach: "Built automated dispatch triggers from Salesforce opportunities to field operations.",
        result: "50% faster job initiation with zero manual scheduling errors.",
      },
      {
        industry: "Industrial Manufacturing",
        title: "Salesforce-ERP Integration",
        problem: "Sales and production teams worked from different systems with conflicting data.",
        approach: "Designed bi-directional sync between Salesforce and ERP for orders, inventory, and customers.",
        result: "Single source of truth across sales and operations.",
      },
      {
        industry: "Distribution",
        title: "Quote-to-Invoice Automation",
        problem: "Manual quoting and invoicing created revenue leakage and cash flow delays.",
        approach: "Streamlined the complete quote-to-invoice workflow with CPQ and accounting integration.",
        result: "3x faster order processing with improved margin accuracy.",
      },
    ],
  },

  // About
  about: {
    title: "About Counter Code",
    subtitle: "We build systems that match how you actually operate.",
    story: [
      "Counter Code was founded on a simple observation: most Salesforce implementations fail because they're designed for generic businesses, not complex industrial and energy operations.",
      "We specialize in organizations where sales, operations, and finance intersect in complicated ways—where a 'customer' might be a project, an asset, or a long-term service agreement.",
      "Our approach is technical but practical. We architect systems that scale, integrate reliably, and deliver operational visibility that drives real decisions.",
    ],
    values: [
      {
        title: "Technical Excellence",
        description: "We solve hard problems with elegant, maintainable solutions.",
      },
      {
        title: "Operational Empathy",
        description: "We understand the messy reality of industrial workflows.",
      },
      {
        title: "Senior Expertise",
        description: "You work directly with experienced architects and developers.",
      },
      {
        title: "Lasting Results",
        description: "We build systems that scale and adapt as you grow.",
      },
    ],
  },

  // Approach
  approach: {
    title: "How We Work",
    subtitle: "A proven process for complex system transformations.",
    phases: [
      {
        number: "01",
        title: "Discovery & Architecture",
        description: "We map your current workflows, systems, and pain points. Then we design the target state architecture.",
        deliverables: ["Workflow documentation", "Integration architecture", "Implementation roadmap"],
      },
      {
        number: "02",
        title: "Build & Configure",
        description: "We configure Salesforce, build integrations, and develop custom solutions as needed.",
        deliverables: ["Salesforce configuration", "API integrations", "Custom development"],
      },
      {
        number: "03",
        title: "Test & Deploy",
        description: "Rigorous testing ensures everything works before go-live. We deploy in phases to minimize disruption.",
        deliverables: ["Test documentation", "User training", "Phased deployment"],
      },
      {
        number: "04",
        title: "Optimize & Support",
        description: "Post-launch support and continuous improvement keep your systems performing.",
        deliverables: ["Performance monitoring", "Enhancement roadmap", "Managed support"],
      },
    ],
  },
};

// Energy industry content
export const energyConfig = {
  title: "Energy",
  hero: {
    headline: "Salesforce systems designed for energy operations.",
    subheadline: "From upstream sales to field execution and invoicing, we design Salesforce workflows that match how energy organizations actually operate.",
  },
  segments: [
    "Upstream, midstream, downstream",
    "Oil & gas services",
    "Energy infrastructure and equipment",
    "Renewables and energy transition",
  ],
  problem: {
    title: "The Energy Operations Challenge",
    pains: [
      {
        title: "Disconnected Systems",
        description: "Sales, operations, and finance operate in silos with no shared visibility.",
      },
      {
        title: "Manual Field Handoffs",
        description: "Paper-based or email processes between field teams and corporate systems.",
      },
      {
        title: "Complex Pricing & Contracts",
        description: "Equipment, services, and project-based pricing is hard to manage in standard CRM.",
      },
      {
        title: "Limited Profitability Visibility",
        description: "No clear view of margins by project, asset, or customer.",
      },
    ],
    frustration: "Your Salesforce system shouldn't slow down operations.",
  },
  guide: {
    title: "Energy Workflow Expertise",
    points: [
      "Deep understanding of energy workflows—projects, assets, service jobs, contracts",
      "Experience integrating Salesforce with ERP, accounting, and operational systems",
      "API-first architecture designed for legacy system compatibility",
    ],
  },
  workflows: {
    title: "Workflows We Build",
    items: [
      "Lead → Opportunity → Project/Job → Invoice",
      "Quote → Contract → Dispatch → Completion → Billing",
      "Salesforce ↔ ERP ↔ Accounting integration",
    ],
  },
  solutions: {
    title: "Energy Solutions",
    items: [
      {
        title: "Energy RevOps Architecture",
        description: "End-to-end system design for energy sales and operations.",
      },
      {
        title: "CPQ & Complex Pricing",
        description: "Configure pricing for equipment, services, and project-based deals.",
      },
      {
        title: "Dispatch & Field Automation",
        description: "Automate handoffs between sales and field execution teams.",
      },
      {
        title: "Asset & Equipment Tracking",
        description: "Track assets, equipment, and service history in Salesforce.",
      },
      {
        title: "ERP & Accounting Integration",
        description: "Bi-directional sync with financial and operational systems.",
      },
      {
        title: "Energy KPI Dashboards",
        description: "Operational visibility across projects, margins, and performance.",
      },
    ],
  },
  outcomes: {
    title: "Energy Outcomes",
    items: [
      "Faster project and service turnaround",
      "Fewer billing errors",
      "Real-time operational visibility",
      "Better margin tracking by job, asset, or customer",
    ],
  },
  caseStudies: [
    {
      title: "Automated Dispatch Triggers",
      problem: "Manual scheduling delayed job starts and created errors.",
      approach: "Built Salesforce triggers to auto-generate field jobs on opportunity close.",
      result: "Same-day job initiation with full audit trail.",
    },
    {
      title: "ERP-Salesforce Integration",
      problem: "Sales couldn't see inventory or production status.",
      approach: "Real-time API sync between Salesforce and ERP systems.",
      result: "Sales commits accurate delivery dates with confidence.",
    },
  ],
};

// Industrial & Manufacturing content
export const industrialConfig = {
  title: "Industrial & Manufacturing",
  hero: {
    headline: "Salesforce systems built for industrial and manufacturing workflows.",
    subheadline: "We design Salesforce architectures that connect sales, production, operations, and finance.",
  },
  segments: [
    "Manufacturers",
    "Distributors",
    "OEMs",
    "Industrial services companies",
  ],
  problem: {
    title: "The Industrial Operations Challenge",
    pains: [
      {
        title: "Sales-Production Disconnect",
        description: "Sales teams can't see inventory, capacity, or production status.",
      },
      {
        title: "Manual Quoting & Configuration",
        description: "Complex product configurations require spreadsheets and tribal knowledge.",
      },
      {
        title: "ERP-CRM Data Mismatch",
        description: "Different systems show different customer, order, and inventory data.",
      },
      {
        title: "Limited Backlog Visibility",
        description: "No clear view into order backlog, margins, or fulfillment status.",
      },
    ],
    frustration: "Your systems should connect the floor to the front office.",
  },
  guide: {
    title: "Industrial Systems Expertise",
    points: [
      "Deep experience with manufacturing and distribution workflows",
      "Proven Salesforce + ERP integration architecture",
      "Practical, scalable design that grows with your business",
    ],
  },
  workflows: {
    title: "Workflows We Build",
    items: [
      "Lead → Quote → Order → Production → Shipment → Invoice",
      "Salesforce ↔ ERP ↔ Inventory ↔ Accounting",
      "CPQ → BOM → Pricing → Margin analysis",
    ],
  },
  solutions: {
    title: "Industrial Solutions",
    items: [
      {
        title: "CPQ for Configurable Products",
        description: "Complex product configuration with accurate pricing and BOMs.",
      },
      {
        title: "ERP Integration Architecture",
        description: "Reliable bi-directional sync between Salesforce and ERP.",
      },
      {
        title: "Order-to-Cash Automation",
        description: "Streamlined workflows from order entry to invoicing.",
      },
      {
        title: "Inventory & Backlog Visibility",
        description: "Real-time inventory and order status in Salesforce.",
      },
      {
        title: "Partner & Distributor Portals",
        description: "Self-service portals for channel partners.",
      },
      {
        title: "Margin & Forecasting Dashboards",
        description: "Financial visibility across products, customers, and channels.",
      },
    ],
  },
  outcomes: {
    title: "Industrial Outcomes",
    items: [
      "Faster quoting and order processing",
      "Fewer manual handoffs and errors",
      "Better production planning visibility",
      "Cleaner financial reporting",
    ],
  },
  caseStudies: [
    {
      title: "CPQ-ERP Integration",
      problem: "Quotes required manual BOM creation and pricing lookups.",
      approach: "Built CPQ with ERP integration for real-time pricing and configurations.",
      result: "80% faster quote generation with accurate costs.",
    },
    {
      title: "Order Visibility Dashboard",
      problem: "Sales couldn't track order status or expected delivery.",
      approach: "Real-time order and production status synced from ERP to Salesforce.",
      result: "Self-service order tracking for sales and customers.",
    },
  ],
};
