import { Link, useLocation } from "react-router-dom";

export function LabsFloatingButton() {
  const { pathname } = useLocation();
  if (pathname.startsWith("/labs")) return null;

  return (
    <>
      <style>{`
        @keyframes labsPulse {
          0%, 100% { box-shadow: 0 0 24px -2px rgba(255,90,31,0.55), 0 0 60px -10px rgba(255,138,31,0.45), 0 0 0 0 rgba(255,230,0,0.0); }
          50%      { box-shadow: 0 0 40px 2px rgba(255,90,31,0.85),  0 0 90px -4px rgba(255,138,31,0.75), 0 0 0 8px rgba(255,230,0,0.05); }
        }
        @keyframes labsGradientShift {
          0%, 100% { background-position: 0% 50%; }
          50%      { background-position: 100% 50%; }
        }
        @keyframes labsFlicker {
          0%, 18%, 22%, 25%, 53%, 57%, 100% { opacity: 1; filter: brightness(1.1); }
          20%, 24%, 55% { opacity: 0.55; filter: brightness(0.7); }
        }
        @keyframes sparkRise {
          0%   { transform: translate(var(--sx,0), 0) scale(0.6); opacity: 0; }
          15%  { opacity: 1; }
          100% { transform: translate(calc(var(--sx,0) + var(--dx,0)), -42px) scale(0.2); opacity: 0; }
        }
        .labs-fab {
          background: linear-gradient(120deg, #FF2D2D 0%, #FF5A1F 25%, #FF8A1F 50%, #FFC53D 75%, #FFE600 100%);
          background-size: 220% 220%;
          animation: labsGradientShift 6s ease-in-out infinite, labsPulse 2.4s ease-in-out infinite;
        }
        .labs-fab:hover { transform: translateY(-2px) scale(1.04); }
        .labs-spark {
          position: absolute;
          width: 4px; height: 4px; border-radius: 9999px;
          background: radial-gradient(circle, #FFFFFF 0%, #FFE600 35%, #FF8A1F 70%, rgba(255,45,45,0) 100%);
          pointer-events: none;
          animation: sparkRise 1.8s ease-out infinite;
          filter: blur(0.3px);
        }
      `}</style>

      <Link
        to="/labs"
        aria-label="Counter Code Labs — bring your idea to life"
        title="Counter Code Labs"
        className="labs-fab group fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full pl-3 pr-4 py-3 text-white font-semibold tracking-wide text-sm shadow-2xl transition-transform duration-300"
      >
        {/* sparks */}
        <span aria-hidden className="pointer-events-none absolute inset-0 overflow-visible">
          <span className="labs-spark" style={{ left: "18%", bottom: "30%", ['--sx' as any]: '0px', ['--dx' as any]: '-6px', animationDelay: '0s' }} />
          <span className="labs-spark" style={{ left: "48%", bottom: "20%", ['--sx' as any]: '0px', ['--dx' as any]: '4px',  animationDelay: '0.45s' }} />
          <span className="labs-spark" style={{ left: "72%", bottom: "35%", ['--sx' as any]: '0px', ['--dx' as any]: '8px',  animationDelay: '0.9s' }} />
          <span className="labs-spark" style={{ left: "34%", bottom: "15%", ['--sx' as any]: '0px', ['--dx' as any]: '-2px', animationDelay: '1.3s' }} />
        </span>

        <span
          aria-hidden
          className="relative z-10 grid place-items-center w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm border border-white/30 text-[15px]"
          style={{ animation: 'labsFlicker 3.2s ease-in-out infinite' }}
        >
          ⚡
        </span>
        <span className="relative z-10 hidden sm:inline">LABS</span>
        <span className="relative z-10 hidden md:inline text-white/90 font-normal text-[11px] tracking-[0.18em] uppercase">Bring your idea</span>
        <span className="relative z-10 ml-1 px-1.5 py-0.5 rounded-full bg-black/70 text-[9px] tracking-[0.18em] text-[#FFE600] border border-[#FFE600]/40">
          NEW
        </span>
      </Link>
    </>
  );
}

export default LabsFloatingButton;