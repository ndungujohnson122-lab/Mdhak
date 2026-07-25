import React from 'react';
import { HERO_IMAGE, COMPANY_STATS } from '../data/mockData';
import { Building2, ShieldCheck, HardHat, ArrowRight, Calculator, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenInquiry: () => void;
  onExploreProjects: () => void;
  onOpenEstimator: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenInquiry,
  onExploreProjects,
  onOpenEstimator,
}) => {
  return (
    <section id="home" className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative bg-slate-900 text-white rounded-2xl p-6 sm:p-10 lg:p-12 overflow-hidden shadow-xl border border-slate-800 flex flex-col justify-between min-h-[520px]">
        {/* Background Image & Geometry Effect */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGE}
            alt="Canton Building Site"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />
          <div className="absolute top-0 right-0 p-8 opacity-10 hidden md:block">
            <svg width="240" height="240" fill="currentColor" viewBox="0 0 24 24"><path d="M2 22h20V2L2 22z"/></svg>
          </div>
        </div>

        {/* Top Badges */}
        <div className="relative z-10 flex flex-wrap items-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
            <span>NCA Category 1 Building & Civil Infrastructure</span>
          </div>
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 max-w-2xl space-y-4">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
            Constructing the <span className="text-orange-500">Future</span> Since 2008.
          </h1>
          <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-xl">
            Delivering structural excellence, high-rise commercial developments, luxury residential estates, and civil infrastructure through precision engineering.
          </p>

          {/* Trust Checkmarks */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 text-xs text-slate-300 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
              <span>EDGE Green Certified</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
              <span>ISO 9001:2015 Quality</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
              <span>Fixed BOQ Guarantee</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-wrap gap-3 items-center">
            <button
              onClick={onOpenInquiry}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-5 rounded text-xs uppercase tracking-wider shadow-lg shadow-orange-500/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>View Portfolio & Request Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenEstimator}
              className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2.5 px-4 rounded text-xs border border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-orange-400" />
              <span>Cost Estimator</span>
            </button>

            <button
              onClick={onExploreProjects}
              className="bg-white/10 hover:bg-white/20 text-slate-200 py-2.5 px-4 rounded text-xs font-semibold transition-all cursor-pointer"
            >
              <span>Explore Projects</span>
            </button>
          </div>
        </div>

        {/* Floating Metrics Bar */}
        <div className="relative z-10 mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-slate-950/80 border border-slate-800/80 rounded-xl backdrop-blur-sm">
          {COMPANY_STATS.map((stat, idx) => (
            <div key={idx} className="flex items-center gap-3 p-1">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-500 flex items-center justify-center shrink-0">
                {idx === 0 && <Building2 className="w-5 h-5" />}
                {idx === 1 && <HardHat className="w-5 h-5" />}
                {idx === 2 && <ShieldCheck className="w-5 h-5" />}
                {idx === 3 && <Calculator className="w-5 h-5" />}
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-white font-mono tracking-tight">
                  {stat.value}
                </p>
                <p className="text-[11px] text-slate-400 font-medium">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
