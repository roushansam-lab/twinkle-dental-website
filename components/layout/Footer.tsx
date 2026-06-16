"use client";
import { Phone, Mail, MapPin, ArrowUp } from "lucide-react";

const quickLinks = ["About Us","Treatments","Why Choose Us","Before & After","Meet the Doctor","Testimonials","Book Appointment"];
const sectionIds = ["#about","#treatments","#why-us","#gallery","#doctor","#testimonials","#appointment"];
const treatList  = ["Dental Implants","Root Canal","Teeth Whitening","Invisible Aligners","Veneers","Smile Design"];

export default function Footer() {
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior:"smooth" });

  return (
    <footer className="bg-[#0F172A] text-white pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-10 mb-12">
          {/* brand */}
          <div>
            <button onClick={() => window.scrollTo({ top:0, behavior:"smooth" })}
              className="flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 bg-[#0EA5E9] rounded-xl flex items-center justify-center shadow-lg shadow-[#0EA5E9]/30 group-hover:scale-105 transition-transform">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2C8.5 2 5 5.5 5 9c0 2.5 1 4.5 2.5 6L8 20a1 1 0 001 1h6a1 1 0 001-1l.5-5C18 13.5 19 11.5 19 9c0-3.5-3-7-7-7z"/>
                </svg>
              </div>
              <div>
                <div className="font-mont font-extrabold text-[15px]">Twinkle <span className="text-[#0EA5E9]">Dental</span> Care</div>
              </div>
            </button>
            <p className="font-inter text-[13px] text-white/50 leading-[1.75] mb-5 max-w-[240px]">
              Lucknow&apos;s most trusted dental clinic since 2009. World-class care with compassion and precision.
            </p>
            {/* social icons */}
            <div className="flex gap-3">
              {[
                { label:"Instagram", d:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
                { label:"Facebook", d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                { label:"YouTube", d:"M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" },
              ].map(s => (
                <a key={s.label} href="#" aria-label={s.label}
                  className="w-9 h-9 border border-white/15 rounded-lg flex items-center justify-center text-white/45 hover:border-[#0EA5E9] hover:text-[#0EA5E9] transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d={s.d}/></svg>
                </a>
              ))}
            </div>
          </div>
          {/* quick links */}
          <div>
            <div className="font-mont font-bold text-[11px] text-white/65 tracking-[.18em] uppercase mb-4">Quick Links</div>
            <div className="space-y-2.5">
              {quickLinks.map((l,i) => (
                <button key={l} onClick={() => go(sectionIds[i])}
                  className="block font-inter text-[13px] text-white/45 hover:text-[#0EA5E9] transition-colors text-left">
                  {l}
                </button>
              ))}
            </div>
          </div>
          {/* treatments */}
          <div>
            <div className="font-mont font-bold text-[11px] text-white/65 tracking-[.18em] uppercase mb-4">Treatments</div>
            <div className="space-y-2.5">
              {treatList.map(t => (
                <button key={t} onClick={() => go("#treatments")}
                  className="block font-inter text-[13px] text-white/45 hover:text-[#0EA5E9] transition-colors text-left">
                  {t}
                </button>
              ))}
            </div>
          </div>
          {/* contact */}
          <div>
            <div className="font-mont font-bold text-[11px] text-white/65 tracking-[.18em] uppercase mb-4">Contact</div>
            <a href="tel:+919876543210" className="flex items-start gap-3 text-white/45 hover:text-[#0EA5E9] transition-colors mb-3 group">
              <Phone size={13} className="mt-0.5 shrink-0"/><span className="font-inter text-[13px]">+91 98765 43210</span>
            </a>
            <a href="mailto:hello@twinkledentalcare.in" className="flex items-start gap-3 text-white/45 hover:text-[#0EA5E9] transition-colors mb-3">
              <Mail size={13} className="mt-0.5 shrink-0"/><span className="font-inter text-[13px]">hello@twinkledentalcare.in</span>
            </a>
            <div className="flex items-start gap-3 text-white/45 mb-5">
              <MapPin size={13} className="mt-0.5 shrink-0"/><span className="font-inter text-[13px] leading-[1.6]">12, Hazratganj, MG Road,<br/>Lucknow, UP 226001</span>
            </div>
            <button onClick={() => go("#appointment")}
              className="w-full py-3 bg-[#0EA5E9] text-white rounded-xl font-mont font-semibold text-[13px] hover:bg-[#0284C7] transition-colors">
              Book Appointment
            </button>
          </div>
        </div>

        <div className="h-px bg-white/[.08] mb-5" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-[12px] text-white/30">© {new Date().getFullYear()} Twinkle Dental Care. All rights reserved. Built with ❤️ in Lucknow.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="font-inter text-[12px] text-white/30 hover:text-white/55 transition-colors">Privacy Policy</a>
            <a href="#" className="font-inter text-[12px] text-white/30 hover:text-white/55 transition-colors">Terms</a>
            <button onClick={() => window.scrollTo({ top:0, behavior:"smooth" })}
              className="w-8 h-8 bg-white/[.08] rounded-lg flex items-center justify-center text-white/40 hover:bg-[#0EA5E9] hover:text-white transition-all" aria-label="Back to top">
              <ArrowUp size={14}/>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
