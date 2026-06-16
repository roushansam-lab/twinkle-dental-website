"use client";
import { useEffect } from "react";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

// ── Lenis smooth scroll ──
async function initLenis() {
  const { default: Lenis } = await import("@studio-freight/lenis");
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ duration: 1.35, easing: t => Math.min(1, 1.001 - Math.pow(2, -10*t)), smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export default function ClientShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let lenis: Awaited<ReturnType<typeof initLenis>> | null = null;
    initLenis().then(l => { lenis = l; });

    // ── Custom cursor ──
    const dot  = document.getElementById("c-dot");
    const ring = document.getElementById("c-ring");
    if (!dot || !ring) return;
    let mx = 0, my = 0, rx = 0, ry = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      gsap.to(dot, { x: mx, y: my, duration: .1 });
    };
    const raf = () => {
      rx += (mx - rx) * .12; ry += (my - ry) * .12;
      gsap.set(ring, { x: rx, y: ry });
      requestAnimationFrame(raf);
    };
    document.addEventListener("mousemove", onMove, { passive: true });
    const rafId = requestAnimationFrame(raf);

    const hoverables = document.querySelectorAll("a,button,.tilt");
    const addBig  = () => ring.classList.add("big");
    const rmBig   = () => ring.classList.remove("big");
    hoverables.forEach(el => { el.addEventListener("mouseenter", addBig); el.addEventListener("mouseleave", rmBig); });

    // ── Particles ──
    const container = document.body;
    const particles: HTMLDivElement[] = [];
    for (let i = 0; i < 18; i++) {
      const p = document.createElement("div");
      const s = Math.random() * 5 + 2;
      p.className = "pt";
      p.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;bottom:-20px;background:rgba(14,165,233,${Math.random()*.28+.05});animation-duration:${Math.random()*14+10}s;animation-delay:${Math.random()*12}s;pointer-events:none;z-index:0;`;
      container.appendChild(p);
      particles.push(p);
    }

    return () => {
      lenis?.destroy();
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      hoverables.forEach(el => { el.removeEventListener("mouseenter", addBig); el.removeEventListener("mouseleave", rmBig); });
      particles.forEach(p => p.remove());
    };
  }, []);

  return (
    <>
      {/* Cursor elements */}
      <div id="c-dot" />
      <div id="c-ring" />

      {children}

      {/* Sticky CTA buttons */}
      <div className="fixed bottom-6 right-5 z-50 flex flex-col gap-3">
        <motion.a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
          initial={{ scale:0, opacity:0 }} animate={{ scale:1, opacity:1 }}
          transition={{ delay:2.2, type:"spring" }}
          whileHover={{ scale:1.12 }}
          className="w-[50px] h-[50px] rounded-full bg-[#25D366] flex items-center justify-center shadow-xl shadow-[#25D366]/35"
          aria-label="WhatsApp">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </motion.a>
        <motion.a href="tel:+919876543210"
          initial={{ scale:0, opacity:0 }} animate={{ scale:1, opacity:1 }}
          transition={{ delay:2.4, type:"spring" }}
          whileHover={{ scale:1.12 }}
          className="w-[50px] h-[50px] rounded-full bg-[#0EA5E9] flex items-center justify-center shadow-xl shadow-[#0EA5E9]/35 text-white"
          aria-label="Call">
          <Phone size={21}/>
        </motion.a>
      </div>
    </>
  );
}
