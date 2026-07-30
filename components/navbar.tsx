"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/logo";
import { trackCtaClick } from "@/lib/analytics";

const LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#results", label: "Results" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-3 pt-2.5 sm:px-4 sm:pt-3 md:px-6"
      >
        <div
          className="pointer-events-auto mx-auto grid h-16 w-full max-w-[920px] grid-cols-[1fr_auto] items-center gap-3 rounded-full border px-4 sm:h-[66px] sm:px-5 md:max-w-[960px] md:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-7 xl:px-8"
          style={{
            background: "rgba(9, 9, 11, 0.55)",
            borderColor: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(20px) saturate(140%)",
            WebkitBackdropFilter: "blur(20px) saturate(140%)",
            boxShadow:
              "0 8px 28px rgba(0, 0, 0, 0.32), 0 0 0 1px rgba(5, 150, 105,0.08), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
        >
          {/* Left — logo */}
          <div className="flex min-w-0 items-center justify-start">
            <Logo size="sm" className="md:hidden" />
            <Logo size="md" className="hidden md:inline-flex" />
          </div>

          {/* Center — nav links (true center on lg+) */}
          <nav className="hidden items-center justify-center gap-7 lg:flex xl:gap-9">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="whitespace-nowrap text-[14px] font-medium text-[#A8B2C4] transition-colors duration-150 hover:text-white xl:text-[15px]"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right — CTA + mobile menu */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <Link
              href="/#contact"
              onClick={() => trackCtaClick("nav_get_free_audit")}
              className="nav-audit-btn hidden items-center rounded-full border px-5 py-2 text-[13px] font-semibold transition-all duration-200 sm:inline-flex md:px-6 md:py-2.5 md:text-[14px]"
              style={{
                borderColor: "rgba(52, 211, 153, 0.55)",
                color: "#34D399",
                background: "rgba(5, 150, 105, 0.06)",
                boxShadow:
                  "0 0 0 1px rgba(16, 185, 129, 0.12), 0 0 14px rgba(16, 185, 129, 0.22), inset 0 0 12px rgba(16, 185, 129, 0.06)",
              }}
            >
              Get Free Audit
            </Link>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              data-hover
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
            >
              <span
                className="block h-[2px] w-[18px] bg-text-primary transition-transform duration-300"
                style={{ transform: open ? "rotate(45deg) translate(4px,4px)" : "none" }}
              />
              <span
                className="block h-[2px] w-[18px] bg-text-primary transition-transform duration-300"
                style={{ transform: open ? "rotate(-45deg) translate(4px,-4px)" : "none" }}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{
              background: "rgba(5,7,15,0.97)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <nav className="flex h-full flex-col items-center justify-center gap-6 pt-16">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-[28px] font-bold text-text-primary"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: LINKS.length * 0.06 }}
                className="mt-4"
              >
                <Link
                  href="/#contact"
                  onClick={() => {
                    trackCtaClick("nav_mobile_get_free_audit");
                    setOpen(false);
                  }}
                  className="nav-audit-btn inline-flex items-center rounded-full border px-5 py-2.5 text-[15px] font-semibold transition-all duration-200"
                  style={{
                    borderColor: "rgba(52, 211, 153, 0.55)",
                    color: "#34D399",
                    background: "rgba(5, 150, 105, 0.06)",
                    boxShadow:
                      "0 0 0 1px rgba(16, 185, 129, 0.12), 0 0 14px rgba(16, 185, 129, 0.22), inset 0 0 12px rgba(16, 185, 129, 0.06)",
                  }}
                >
                  Get Free Audit
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
