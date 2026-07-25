import React from 'react';
import { CLIENT_TESTIMONIALS } from '../data/mockData';
import { Quote, Star, Building2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white text-slate-800 border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>Developer Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            WHAT CLIENTS SAY ABOUT CANTON
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Verified feedback from commercial property developers, real estate investors, and institutional partners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENT_TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="p-6 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col justify-between space-y-6 relative shadow-sm hover:border-orange-300 transition-all hover:shadow-md"
            >
              <Quote className="w-8 h-8 text-orange-500/20 absolute top-4 right-4" />

              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />
                  ))}
                </div>

                <p className="text-slate-700 text-xs sm:text-sm italic leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <p className="font-bold text-slate-900 text-sm">{item.author}</p>
                <p className="text-xs text-slate-500">{item.role}, <span className="text-orange-600 font-semibold">{item.company}</span></p>
                <p className="text-[10px] text-slate-400 font-mono mt-1">Project: {item.project}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
