"use client";
import { useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const checks = [
  "State-of-the-art 3D imaging & digital X-rays",
  "Painless procedures with latest anaesthesia techniques",
  "International-standard sterilization protocols",
  "Same-day emergency dental care available",
  "Flexible payment plans & insurance support",
  "Child-friendly, anxiety-free environment",
];

const stats = [
  { n: "15+",  l: "Years of Excellence" },
  { n: "10K+", l: "Happy Patients"      },
  { n: "50+",  l: "Awards Won"          },
  { n: "6",    l: "Specializations"     },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".fu", ref.current!).forEach((el, i) => {
        gsap.to(el, {
          opacity: 1, y: 0, duration: .85, ease: "power3.out", delay: i * .08,
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <div className="fu flex items-center gap-3 mb-5">
              <div className="w-7 h-[2px] bg-[#0EA5E9]" />
              <span className="font-mont font-bold text-[11px] text-[#0EA5E9] tracking-[.2em] uppercase">About Us</span>
            </div>
            <h2 className="fu font-mont font-black text-[38px] lg:text-[48px] leading-[1.08] text-[#0F172A] mb-5">
              Where Science Meets<br/>the Art of{" "}
              <span className="gt">Beautiful Smiles</span>
            </h2>
            <p className="fu font-inter text-[15.5px] text-[#64748B] leading-[1.82] mb-4">
              Founded in 2009, Twinkle Dental Care has been Lucknow&apos;s beacon of
              dental excellence. Our team of internationally trained specialists combines
              clinical precision with a genuine passion for patient wellness — ensuring
              every visit is comfortable and every outcome is outstanding.
            </p>
            <p className="fu font-inter text-[15.5px] text-[#64748B] leading-[1.82] mb-7">
              We invest continuously in the latest dental technology — from CBCT 3D
              scanners to CAD/CAM same-day crowns — so our patients always receive
              the best care modern dentistry can offer.
            </p>
            <div className="fu space-y-3">
              {checks.map(c => (
                <div key={c} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-[#0EA5E9] mt-0.5 shrink-0" />
                  <span className="font-inter text-[14px] text-[#0F172A]/80">{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right card */}
          <div className="fu relative">
            <div className="bg-[#F8FAFC] rounded-[28px] p-9 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-56 h-56 bg-[#0EA5E9]/[.05] rounded-full -translate-y-1/3 translate-x-1/3" />
              <div className="relative z-10 mb-8">
                <div className="font-mont font-black text-5xl text-[#0EA5E9] leading-none mb-1">&ldquo;</div>
                <p className="font-mont font-semibold text-[19px] text-[#0F172A] leading-[1.5] mb-3">
                  Our mission is simple — to make every patient smile brighter than when they walked in.
                </p>
                <p className="font-inter text-[13px] text-[#64748B]">
                  — Dr. Priya Sharma, Founder & Chief Dental Surgeon
                </p>
              </div>
              <div className="relative z-10 grid grid-cols-2 gap-4">
                {stats.map(s => (
                  <div key={s.n} className="bg-white rounded-2xl p-5 shadow-sm">
                    <div className="font-mont font-black text-[30px] text-[#0EA5E9] leading-none mb-1">{s.n}</div>
                    <div className="font-inter text-[12px] text-[#64748B]">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* accent chip */}
            <div className="absolute -bottom-4 -left-4 bg-[#0EA5E9] rounded-2xl px-5 py-4 shadow-2xl shadow-[#0EA5E9]/35">
              <div className="font-mont font-black text-white text-2xl leading-none">100%</div>
              <div className="font-inter text-[11px] text-[#E0F2FE] mt-1">Patient Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
