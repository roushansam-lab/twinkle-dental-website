"use client";
import { useEffect, useRef } from "react";

export default function ToothSVG() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    let mx = 0, my = 0;
    const onMove = (e: MouseEvent | TouchEvent) => {
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      const y = "touches" in e ? e.touches[0].clientY : e.clientY;
      mx = (x / window.innerWidth - 0.5) * 14;
      my = (y / window.innerHeight - 0.5) * 8;
      svg.style.transform = `rotateY(${mx}deg) rotateX(${-my}deg)`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 320 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="tooth-anim w-full h-full"
      style={{ transformStyle: "preserve-3d", transition: "transform 0.15s ease-out", maxHeight: "500px" }}
      aria-hidden="true"
    >
      <defs>
        {/* Main enamel gradient — ivory white with blue tint */}
        <linearGradient id="enamel" x1="60" y1="40" x2="260" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#F0F6FF" />
          <stop offset="70%" stopColor="#DDEEFF" />
          <stop offset="100%" stopColor="#C8DFF5" />
        </linearGradient>
        {/* Side shading gradient */}
        <linearGradient id="enamelSide" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#B8D0EC" />
          <stop offset="100%" stopColor="#D8EEFF" />
        </linearGradient>
        {/* Root gradient — ivory */}
        <linearGradient id="rootG" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#DEC9A0" />
          <stop offset="100%" stopColor="#C4A878" />
        </linearGradient>
        {/* Cusp gradient */}
        <radialGradient id="cuspG" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#EAF4FF" />
          <stop offset="100%" stopColor="#C5DDEF" />
        </radialGradient>
        {/* Specular glint */}
        <radialGradient id="glint" cx="30%" cy="25%" r="55%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        {/* Outer glow */}
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        {/* Soft drop shadow */}
        <filter id="shadow" x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#0EA5E9" floodOpacity="0.18" />
        </filter>
        {/* Inner shadow for depth */}
        <filter id="innerDepth">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <clipPath id="crownClip">
          <path d="M62 52 Q62 32 88 28 L232 28 Q258 32 258 52 L258 195 Q258 215 238 218 L82 218 Q62 215 62 195 Z" />
        </clipPath>
      </defs>

      {/* ── DROP SHADOW GLOW ── */}
      <ellipse cx="160" cy="385" rx="92" ry="14" fill="rgba(14,165,233,0.13)" />
      <ellipse cx="160" cy="382" rx="60" ry="8"  fill="rgba(14,165,233,0.09)" />

      {/* ── ROOTS ── */}
      {/* Left root */}
      <path d="M108 215 Q100 250 92 295 Q88 318 95 330 Q100 340 110 332 Q118 322 120 290 L126 215 Z"
        fill="url(#rootG)" stroke="#B89860" strokeWidth="1" />
      {/* Middle root */}
      <path d="M147 215 Q145 255 143 298 Q141 322 150 334 Q158 344 168 334 Q177 322 175 298 L173 215 Z"
        fill="url(#rootG)" stroke="#B89860" strokeWidth="1" />
      {/* Right root */}
      <path d="M194 215 L200 290 Q202 322 210 332 Q218 342 226 330 Q234 318 228 295 Q220 250 212 215 Z"
        fill="url(#rootG)" stroke="#B89860" strokeWidth="1" />

      {/* ── CROWN BODY ── */}
      <path
        d="M62 52 Q62 28 88 25 L232 25 Q258 28 258 52 L258 195 Q258 220 238 222 L82 222 Q62 220 62 195 Z"
        fill="url(#enamel)"
        stroke="rgba(180,210,240,0.6)"
        strokeWidth="1.5"
        filter="url(#shadow)"
      />

      {/* Left face shading */}
      <path d="M62 52 Q62 28 88 25 L88 222 L82 222 Q62 220 62 195 Z"
        fill="rgba(140,185,225,0.22)" />
      {/* Bottom rim shading */}
      <path d="M82 210 L238 210 Q256 210 258 195 L258 222 L82 222 Q62 220 62 195 L62 210 Z"
        fill="rgba(120,170,215,0.15)" />

      {/* ── OCCLUSAL SURFACE DETAIL ── */}
      {/* Central fossa groove */}
      <path d="M120 105 Q140 95 160 100 Q180 95 200 105 Q195 125 160 132 Q125 125 120 105 Z"
        fill="rgba(100,160,210,0.10)" stroke="rgba(100,160,210,0.25)" strokeWidth="1" />
      {/* Cross grooves */}
      <line x1="160" y1="58" x2="160" y2="195" stroke="rgba(140,190,230,0.18)" strokeWidth="2" strokeLinecap="round" />
      <line x1="72" y1="128" x2="248" y2="128" stroke="rgba(140,190,230,0.18)" strokeWidth="2" strokeLinecap="round" />

      {/* ── CUSPS ── */}
      {/* Mesio-buccal cusp */}
      <ellipse cx="105" cy="72" rx="32" ry="38" fill="url(#cuspG)"
        stroke="rgba(160,205,240,0.5)" strokeWidth="1" />
      {/* Disto-buccal cusp */}
      <ellipse cx="215" cy="72" rx="32" ry="38" fill="url(#cuspG)"
        stroke="rgba(160,205,240,0.5)" strokeWidth="1" />
      {/* Mesio-lingual cusp */}
      <ellipse cx="108" cy="175" rx="28" ry="32" fill="url(#cuspG)"
        stroke="rgba(160,205,240,0.5)" strokeWidth="1" />
      {/* Disto-lingual cusp */}
      <ellipse cx="212" cy="175" rx="28" ry="32" fill="url(#cuspG)"
        stroke="rgba(160,205,240,0.5)" strokeWidth="1" />
      {/* Central cusp */}
      <ellipse cx="160" cy="123" rx="22" ry="26" fill="url(#cuspG)"
        stroke="rgba(160,205,240,0.4)" strokeWidth="1" />

      {/* ── CUSP INNER DEPTH (dark grooves) ── */}
      <path d="M132 95 Q160 88 188 95" stroke="rgba(100,150,200,0.25)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M132 158 Q160 150 188 158" stroke="rgba(100,150,200,0.25)" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* ── SPECULAR GLINT on main cusps ── */}
      <ellipse cx="97" cy="56" rx="14" ry="10" fill="url(#glint)" />
      <ellipse cx="207" cy="56" rx="14" ry="10" fill="url(#glint)" />
      <ellipse cx="100" cy="163" rx="10" ry="8" fill="url(#glint)" />
      <ellipse cx="204" cy="163" rx="10" ry="8" fill="url(#glint)" />
      {/* Small glint — central */}
      <ellipse cx="153" cy="110" rx="9" ry="7" fill="url(#glint)" />

      {/* ── CROWN EDGE HIGHLIGHT ── */}
      <path d="M75 52 Q75 38 90 35 L230 35 Q245 38 245 52 L245 65"
        stroke="rgba(255,255,255,0.7)" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* ── BLUE ACCENT RING at base ── */}
      <path d="M70 215 Q70 228 85 230 L235 230 Q250 228 250 215"
        stroke="#0EA5E9" strokeWidth="2" fill="none" opacity="0.25" />

      {/* ── DECORATIVE DOTS (enamel texture) ── */}
      {[
        [95,100],[125,80],[155,68],[185,80],[215,100],
        [95,155],[125,175],[155,183],[185,175],[215,155],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2" fill="rgba(180,215,245,0.4)" />
      ))}
    </svg>
  );
}
