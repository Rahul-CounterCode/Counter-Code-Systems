import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";
import { Reveal, CountUp } from "@/components/sections/home/motion";
import { OrbitGraphic } from "@/components/sections/home/OrbitGraphic";

import heroHome from "@/assets/hero-home.png";
import bgClearPath from "@/assets/bg-clear-path.png";
import feelFamiliar from "@/assets/feelfamiliar.png";
import codeScreen from "@/assets/code-screen.png";
import sectorEnergy from "@/assets/sector-energy.png";
import sectorIndustrial from "@/assets/sector-industrial.png";
import caseEnergy from "@/assets/case-energy.png";
import caseIndustrial from "@/assets/case-industrial.png";
import caseDistribution from "@/assets/case-distribution.png";

// Redesign palette (README §Design Tokens)
const TEAL = "#22B08F";
const TEAL_BRIGHT = "#3FD3AE";
const MINT = "#A7D8C6";
const FG = "#21242B";
const MUTED_FG = "#6A717C";
const BORDER = "#DADCE0";
const CONTACT_HREF = "/contact";

// Compressed service list — shortened one-liners per prototype.
const serviceRows = [
  { n: "01", title: "RevOps & Salesforce Architecture", desc: "aligns sales, ops & finance." },
  { n: "02", title: "Implementation & Optimization", desc: "clean builds that scale." },
  { n: "03", title: "CPQ & Quoting Automation", desc: "complex pricing made reliable." },
  { n: "04", title: "API Integrations", desc: "ERP, QuickBooks & custom systems." },
  { n: "05", title: "Data & Analytics", desc: "dashboards that drive decisions." },
  { n: "06", title: "AI-Assisted Workflows", desc: "automation for repetitive work." },
  { n: "07", title: "Managed Enhancements", desc: "ongoing support & improvement." },
];

const sectorImages = [sectorEnergy, sectorIndustrial];
const caseImages = [caseEnergy, caseIndustrial, caseDistribution];
const guideStats = [
  { target: 50, suffix: "+", label: "Implementations" },
  { target: 100, suffix: "+", label: "Integrations" },
  { target: 1, suffix: "", label: "Senior Team" },
];

/** Primary solid-teal CTA button (nav/hero style). */
function PrimaryCta({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2 rounded font-semibold text-white transition-colors"
      style={{
        background: TEAL,
        fontSize: 16,
        padding: "14px 26px",
        boxShadow: "0 0 30px rgba(34,176,143,.28)",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "#1A8F74")}
      onMouseLeave={(e) => (e.currentTarget.style.background = TEAL)}
    >
      {children}
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

const MonoEyebrow = ({ children, color = TEAL, className = "" }: { children: React.ReactNode; color?: string; className?: string }) => (
  <div
    className={`cc-mono uppercase ${className}`}
    style={{ color, fontSize: 12, letterSpacing: "0.22em", fontWeight: 600 }}
  >
    {children}
  </div>
);

const Index = () => {
  const { home, services, industries, caseStudies, approach } = siteConfig;
  const [scrollY, setScrollY] = useState(0);
  const [slide, setSlide] = useState(0);

  // Hero parallax
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const slideCount = caseStudies.items.length;
  const goPrev = () => setSlide((s) => (s - 1 + slideCount) % slideCount);
  const goNext = () => setSlide((s) => (s + 1) % slideCount);

  // Four Phases: column-major DOM order (01, 03, 02, 04) for a 2×2 grid.
  const phaseOrder = [0, 2, 1, 3];

  return (
    <Layout>
      {/* 1. HERO — dark cinematic */}
      <section
        className="relative flex items-center overflow-hidden"
        style={{ minHeight: "84vh", paddingTop: 100, paddingBottom: 60, background: "#0D1013" }}
      >
        {/* Layer 1: desaturated photo w/ parallax */}
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage: `url(${heroHome})`,
            opacity: 0.3,
            filter: "grayscale(1)",
            transform: `scale(1.12) translateY(${scrollY * 0.12}px)`,
          }}
        />
        {/* Layer 2: drifting teal glow */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(120% 95% at 28% 18%, rgba(34,176,143,.18), transparent 60%)",
            animation: "ccDrift 18s ease-in-out infinite",
          }}
        />

        <div className="container-wide relative z-10">
          <Reveal delay={60} className="max-w-[896px]">
            <div
              className="inline-flex items-center gap-2 rounded-sm"
              style={{
                padding: "5px 12px",
                marginBottom: 24,
                fontSize: 12,
                fontWeight: 600,
                color: "#fff",
                border: "1px solid rgba(34,176,143,.4)",
                background: "rgba(34,176,143,.18)",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: TEAL }} />
              Salesforce & RevOps Specialists
            </div>

            <h1
              className="text-balance"
              style={{ fontSize: 60, lineHeight: 1.1, letterSpacing: "-.025em", fontWeight: 600, color: "#fff", marginBottom: 24 }}
            >
              {home.hero.headline}
            </h1>

            <p style={{ fontSize: 20, lineHeight: 1.5, fontWeight: 500, color: "rgba(255,255,255,.82)", maxWidth: 672, marginBottom: 32 }}>
              {home.hero.subheadline}
            </p>

            <div className="flex flex-wrap" style={{ gap: "16px 28px", marginBottom: 40 }}>
              {home.hero.outcomes.map((outcome) => (
                <div key={outcome} className="flex items-center gap-2">
                  <span style={{ width: 7, height: 7, background: TEAL }} />
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{outcome}</span>
                </div>
              ))}
            </div>

            <PrimaryCta to={CONTACT_HREF}>{siteConfig.cta.primary}</PrimaryCta>
          </Reveal>
        </div>

        {/* bottom gradient divider */}
        <div className="absolute bottom-0 left-0 right-0" style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,.14), transparent)" }} />
      </section>

      {/* 2. CAPABILITIES MARQUEE */}
      <div style={{ background: "#0E2035", padding: "15px 0", borderTop: "1px solid rgba(255,255,255,.06)", overflow: "hidden" }}>
        <div style={{ display: "flex", width: "max-content", animation: "ccMarquee 34s linear infinite" }}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
              {services.items.map((s) => (
                <span key={s.title} className="cc-mono uppercase flex items-center" style={{ fontSize: 13, letterSpacing: ".12em", color: "rgba(255,255,255,.72)" }}>
                  <span style={{ padding: "0 22px" }}>{s.title}</span>
                  <span style={{ color: TEAL }}>◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. PROBLEM — split image-left / cards-right */}
      <section style={{ background: "#F4F5F7", padding: "56px 0" }}>
        <div className="grid items-center" style={{ gridTemplateColumns: "1.02fr 1fr" }}>
          <div
            className="hidden lg:block"
            style={{
              backgroundImage: `url(${feelFamiliar})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: 500,
              alignSelf: "center",
            }}
          />
          <div className="flex flex-col justify-center" style={{ padding: "0 44px 0 60px" }}>
            <Reveal>
              <MonoEyebrow>THE CHALLENGE</MonoEyebrow>
              <h2 style={{ fontSize: 42, lineHeight: 1.1, color: FG, margin: "14px 0 12px" }}>{home.problem.title}</h2>
              <p style={{ fontSize: 18, color: FG, marginBottom: 32 }}>{home.problem.subtitle}</p>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 24, maxWidth: 660 }}>
              {home.problem.pains.map((pain, i) => (
                <Reveal key={pain.title} delay={120 + i * 65}>
                  <div
                    className="h-full transition-shadow"
                    style={{ padding: 24, border: `1px solid ${BORDER}`, borderTop: `2px solid ${TEAL}`, background: "#FCFCFC" }}
                    onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,.06)")}
                    onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                  >
                    <div className="cc-mono" style={{ color: TEAL, fontSize: 12, fontWeight: 700, marginBottom: 10 }}>0{i + 1}</div>
                    <h3 style={{ fontSize: 18, color: FG, marginBottom: 8 }}>{pain.title}</h3>
                    <p style={{ fontSize: 14, lineHeight: 1.55, color: MUTED_FG }}>{pain.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. GUIDE — navy band + HUD graphic */}
      <section style={{ background: "#13293F", padding: "64px 0", overflow: "hidden" }}>
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 items-center" style={{ gap: 56 }}>
            <Reveal>
              <MonoEyebrow color={TEAL}>OUR APPROACH</MonoEyebrow>
              <h2 style={{ fontSize: 42, lineHeight: 1.08, color: "#fff", margin: "14px 0 18px" }}>{home.guide.title}</h2>
              <p style={{ fontSize: 16, lineHeight: 1.65, color: "rgba(255,255,255,.72)", maxWidth: 520, marginBottom: 28 }}>
                {home.guide.subtitle}
              </p>
              <div className="space-y-4" style={{ marginBottom: 28 }}>
                {home.guide.points.map((point) => (
                  <div key={point.title} className="flex items-start gap-3">
                    <span style={{ width: 8, height: 8, background: TEAL, marginTop: 7, flexShrink: 0 }} />
                    <span style={{ color: "rgba(255,255,255,.86)", fontSize: 15, lineHeight: 1.5 }}>
                      <strong style={{ color: "#fff", fontWeight: 600 }}>{point.title}</strong> — {point.description}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap" style={{ gap: 36, paddingTop: 22, borderTop: "1px solid rgba(255,255,255,.14)" }}>
                {guideStats.map((stat) => (
                  <div key={stat.label}>
                    <div style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 30, color: TEAL }}>
                      <CountUp target={stat.target} suffix={stat.suffix} />
                    </div>
                    <div className="uppercase" style={{ fontSize: 11, color: "rgba(255,255,255,.55)", letterSpacing: ".05em", marginTop: 4 }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120} className="hidden lg:block">
              <OrbitGraphic />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. FOUR PHASES */}
      <section className="relative overflow-hidden" style={{ padding: "56px 0" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `url(${bgClearPath})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="absolute inset-0" style={{ background: "rgba(252,252,252,0.82)" }} />
        <div className="container-wide relative z-10">
          <Reveal className="text-center" style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 44, color: FG, marginBottom: 12 }}>Four Phases to Success</h2>
            <p style={{ fontSize: 18, color: MUTED_FG }}>A structured approach that delivers consistent results.</p>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: "50px 64px" }}>
            {phaseOrder.map((idx, i) => {
              const phase = approach.phases[idx];
              return (
                <Reveal key={phase.number} delay={120 + i * 65}>
                  <div className="flex gap-5">
                    <div className="cc-mono" style={{ fontSize: 52, fontWeight: 700, color: MINT, lineHeight: 1 }}>{phase.number}</div>
                    <div>
                      <h3 style={{ fontSize: 24, color: FG, marginBottom: 8 }}>{phase.title}</h3>
                      <p style={{ fontSize: 16, lineHeight: 1.55, color: MUTED_FG }}>{phase.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. SERVICES — image-left / compressed list-right */}
      <section style={{ background: "#F4F5F7", padding: "64px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
          <div className="grid lg:grid-cols-2 items-stretch" style={{ gap: 56 }}>
            <Reveal className="hidden lg:block">
              <div
                style={{
                  border: `1px solid ${BORDER}`,
                  borderRadius: 2,
                  minHeight: 480,
                  height: "100%",
                  backgroundImage: `url(${codeScreen})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </Reveal>
            <Reveal delay={90} className="flex flex-col justify-center">
              <MonoEyebrow>WHAT WE DO</MonoEyebrow>
              <h2 style={{ fontSize: 38, lineHeight: 1.08, color: FG, margin: "14px 0 14px" }}>End-to-end Salesforce & RevOps</h2>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: MUTED_FG, maxWidth: 520, marginBottom: 26 }}>
                From architecture to managed enhancements — we design, build, and run the systems complex operations depend on.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2" style={{ columnGap: 30 }}>
                {serviceRows.map((row, i) => (
                  <div
                    key={row.n}
                    className="flex items-start gap-3"
                    style={{
                      padding: "12px 0",
                      borderTop: "1px solid #E1E3E6",
                      borderBottom: i >= serviceRows.length - 1 ? "1px solid #E1E3E6" : undefined,
                    }}
                  >
                    <span className="cc-mono" style={{ fontSize: 12, fontWeight: 700, color: TEAL, paddingTop: 2 }}>{row.n}</span>
                    <div>
                      <span style={{ fontSize: 14.5, fontWeight: 600, color: FG }}>{row.title}</span>
                      <span style={{ fontSize: 13, color: MUTED_FG }}> — {row.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 26 }}>
                <Button asChild variant="outline" size="lg">
                  <Link to="/services">
                    View All Services
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. INDUSTRIES — wide dark photo cards */}
      <section style={{ background: "#FCFCFC", padding: "64px 0" }}>
        <div style={{ maxWidth: "none", padding: "0 70px" }}>
          <Reveal className="text-center" style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 42, color: FG, marginBottom: 12 }}>{industries.title}</h2>
            <p style={{ fontSize: 18, color: MUTED_FG, maxWidth: 640, margin: "0 auto" }}>{industries.subtitle}</p>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 24 }}>
            {industries.items.map((industry, i) => (
              <Reveal key={industry.title} delay={120 + i * 65}>
                <Link
                  to={industry.href}
                  className="group relative block overflow-hidden transition-shadow"
                  style={{ aspectRatio: "4 / 3", padding: 36, borderRadius: 2, background: "#071522", border: "1px solid #0A2036" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(34,176,143,.55)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.24)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#0A2036";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div className="absolute inset-0" style={{ backgroundImage: `url(${sectorImages[i]})`, backgroundSize: "cover", backgroundPosition: "center right" }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,rgba(6,17,29,.94) 0%,rgba(6,17,29,.8) 42%,rgba(6,17,29,.42) 100%)" }} />
                  <div className="relative flex h-full flex-col">
                    <div className="cc-mono" style={{ fontSize: 13, color: TEAL_BRIGHT, letterSpacing: ".1em" }}>Sector 0{i + 1}</div>
                    <h3 style={{ fontSize: 28, color: "#fff", margin: "10px 0 10px" }}>{industry.title}</h3>
                    <p style={{ color: "rgba(255,255,255,.72)", marginBottom: 16 }}>{industry.description}</p>
                    <span className="mt-auto inline-flex items-center" style={{ color: TEAL_BRIGHT, fontSize: 14, fontWeight: 500 }}>
                      Learn more
                      <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PROVEN RESULTS — case-study slider */}
      <section style={{ background: "#FCFCFC", padding: "64px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
          <Reveal className="text-center" style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 42, color: FG, marginBottom: 12 }}>{caseStudies.title}</h2>
            <p style={{ fontSize: 18, color: MUTED_FG }}>{caseStudies.subtitle}</p>
          </Reveal>
        </div>

        <Reveal>
          <div className="relative overflow-hidden" style={{ borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}`, background: "#06111D" }}>
            <div
              className="flex"
              style={{ transform: `translateX(-${slide * 100}%)`, transition: "transform .55s cubic-bezier(.4,.15,.15,1)" }}
            >
              {caseStudies.items.map((study, i) => (
                <div key={study.title} className="relative flex items-center" style={{ flex: "0 0 100%", minHeight: 520 }}>
                  <div className="absolute inset-0" style={{ backgroundImage: `url(${caseImages[i]})`, backgroundSize: "cover", backgroundPosition: "center" }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,rgba(6,17,29,.93) 0%,rgba(6,17,29,.82) 46%,rgba(6,17,29,.55) 100%)" }} />
                  <div className="relative" style={{ maxWidth: 620, padding: "56px 72px" }}>
                    <div className="cc-mono" style={{ fontSize: 13, color: TEAL_BRIGHT, letterSpacing: ".1em", marginBottom: 12 }}>{study.industry}</div>
                    <h3 style={{ fontSize: 30, color: "#fff", marginBottom: 20 }}>{study.title}</h3>
                    <div className="cc-mono uppercase" style={{ fontSize: 12, color: "rgba(255,255,255,.55)", letterSpacing: ".14em", marginBottom: 6 }}>Challenge</div>
                    <p style={{ fontSize: 16, color: "rgba(255,255,255,.85)", marginBottom: 20 }}>{study.problem}</p>
                    <div style={{ height: 1, background: "rgba(255,255,255,.16)", marginBottom: 20 }} />
                    <div className="cc-mono uppercase" style={{ fontSize: 12, color: TEAL_BRIGHT, letterSpacing: ".14em", marginBottom: 6 }}>Result</div>
                    <p style={{ fontSize: 17, fontWeight: 500, color: "#fff" }}>{study.result}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* controls */}
            <button
              type="button"
              aria-label="Previous case study"
              onClick={goPrev}
              className="absolute top-1/2 -translate-y-1/2 flex items-center justify-center text-white transition-colors"
              style={{ left: 28, width: 52, height: 52, borderRadius: "50%", border: "1px solid rgba(255,255,255,.35)", background: "rgba(6,17,29,.35)", backdropFilter: "blur(2px)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = TEAL)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(6,17,29,.35)")}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next case study"
              onClick={goNext}
              className="absolute top-1/2 -translate-y-1/2 flex items-center justify-center text-white transition-colors"
              style={{ right: 28, width: 52, height: 52, borderRadius: "50%", border: "1px solid rgba(255,255,255,.35)", background: "rgba(6,17,29,.35)", backdropFilter: "blur(2px)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = TEAL)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(6,17,29,.35)")}
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* dots */}
            <div className="absolute left-0 right-0 flex justify-center" style={{ bottom: 24, gap: 10 }}>
              {caseStudies.items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to case study ${i + 1}`}
                  onClick={() => setSlide(i)}
                  style={{ width: 10, height: 10, borderRadius: "50%", border: "none", cursor: "pointer", background: i === slide ? TEAL : "rgba(255,255,255,.45)" }}
                />
              ))}
            </div>
          </div>
        </Reveal>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
          <div className="text-center" style={{ marginTop: 32 }}>
            <Button asChild variant="outline" size="lg">
              <Link to="/case-studies">
                View All Outcomes
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
