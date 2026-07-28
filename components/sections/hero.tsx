"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "framer-motion";
import { HeroNetworkAccents } from "@/components/hero-network-accents";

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
  { target: 50, suffix: "+", label: "Models Deployed", accent: "violet", Icon: IconCube },
  { target: 10, suffix: "M+", label: "Data Points Processed", accent: "cyan", Icon: IconDatabase },
  { target: 99, suffix: "%", label: "Average Accuracy", accent: "violet", Icon: IconTarget },
  { target: 5, suffix: "d", label: "Average Delivery", accent: "cyan", Icon: IconBolt },
];

function IconCube() {
  return (
    <svg className="h-[22px] w-[22px] sm:h-6 sm:w-6 md:h-7 md:w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 12 20 7M12 12v9.5M12 12 4 7" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function IconDatabase() {
  return (
    <svg className="h-[22px] w-[22px] sm:h-6 sm:w-6 md:h-7 md:w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <ellipse cx="12" cy="6" rx="7" ry="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function IconTarget() {
  return (
    <svg className="h-[22px] w-[22px] sm:h-6 sm:w-6 md:h-7 md:w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    </svg>
  );
}

function IconBolt() {
  return (
    <svg className="h-[22px] w-[22px] sm:h-6 sm:w-6 md:h-7 md:w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13L13 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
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
    let cleanup = () => {};
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled || !ref.current) return;
      const obj = { v: 0 };
      const tween = gsap.to(obj, {
        v: target,
        duration: 1.4,
        ease: "power3.out",
        onUpdate: () => {
          if (ref.current) ref.current.textContent = Math.round(obj.v).toString() + suffix;
        },
      });
      cleanup = () => tween.kill();
    }, delayMs);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanup();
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
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setShowSpline(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section
      id="hero"
      className="hero-container relative overflow-hidden"
      style={{ background: "#05070F", minHeight: "100svh" }}
    >
      <div
        className="hero-blob"
        style={{
          width: 620,
          height: 620,
          top: "8%",
          left: "55%",
          background: "radial-gradient(circle, rgba(0,229,255,0.14) 0%, rgba(0,229,255,0) 70%)",
        }}
      />
      <div
        className="hero-blob"
        style={{
          width: 520,
          height: 520,
          bottom: "12%",
          right: "4%",
          background: "radial-gradient(circle, rgba(123,97,255,0.11) 0%, rgba(123,97,255,0) 72%)",
        }}
      />
      <div className="hero-dot-grid" />

      {showSpline && (
        <Suspense fallback={null}>
          <SplineHero />
        </Suspense>
      )}

      <HeroNetworkAccents />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1200px] items-center px-4 sm:px-5 md:px-6">
        <div className="relative w-full pt-[100px] pb-10 sm:pt-[120px]">
          <div className="relative mx-auto w-full max-w-[760px] text-center">
          {/* Soft scrim so globe lines don't cut through copy */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[8%] z-0 h-[78%] w-[min(100%,720px)] -translate-x-1/2"
            style={{
              background:
                "radial-gradient(ellipse 58% 60% at 50% 42%, rgba(5,7,15,0.9) 0%, rgba(5,7,15,0.55) 48%, rgba(5,7,15,0) 78%)",
            }}
          />
          <div className="relative z-[1]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border px-4 py-2 text-[11px] tracking-[0.06em] sm:mb-7 sm:px-5 sm:text-[12px]"
            style={{
              background: "rgba(8,14,28,0.85)",
              borderColor: "rgba(0,180,220,0.28)",
              color: "#C8D0E0",
              fontWeight: 500,
            }}
          >
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full"
              style={{
                background: "#00B4FF",
                boxShadow: "0 0 8px rgba(0,180,255,0.65)",
              }}
            />
            <span className="truncate uppercase">
              AI Engineering Team · 50+ Projects Delivered
            </span>
          </motion.div>

          <h1
            className="mx-auto w-full max-w-full text-center font-display font-bold"
            style={{
              fontSize: "clamp(26px, 7.2vw, 68px)",
              lineHeight: 1.15,
              letterSpacing: "-0.035em",
            }}
          >
            <HeadlineWords
              text="AI Systems That"
              delay={0.25}
              className="block whitespace-nowrap text-center"
              wordStyle={{ color: "#FFFFFF" }}
            />
            <span className="block whitespace-nowrap text-center">
              <HeadlineWords
                text="Deliver"
                delay={0.7}
                wordClassName="hero-heading-gradient"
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
            className="mx-auto mt-5 px-1 sm:mt-6"
            style={{
              fontFamily: "var(--font-body), sans-serif",
              fontWeight: 400,
              fontSize: "clamp(15px, 3.6vw, 21px)",
              lineHeight: 1.7,
              color: "#B7C0D4",
              maxWidth: 640,
              textShadow: "0 1px 18px rgba(5,7,15,0.95), 0 0 2px rgba(5,7,15,0.9)",
            }}
          >
            End-to-end AI software — chatbots, automation, data platforms, and custom systems built by engineers for measurable business outcomes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <Link
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-8 py-[15px] text-[15px] font-semibold text-white transition-opacity duration-200 hover:opacity-90 sm:w-auto sm:text-[16px]"
              style={{
                background: "linear-gradient(90deg, #00E5FF 0%, #7B61FF 100%)",
                boxShadow: "0 8px 28px rgba(0,229,255,0.18), 0 4px 18px rgba(123,97,255,0.16)",
              }}
            >
              Start a Project
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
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
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border px-8 py-[15px] text-[15px] font-semibold text-white transition-colors duration-200 hover:border-[rgba(123,97,255,0.55)] hover:bg-[rgba(123,97,255,0.06)] sm:w-auto sm:text-[16px]"
              style={{
                borderColor: "rgba(123,97,255,0.35)",
                background: "transparent",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
                <circle cx="11" cy="11" r="10" stroke="#C4B5FF" strokeWidth="1.4" />
                <path d="M9 7.6v6.8l6-3.4-6-3.4Z" fill="#C4B5FF" />
              </svg>
              View Case Studies
            </Link>
          </motion.div>
          </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="relative z-[1] mt-10 w-full border-t pb-4 pt-8 sm:mt-12 sm:pt-9"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            <div className="hero-stats grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-y-6 md:grid-cols-4 md:gap-0">
              {STATS.map((s, i) => {
                const isCyan = s.accent === "cyan";
                const accent = isCyan ? "var(--accent-cyan)" : "var(--accent-violet)";
                const tint = isCyan ? "rgba(0,229,255,0.08)" : "rgba(123,97,255,0.08)";
                const ring = isCyan ? "rgba(0,229,255,0.22)" : "rgba(123,97,255,0.22)";

                return (
                  <div
                    key={s.label}
                    className="hero-stat flex items-center justify-center gap-3.5 px-3 py-1 sm:gap-4 sm:justify-start md:justify-center md:px-4 lg:gap-4 lg:px-6"
                  >
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full sm:h-16 sm:w-16 md:h-[68px] md:w-[68px]"
                      style={{
                        color: accent,
                        background: tint,
                        border: `1px solid ${ring}`,
                        boxShadow: isCyan
                          ? "0 0 20px rgba(0,229,255,0.12)"
                          : "0 0 20px rgba(123,97,255,0.12)",
                      }}
                    >
                      <s.Icon />
                    </div>
                    <div className="min-w-0 text-left">
                      <div
                        className="font-display font-bold tabular-nums"
                        style={{
                          fontSize: "clamp(26px, 3.4vw, 36px)",
                          color: "#FFFFFF",
                          lineHeight: 1.05,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        <CountUp target={s.target} suffix={s.suffix} delayMs={1000 + i * 120} />
                      </div>
                      <div
                        className="mt-1 text-[12px] leading-snug tracking-[0.2px] sm:text-[13px]"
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
        </div>
      </div>

      <motion.div
        animate={{ opacity: showScroll ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        aria-hidden
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:bottom-8 sm:flex"
      >
        <span
          className="text-[10px] uppercase"
          style={{ letterSpacing: "2px", color: "var(--text-muted)", fontWeight: 400 }}
        >
          scroll
        </span>
        <div className="scroll-line" />
      </motion.div>
    </section>
  );
}
