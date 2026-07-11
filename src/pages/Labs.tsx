import { useCallback, useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

/**
 * Counter Code Labs — an invention studio inside Counter Code.
 * Immersive, dark-mode-only experience. Self-contained shell (no global Navbar).
 */

const FIRE = "#FF5A1F";
const ELECTRIC = "#2A4DDB";
const NEON = "#FF2D2D";
const YELLOW = "#FFE600";

// ---------- Custom cursor ----------
function LabsCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let rx = 0, ry = 0, dx = 0, dy = 0, tx = 0, ty = 0;
    const move = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    window.addEventListener("mousemove", move);
    let raf = 0;
    const loop = () => {
      dx += (tx - dx) * 0.6; dy += (ty - dy) * 0.6;
      rx += (tx - rx) * 0.15; ry += (ty - ry) * 0.15;
      if (dot.current) dot.current.style.transform = `translate(${dx}px, ${dy}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx - 16}px, ${ry - 16}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={ring} className="pointer-events-none fixed top-0 left-0 z-[100] w-8 h-8 rounded-full border border-[#FF5A1F]/70 mix-blend-screen hidden md:block" />
      <div ref={dot} className="pointer-events-none fixed top-0 left-0 z-[100] w-1.5 h-1.5 rounded-full bg-[#FFE600] shadow-[0_0_12px_2px_rgba(255,230,0,0.8)] hidden md:block" />
    </>
  );
}

// ---------- Particle field ----------
function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!;
    let w = c.width = window.innerWidth; let h = c.height = window.innerHeight;
    const colors = [FIRE, ELECTRIC, NEON, YELLOW];
    const parts = Array.from({ length: 90 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4, vy: -0.2 - Math.random() * 0.6,
      r: Math.random() * 1.8 + 0.3, c: colors[(Math.random() * colors.length) | 0],
      a: Math.random() * 0.5 + 0.2,
    }));
    const resize = () => { w = c.width = window.innerWidth; h = c.height = window.innerHeight; };
    window.addEventListener("resize", resize);
    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10 || p.x > w + 10) p.x = Math.random() * w;
        ctx.beginPath();
        ctx.fillStyle = p.c;
        ctx.globalAlpha = p.a;
        ctx.shadowColor = p.c; ctx.shadowBlur = 8;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="fixed inset-0 z-0 pointer-events-none opacity-70" />;
}

// ---------- Transition overlay (energy wave on entry) ----------
function EntryWave({ done }: { done: () => void }) {
  useEffect(() => { const t = setTimeout(done, 1500); return () => clearTimeout(t); }, [done]);
  return (
    <motion.div
      initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 1.4, delay: 0.1 }}
      className="fixed inset-0 z-[200] pointer-events-none"
    >
      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: [0.83, 0, 0.17, 1] }}
        className="absolute inset-0 origin-left bg-gradient-to-r from-[#FF5A1F] via-[#FFE600] to-[#2A4DDB]"
      />
      <motion.div
        initial={{ x: "-100%" }} animate={{ x: "100%" }} transition={{ duration: 1.2, ease: "easeInOut" }}
        className="absolute inset-y-0 w-1/3 bg-white/40 blur-3xl"
      />
    </motion.div>
  );
}

// ---------- Section helpers ----------
const Section = ({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`relative z-10 px-6 md:px-12 py-24 md:py-36 ${className}`}>{children}</section>
);

// ---------- Hero ----------
function Hero() {
  const lines = ["You've waited", "long enough.", "Bring your idea.", "Leave with", "something real."];

  return (
    <Section className="min-h-[100dvh] flex flex-col items-center justify-center text-center">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] rounded-full bg-[#FF5A1F]/20 blur-[140px]" />
        <div className="absolute top-1/2 left-1/4 w-[40vw] h-[40vw] rounded-full bg-[#2A4DDB]/15 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[35vw] h-[35vw] rounded-full bg-[#FF2D2D]/10 blur-[120px]" />
      </div>
      <style>{`
        /* Slow, subtle warmth that drifts across the whole heading —
           like an idea quietly catching light. */
        @keyframes heroDrift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes heroBreathe {
          0%, 100% { opacity: 0.96; }
          50%      { opacity: 1; }
        }
        .hero-sweep {
          background-image: linear-gradient(
            100deg,
            #ffffff 0%,
            #ffffff 35%,
            #FFF4D6 48%,
            #FFD89A 52%,
            #ffffff 65%,
            #ffffff 100%
          );
          background-size: 220% 100%;
          background-position: 0% 50%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          animation:
            heroDrift 14s ease-in-out infinite,
            heroBreathe 7s ease-in-out infinite;
          will-change: background-position, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-sweep { animation: none; -webkit-text-fill-color: #ffffff; color: #ffffff; }
        }
      `}</style>
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border border-white/15 backdrop-blur-md bg-white/5 text-xs tracking-[0.3em] uppercase"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF2D2D] shadow-[0_0_10px_2px_rgba(255,45,45,0.9)]" />
          Counter Code Labs — Invention Studio
        </motion.div>
        <h1 className="font-black tracking-tight leading-[1.02] text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white hero-sweep">
          {lines.map((l, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="block whitespace-nowrap"
            >
              {l}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
          className="mt-5 max-w-2xl mx-auto text-base md:text-lg text-white/60 leading-relaxed space-y-1"
        >
          Most ideas don't die because they're bad. <br />
          They die because building them used to be expensive. <br />
          <span className="text-white">Not anymore.</span>
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, duration: 0.8 }}
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#start" className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-black bg-gradient-to-r from-[#FFE600] via-[#FF8A1F] to-[#FF5A1F] shadow-[0_0_60px_-10px_rgba(255,90,31,0.8)] hover:shadow-[0_0_80px_-5px_rgba(255,90,31,1)] transition-all">
            <span>Start an Idea Lab</span>
            <span aria-hidden className="text-lg">→</span>
          </a>
          <a href="#sequence" className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-white border border-white/20 backdrop-blur-md hover:bg-white/5 transition">
            Watch Ideas Come Alive
          </a>
        </motion.div>
      </div>
      <motion.div
        animate={{ y: [0, 8, 0] }} transition={{ duration: 2.2, repeat: Infinity }}
        className="absolute bottom-8 text-white/30 text-xs tracking-[0.4em]"
      >SCROLL</motion.div>
    </Section>
  );
}

// ---------- Sequence (Napkin → Revenue) ----------
const SEQUENCE = [
  { label: "Napkin sketch", icon: "✎" },
  { label: "Whiteboard", icon: "▢" },
  { label: "Wireframe", icon: "⬚" },
  { label: "Screens", icon: "▤" },
  { label: "Prototype", icon: "◉" },
  { label: "Launch", icon: "▲" },
  { label: "Revenue", icon: "$" },
];
function Sequence() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const i = setInterval(() => setActive((a) => (a + 1) % SEQUENCE.length), 1400);
    return () => clearInterval(i);
  }, []);
  return (
    <Section className="border-y border-white/5" >
      <div id="sequence" className="max-w-6xl mx-auto">
        <h2 className="text-xs tracking-[0.4em] text-white/40 uppercase mb-10">The arc</h2>
        <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
          {SEQUENCE.map((s, i) => (
            <motion.div
              key={s.label}
              animate={{
                scale: active === i ? 1.05 : 1,
                borderColor: active === i ? FIRE : "rgba(255,255,255,0.08)",
                boxShadow: active === i ? `0 0 40px -5px ${FIRE}` : "0 0 0 transparent",
              }}
              transition={{ duration: 0.5 }}
              className="aspect-square rounded-2xl border bg-white/[0.02] backdrop-blur-md flex flex-col items-center justify-center p-3"
            >
              <div className="text-3xl md:text-4xl mb-2" style={{ color: active === i ? YELLOW : "white" }}>{s.icon}</div>
              <div className="text-[10px] md:text-xs text-white/70 text-center tracking-wide">{s.label}</div>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-[#FF5A1F] to-transparent" />
      </div>
    </Section>
  );
}

// ---------- Big Statement ----------
function BigStatement() {
  const lines = [
    ["Old firms sell ", "PowerPoints.", "Counter Code Labs builds things."],
    ["Old firms sell ", "hours.", "Counter Code Labs sells momentum."],
    ["Old firms sell ", "meetings.", "Counter Code Labs sells possibilities."],
  ];
  return (
    <Section>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1] tracking-tight mb-16"
        >
          Consulting <span style={{ color: FIRE }}>broke</span> software.
        </motion.h2>
        <div className="space-y-10">
          {lines.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="border-l-2 border-[#FF5A1F]/40 pl-6 md:pl-10"
            >
              <p className="text-2xl md:text-4xl text-white/50">{row[0]}<span className="text-white">{row[1]}</span></p>
              <p className="text-2xl md:text-4xl font-bold mt-2" style={{ backgroundImage: `linear-gradient(90deg, ${YELLOW}, ${FIRE})`, WebkitBackgroundClip: "text", color: "transparent" }}>{row[2]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ---------- Manifesto ----------
type ManifestoLine = {
  text: string;
  accent?: boolean;
  gap?: boolean;
  finale?: boolean;
};

const MANIFESTO_LINES: ManifestoLine[] = [
  { text: "Some ideas become products." },
  { text: "Some products become companies." },
  { text: "Some companies change lives.", accent: true, gap: true },
  { text: "Counter Code Labs exists", accent: true },
  { text: "for the founder trapped inside the operator." },
  { text: "for the side project buried beneath meetings." },
  { text: "for the thing you've thought about for ten years." },
  { text: "for the business your customers wish existed.", gap: true },
  { text: "Because ideas deserve prototypes.", finale: true },
];

function TypedLine({
  line,
  active,
  done,
  onDone,
}: {
  line: ManifestoLine;
  active: boolean;
  done: boolean;
  onDone: () => void;
}) {
  const [shown, setShown] = useState(done ? line.text.length : 0);

  useEffect(() => {
    if (!active || done) return;
    let i = 0;
    setShown(0);
    const speed = 28; // ms per char
    const id = window.setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= line.text.length) {
        window.clearInterval(id);
        // brief pause before advancing
        window.setTimeout(onDone, 520);
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [active, done, line.text, onDone]);

  const visible = done ? line.text : line.text.slice(0, shown);
  const showCursor = active && !done;

  const baseClass = line.finale
    ? "text-4xl md:text-6xl font-black"
    : `text-3xl md:text-5xl lg:text-6xl font-black leading-tight ${
        line.accent ? "text-white" : "text-white/50"
      }`;

  const finaleStyle = line.finale
    ? {
        backgroundImage: `linear-gradient(120deg, ${FIRE}, ${YELLOW})`,
        WebkitBackgroundClip: "text" as const,
        color: "transparent",
      }
    : undefined;

  return (
    <p className={baseClass} style={finaleStyle}>
      <span>{visible}</span>
      {showCursor && (
        <span
          aria-hidden
          className="inline-block align-[-0.1em] ml-1 w-[0.55em] h-[1em] animate-[labsCursor_0.85s_steps(1)_infinite]"
          style={{
            background: line.finale ? FIRE : line.accent ? "#ffffff" : FIRE,
            boxShadow: `0 0 18px ${line.finale ? FIRE : line.accent ? "#ffffff" : FIRE}`,
          }}
        />
      )}
    </p>
  );
}

function Manifesto() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setStarted(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const advance = useCallback(() => {
    setActiveIdx((i) => Math.min(i + 1, MANIFESTO_LINES.length));
  }, []);

  return (
    <Section className="bg-black">
      <style>{`@keyframes labsCursor { 0%,50% { opacity: 1 } 50.01%,100% { opacity: 0 } }`}</style>
      <div ref={containerRef} className="max-w-5xl mx-auto space-y-10">
        {MANIFESTO_LINES.map((line, i) => {
          const reached = started && i <= activeIdx;
          if (!reached) return null;
          return (
            <div key={i} className={line.gap ? "pb-6" : ""}>
              <TypedLine
                line={line}
                active={i === activeIdx}
                done={i < activeIdx}
                onDone={advance}
              />
            </div>
          );
        })}
      </div>
    </Section>
  );
}

// ---------- Idea Lab signature ----------
function IdeaLab() {
  return (
    <Section>
      <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-6 text-xs tracking-[0.4em] text-[#FF2D2D] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF2D2D] shadow-[0_0_10px_2px_rgba(255,45,45,0.9)]" /> Signature Experience
        </div>
        <h2 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.95]">
          Idea <span style={{ color: FIRE }}>Lab</span>
        </h2>
        <p className="mt-8 text-xl md:text-2xl text-white/70 max-w-3xl">
          Brain dump in the morning. Prototype in the afternoon. Leave with something real. <br />
          <span className="text-white">Not a discovery call. An invention session.</span>
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {[
            {
              title: "Session One",
              time: "Morning",
              color: FIRE,
              points: ["90 minutes", "Coffee", "Whiteboards", "Crazy ideas", "Customers", "Problems & opportunities", "No slides. No consultants. No pressure."],
              tail: "Then we disappear. You go to lunch. Live your life. Attend meetings. Run your business. While you're doing that, we build.",
            },
            {
              title: "Session Two",
              time: "Afternoon",
              color: ELECTRIC,
              points: ["Come back", "React to something real", "Screens", "Workflows", "Interactions", "Possibly a working application", "Leave with momentum."],
              tail: "",
            },
          ].map((s) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent backdrop-blur-md p-8 md:p-10 overflow-hidden"
            >
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-30" style={{ background: s.color }} />
              <div className="text-xs tracking-[0.3em] uppercase" style={{ color: s.color }}>{s.time}</div>
              <h3 className="text-4xl font-black mt-2">{s.title}</h3>
              <ul className="mt-6 space-y-2 text-white/80">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full" style={{ background: s.color, boxShadow: `0 0 10px ${s.color}` }} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              {s.tail && <p className="mt-6 text-white/50 italic">{s.tail}</p>}
            </motion.div>
          ))}
        </div>

        <motion.h3
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="mt-24 text-5xl md:text-7xl font-black tracking-tight"
        >
          No PowerPoints. <br />
          No proposals. <br />
          No waiting. <br />
          <span style={{ backgroundImage: `linear-gradient(120deg, ${YELLOW}, ${FIRE})`, WebkitBackgroundClip: "text", color: "transparent" }}>Leave with something real.</span>
        </motion.h3>
      </div>
    </Section>
  );
}

// ---------- Timeline ----------
const TIMELINE = [
  { t: "8:00 AM", l: "Brain dump." },
  { t: "9:30 AM", l: "We disappear." },
  { t: "10:00 AM", l: "The lab lights up." },
  { t: "1:00 PM", l: "Prototype review." },
  { t: "2:00 PM", l: "Build roadmap." },
];
function Timeline() {
  return (
    <Section>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xs tracking-[0.4em] text-white/40 uppercase mb-8">A day in the lab</h2>
        <div className="relative">
          <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#FF5A1F] to-transparent" />
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 relative">
            {TIMELINE.map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md p-5"
              >
                <div className="text-xs tracking-[0.2em]" style={{ color: i === 2 ? YELLOW : FIRE }}>{s.t}</div>
                <div className="text-lg font-semibold mt-2">{s.l}</div>
                {i === 2 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {["screens", "particles", "blueprints", "code", "motion"].map((tag) => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full border border-[#FF2D2D]/40 text-[#FF2D2D]">{tag}</span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// ---------- Outcomes ----------
const OUTCOMES = ["Momentum", "Revenue", "Customers", "Freedom", "Less chaos", "New businesses", "Possibility"];
function Outcomes() {
  return (
    <Section>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black tracking-tight"
        >
          Nobody wants <span className="text-white/30">software.</span>
        </motion.h2>
        <p className="mt-4 text-2xl text-white/60">People want:</p>
        <div className="mt-12 flex flex-wrap gap-4">
          {OUTCOMES.map((o, i) => (
            <motion.div
              key={o}
              initial={{ opacity: 0, scale: 0.5, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 14, delay: i * 0.08 }}
              className="px-6 py-4 rounded-2xl text-2xl md:text-4xl font-black border border-white/10 bg-white/[0.03] backdrop-blur-md"
              style={{ color: [FIRE, ELECTRIC, NEON, YELLOW][i % 4] }}
            >{o}</motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ---------- Wall of Dreams ----------
const DREAMS = [
  "Marketplace", "Coaching app", "Customer portal", "AI employee", "Operations dashboard", "Workflow tool",
  "Field app", "Mobile app", "Quoting engine", "Analytics suite", "Community", "Internal platform",
  "Two-sided startup", "Booking system", "Inventory tracker", "Field service app", "Onboarding flow",
  "Investor portal", "Pricing engine", "Knowledge base", "Survey tool", "Compliance dashboard",
  "Forecasting model", "Membership site", "Curriculum platform", "Equipment tracker", "Subscription product",
  "Lead router", "Document generator", "Approvals engine", "Renewals portal", "Asset registry",
];
function WallOfDreams() {
  return (
    <Section className="overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-black tracking-tight">The Wall of Dreams</h2>
        <p className="mt-4 text-white/60 max-w-2xl">Hundreds of ideas float here. What if yours is next?</p>
      </div>
      <div className="mt-16 relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10 pointer-events-none" />
        {[0, 1, 2, 3].map((row) => (
          <div
            key={row}
            className="flex gap-4 whitespace-nowrap py-3"
            style={{
              animation: `marquee${row % 2} ${40 + row * 8}s linear infinite`,
            }}
          >
            {[...DREAMS, ...DREAMS].map((d, i) => (
              <span
                key={`${row}-${i}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md text-sm md:text-base text-white/80"
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: [FIRE, ELECTRIC, NEON, YELLOW][i % 4] }} />
                {d}
              </span>
            ))}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee0 { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes marquee1 { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      `}</style>
    </Section>
  );
}

// ---------- Conversational submission ----------
const QUESTIONS = [
  { q: "What's the thing you can't stop thinking about?", sub: "Describe the idea. Messy thoughts welcome.", type: "textarea", key: "idea" },
  { q: "Who would love it?", sub: "Customers, teams, niches — whoever it's for.", type: "textarea", key: "audience" },
  { q: "What sucks today?", sub: "The pain you're solving.", type: "textarea", key: "pain" },
  { q: "Have people already paid to solve this?", sub: "", type: "choice", key: "paid", options: ["Yes", "No", "Maybe"] },
  { q: "How do you want to invent?", sub: "", type: "choice", key: "mode", options: ["Virtual", "In person", "Don't care"] },
  { q: "Pick your day.", sub: "We'll confirm by email.", type: "date", key: "day" },
  { q: "Where do we send the lab kit?", sub: "Name and email — that's it.", type: "contact", key: "contact" },
];
function Submission() {
  const [idea, setIdea] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const canSubmit = idea.trim() && name.trim() && /\S+@\S+\.\S+/.test(email);
  const submit = () => {
    if (!canSubmit) return;
    import("@/lib/notifySubmission").then(({ notifySubmission }) => {
      notifySubmission({
        source: "Counter Code Labs — Idea Lab submission",
        fields: [
          { label: "Name", value: name },
          { label: "Email", value: email },
          { label: "Idea", value: idea },
        ],
      });
    });
    setSubmitted(true);
  };

  return (
    <Section id="start">
      <div className="max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-6 text-xs tracking-[0.4em] uppercase" style={{ color: NEON }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: NEON, boxShadow: `0 0 10px ${NEON}` }} /> Start an Idea Lab
        </div>
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-[#FF2D2D]/40 bg-[#FF2D2D]/5 p-10"
            >
              <div className="text-6xl mb-4">⚡</div>
              <h3 className="text-3xl md:text-5xl font-black">We've got it.</h3>
              <p className="mt-4 text-white/70 text-lg">A human will reach out within 24 hours to pick a day. In the meantime — keep dreaming bigger.</p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                What's the thing you want to bring to life?
              </h3>
              <p className="mt-3 text-white/50">One idea, one sentence, or a messy paragraph — all welcome.</p>
              <div className="mt-8 space-y-4">
                <textarea
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  rows={5}
                  autoFocus
                  className="w-full rounded-2xl bg-white/5 border border-white/10 focus:border-[#FF5A1F] outline-none p-5 text-lg text-white placeholder:text-white/30 backdrop-blur-md"
                  placeholder="The thing I can't stop thinking about is…"
                />
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="rounded-2xl bg-white/5 border border-white/10 focus:border-[#FF5A1F] outline-none p-4 text-white placeholder:text-white/30"
                  />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="Email"
                    className="rounded-2xl bg-white/5 border border-white/10 focus:border-[#FF5A1F] outline-none p-4 text-white placeholder:text-white/30"
                  />
                </div>
              </div>
              <div className="mt-10">
                <button
                  onClick={submit}
                  disabled={!canSubmit}
                  className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-black bg-gradient-to-r from-[#FFE600] via-[#FF8A1F] to-[#FF5A1F] shadow-[0_0_40px_-10px_rgba(255,90,31,0.8)] hover:shadow-[0_0_60px_-5px_rgba(255,90,31,1)] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
                >
                  Let's Build This Thing
                  <span aria-hidden>→</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}

// ---------- Pathways (replaces pricing) ----------
const PATHS = [
  { name: "Idea Lab", color: FIRE, body: "Brain dump in the morning. Prototype in the afternoon.", foot: "Starting at $2,500." },
  { name: "Build Sprint", color: ELECTRIC, body: "2–6 weeks. Turn momentum into software.", foot: "Tailored scope." },
  { name: "Venture Partner", color: NEON, body: "For ideas too good not to exist.", foot: "Shared upside." },
];
function Pathways() {
  return (
    <Section>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-black tracking-tight">Three pathways.</h2>
        <p className="mt-4 text-white/60 max-w-2xl">Pick the one that matches the heat behind the idea.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {PATHS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8 backdrop-blur-md overflow-hidden group"
            >
              <div className="absolute -top-20 -left-20 w-56 h-56 rounded-full blur-3xl opacity-40 group-hover:opacity-70 transition" style={{ background: p.color }} />
              <div className="relative">
                <div className="text-xs tracking-[0.3em] uppercase" style={{ color: p.color }}>Pathway {i + 1}</div>
                <h3 className="text-3xl md:text-4xl font-black mt-2">{p.name}</h3>
                <p className="mt-6 text-white/80 text-lg">{p.body}</p>
                <p className="mt-8 text-white/50 text-sm">{p.foot}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ---------- Process Pipeline ----------
const PIPELINE = [
  { label: "Idea", color: FIRE },
  { label: "Blueprint", color: YELLOW },
  { label: "Build", color: ELECTRIC },
  { label: "Launch", color: NEON },
];
function ProcessPipeline() {
  return (
    <div className="relative z-10 border-y border-white/10 overflow-hidden py-10 bg-black">
      {/* Fast-moving background track */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            background:
              "repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(255,90,31,0.15) 60px, rgba(255,90,31,0.15) 62px, transparent 62px, transparent 120px)",
            animation: "trackSlide 1.2s linear infinite",
          }}
        />
      </div>

      <div className="relative flex items-center justify-center gap-2 md:gap-6 px-6">
        {PIPELINE.map((step, i) => (
          <div key={step.label} className="flex items-center gap-2 md:gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              {/* Glow behind step */}
              <div
                className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition duration-500"
                style={{ background: step.color }}
              />
              <div className="relative flex items-center gap-3 px-5 py-3 md:px-8 md:py-4 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
                {/* Pulsing dot */}
                <span
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ background: step.color, boxShadow: `0 0 16px 4px ${step.color}` }}
                />
                <span
                  className="text-xl md:text-4xl font-black tracking-tight whitespace-nowrap"
                  style={{ color: step.color }}
                >
                  {step.label}
                </span>
              </div>
            </motion.div>

            {/* Arrow between steps */}
            {i < PIPELINE.length - 1 && (
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.2, duration: 0.4 }}
                className="hidden md:flex items-center"
              >
                <svg width="48" height="24" viewBox="0 0 48 24" fill="none" className="animate-pulse">
                  <path d="M0 12H40M40 12L30 4M40 12L30 20" stroke="url(#arrowGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <defs>
                    <linearGradient id="arrowGrad" x1="0" y1="12" x2="48" y2="12" gradientUnits="userSpaceOnUse">
                      <stop stopColor={step.color} />
                      <stop offset="1" stopColor={PIPELINE[i + 1].color} />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            )}

            {/* Mobile arrow */}
            {i < PIPELINE.length - 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.2 }}
                className="md:hidden text-lg"
                style={{ color: step.color }}
              >
                →
              </motion.div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes trackSlide {
          from { transform: translateX(0); }
          to { transform: translateX(-120px); }
        }
      `}</style>
    </div>
  );
}

// ---------- Final fire CTA ----------
function FinalCTA() {
  const { scrollYProgress } = useScroll();
  const intensity = useTransform(scrollYProgress, [0.85, 1], [0.4, 1]);
  return (
    <section className="relative z-10 min-h-[100vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <motion.div style={{ opacity: intensity }} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF5A1F] via-[#FF8A1F] to-[#FFE600]" />
        <div className="absolute inset-0 mix-blend-overlay" style={{ background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), transparent 50%), radial-gradient(circle at 70% 70%, rgba(0,0,0,0.4), transparent 50%)" }} />
      </motion.div>
      <div className="relative z-10 max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className="text-7xl md:text-[10vw] font-black leading-[0.9] text-black tracking-tighter"
        >
          Stop waiting. <br />
          Build the thing. <br />
          <span className="italic font-serif">Someday is expensive.</span>
        </motion.h2>
        <a href="#start" className="inline-flex items-center gap-3 mt-12 px-10 py-5 rounded-full bg-black text-white font-bold text-lg shadow-2xl hover:scale-105 transition">
          Start an Idea Lab <span aria-hidden>→</span>
        </a>
        <p className="mt-6 text-black/70 text-sm tracking-wide">Bring your idea. Leave with something real.</p>
      </div>
    </section>
  );
}

// ---------- Footer ----------
function LabsFooter() {
  return (
    <footer className="relative z-10 bg-black border-t border-white/10 py-16 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="text-2xl font-black tracking-tight">
            Counter Code <span style={{ color: FIRE }}>Labs</span>
          </div>
          <p className="text-white/50 mt-2 text-sm">An invention studio inside Counter Code.</p>
          <p className="text-white/30 mt-1 text-sm italic">Ideas deserve prototypes.</p>
        </div>
        <Link to="/" className="text-white/40 hover:text-white text-sm tracking-wide">← Back to Counter Code</Link>
      </div>
    </footer>
  );
}

// ---------- Page ----------
export default function Labs() {
  const [waveDone, setWaveDone] = useState(false);
  useEffect(() => {
    document.documentElement.classList.add("labs-active");
    window.scrollTo(0, 0);
    return () => document.documentElement.classList.remove("labs-active");
  }, []);

  return (
    <div className="relative min-h-screen bg-[#070707] text-[#F8F8F4] selection:bg-[#FF5A1F] selection:text-black overflow-x-hidden labs-root">
      <Helmet>
        <title>Counter Code Labs — Bring ideas to life.</title>
        <meta name="description" content="Counter Code Labs is an invention studio. Brain dump in the morning. Prototype in the afternoon. Leave with something real." />
        <meta property="og:title" content="Counter Code Labs" />
        <meta property="og:description" content="An invention studio inside Counter Code. Ideas deserve prototypes." />
        <style>{`
          .labs-root { font-family: 'Inter', system-ui, sans-serif; cursor: none; }
          @media (max-width: 768px) { .labs-root { cursor: auto; } }
          .labs-root::before {
            content: ""; position: fixed; inset: 0; z-index: 1; pointer-events: none;
            background-image: url("data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>");
            opacity: 0.08; mix-blend-mode: overlay;
          }
        `}</style>
      </Helmet>

      <AnimatePresence>{!waveDone && <EntryWave done={() => setWaveDone(true)} />}</AnimatePresence>
      <LabsCursor />
      <ParticleField />

      {/* Minimal labs top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-black/30 border-b border-white/5">
        <Link to="/" className="text-sm tracking-[0.3em] text-white/60 hover:text-white">← COUNTER CODE</Link>
        <div className="text-sm font-bold tracking-[0.3em]"><span style={{ color: FIRE }}>⚡</span> LABS</div>
        <a href="#start" className="text-sm tracking-wide px-4 py-2 rounded-full bg-white text-black font-semibold hover:bg-[#FFE600] transition">Start an Idea Lab</a>
      </header>

      <Hero />
      <Sequence />
      <BigStatement />
      <Manifesto />
      <IdeaLab />
      <Timeline />
      <Outcomes />
      <WallOfDreams />
      <Submission />
      <Pathways />
      <ProcessPipeline />
      <FinalCTA />
      <LabsFooter />
    </div>
  );
}