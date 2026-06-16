"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Star, Shield, Award } from "lucide-react";
import dynamic from "next/dynamic";
import gsap from "gsap";

const ToothSVG = dynamic(() => import("@/components/ui/ToothSVG"), { ssr: false });

const trust = [
  { Icon: Star,   label: "4.9★ Google Rating", sub: "847+ Reviews"   },
  { Icon: Shield, label: "15+ Years",           sub: "of Excellence"  },
  { Icon: Award,  label: "10,000+",             sub: "Happy Patients" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ delay: 0.15 })
        .fromTo(".hero-badge", { opacity:0, y:20 }, { opacity:1, y:0, duration:.6, ease:"power3.out" })
        .fromTo(".hero-h1",    { opacity:0, y:60 }, { opacity:1, y:0, duration:1.0, ease:"power4.out" }, "-=.3")
        .fromTo(".hero-p",     { opacity:0, y:30 }, { opacity:1, y:0, duration:.8, ease:"power3.out" }, "-=.55")
        .fromTo(".hero-btns",  { opacity:0, y:24 }, { opacity:1, y:0, duration:.7, ease:"power3.out" }, "-=.5")
        .fromTo(".hero-trust", { opacity:0, y:18 }, { opacity:1, y:0, duration:.6, ease:"power2.out" }, "-=.4");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={sectionRef}
      className="relative min-h-screen bg-white flex items-center overflow-hidden">

      {/* Bg blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-[#0EA5E9]/[.04] blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#0EA5E9]/[.03] blur-3xl" />
        {/* grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[.025]">
          <defs>
            <pattern id="g" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M60 0L0 0 0 60" fill="none" stroke="#0EA5E9" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#g)" />
        </svg>
      </div>

      {/* Two-column wrapper */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 pb-16
                      flex flex-col lg:flex-row items-center gap-10 lg:gap-6 min-h-screen">

        {/* ── LEFT TEXT — always ORDER 2 on mobile so tooth appears first ── */}
        <div ref={leftRef}
          className="w-full lg:w-1/2 flex flex-col items-start justify-center
                     order-2 lg:order-1 pb-10 lg:pb-0">

          <div className="hero-badge pill mb-6" style={{ opacity: 0 }}>
            <span className="pill-dot" />
            Lucknow&apos;s Most Trusted Dental Clinic
          </div>

          <div className="hero-h1" style={{ opacity: 0 }}>
            <h1 className="font-mont font-black text-[46px] sm:text-[56px] lg:text-[54px] xl:text-[66px]
                           leading-[1.03] tracking-tight text-[#0F172A] mb-5">
              Your{" "}
              <span className="relative inline-block">
                <span className="gt">Perfect</span>
                <svg className="absolute -bottom-1.5 left-0 w-full" viewBox="0 0 180 10" fill="none">
                  <path d="M2 8C45 2 135 2 178 8" stroke="#0EA5E9" strokeWidth="2.5"
                    strokeLinecap="round" opacity=".4"/>
                </svg>
              </span>
              <br/>Smile Starts<br/>
              <span className="text-[#0EA5E9]">Here.</span>
            </h1>
          </div>

          <div className="hero-p" style={{ opacity: 0 }}>
            <p className="font-inter text-[16px] text-[#64748B] leading-[1.8] max-w-[500px] mb-7">
              Award-winning dental care with cutting-edge technology. From implants to
              smile makeovers — experience dentistry that transforms lives, delivered
              with warmth and precision.
            </p>
          </div>

          <div className="hero-btns flex flex-wrap gap-4 mb-9" style={{ opacity: 0 }}>
            <button
              onClick={() => document.querySelector("#appointment")?.scrollIntoView({ behavior:"smooth" })}
              className="px-7 py-3.5 bg-[#0EA5E9] text-white rounded-full font-mont font-semibold
                         text-[15px] shadow-xl shadow-[#0EA5E9]/30 hover:bg-[#0284C7]
                         hover:scale-105 transition-all duration-300">
              Book Free Consultation
            </button>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-7 py-3.5 border-2 border-[#0F172A]/10
                         rounded-full font-mont font-semibold text-[15px] text-[#0F172A]
                         hover:border-[#0EA5E9] hover:text-[#0EA5E9] transition-all duration-300">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          <div className="hero-trust flex flex-wrap gap-5" style={{ opacity: 0 }}>
            {trust.map(({ Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0EA5E9]/[.08] flex items-center justify-center">
                  <Icon size={15} className="text-[#0EA5E9]" />
                </div>
                <div>
                  <div className="font-mont font-bold text-[13px] text-[#0F172A] leading-none">{label}</div>
                  <div className="font-inter text-[11px] text-[#64748B] mt-0.5">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT — 3D SVG Tooth ── ORDER 1 on mobile so it's on top ── */}
        <div className="w-full lg:w-1/2 order-1 lg:order-2 relative flex items-center justify-center"
             style={{ height: "clamp(320px, 48vw, 580px)", perspective: "900px" }}>

          {/* Outer glow blob */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[70%] h-[70%] rounded-full bg-[#0EA5E9]/[.07] blur-3xl" />
          </div>

          {/* Tooth */}
          <div className="relative w-[55%] max-w-[280px]" style={{ filter: "drop-shadow(0 20px 50px rgba(14,165,233,.22))" }}>
            <ToothSVG />
          </div>

          {/* Floating info badges */}
          <motion.div animate={{ y:[0,-9,0] }} transition={{ duration:3, repeat:Infinity, ease:"easeInOut" }}
            className="absolute top-6 right-4 sm:right-10 glass rounded-2xl px-4 py-3 shadow-xl z-10">
            <div className="font-inter text-[10px] text-[#64748B]">Latest Technology</div>
            <div className="font-mont font-bold text-[13px] text-[#0F172A]">3D Imaging</div>
          </motion.div>

          <motion.div animate={{ y:[0,9,0] }} transition={{ duration:3.5, repeat:Infinity, ease:"easeInOut", delay:.5 }}
            className="absolute bottom-10 left-2 sm:left-4 glass rounded-2xl px-4 py-3 shadow-xl z-10">
            <div className="font-inter text-[10px] text-[#64748B]">Pain-Free</div>
            <div className="font-mont font-bold text-[13px] text-[#0EA5E9]">Treatment</div>
          </motion.div>

          {/* Rating badge */}
          <motion.div animate={{ y:[0,-6,0] }} transition={{ duration:4, repeat:Infinity, ease:"easeInOut", delay:1 }}
            className="absolute bottom-6 right-4 sm:right-10 glass rounded-2xl px-4 py-3 shadow-xl z-10 flex items-center gap-2">
            <span className="text-yellow-400 text-sm">★★★★★</span>
            <div>
              <div className="font-mont font-bold text-[12px] text-[#0F172A]">4.9 / 5</div>
              <div className="font-inter text-[9px] text-[#64748B]">847 reviews</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <button onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior:"smooth" })}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5
                   text-[#64748B] hover:text-[#0EA5E9] transition-colors z-10">
        <span className="font-inter text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y:[0,6,0] }} transition={{ duration:1.4, repeat:Infinity }}>
          <ArrowDown size={15} />
        </motion.div>
      </button>
    </section>
  );
}
