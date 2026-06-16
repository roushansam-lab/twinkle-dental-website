"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Phone, Mail, Clock, MapPin, Calendar, CheckCircle } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────── WHY US ─── */
const benefits = [
  { emoji:"🔬", title:"Digital Precision",     desc:"CBCT 3D scanning, digital X-rays, and CAD/CAM technology for millimetre-perfect treatment planning." },
  { emoji:"⚡", title:"Pain-Free Experience",  desc:"Advanced anaesthesia, topical numbing, and gentle touch protocols eliminate discomfort entirely." },
  { emoji:"🛡️", title:"Sterilization Assured", desc:"Hospital-grade autoclave sterilization and single-use disposables — your safety is non-negotiable." },
  { emoji:"❤️", title:"Patient-First Care",    desc:"Anxiety-management programs, comfort pillows, and a caring team that genuinely listens to you." },
  { emoji:"🕐", title:"Flexible Scheduling",   desc:"Early morning, evening, and weekend slots. Emergency dental care available 7 days a week." },
  { emoji:"🏆", title:"Award-Winning Team",    desc:"Multiple national & international awards for clinical excellence and patient satisfaction." },
  { emoji:"💳", title:"0% EMI Options",        desc:"Affordable payment plans, insurance billing assistance, and no-cost EMIs on all major cards." },
  { emoji:"📱", title:"Digital Records",       desc:"Access your X-rays and treatment history anytime through our secure patient portal." },
];

export function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".fu", ref.current!).forEach((el, i) => {
        gsap.to(el, { opacity:1, y:0, duration:.8, ease:"power3.out", delay: i*.07,
          scrollTrigger:{ trigger:el, start:"top 88%", toggleActions:"play none none none" } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="why-us" ref={ref} className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 items-start">
          {/* sticky left */}
          <div className="lg:sticky lg:top-28">
            <div className="fu flex items-center gap-3 mb-5" style={{opacity:0,transform:"translateY(52px)"}}>
              <div className="w-7 h-[2px] bg-[#0EA5E9]"/><span className="font-mont font-bold text-[11px] text-[#0EA5E9] tracking-[.2em] uppercase">Why Choose Us</span>
            </div>
            <h2 className="fu font-mont font-black text-[38px] lg:text-[46px] leading-[1.08] text-[#0F172A] mb-5" style={{opacity:0,transform:"translateY(52px)"}}>
              Why Lucknow<br/>Trusts <span className="gt">Twinkle</span><br/>Dental Care
            </h2>
            <p className="fu font-inter text-[15px] text-[#64748B] leading-[1.8] mb-7" style={{opacity:0,transform:"translateY(52px)"}}>
              Every detail has been designed around one question: what would make our patients feel truly cared for?
            </p>
            <div className="fu bg-[#0EA5E9] rounded-[24px] p-7 text-white" style={{opacity:0,transform:"translateY(52px)"}}>
              <div className="font-mont font-black text-[52px] leading-none">4.9<span className="text-[26px] ml-1">★</span></div>
              <div className="flex gap-0.5 my-2 text-lg">★★★★★</div>
              <div className="font-inter text-[13px] text-[#E0F2FE]">Average Google Rating</div>
              <div className="font-inter text-[13px] text-[#E0F2FE] mt-1">847+ verified patient reviews</div>
            </div>
          </div>
          {/* benefits grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {benefits.map((b, i) => (
              <div key={b.title} className="fu p-5 rounded-[18px] border border-[#E2E8F0] group
                hover:border-[#0EA5E9]/30 hover:bg-[#0EA5E9]/[.02] hover:shadow-lg hover:shadow-[#0EA5E9]/8 transition-all duration-350"
                style={{opacity:0,transform:"translateY(52px)"}}>
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{b.emoji}</div>
                <h3 className="font-mont font-bold text-[15px] text-[#0F172A] mb-2">{b.title}</h3>
                <p className="font-inter text-[13px] text-[#64748B] leading-[1.65]">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────── BEFORE/AFTER ─── */
const cases = [
  { treatment:"Smile Design",      dur:"3 weeks",  bClr:"#C8B8A8", aClr:"#DDEEFF", bEmoji:"😬", aEmoji:"😁", desc:"Complete smile makeover with veneers and gum contouring." },
  { treatment:"Teeth Whitening",   dur:"1 session", bClr:"#C9B89A", aClr:"#F0F8FF", bEmoji:"😐", aEmoji:"😄", desc:"8-shade brightening with Zoom! professional whitening." },
  { treatment:"Invisible Aligners",dur:"9 months",  bClr:"#B8A898", aClr:"#E8F4FD", bEmoji:"😬", aEmoji:"😃", desc:"Crowded teeth corrected to perfect alignment." },
  { treatment:"Dental Implants",   dur:"3 months",  bClr:"#C0AFA0", aClr:"#E0F2FE", bEmoji:"😶", aEmoji:"😁", desc:"Missing tooth replaced with a titanium implant." },
];

function BACard({ c, i }: { c: typeof cases[0]; i: number }) {
  const [pos, setPos] = useState(50);
  const [drag, setDrag] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const update = useCallback((cx: number) => {
    if (!wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    setPos(Math.max(5, Math.min(95, ((cx - r.left) / r.width) * 100)));
  }, []);

  return (
    <motion.div ref={ref}
      initial={{ opacity:0, y:40 }} animate={isInView ? { opacity:1, y:0 } : {}}
      transition={{ duration:.7, delay: i*.13 }}
      className="bg-white border border-[#E2E8F0] rounded-[22px] overflow-hidden">
      <div className="px-5 pt-5 flex items-center justify-between">
        <div><span className="font-mont font-bold text-[14px] text-[#0F172A]">{c.treatment}</span>
          <span className="font-inter text-[11px] text-[#64748B] ml-2">· {c.dur}</span></div>
        <div className="px-2.5 py-1 bg-[#0EA5E9]/[.08] rounded-full font-mont font-bold text-[10px] text-[#0EA5E9]">Real Patient</div>
      </div>
      {/* slider */}
      <div ref={wrapRef} className="ba-wrap h-48 mx-4 mt-4"
        onMouseDown={() => setDrag(true)}
        onMouseMove={e => { if(drag) update(e.clientX); }}
        onMouseUp={() => setDrag(false)} onMouseLeave={() => setDrag(false)}
        onTouchMove={e => update(e.touches[0].clientX)}>
        {/* after */}
        <div className="ba-after flex flex-col items-center justify-center"
          style={{ background:`linear-gradient(135deg,${c.aClr},#BAE6FD)` }}>
          <div className="text-5xl mb-1">{c.aEmoji}</div>
          <div className="font-mont font-bold text-[11px] text-[#0EA5E9]">After</div>
        </div>
        {/* before */}
        <div className="ba-before flex flex-col items-center justify-center"
          style={{ background:`linear-gradient(135deg,${c.bClr},#A89888)`, clipPath:`inset(0 ${100-pos}% 0 0)` }}>
          <div className="text-5xl mb-1">{c.bEmoji}</div>
          <div className="font-mont font-bold text-[11px] text-[#64748B]">Before</div>
        </div>
        {/* line */}
        <div className="ba-line" style={{ left:`${pos}%` }}>
          <div className="ba-handle">⇔</div>
        </div>
        <div className="absolute top-2.5 left-2.5 z-20 bg-[#0F172A]/60 text-white font-mont font-bold text-[9px] px-2 py-0.5 rounded-full">BEFORE</div>
        <div className="absolute top-2.5 right-2.5 z-20 bg-[#0EA5E9] text-white font-mont font-bold text-[9px] px-2 py-0.5 rounded-full">AFTER</div>
      </div>
      <p className="font-inter text-[12.5px] text-[#64748B] leading-[1.6] px-5 pb-5 pt-3">{c.desc}</p>
    </motion.div>
  );
}

export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section id="gallery" ref={ref} className="py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div initial={{opacity:0,y:20}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.6}}
            className="flex items-center justify-center gap-3 mb-5">
            <div className="w-7 h-[2px] bg-[#0EA5E9]"/>
            <span className="font-mont font-bold text-[11px] text-[#0EA5E9] tracking-[.2em] uppercase">Before & After</span>
            <div className="w-7 h-[2px] bg-[#0EA5E9]"/>
          </motion.div>
          <motion.h2 initial={{opacity:0,y:30}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.9,delay:.1}}
            className="font-mont font-black text-[38px] lg:text-[48px] leading-[1.08] text-[#0F172A] mb-4">
            Real Results, <span className="gt">Real Smiles</span>
          </motion.h2>
          <motion.p initial={{opacity:0,y:20}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.7,delay:.2}}
            className="font-inter text-[15px] text-[#64748B] leading-[1.75]">
            Drag the slider to reveal the transformation. Every case is a real patient — no filters.
          </motion.p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cases.map((c,i) => <BACard key={c.treatment} c={c} i={i}/>)}
        </div>
        <p className="text-center font-inter text-[11px] text-[#64748B] mt-8">
          * Individual results may vary. All cases treated at Twinkle Dental Care, Lucknow.
        </p>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────── DOCTOR ─── */
const creds = [
  { emoji:"🎓", label:"BDS, MDS (Prosthodontics)", sub:"King George Medical University, Lucknow" },
  { emoji:"🏅", label:"Fellowship – ICOI",          sub:"International Congress of Oral Implantologists" },
  { emoji:"⭐", label:"15+ Years Experience",       sub:"Specialist in Implants & Smile Design" },
  { emoji:"👥", label:"10,000+ Patients Treated",   sub:"Across Lucknow and NCR" },
];

export function Doctor() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section id="doctor" ref={ref} className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div initial={{opacity:0,x:-40}} animate={isInView?{opacity:1,x:0}:{}} transition={{duration:1,ease:[.16,1,.3,1]}}
            className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 bg-[#0EA5E9]/[.04] rounded-[36px]" />
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] bg-gradient-to-br from-[#E0F2FE] to-[#BAE6FD] flex flex-col items-center justify-center">
              <div className="text-[110px] leading-none mb-3">👩‍⚕️</div>
              <div className="font-mont font-bold text-[18px] text-[#0EA5E9]">Dr. Priya Sharma</div>
              <div className="font-inter text-[13px] text-[#64748B] mt-1">Chief Dental Surgeon</div>
            </div>
            <div className="absolute -bottom-3 -right-3 glass rounded-2xl px-5 py-4 shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 bg-[#0EA5E9] rounded-full flex items-center justify-center text-lg">⭐</div>
              <div>
                <div className="font-mont font-bold text-[14px] text-[#0F172A]">4.9 / 5.0</div>
                <div className="font-inter text-[11px] text-[#64748B]">Avg. patient rating</div>
              </div>
            </div>
          </motion.div>
          {/* Text side */}
          <div className="order-1 lg:order-2">
            <motion.div initial={{opacity:0,y:20}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.6}}
              className="flex items-center gap-3 mb-5">
              <div className="w-7 h-[2px] bg-[#0EA5E9]"/>
              <span className="font-mont font-bold text-[11px] text-[#0EA5E9] tracking-[.2em] uppercase">Meet the Doctor</span>
            </motion.div>
            <motion.h2 initial={{opacity:0,y:40}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.9,delay:.1}}
              className="font-mont font-black text-[38px] lg:text-[46px] leading-[1.08] text-[#0F172A] mb-3">
              Dr. Priya <span className="gt">Sharma</span>
            </motion.h2>
            <motion.p initial={{opacity:0}} animate={isInView?{opacity:1}:{}} transition={{duration:.6,delay:.2}}
              className="font-inter text-[13px] font-semibold text-[#0EA5E9] tracking-wide uppercase mb-5">
              BDS, MDS · Chief Dental Surgeon & Founder
            </motion.p>
            <motion.p initial={{opacity:0,y:20}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.7,delay:.25}}
              className="font-inter text-[15.5px] text-[#64748B] leading-[1.82] mb-4">
              With over 15 years of specialized experience in prosthodontics and implantology,
              Dr. Priya Sharma has transformed thousands of smiles across Lucknow. Her
              patient-first philosophy and meticulous clinical approach have made her one of
              the most sought-after dental specialists in Uttar Pradesh.
            </motion.p>
            <motion.p initial={{opacity:0,y:20}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.7,delay:.32}}
              className="font-inter text-[15.5px] text-[#64748B] leading-[1.82] mb-7">
              She regularly participates in international dental conferences and personally
              oversees every complex case at the clinic.
            </motion.p>
            <div className="space-y-3">
              {creds.map((c, i) => (
                <motion.div key={c.label}
                  initial={{opacity:0,x:20}} animate={isInView?{opacity:1,x:0}:{}}
                  transition={{duration:.5,delay:.38+i*.08}}
                  className="flex items-start gap-4 p-4 rounded-2xl border border-[#E2E8F0] hover:border-[#0EA5E9]/25 hover:bg-[#0EA5E9]/[.02] transition-all">
                  <div className="w-10 h-10 bg-[#0EA5E9]/[.08] rounded-xl flex items-center justify-center text-xl shrink-0">{c.emoji}</div>
                  <div>
                    <div className="font-mont font-semibold text-[14px] text-[#0F172A]">{c.label}</div>
                    <div className="font-inter text-[12px] text-[#64748B] mt-0.5">{c.sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────── TESTIMONIALS ─── */
const testimonials = [
  { name:"Anjali Verma",      role:"Marketing Executive", loc:"Gomti Nagar",   init:"AV", rating:5, text:"I had severe dental anxiety before coming here. Dr. Priya and her team were so gentle and patient. My root canal was completely pain-free! The clinic is spotless and the technology impressive.", treat:"Root Canal" },
  { name:"Rahul Srivastava",  role:"Business Owner",      loc:"Hazratganj",    init:"RS", rating:5, text:"Got my dental implants done here 2 years ago and they look completely natural. The team is incredibly professional and results exceeded my expectations. Worth every rupee!", treat:"Implants" },
  { name:"Prerna Gupta",      role:"Software Engineer",   loc:"Alambagh",      init:"PG", rating:5, text:"The invisible aligners transformed my smile in 8 months. Digital tracking and regular check-ups made the process seamless. Dr. Sharma is incredibly knowledgeable!", treat:"Aligners" },
  { name:"Vikash Tiwari",     role:"Doctor",              loc:"Indira Nagar",  init:"VT", rating:5, text:"As a fellow healthcare professional, I'm extremely particular about clinical standards. Twinkle Dental Care exceeds what I see in most multi-specialty hospitals.", treat:"Smile Design" },
  { name:"Kavita Mishra",     role:"Teacher",             loc:"Aliganj",       init:"KM", rating:5, text:"Teeth whitening results were absolutely stunning — went from noticeably stained teeth to a bright smile in just one session. Comfortable procedure and year-lasting results!", treat:"Whitening" },
  { name:"Suresh Pandey",     role:"Retired Officer",     loc:"Cantonment",    init:"SP", rating:5, text:"At 62, I was worried about full mouth rehabilitation. The team made everything so comfortable. My veneers look incredibly natural. People ask if these are my real teeth!", treat:"Veneers" },
];

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const next = () => { setDir(1);  setIdx(p => (p+1) % testimonials.length); };
  const prev = () => { setDir(-1); setIdx(p => (p-1+testimonials.length) % testimonials.length); };

  const visible = [testimonials[idx], testimonials[(idx+1)%6], testimonials[(idx+2)%6]];

  return (
    <section id="testimonials" ref={ref} className="py-28 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        {/* header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-5">
          <div>
            <motion.div initial={{opacity:0,y:20}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.6}}
              className="flex items-center gap-3 mb-4">
              <div className="w-7 h-[2px] bg-[#0EA5E9]"/>
              <span className="font-mont font-bold text-[11px] text-[#0EA5E9] tracking-[.2em] uppercase">Patient Stories</span>
            </motion.div>
            <motion.h2 initial={{opacity:0,y:30}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.9,delay:.1}}
              className="font-mont font-black text-[38px] lg:text-[48px] leading-[1.08] text-white">
              Smiles That Speak<br/><span className="gt">For Themselves</span>
            </motion.h2>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={prev} className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0F172A] transition-all"><ChevronLeft size={18}/></button>
            <span className="font-mont font-semibold text-white/40 text-[13px]">{idx+1} / 6</span>
            <button onClick={next} className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0F172A] transition-all"><ChevronRight size={18}/></button>
          </div>
        </div>
        {/* cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {visible.map((t, ci) => (
            <motion.div key={`${t.name}-${idx}`}
              initial={{opacity:0,x:dir*50,scale:.97}} animate={{opacity:1,x:0,scale:1}}
              transition={{duration:.45,delay:ci*.07,ease:[.16,1,.3,1]}}
              className="bg-white/[.06] border border-white/10 rounded-[22px] p-7 hover:bg-white/[.09] transition-all">
              <div className="flex gap-0.5 mb-4">
                {Array.from({length:t.rating}).map((_,i)=><Star key={i} size={13} className="text-yellow-400 fill-yellow-400"/>)}
              </div>
              <p className="font-inter text-[13.5px] text-white/75 leading-[1.75] mb-5 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3 pt-5 border-t border-white/10">
                <div className="w-10 h-10 bg-[#0EA5E9] rounded-full flex items-center justify-center font-mont font-bold text-[12px] text-white shrink-0">{t.init}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-mont font-semibold text-[13px] text-white">{t.name}</div>
                  <div className="font-inter text-[11px] text-white/45 mt-0.5">{t.role} · {t.loc}</div>
                </div>
                <div className="px-2.5 py-1 bg-[#0EA5E9]/15 rounded-full font-mont font-bold text-[10px] text-[#0EA5E9]">{t.treat}</div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 border border-white/20 rounded-full text-white/60 hover:text-white hover:border-white/40 transition-all font-inter text-[13px]">
            <svg width="16" height="16" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Read all 847+ Google Reviews
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────── APPOINTMENT ─── */
const treatments_list = ["General Check-up & Cleaning","Dental Implants","Root Canal Treatment","Teeth Whitening","Invisible Aligners","Porcelain Veneers","Smile Design","Emergency Dental Care","Other"];
const times = ["09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","02:00 PM","02:30 PM","03:00 PM","04:00 PM","05:00 PM","06:00 PM","07:00 PM"];

export function Appointment() {
  const [form, setForm] = useState({ name:"",phone:"",email:"",treatment:"",date:"",time:"",msg:"" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const ch = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>) =>
    setForm(p => ({...p, [e.target.name]: e.target.value}));

  const submit = async () => {
    if (!form.name||!form.phone||!form.treatment||!form.date) return;
    setLoading(true);
    await new Promise(r=>setTimeout(r,1400));
    setLoading(false); setDone(true);
  };

  const inputCls = "w-full pl-10 pr-4 py-3.5 border border-[#E2E8F0] rounded-xl font-inter text-[13.5px] text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/10 transition-all bg-white";
  const selCls   = "w-full px-4 py-3.5 border border-[#E2E8F0] rounded-xl font-inter text-[13.5px] text-[#0F172A] focus:outline-none focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/10 transition-all bg-white appearance-none";

  return (
    <section id="appointment" ref={ref} className="py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-14 items-start">
          {/* left info */}
          <div>
            <motion.div initial={{opacity:0,y:20}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.6}}
              className="flex items-center gap-3 mb-5">
              <div className="w-7 h-[2px] bg-[#0EA5E9]"/>
              <span className="font-mont font-bold text-[11px] text-[#0EA5E9] tracking-[.2em] uppercase">Book Appointment</span>
            </motion.div>
            <motion.h2 initial={{opacity:0,y:40}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.9,delay:.1}}
              className="font-mont font-black text-[38px] lg:text-[48px] leading-[1.08] text-[#0F172A] mb-5">
              Schedule Your<br/>Visit <span className="gt">Today</span>
            </motion.h2>
            <motion.p initial={{opacity:0,y:20}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.7,delay:.2}}
              className="font-inter text-[15px] text-[#64748B] leading-[1.8] mb-7">
              Book online in under 2 minutes. We confirm within 1 hour. First consultation is complimentary.
            </motion.p>
            <div className="space-y-3">
              {[
                { href:"tel:+919876543210", Icon:Phone, label:"Call Us Directly", val:"+91 98765 43210" },
                { href:"mailto:hello@twinkledentalcare.in", Icon:Mail, label:"Email Us", val:"hello@twinkledentalcare.in" },
                { href:"https://wa.me/919876543210", Icon:Phone, label:"WhatsApp", val:"Chat for quick booking" },
              ].map(({href,Icon,label,val},i) => (
                <motion.a key={label} href={href} target={href.startsWith("http")?"_blank":undefined} rel="noopener noreferrer"
                  initial={{opacity:0,x:-20}} animate={isInView?{opacity:1,x:0}:{}} transition={{duration:.5,delay:.3+i*.08}}
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#0EA5E9]/30 hover:shadow-md hover:shadow-[#0EA5E9]/8 transition-all group">
                  <div className="w-10 h-10 bg-[#0EA5E9]/[.08] rounded-xl flex items-center justify-center text-[#0EA5E9] group-hover:bg-[#0EA5E9] group-hover:text-white transition-all shrink-0">
                    <Icon size={15}/>
                  </div>
                  <div>
                    <div className="font-inter text-[11px] text-[#64748B]">{label}</div>
                    <div className="font-mont font-semibold text-[13.5px] text-[#0F172A]">{val}</div>
                  </div>
                </motion.a>
              ))}
            </div>
            <motion.div initial={{opacity:0}} animate={isInView?{opacity:1}:{}} transition={{duration:.7,delay:.6}}
              className="mt-6 p-5 bg-[#0EA5E9]/[.05] border border-[#0EA5E9]/12 rounded-2xl">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={14} className="text-[#0EA5E9]"/>
                <span className="font-mont font-semibold text-[13px] text-[#0F172A]">Clinic Hours</span>
              </div>
              {[["Mon – Sat","9:00 AM – 8:00 PM"],["Sunday","10:00 AM – 4:00 PM"],["Emergency","24/7 On-call"]].map(([d,t])=>(
                <div key={d} className="flex justify-between font-inter text-[13px] mb-1">
                  <span className="text-[#64748B]">{d}</span><span className="text-[#0F172A] font-medium">{t}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* right form */}
          <motion.div initial={{opacity:0,y:30}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.9,delay:.3}}
            className="bg-white rounded-[28px] p-8 shadow-xl shadow-[#0F172A]/5 border border-[#E2E8F0]">
            {done ? (
              <div className="flex flex-col items-center py-12 text-center">
                <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:"spring",duration:.6}}
                  className="w-20 h-20 bg-[#0EA5E9]/10 rounded-full flex items-center justify-center mb-5">
                  <CheckCircle size={38} className="text-[#0EA5E9]"/>
                </motion.div>
                <h3 className="font-mont font-bold text-[22px] text-[#0F172A] mb-3">Appointment Requested!</h3>
                <p className="font-inter text-[14px] text-[#64748B] leading-[1.7] max-w-sm">
                  Thank you, {form.name}! We&apos;ll confirm via SMS & WhatsApp within 1 hour.
                </p>
                <button onClick={()=>setDone(false)} className="mt-6 px-6 py-3 bg-[#0EA5E9] text-white rounded-full font-mont font-semibold text-[13px]">
                  Book Another
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-mont font-bold text-[21px] text-[#0F172A] mb-6">Fill Your Details</h3>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="relative"><span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]">👤</span><input name="name" placeholder="Full Name *" value={form.name} onChange={ch} className={inputCls}/></div>
                    <div className="relative"><span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]">📞</span><input name="phone" placeholder="Phone Number *" value={form.phone} onChange={ch} className={inputCls}/></div>
                  </div>
                  <div className="relative"><span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]">✉️</span><input name="email" type="email" placeholder="Email (optional)" value={form.email} onChange={ch} className={inputCls}/></div>
                  <div className="relative">
                    <select name="treatment" value={form.treatment} onChange={ch} className={selCls}>
                      <option value="">Select Treatment *</option>
                      {treatments_list.map(t=><option key={t}>{t}</option>)}
                    </select>
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none">▾</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="relative"><Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"/><input name="date" type="date" value={form.date} onChange={ch} min={new Date().toISOString().split("T")[0]} className={inputCls}/></div>
                    <div className="relative">
                      <select name="time" value={form.time} onChange={ch} className={selCls}>
                        <option value="">Preferred Time</option>
                        {times.map(t=><option key={t}>{t}</option>)}
                      </select>
                      <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none">▾</span>
                    </div>
                  </div>
                  <textarea name="msg" rows={3} placeholder="Any concerns or questions?" value={form.msg} onChange={ch}
                    className="w-full px-4 py-3.5 border border-[#E2E8F0] rounded-xl font-inter text-[13.5px] text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/10 transition-all resize-none" />
                  <button onClick={submit}
                    disabled={loading||!form.name||!form.phone||!form.treatment||!form.date}
                    className="w-full py-4 bg-[#0EA5E9] text-white rounded-xl font-mont font-bold text-[15px] shadow-lg shadow-[#0EA5E9]/25 hover:bg-[#0284C7] hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-300">
                    {loading ? (
                      <span className="flex items-center justify-center gap-3">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                        Booking Appointment…
                      </span>
                    ) : "Confirm Appointment →"}
                  </button>
                  <p className="text-center font-inter text-[11px] text-[#64748B]">🔒 Your details are private. No spam, ever.</p>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────── CONTACT ─── */
export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section id="contact" ref={ref} className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <motion.div initial={{opacity:0,y:20}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.6}}
            className="flex items-center justify-center gap-3 mb-5">
            <div className="w-7 h-[2px] bg-[#0EA5E9]"/>
            <span className="font-mont font-bold text-[11px] text-[#0EA5E9] tracking-[.2em] uppercase">Find Us</span>
            <div className="w-7 h-[2px] bg-[#0EA5E9]"/>
          </motion.div>
          <motion.h2 initial={{opacity:0,y:30}} animate={isInView?{opacity:1,y:0}:{}} transition={{duration:.9,delay:.1}}
            className="font-mont font-black text-[38px] lg:text-[48px] leading-[1.08] text-[#0F172A]">
            Visit Our <span className="gt">Clinic</span>
          </motion.h2>
        </div>
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-7">
          <div className="space-y-4">
            {[
              { Icon:MapPin, title:"Our Address",     lines:["12, Hazratganj, MG Road","Near GPO, Lucknow","Uttar Pradesh – 226001"], href:"https://maps.google.com", action:"Get Directions" },
              { Icon:Phone,  title:"Phone & WhatsApp",lines:["+91 98765 43210","+91 52245 67890"], href:"tel:+919876543210", action:"Call Now" },
              { Icon:Mail,   title:"Email Us",        lines:["hello@twinkledentalcare.in"], href:"mailto:hello@twinkledentalcare.in", action:"Send Email" },
              { Icon:Clock,  title:"Clinic Hours",    lines:["Mon–Sat: 9:00 AM – 8:00 PM","Sunday: 10:00 AM – 4:00 PM","Emergency: 24/7 On-call"] },
            ].map(({Icon,title,lines,href,action},i) => (
              <motion.div key={title}
                initial={{opacity:0,x:-20}} animate={isInView?{opacity:1,x:0}:{}} transition={{duration:.6,delay:.1+i*.1}}
                className="bg-[#F8FAFC] rounded-[18px] p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#0EA5E9]/10 rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-[#0EA5E9]"/>
                  </div>
                  <div>
                    <div className="font-mont font-semibold text-[13.5px] text-[#0F172A] mb-1.5">{title}</div>
                    {lines.map(l => <div key={l} className="font-inter text-[13px] text-[#64748B]">{l}</div>)}
                    {href && action && (
                      <a href={href} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-2 font-inter font-semibold text-[12px] text-[#0EA5E9] hover:underline">
                        {action} ↗
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{opacity:0,scale:.97}} animate={isInView?{opacity:1,scale:1}:{}} transition={{duration:1,delay:.3}}
            className="rounded-[26px] overflow-hidden shadow-xl border border-[#E2E8F0] relative"
            style={{height:"500px"}}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.48!2d80.9426!3d26.8466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd991f32b16b%3A0x93ccba8909978be7!2sHazratganj%2C%20Lucknow!5e0!3m2!1sen!2sin!4v1699900000000"
              width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="Twinkle Dental Care"/>
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xl rounded-[18px] px-4 py-3.5 shadow-xl border border-white/60 flex items-center gap-3">
              <div className="w-10 h-10 bg-[#0EA5E9] rounded-xl flex items-center justify-center shrink-0">
                <MapPin size={16} className="text-white"/>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-mont font-bold text-[13.5px] text-[#0F172A]">Twinkle Dental Care</div>
                <div className="font-inter text-[11.5px] text-[#64748B] truncate">12, Hazratganj, MG Road, Lucknow 226001</div>
              </div>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                className="px-3.5 py-2 bg-[#0EA5E9] text-white rounded-xl font-mont font-semibold text-[11.5px] whitespace-nowrap hover:bg-[#0284C7] transition-colors">
                Directions
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
