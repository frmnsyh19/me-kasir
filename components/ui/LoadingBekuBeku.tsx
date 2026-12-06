"use client";

import { useEffect } from "react";
import { Snowflake } from "lucide-react";

type Props = {
  show?: boolean;
  text?: string;
};

// posisi salju dibuat tetap (bukan random) supaya tidak error hydration
const SNOW = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 8) % 100}%`,
  size: 4 + (i % 4) * 3,
  delay: `${(i % 8) * 0.7}s`,
  duration: `${5 + (i % 5)}s`,
  opacity: 0.35 + (i % 4) * 0.15,
}));

export const LoadingBekuBeku = ({ show = true, text = "Memuat" }: Props) => {
  // kunci scroll halaman saat loading tampil
  useEffect(() => {
    if (!show) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="bbq-fade fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-sky-100 via-sky-50 to-white/95 backdrop-blur-md">
      {/* Salju turun */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {SNOW.map((s, i) => (
          <span
            key={i}
            className="bbq-snow absolute -top-4 rounded-full bg-white shadow-sm shadow-sky-200"
            style={{
              left: s.left,
              width: s.size,
              height: s.size,
              opacity: s.opacity,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}
      </div>

      {/* Kubus es */}
      <div className="relative flex flex-col items-center">
        <div className="bbq-float relative">
          {/* cincin putus-putus */}
          <div className="bbq-spin-slow absolute -inset-6 rounded-full border-2 border-dashed border-sky-300/70" />

          {/* kubus */}
          <div className="relative size-24 overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-white/95 via-sky-100/80 to-sky-300/70 shadow-2xl shadow-sky-300/60">
            <span className="absolute top-2.5 left-3 h-3 w-10 -rotate-[20deg] rounded-full bg-white/80" />
            <span className="absolute bottom-3 right-3 size-2 rounded-full bg-white/70" />
            <Snowflake className="bbq-spin absolute inset-0 m-auto size-11 text-sky-500" />
          </div>
        </div>

        {/* bayangan di bawah kubus */}
        <div className="bbq-shadow mt-8 h-2.5 w-20 rounded-full bg-sky-300/50 blur-sm" />
      </div>

      {/* Teks */}
      <div className="relative mt-8 flex flex-col items-center gap-1.5">
        <h2 className="text-lg font-extrabold tracking-[0.35em] text-sky-700">
          BEKU BEKU QU
        </h2>
        <p className="flex items-end text-sm font-medium text-sky-500">
          {text}
          <span className="bbq-dot ml-0.5" style={{ animationDelay: "0s" }}>
            .
          </span>
          <span className="bbq-dot" style={{ animationDelay: "0.2s" }}>
            .
          </span>
          <span className="bbq-dot" style={{ animationDelay: "0.4s" }}>
            .
          </span>
        </p>
      </div>

      <style>{`
        @keyframes bbq-fade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes bbq-float {
          from { transform: translateY(0) rotate(-3deg) }
          to   { transform: translateY(-14px) rotate(3deg) }
        }
        @keyframes bbq-spin { to { transform: rotate(360deg) } }
        @keyframes bbq-spin-rev { to { transform: rotate(-360deg) } }
        @keyframes bbq-shadow {
          from { transform: scale(1); opacity: .6 }
          to   { transform: scale(.65); opacity: .3 }
        }
        @keyframes bbq-snow {
          0%   { transform: translate3d(0, -10vh, 0) }
          50%  { transform: translate3d(14px, 55vh, 0) }
          100% { transform: translate3d(-10px, 110vh, 0) }
        }
        @keyframes bbq-dot {
          0%, 80%, 100% { opacity: .25; transform: translateY(0) }
          40%           { opacity: 1;   transform: translateY(-3px) }
        }
        .bbq-fade { animation: bbq-fade .25s ease-out }
        .bbq-float { animation: bbq-float 1.6s ease-in-out infinite alternate }
        .bbq-spin { animation: bbq-spin 3s linear infinite }
        .bbq-spin-slow { animation: bbq-spin-rev 9s linear infinite }
        .bbq-shadow { animation: bbq-shadow 1.6s ease-in-out infinite alternate }
        .bbq-snow { animation: bbq-snow linear infinite }
        .bbq-dot { display: inline-block; animation: bbq-dot 1.2s ease-in-out infinite }

        @media (prefers-reduced-motion: reduce) {
          .bbq-float, .bbq-spin, .bbq-spin-slow, .bbq-shadow,
          .bbq-snow, .bbq-dot { animation: none }
        }
      `}</style>
    </div>
  );
};
