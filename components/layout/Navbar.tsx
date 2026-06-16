"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

const links = [
  { label: "About",        href: "#about"        },
  { label: "Treatments",   href: "#treatments"   },
  { label: "Why Us",       href: "#why-us"       },
  { label: "Gallery",      href: "#gallery"      },
  { label: "Doctor",       href: "#doctor"       },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact",      href: "#contact"      },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string) => {
    setMobileOpen(false);
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${
          scrolled ? "bg-white/95 backdrop-blur-xl shadow-[0_2px_24px_rgba(0,0,0,0.06)] py-3" : "py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-[#0EA5E9] flex items-center justify-center shadow-lg shadow-[#0EA5E9]/30 group-hover:scale-105 transition-transform">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C8.5 2 5 5.5 5 9c0 2.5 1 4.5 2.5 6L8 20a1 1 0 001 1h6a1 1 0 001-1l.5-5C18 13.5 19 11.5 19 9c0-3.5-3-7-7-7z"/>
              </svg>
            </div>
            <div>
              <div className="font-mont font-extrabold text-[15px] tracking-tight text-[#0F172A] leading-tight">
                Twinkle <span className="text-[#0EA5E9]">Dental</span>
              </div>
              <div className="text-[9px] font-inter font-medium tracking-[.16em] text-[#64748B] uppercase leading-none">
                Care · Lucknow
              </div>
            </div>
          </button>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-6 list-none m-0 p-0">
            {links.map(l => (
              <li key={l.label}>
                <button onClick={() => go(l.href)}
                  className="font-inter text-[13px] font-medium text-[#64748B] hover:text-[#0EA5E9] transition-colors relative group">
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#0EA5E9] group-hover:w-full transition-all duration-300" />
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+919876543210"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#E2E8F0] text-[#0F172A] text-[13px] font-medium hover:border-[#0EA5E9] hover:text-[#0EA5E9] transition-all">
              <Phone size={13} /> +91 98765 43210
            </a>
            <button onClick={() => go("#appointment")}
              className="px-5 py-2.5 rounded-full bg-[#0EA5E9] text-white font-mont font-semibold text-[13px] shadow-lg shadow-[#0EA5E9]/25 hover:bg-[#0284C7] hover:scale-105 transition-all">
              Book Appointment
            </button>
          </div>

          {/* Mobile burger */}
          <button className="lg:hidden p-2 text-[#0F172A]" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 bg-white/98 backdrop-blur-2xl flex flex-col pt-24 px-8 pb-10"
          >
            <div className="flex flex-col gap-5 mb-10">
              {links.map((l, i) => (
                <motion.button key={l.label}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.055 }}
                  onClick={() => go(l.href)}
                  className="text-left font-mont text-3xl font-bold text-[#0F172A] hover:text-[#0EA5E9] transition-colors">
                  {l.label}
                </motion.button>
              ))}
            </div>
            <a href="tel:+919876543210"
              className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-[#E2E8F0] font-inter font-medium text-[#0F172A] mb-3">
              <Phone size={18} /> +91 98765 43210
            </a>
            <button onClick={() => go("#appointment")}
              className="px-6 py-4 bg-[#0EA5E9] text-white rounded-2xl font-mont font-semibold text-lg shadow-lg shadow-[#0EA5E9]/30">
              Book Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
