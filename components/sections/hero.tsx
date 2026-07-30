"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "framer-motion";
import { HeroNetworkAccents } from "@/components/hero-network-accents";
import { trackCtaClick } from "@/lib/analytics";

const SplineHero = dynamic(() => import("@/components/spline-hero"), {
  ssr: false,
  loading: () => null,
});

const STATS: {
  target: number;
  suffix: string;
  label: string;
  accent: "cyan" | "violet";
  Icon: () => ReactNode;
}[] = [
  { target: 40, suffix: "+", label: "Projects Delivered", accent: "violet", Icon: IconCube },
  { target: 8, suffix: "+", label: "Industries Served", accent: "cyan", Icon: IconBuilding },
  { target: 91, suffix: "%", label: "Client Retention", accent: "violet", Icon: IconRetention },
  { target: 8, suffix: " wk", label: "Typical Delivery", accent: "cyan", Icon: IconBolt },
];

const STAT_ICON_CLASS = "h-6 w-6 shrink-0 sm:h-7 sm:w-7 md:h-8 md:w-8";

function IconCube() {
  return (
    <svg className={STAT_ICON_CLASS} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3.2 19.5 7.4v9.2L12 20.8 4.5 16.6V7.4L12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 12.2 19.5 7.4M12 12.2v8.6M12 12.2 4.5 7.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconBuilding() {
  return (
    <svg className={STAT_ICON_CLASS} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 20.5V8.2L12 4.2l7 4V20.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9.5 20.5v-4.8h5v4.8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path
        d="M9 10h.01M12 10h.01M15 10h.01M9 13.2h.01M12 13.2h.01M15 13.2h.01"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconRetention() {
  return (
    <svg className={STAT_ICON_CLASS} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="9.2" cy="8.2" r="3.1" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M3.6 19c.7-2.8 2.9-4.3 5.6-4.3 2.7 0 4.9 1.5 5.6 4.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="16.6" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M14.8 16.4c1.1-.7 2.4-1 3.7-.8 1.6.3 2.9 1.2 3.5 2.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconBolt() {
  return (
    <svg className={STAT_ICON_CLASS} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M13.2 3.2 5.4 13.4h6.2l-1.2 7.4 7.8-10.2h-6.2L13.2 3.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeadlineWords({
  text,
  className,
  wordClassName,
  wordStyle,
  style,
  delay = 0,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  wordStyle?: CSSProperties;
  style?: CSSProperties;
  delay?: number;
}) {
  const words = text.split(" ");

  return (
    <span className={className} style={style} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="hero-word-mask inline-block align-bottom"
        >
          <motion.span
            className={`hero-word inline-block will-change-transform ${wordClassName ?? ""}`}
            style={wordStyle}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.85,
              delay: delay + i * 0.14,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function CountUp({ target, suffix, delayMs }: { target: number; suffix: string; delayMs: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    let frame = 0;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled || !ref.current) return;
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        if (cancelled || !ref.current) return;
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        ref.current.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }, delayMs);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
    };
  }, [target, suffix, delayMs]);
  return <span ref={ref}>0{suffix}</span>;
}

export function HeroSection() {
  const [showScroll, setShowScroll] = useState(true);
  const [showSpline, setShowSpline] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY < 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Defer WebGL until after first paint; show on all breakpoints inside the panel
    const id = window.requestAnimationFrame(() => setShowSpline(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section
      id="hero"
      className="hero-container relative overflow-hidden"
      style={{ background: "#09090B", minHeight: "100svh" }}
    >
      <div
        className="hero-blob"
        style={{
          width: 620,
          height: 620,
          top: "8%",
          left: "55%",
          background: "radial-gradient(circle, rgba(5, 150, 105,0.14) 0%, rgba(5, 150, 105,0) 70%)",
        }}
      />
      <div
        className="hero-blob"
        style={{
          width: 520,
          height: 520,
          bottom: "12%",
          right: "4%",
          background: "radial-gradient(circle, rgba(4, 120, 87,0.11) 0%, rgba(4, 120, 87,0) 72%)",
        }}
      />
      <div className="hero-dot-grid" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1200px] flex-col justify-start px-4 pb-10 pt-[124px] sm:px-5 sm:pb-12 sm:pt-[128px] md:px-6 md:pt-[132px] lg:pb-14 lg:pt-[136px]">
        <div className="hero-split grid w-full grid-cols-1 items-start gap-6 sm:gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.05fr)] md:gap-8 lg:gap-10 xl:gap-12">
          {/* LEFT — copy + CTAs (transparent column, no backdrop) */}
          <div className="hero-copy relative z-[3] w-full bg-transparent text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hero-badge mb-4 inline-flex max-w-full items-center gap-2.5 rounded-full border px-3.5 py-2 text-[11px] tracking-[0.06em] sm:mb-5 sm:gap-2.5 sm:px-5 sm:py-2.5 sm:text-[12px] md:text-[13px]"
              style={{
                background: "rgba(8,14,28,0.85)",
                borderColor: "rgba(5, 150, 105,0.32)",
                color: "#C8D0E0",
                fontWeight: 500,
              }}
            >
              <span
                className="inline-block h-2 w-2 shrink-0 rounded-full sm:h-2.5 sm:w-2.5"
                style={{
                  background: "#16A34A",
                  boxShadow: "none",
                }}
              />
              <span className="truncate uppercase">
                AI Engineering Team · 40+ Projects Delivered
              </span>
            </motion.div>

            <div className="hero-text-cluster">
              <h1 className="hero-title font-display font-bold">
                <HeadlineWords
                  text="AI Systems That"
                  delay={0.25}
                  className="block"
                  wordStyle={{ color: "#FFFFFF" }}
                />
                <span className="block">
                  <HeadlineWords
                    text="Deliver"
                    delay={0.7}
                    wordClassName="hero-heading-gradient"
                    wordStyle={{
                      backgroundImage:
                        "linear-gradient(100deg, #34D399 0%, #059669 28%, #D4AF37 52%, #059669 76%, #059669 100%)",
                      backgroundSize: "140% 100%",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      color: "transparent",
                    }}
                  />
                  {"\u00A0"}
                  <HeadlineWords
                    text="Results."
                    delay={0.84}
                    wordStyle={{ color: "#FFFFFF" }}
                  />
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="hero-subcopy mt-4 sm:mt-5"
              >
                End-to-end AI software — chatbots, automation, data platforms, and custom systems built by engineers for measurable business outcomes.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="hero-ctas mt-8 flex w-full flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:justify-start sm:gap-4 md:mt-10"
            >
              <Link
                href="#contact"
                onClick={() => trackCtaClick("hero_start_project")}
                className="hero-cta-primary inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-[15px] font-semibold transition-all duration-200 hover:brightness-110 sm:w-auto sm:px-8 sm:py-4 sm:text-[16px] md:px-9 md:py-[17px] md:text-[17px]"
                style={{
                  color: "#FFFFFF",
                  background: "linear-gradient(90deg, #10B981 0%, #059669 48%, #047857 100%)",
                  border: "1px solid rgba(52, 211, 153, 0.45)",
                  boxShadow:
                    "0 0 0 1px rgba(16, 185, 129, 0.18), 0 0 18px rgba(16, 185, 129, 0.28), 0 8px 24px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
                }}
              >
                Start a Project
                <svg className="h-4 w-4 sm:h-[16px] sm:w-[16px]" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path
                    d="M4.5 11.5 11.5 4.5M6.2 4.5H11.5V9.8"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href="#results"
                className="hero-cta-secondary inline-flex w-full items-center justify-center gap-2.5 rounded-xl border px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.04] sm:w-auto sm:px-8 sm:py-4 sm:text-[16px] md:px-9 md:py-[17px] md:text-[17px]"
                style={{
                  borderColor: "rgba(255,255,255,0.28)",
                  background: "transparent",
                }}
              >
                <svg className="h-[22px] w-[22px] sm:h-6 sm:w-6" viewBox="0 0 22 22" fill="none" aria-hidden>
                  <circle cx="11" cy="11" r="10" stroke="rgba(255,255,255,0.75)" strokeWidth="1.4" />
                  <path d="M9 7.6v6.8l6-3.4-6-3.4Z" fill="rgba(255,255,255,0.9)" />
                </svg>
                View Case Studies
              </Link>
            </motion.div>
          </div>

          {/* RIGHT — animation only (stays in this column, not behind full hero) */}
          <div className="hero-visual-panel relative z-[1] w-full bg-transparent">
            {showSpline && (
              <Suspense fallback={null}>
                <SplineHero />
              </Suspense>
            )}
            <HeroNetworkAccents />
          </div>
        </div>

        {/* Stats — glass bar matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="hero-stats-panel relative z-[2] mt-10 w-full sm:mt-11 md:mt-12"
        >
          <div className="hero-stats grid w-full grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-y-6 md:grid-cols-4 md:gap-0">
            {STATS.map((s, i) => {
              const isCyan = s.accent === "cyan";
              const accent = isCyan ? "var(--accent-cyan)" : "var(--accent-violet)";
              const tint = isCyan ? "rgba(5, 150, 105,0.08)" : "rgba(4, 120, 87,0.08)";
              const ring = isCyan ? "rgba(5, 150, 105,0.22)" : "rgba(4, 120, 87,0.22)";

              return (
                <div
                  key={s.label}
                  className="hero-stat flex items-center gap-3.5 px-2 py-1 sm:gap-4 sm:px-3 md:justify-center md:px-4 lg:gap-4 lg:px-5"
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full sm:h-14 sm:w-14 md:h-16 md:w-16"
                    style={{
                      color: accent,
                      background: tint,
                      border: `1px solid ${ring}`,
                      boxShadow: isCyan
                        ? "0 0 20px rgba(5, 150, 105,0.12)"
                        : "0 0 20px rgba(4, 120, 87,0.12)",
                    }}
                  >
                    <s.Icon />
                  </div>
                  <div className="min-w-0 text-left">
                    <div
                      className="font-display font-bold tabular-nums"
                      style={{
                        fontSize: "clamp(24px, 3.2vw, 34px)",
                        color: "#FFFFFF",
                        lineHeight: 1.05,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      <CountUp target={s.target} suffix={s.suffix} delayMs={1000 + i * 120} />
                    </div>
                    <div
                      className="mt-0.5 text-[12px] leading-snug tracking-[0.2px] sm:text-[13px]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {s.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: showScroll ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          aria-hidden
          className="relative z-10 mt-3 hidden w-full flex-col items-center gap-1.5 sm:mt-4 md:flex"
        >
          <span
            className="relative z-[1] px-3 text-[10px] uppercase"
            style={{
              letterSpacing: "2px",
              color: "var(--text-muted)",
              fontWeight: 400,
              background: "#09090B",
            }}
          >
            scroll
          </span>
          <div className="scroll-line" />
        </motion.div>
      </div>
    </section>
  );
}
