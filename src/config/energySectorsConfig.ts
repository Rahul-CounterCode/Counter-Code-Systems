import { TechnologyKey } from "@/components/sections/TechnologyStrip";
import heroRetailPower from "@/assets/hero-retail-power.png";
import heroOilfieldServices from "@/assets/hero-oilfield-services.png";
import heroRenewables from "@/assets/hero-renewables.png";
import bgOilfieldSolutions from "@/assets/bg-oilfield-solutions.png";
import bgMidstreamSolutions from "@/assets/bg-midstream-solutions.png";
import bgRefiningSolutions from "@/assets/bg-refining-solutions.png";

export type SectorTheme = "yellow" | "orange" | "pink" | "purple" | "blue" | "green";

export interface SectorConfig {
  slug: string;
  title: string;
  shortDescription: string;
  theme: SectorTheme;
  hero: {
    headline: string;
    subheadline: string;
    backgroundImage?: string;
  };
  character: string;
  problems: {
    external: string;
    internal: string;
    philosophical: string;
  };
  guide: {
    empathy: string;
    authority: string;
  };
  plan: {
    step1: string;
    step2: string;
    step3: string;
  };
  solutions: {
    title: string;
    description: string;
  }[];
  success: string[];
  failureAvoidance: string[];
  ctaHeadline: string;
  technologies: TechnologyKey[];
  solutionsBackgroundImage?: string;
}

export const allEnergySectors: {
  title: string;
  description: string;
  href: string;
}[] = [
  {
    title: "Upstream Energy",
    description: "Connect land, commercial, ops, and partners. Standardize deal flow, approvals, and JV updates—without spreadsheets.",
    href: "/industries/energy/upstream",
  },
  {
    title: "Midstream",
    description: "Unify commercial pipeline with contract workflows, customer comms, and operational handoffs from agreements to execution.",
    href: "/industries/energy/midstream",
  },
  {
    title: "Oilfield Services",
    description: "Track jobs end-to-end—from quote to ticket to invoice. Improve dispatch, reduce revenue leakage, and speed cash.",
    href: "/industries/energy/oilfield-services",
  },
  {
    title: "Refining",
    description: "Align supply, commercial, and compliance. Centralize contracts, improve visibility, and reduce operational friction.",
    href: "/industries/energy/refining",
  },
  {
    title: "Fuels Distribution & Retail",
    description: "Make order-to-delivery smoother. Improve service, integrate dispatch, and manage multi-site relationships at scale.",
    href: "/industries/energy/fuels-distribution-retail",
  },
  {
    title: "Retail Power",
    description: "Modernize enrollment, improve service, and reduce churn with real customer visibility across billing, usage, and interactions.",
    href: "/industries/energy/retail-power",
  },
  {
    title: "Renewables",
    description: "Accelerate development and scale programs. Track projects, stakeholders, and partners with one connected system of record.",
    href: "/industries/energy/renewables",
  },
];

export const upstreamConfig: SectorConfig = {
  slug: "upstream",
  title: "Upstream Energy",
  shortDescription: "Connect land, commercial, ops, and partners.",
  theme: "yellow",
  hero: {
    headline: "Salesforce for Upstream Teams",
    subheadline: "From land and commercial to ops and partners—run a cleaner deal process, capture field intelligence, and keep stakeholders aligned.",
    backgroundImage: "/assets/hero-upstream.png",
  },
  character: "We help upstream commercial, operations, and leadership teams who are tired of living in inboxes and spreadsheets.",
  problems: {
    external: "Deal details scattered across email threads, Excel models, and shared drives.",
    internal: "You can't trust pipeline and status updates—so forecasts become \"best guesses.\"",
    philosophical: "In upstream, the cost of misalignment is real—missed windows, rework, and lost credibility.",
  },
  guide: {
    empathy: "Upstream moves fast, and teams are lean. You need systems that reduce friction—not add admin.",
    authority: "Counter Code designs Salesforce solutions for energy workflows, connecting CRM + data + automation so teams execute with clarity.",
  },
  plan: {
    step1: "Map your upstream deal + ops motion (land/commercial/ops/JV touchpoints)",
    step2: "Implement Salesforce workflows + integrations (clean handoffs + a single system of record)",
    step3: "Operationalize reporting + AI insights (forecasting you can defend)",
  },
  solutions: [
    {
      title: "Commercial Deal Room in Salesforce (Sales Cloud)",
      description: "Opportunity stages aligned to upstream milestones; stakeholder tracking; approval routing; required data gates.",
    },
    {
      title: "JV / Partner Collaboration (Experience Cloud)",
      description: "Secure portals for sharing updates, documents, and milestone status; controlled visibility by partner.",
    },
    {
      title: "Approvals + Governance (Flow + CPQ)",
      description: "Automate commercial approvals (terms, pricing, risk); reduce \"special handling.\"",
    },
    {
      title: "Integrated Data (MuleSoft)",
      description: "Connect Salesforce with ERP/accounting, document repositories, and operational systems; sync key customer + contract data.",
    },
    {
      title: "Leadership Dashboards (CRM Analytics/Tableau)",
      description: "Pipeline by basin/asset/team; cycle time; win/loss reasons; deal slippage analysis.",
    },
    {
      title: "AI Assist (Einstein)",
      description: "Meeting + email summarization into opportunity notes; next-step suggestions; classification of inbound requests.",
    },
  ],
  success: [
    "Forecasts you can defend",
    "Faster approvals and cleaner handoffs",
    "A single source of truth for deal + partner status",
  ],
  failureAvoidance: [
    "No more \"where are we on this?\" chaos",
    "Fewer missed steps and approval delays",
    "Reduced risk from undocumented decisions",
  ],
  ctaHeadline: "Make upstream execution repeatable.",
  technologies: ["sales-cloud", "experience-cloud", "cpq", "mulesoft", "analytics", "einstein"],
};

export const midstreamConfig: SectorConfig = {
  slug: "midstream",
  title: "Midstream",
  shortDescription: "Unify commercial pipeline with contract workflows.",
  theme: "orange",
  hero: {
    headline: "Salesforce for Midstream Commercial + Operations",
    subheadline: "Connect your commercial pipeline to contracts, customer comms, and operational handoffs—so agreements turn into execution without chaos.",
    backgroundImage: "/assets/hero-midstream.png",
  },
  character: "We help midstream commercial and operations teams manage complex customer relationships, contracts, and handoffs—without living in spreadsheets.",
  problems: {
    external: "Contracts, amendments, and customer commitments live across tools and shared drives.",
    internal: "Handoffs from commercial → scheduling/ops are manual and error-prone.",
    philosophical: "If the business runs on critical infrastructure, your systems can't run on tribal knowledge.",
  },
  guide: {
    empathy: "Midstream complexity isn't optional—assets, customers, and agreements are interconnected.",
    authority: "Counter Code builds Salesforce platforms that unify pipeline + contracts + operational coordination.",
  },
  plan: {
    step1: "Align pipeline stages to commercial milestones",
    step2: "Centralize contract + customer data in Salesforce",
    step3: "Automate handoffs + reporting",
  },
  solutions: [
    {
      title: "Commercial Pipeline Built for Midstream (Sales Cloud)",
      description: "Account hierarchies, multi-site relationships, opportunity templates by service line.",
    },
    {
      title: "Contract + Amendment Tracking (Custom Objects + Doc Mgmt)",
      description: "Term tracking, key dates, obligations, renewal workflows, document linkage.",
    },
    {
      title: "Operational Handoffs (Flow + Integrations)",
      description: "Automate internal requests from executed agreement → operations/scheduling; notify stakeholders; track completion.",
    },
    {
      title: "Customer Portal (Experience Cloud)",
      description: "Service requests, contract documents, notifications, and status updates.",
    },
    {
      title: "Integration Backbone (MuleSoft)",
      description: "Connect ERP, contract repositories, scheduling tools; keep key fields synced.",
    },
    {
      title: "Analytics (CRM Analytics/Tableau)",
      description: "Contract renewal risk, volume trends, margin, cycle time, customer profitability.",
    },
  ],
  success: [
    "Cleaner agreements-to-execution motion",
    "Renewals and obligations don't slip",
    "Better visibility across customers + assets",
  ],
  failureAvoidance: [
    "Fewer contract surprises",
    "Less rework from bad handoffs",
    "Reduced \"spreadsheet governance\" risk",
  ],
  ctaHeadline: "Turn commercial agreements into operational reality—fast.",
  technologies: ["sales-cloud", "experience-cloud", "mulesoft", "analytics", "cpq"],
  solutionsBackgroundImage: bgMidstreamSolutions,
};

export const oilfieldServicesConfig: SectorConfig = {
  slug: "oilfield-services",
  title: "Oilfield Services",
  shortDescription: "Track jobs end-to-end—from quote to invoice.",
  theme: "pink",
  hero: {
    headline: "Salesforce for Oilfield Services",
    subheadline: "Track work end-to-end—from quote to dispatch to field ticket to invoice—so you run tighter operations and get paid faster.",
    backgroundImage: heroOilfieldServices,
  },
  character: "We help OFS teams who need real job visibility, faster dispatch coordination, and fewer billing misses.",
  problems: {
    external: "Job details, tickets, and change orders are scattered.",
    internal: "You can't easily see job profitability, status, or what's billable.",
    philosophical: "If you did the work, you should capture the revenue—every time.",
  },
  guide: {
    empathy: "OFS is fast-moving and high-variability. Systems must match the field reality.",
    authority: "Counter Code builds Salesforce job lifecycle systems that connect sales, dispatch, field capture, and billing.",
  },
  plan: {
    step1: "Standardize job lifecycle stages + data requirements",
    step2: "Digitize field capture + approvals",
    step3: "Integrate billing and build profitability reporting",
  },
  solutions: [
    {
      title: "Job Lifecycle Workspace (Sales Cloud + Custom Objects)",
      description: "Quote → work order/job → completion → invoice readiness; standardized statuses.",
    },
    {
      title: "Dispatch + Scheduling Alignment (Service Cloud/Field Service)",
      description: "Assign crews, track work, capture completion.",
    },
    {
      title: "Digital Field Tickets (Mobile + Forms)",
      description: "Capture signatures, equipment usage, time, materials, and exceptions.",
    },
    {
      title: "Revenue Protection (Flow + CPQ/Pricing Rules)",
      description: "Approvals for discounts and change orders; enforce required billing details.",
    },
    {
      title: "Integrations (MuleSoft)",
      description: "Push invoice-ready packages to ERP/accounting; sync customers, equipment, products, pricing.",
    },
    {
      title: "Analytics (CRM Analytics/Tableau)",
      description: "Job margin by crew/customer/service line; DSO drivers; leakage tracking.",
    },
  ],
  success: [
    "Faster cash cycle",
    "Fewer missed charges",
    "Real-time job status visibility",
  ],
  failureAvoidance: [
    "No more lost tickets",
    "Less rework and billing disputes",
    "Reduced dependency on one dispatcher's brain",
  ],
  ctaHeadline: "Run the patch with a system built for execution.",
  technologies: ["sales-cloud", "service-cloud", "field-service", "cpq", "mulesoft", "analytics", "einstein"],
  solutionsBackgroundImage: bgOilfieldSolutions,
};

export const refiningConfig: SectorConfig = {
  slug: "refining",
  title: "Refining",
  shortDescription: "Align supply, commercial, and compliance.",
  theme: "purple",
  hero: {
    headline: "Salesforce for Refineries",
    subheadline: "Unify commercial, operations, and compliance workflows—so contracts, commitments, and customer updates stay aligned.",
    backgroundImage: "/assets/hero-refining.png",
  },
  character: "We help refinery teams who need better coordination across supply, commercial, and compliance—without chasing documents.",
  problems: {
    external: "Contracts and compliance artifacts are scattered; customer updates are inconsistent.",
    internal: "Leadership lacks a real-time view of commitments, issues, and status across teams.",
    philosophical: "In refining, precision matters—systems should reduce risk, not create it.",
  },
  guide: {
    empathy: "Refineries run with high complexity and high consequence.",
    authority: "Counter Code implements Salesforce as the coordination layer across teams and systems.",
  },
  plan: {
    step1: "Centralize contract + customer interactions",
    step2: "Automate approvals and documentation workflows",
    step3: "Enable analytics for visibility and decision velocity",
  },
  solutions: [
    {
      title: "Commercial Account + Contract Workspace (Sales Cloud)",
      description: "Standardized deal tracking; stakeholder maps; commitments log.",
    },
    {
      title: "Document + Compliance Hub (Salesforce + Doc Integration)",
      description: "Store and relate contracts, certifications, audit trails; renewal reminders.",
    },
    {
      title: "Approvals (Flow)",
      description: "Route pricing/terms exceptions; capture decisions and rationale.",
    },
    {
      title: "Integration (MuleSoft)",
      description: "Connect ERP, quality/compliance data sources, document repositories; keep master data aligned.",
    },
    {
      title: "Dashboards (CRM Analytics/Tableau)",
      description: "Commitments, exceptions, cycle time, issue trends; executive visibility.",
    },
    {
      title: "AI (Einstein)",
      description: "Summarize customer interactions and action items; classify compliance-related cases.",
    },
  ],
  success: [
    "Fewer surprises",
    "Clean audit trail",
    "Faster internal alignment",
  ],
  failureAvoidance: [
    "Reduced compliance scramble",
    "Less \"who owns this?\" confusion",
    "Fewer missed renewals and obligations",
  ],
  ctaHeadline: "Make refinery coordination measurable and repeatable.",
  technologies: ["sales-cloud", "mulesoft", "analytics", "einstein"],
  solutionsBackgroundImage: bgRefiningSolutions,
};

export const fuelsDistributionConfig: SectorConfig = {
  slug: "fuels-distribution-retail",
  title: "Fuels Distribution & Retail",
  shortDescription: "Make order-to-delivery smoother.",
  theme: "blue",
  hero: {
    headline: "Salesforce for Fuels Distribution & Retail",
    subheadline: "Improve order-to-delivery coordination, customer service, and multi-site account management—without operational disconnects.",
    backgroundImage: "/assets/hero-fuels-distribution.png",
  },
  character: "We help fuel distributors and retail operators who need faster service, tighter handoffs, and cleaner account visibility.",
  problems: {
    external: "Orders and issues arrive via phone/email; delivery status is hard to track.",
    internal: "Sales and dispatch aren't aligned, creating customer frustration.",
    philosophical: "When margins are tight, execution and responsiveness are the advantage.",
  },
  guide: {
    empathy: "Fuel moves on time, not on best intentions.",
    authority: "Counter Code builds Salesforce service + operations coordination layers that match distribution reality.",
  },
  plan: {
    step1: "Centralize accounts, orders, and service issues",
    step2: "Integrate dispatch/delivery visibility",
    step3: "Improve multi-site relationship management and reporting",
  },
  solutions: [
    {
      title: "Customer Service Console (Service Cloud)",
      description: "Cases, SLAs, routing, customer history, issue categorization.",
    },
    {
      title: "Order and Delivery Visibility (Custom Objects + Integration)",
      description: "Track orders, delivery windows, exceptions; notify customers proactively.",
    },
    {
      title: "Retail Site Management (Sales Cloud)",
      description: "Parent/child account hierarchy, site attributes, equipment/service history, promotions tracking.",
    },
    {
      title: "Integration (MuleSoft)",
      description: "Connect dispatch/logistics systems, pricing sources, ERP/accounting.",
    },
    {
      title: "Analytics (CRM Analytics/Tableau)",
      description: "Service performance, on-time metrics, customer profitability, retention risk.",
    },
    {
      title: "AI (Einstein)",
      description: "Classify inbound requests; suggest next best action; summarize account history for reps.",
    },
  ],
  success: [
    "Fewer customer escalations",
    "Better coordination across teams",
    "Cleaner multi-site visibility",
  ],
  failureAvoidance: [
    "Reduced missed commitments",
    "Less time chasing status",
    "Fewer avoidable service failures",
  ],
  ctaHeadline: "Deliver a modern customer experience—without slowing operations.",
  technologies: ["sales-cloud", "service-cloud", "mulesoft", "analytics", "einstein"],
};

export const retailPowerConfig: SectorConfig = {
  slug: "retail-power",
  title: "Retail Power",
  shortDescription: "Modernize enrollment, improve service, and reduce churn.",
  theme: "blue",
  hero: {
    headline: "Salesforce for Retail Power",
    subheadline: "Modernize enrollment, improve service, and reduce churn with a connected view of customers across CIS/billing, usage, and interactions.",
    backgroundImage: heroRetailPower,
  },
  character: "We help retail power teams competing in fast markets who need smoother onboarding, better service, and proactive retention.",
  problems: {
    external: "Enrollment flows are clunky and data is fragmented across CIS, billing, usage, and CRM.",
    internal: "Support teams can't see the full customer context, so resolution is slow.",
    philosophical: "In deregulated markets, experience and trust win—systems should help you earn it.",
  },
  guide: {
    empathy: "You're managing high volume, high competition, and complex rules.",
    authority: "Counter Code implements Salesforce + integration + analytics to unify customer operations and retention.",
  },
  plan: {
    step1: "Simplify enrollment and data capture",
    step2: "Unify service operations with a full customer view",
    step3: "Build churn reduction workflows and analytics",
  },
  solutions: [
    {
      title: "Guided Enrollment (Salesforce Flows + Experience Cloud)",
      description: "Clean data capture; validations; required compliance steps.",
    },
    {
      title: "Service Operations (Service Cloud)",
      description: "Case management, omnichannel routing, knowledge, escalations.",
    },
    {
      title: "Integration (MuleSoft)",
      description: "Connect CIS/billing, usage data, payment systems; sync enrollment and account status.",
    },
    {
      title: "Data Unification (Data Cloud)",
      description: "Unify interactions + usage + billing signals into a single profile.",
    },
    {
      title: "Retention Engine (CRM Analytics/Tableau + Automation)",
      description: "Churn risk scoring, renewal campaigns, segment-driven outreach.",
    },
    {
      title: "AI (Einstein)",
      description: "Classify service requests; summarize history; suggest retention actions.",
    },
  ],
  success: [
    "Higher conversion and faster enrollment",
    "Improved first-contact resolution",
    "Lower churn and better LTV",
  ],
  failureAvoidance: [
    "Reduced enrollment fallout",
    "Fewer repeat calls",
    "Less reactive churn management",
  ],
  ctaHeadline: "Win on customer experience in competitive power markets.",
  technologies: ["sales-cloud", "service-cloud", "experience-cloud", "mulesoft", "data-cloud", "analytics", "einstein"],
};

export const renewablesConfig: SectorConfig = {
  slug: "renewables",
  title: "Renewables",
  shortDescription: "Accelerate development and scale programs.",
  theme: "green",
  hero: {
    headline: "Salesforce for Renewable Energy Companies",
    subheadline: "Track project development, stakeholders, and partner reporting in one place—so you scale cleanly and stay investor-ready.",
    backgroundImage: heroRenewables,
  },
  character: "We help renewable developers and operators who need structured execution across origination, permitting, partners, and programs.",
  problems: {
    external: "Project data and stakeholder comms are scattered across spreadsheets and inboxes.",
    internal: "Milestones slip because risks aren't visible early.",
    philosophical: "When you're building the future of energy, your execution system must be as modern as your mission.",
  },
  guide: {
    empathy: "Renewables scale fast—and complexity scales with it.",
    authority: "Counter Code designs Salesforce program + project coordination systems, integrated with analytics and automation.",
  },
  plan: {
    step1: "Standardize development stages and milestone gates",
    step2: "Centralize stakeholder + partner interactions",
    step3: "Implement reporting and automation for scale",
  },
  solutions: [
    {
      title: "Project Lifecycle Management (Salesforce + Custom Objects)",
      description: "Site pipeline, milestones, dependencies, permitting status, issue tracking.",
    },
    {
      title: "Stakeholder Management",
      description: "Landowners, permitting agencies, EPCs, interconnect counterparts—tracked like a real operating system.",
    },
    {
      title: "Partner/Investor Reporting (Experience Cloud + Dashboards)",
      description: "Controlled access, updates, docs, and milestone reporting.",
    },
    {
      title: "Integration (MuleSoft)",
      description: "Connect finance, document repositories, GIS/project tools where applicable.",
    },
    {
      title: "Analytics (CRM Analytics/Tableau)",
      description: "Portfolio health, stage duration, bottleneck analysis, forecasted COD impacts.",
    },
    {
      title: "AI (Einstein)",
      description: "Summarize meeting notes into milestones; classify risks; assist with stakeholder communications.",
    },
  ],
  success: [
    "Fewer surprises and faster milestones",
    "Investor-ready reporting",
    "Scalable operating rhythm",
  ],
  failureAvoidance: [
    "Less \"spreadsheet sprawl\"",
    "Reduced milestone slippage",
    "More consistent execution across projects",
  ],
  ctaHeadline: "Scale development with an execution system you can trust.",
  technologies: ["sales-cloud", "experience-cloud", "mulesoft", "analytics", "einstein"],
};
