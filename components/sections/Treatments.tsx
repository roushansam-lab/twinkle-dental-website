"use client";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const treatments = [
  { icon:"🦷", badge:"Most Popular", title:"Dental Implants",    tagline:"Permanent Tooth Replacement", desc:"Titanium implants that fuse with your jawbone for a lifetime of natural-looking, fully functional teeth. The gold standard in tooth replacement.", dur:"1–3 sessions", hi:"Lifetime warranty" },
  { icon:"⚕️", badge:"Pain-Free",    title:"Root Canal",         tagline:"Pain-Free Nerve Therapy",      desc:"Modern rotary endodontics with microscope-guided precision. Save your natural tooth comfortably — most patients report zero discomfort.",         dur:"1–2 sessions", hi:"99% success rate" },
  { icon:"✨", badge:"Quick Results", title:"Teeth Whitening",    tagline:"Instant Smile Brightening",    desc:"Professional-grade Zoom! whitening delivering up to 8 shades brighter in just 60 minutes. Safe, effective, and long-lasting results.",          dur:"60 minutes",   hi:"8 shades brighter" },
  { icon:"😁", badge:"Trending",     title:"Invisible Aligners", tagline:"Discreet Orthodontics",        desc:"Clear aligner therapy using advanced 3D modelling to straighten teeth invisibly. Removable, comfortable, and virtually undetectable.",           dur:"6–18 months",  hi:"100% transparent" },
  { icon:"💎", badge:"Premium",      title:"Porcelain Veneers",  tagline:"Instant Smile Makeover",       desc:"Ultra-thin porcelain shells bonded to your teeth for a flawless Hollywood smile. Custom-crafted for perfect shape, shade, and symmetry.",       dur:"2 sessions",   hi:"Hollywood smile" },
  { icon:"🎨", badge:"Full Makeover",title:"Smile Design",       tagline:"Complete Transformation",      desc:"Comprehensive digital smile design using DSD software. Preview your new smile before treatment begins — total confidence in your results.",       dur:"Custom plan",  hi:"Digital preview" },
];

function Card({ t, i }: { t: typeof treatments[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    gsap.to(el, {
      opacity:1, y:0, duration:.75, ease:"power3.out",
      delay: (i % 3) * .1,
      scrollTrigger:{ trigger:el, start:"top 88%", toggleActions:"play none none none" },
    });
  }, [i]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current!.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const rx = ((y - r.height/2) / r.height) * -7;
    const ry = ((x - r.width/2)  / r.width)  *  7;
    ref.current!.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
  };
  const onLeave = () => {
    ref.current!.style.transform = "perspective(900px) rotateX(0) rotateY(0) scale3d(1,1,1)";
  };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      className="tilt fu relative bg-white border border-[#E2E8F0] rounded-[22px] p-7 group
                 hover:shadow-2xl hover:shadow-[#0EA5E9]/10 hover:border-[#0EA5E9]/25
                 overflow-hidden cursor-pointer"
      style={{ opacity:0, transform:"translateY(48px)", transition:"transform .4s cubic-bezier(.16,1,.3,1), box-shadow .4s, border-color .4s" }}>
      {/* top accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300
                      bg-gradient-to-r from-[#0EA5E9] to-transparent" />
      {/* badge */}
      <div className="inline-flex px-3 py-1 rounded-full text-[11px] font-mont font-bold
                      bg-[#0EA5E9]/[.08] text-[#0EA5E9] mb-5">{t.badge}</div>
      <div className="text-4xl mb-4">{t.icon}</div>
      <h3 className="font-mont font-bold text-[19px] text-[#0F172A] mb-1">{t.title}</h3>
      <p className="font-mont font-semibold text-[11.5px] text-[#0EA5E9] tracking-wide uppercase mb-3">{t.tagline}</p>
      <p className="font-inter text-[13.5px] text-[#64748B] leading-[1.72] mb-5">{t.desc}</p>
      <div className="flex justify-between pt-4 border-t border-[#E2E8F0]">
        <div><div className="font-inter text-[10px] text-[#64748B]">Duration</div>
          <div className="font-mont font-semibold text-[12.5px] text-[#0F172A]">{t.dur}</div></div>
        <div className="text-right"><div className="font-inter text-[10px] text-[#64748B]">Highlight</div>
          <div className="font-mont font-semibold text-[12.5px] text-[#0EA5E9]">{t.hi}</div></div>
      </div>
      {/* hover arrow */}
      <div className="absolute bottom-6 right-6 w-8 h-8 bg-[#0EA5E9] rounded-full flex items-center justify-center
                      opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
        <ArrowRight size={14} className="text-white" />
      </div>
    </div>
  );
}

export default function Treatments() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".t-header .fu", ref.current!).forEach((el,i) => {
        gsap.to(el, { opacity:1, y:0, duration:.8, ease:"power3.out", delay: i*.1,
          scrollTrigger:{ trigger:el, start:"top 88%" } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="treatments" ref={ref} className="py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="t-header text-center max-w-2xl mx-auto mb-14">
          <div className="fu flex items-center justify-center gap-3 mb-5" style={{opacity:0,transform:"translateY(52px)"}}>
            <div className="w-7 h-[2px] bg-[#0EA5E9]"/><span className="font-mont font-bold text-[11px] text-[#0EA5E9] tracking-[.2em] uppercase">Our Treatments</span><div className="w-7 h-[2px] bg-[#0EA5E9]"/>
          </div>
          <h2 className="fu font-mont font-black text-[38px] lg:text-[48px] leading-[1.08] text-[#0F172A] mb-4" style={{opacity:0,transform:"translateY(52px)"}}>
            Complete Dental Care<br/>Under One <span className="gt">Roof</span>
          </h2>
          <p className="fu font-inter text-[15px] text-[#64748B] leading-[1.75]" style={{opacity:0,transform:"translateY(52px)"}}>
            From routine check-ups to complex smile transformations — our comprehensive
            range of services covers every aspect of your dental health.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {treatments.map((t,i) => <Card key={t.title} t={t} i={i} />)}
        </div>
        <div className="text-center mt-12">
          <button onClick={() => document.querySelector("#appointment")?.scrollIntoView({ behavior:"smooth" })}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#0EA5E9] text-white rounded-full
                       font-mont font-semibold text-[15px] shadow-xl shadow-[#0EA5E9]/25
                       hover:bg-[#0284C7] hover:scale-105 transition-all duration-300">
            Book a Consultation <ArrowRight size={16}/>
          </button>
        </div>
      </div>
    </section>
  );
}
