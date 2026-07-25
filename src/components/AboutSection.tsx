import React from 'react';
import { ACCREDITATIONS } from '../data/mockData';
import { ShieldCheck, Award, HardHat, Leaf, CheckCircle2, Building, Users, Wrench } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 text-slate-800 border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <Building className="w-3.5 h-3.5" />
            <span>Corporate Identity & Engineering Standards</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            ABOUT CANTON BUILDING & CONSTRUCTION
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Founded in 2008, Canton Building & Construction Ltd is a premier National Construction Authority (NCA Category 1) general contractor specializing in commercial towers, luxury estates, and heavy civil engineering across East Africa.
          </p>
        </div>

        {/* Company Narrative & Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-slate-600 text-sm leading-relaxed">
            <h3 className="text-2xl font-extrabold text-slate-900">
              Pioneering Structural Integrity & Modern Civil Infrastructure
            </h3>
            <p>
              With over 18 years of continuous growth, Canton Construction operates at the intersection of heavy geotechnical engineering, architectural innovation, and rigorous project management.
            </p>
            <p>
              Our multi-disciplinary team includes 45+ licensed structural engineers, quantity surveyors, and project managers equipped with modern BIM Revit 4D modeling and heavy construction machinery.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5 p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">NCA 1 Licensed</h4>
                  <p className="text-[11px] text-slate-500">Unlimited financial contract value capacity</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Zero Harm Policy</h4>
                  <p className="text-[11px] text-slate-500">ISO 45001 workplace safety standard</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">EDGE Green Certified</h4>
                  <p className="text-[11px] text-slate-500">Eco-adapted concrete & energy design</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Fixed BOQ Guarantee</h4>
                  <p className="text-[11px] text-slate-500">Strict quantity surveying cost control</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl relative">
              <img
                src="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=1200&q=80"
                alt="Canton Engineers Site Inspection"
                referrerPolicy="no-referrer"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
            </div>

            {/* Overlay Badge */}
            <div className="absolute -bottom-6 -left-6 bg-slate-900 text-white p-6 rounded-2xl shadow-xl max-w-xs border border-slate-800 hidden sm:block">
              <p className="text-3xl font-black font-mono text-orange-400">2.5M+ SQ FT</p>
              <p className="text-xs font-bold uppercase tracking-wider mt-1 text-slate-300">Total Constructed Floor Area Delivered</p>
            </div>
          </div>
        </div>

        {/* Accreditations Grid */}
        <div className="space-y-6 pt-8 border-t border-slate-200">
          <h3 className="text-center text-xs font-black uppercase tracking-wider text-orange-600">
            REGULATORY ACCREDITATIONS & CERTIFICATIONS
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACCREDITATIONS.map((acc, idx) => (
              <div key={idx} className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 border border-orange-200 flex items-center justify-center">
                  {idx === 0 && <ShieldCheck className="w-5 h-5" />}
                  {idx === 1 && <Award className="w-5 h-5" />}
                  {idx === 2 && <HardHat className="w-5 h-5" />}
                  {idx === 3 && <Leaf className="w-5 h-5" />}
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{acc.name}</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{acc.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
