import React, { useState } from 'react';
import { Building2, MapPin, Phone, Mail, Clock, Send, ShieldCheck, Check } from 'lucide-react';

interface FooterProps {
  onNavClick: (id: string) => void;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick, onOpenInquiry }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-8 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavClick('home')}>
              <div className="w-10 h-10 rounded-lg bg-orange-500 p-2 text-white flex items-center justify-center font-bold shadow-md">
                <Building2 className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xl font-black text-white uppercase tracking-tight">CANTON</span>
                <span className="ml-1 text-xs font-bold px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30">
                  Co.
                </span>
                <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">Building & Civil Construction</p>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              NCA Category 1 General Contractor. Delivering iconic high-rise commercial developments, luxury residential estates, and heavy civil engineering across East Africa with zero-compromise structural quality.
            </p>

            <div className="pt-2 flex items-center gap-2 text-[11px] text-emerald-400 font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>License Ref: NCA1-BLD/CVL-2026/8891</span>
            </div>
          </div>

          {/* Nav Links Col */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Divisions & Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => onNavClick('services')} className="hover:text-orange-400 transition-colors">
                  Construction Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('projects')} className="hover:text-orange-400 transition-colors">
                  Project Gallery
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('timeline')} className="hover:text-orange-400 transition-colors">
                  Company History Timeline
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('blog')} className="hover:text-orange-400 transition-colors">
                  Industry Updates & Blog
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('about')} className="hover:text-orange-400 transition-colors">
                  About Us & Accreditations
                </button>
              </li>
              <li>
                <button onClick={onOpenInquiry} className="text-orange-400 font-semibold hover:underline">
                  Request Free BOQ Quote
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details Col */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Head Office & Contact</h4>
            <div className="space-y-2 text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span>Canton Plaza, 8th Floor, Upper Hill Road, Nairobi, Kenya</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                <span>+254 712 345 678 / +254 20 890 123</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <span>info@cantonbuilding.co.ke</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Mon - Sat: 7:30 AM - 6:00 PM</span>
              </p>
            </div>
          </div>

          {/* Newsletter Col */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Construction Bulletin</h4>
            <p className="text-slate-400 text-xs">
              Subscribe for quarterly construction cost benchmark reports and structural engineering updates.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter email address..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Subscribed!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Subscribe Bulletin</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Map Location Mockup */}
        <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-white">East Africa Regional Footprint</p>
              <p className="text-slate-400 text-[11px]">Active Sites in Nairobi, Mombasa, Kisumu, Eldoret, Naivasha & Regional Hubs</p>
            </div>
          </div>

          <button
            onClick={onOpenInquiry}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-orange-400 border border-slate-700 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer"
          >
            Request Site Survey
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} Canton Building & Construction Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">HSE Safety Regulations</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Building Contract</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
