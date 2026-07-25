import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/mockData';
import { Service } from '../types';
import { ServiceModal } from './ServiceModal';
import { 
  Building2, Home, Truck, Wrench, ClipboardCheck, Ruler, 
  ArrowRight, CheckCircle2, Layers 
} from 'lucide-react';

interface ServicesSectionProps {
  onInquireService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onInquireService }) => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-6 h-6" />;
      case 'Home': return <Home className="w-6 h-6" />;
      case 'Truck': return <Truck className="w-6 h-6" />;
      case 'Wrench': return <Wrench className="w-6 h-6" />;
      case 'ClipboardCheck': return <ClipboardCheck className="w-6 h-6" />;
      case 'Ruler': return <Ruler className="w-6 h-6" />;
      default: return <Layers className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-16 bg-slate-50 text-slate-800 border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <h3 className="text-xs font-black uppercase tracking-widest text-orange-500">Specialized Divisions</h3>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            COMPREHENSIVE CONSTRUCTION SERVICES
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            From initial geotechnical survey and structural engineering to turnkey project management and interior fit-outs. We bring rigour, heavy machinery, and precision craftsmanship to every build.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-orange-500/50 hover:shadow-md transition-all duration-300 flex flex-col justify-between shadow-sm"
            >
              <div>
                {/* Image & Icon Header */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                  
                  {/* Floating Icon */}
                  <div className="absolute bottom-3 left-3 w-9 h-9 rounded bg-orange-500 text-white flex items-center justify-center font-bold shadow">
                    {getServiceIcon(service.iconName)}
                  </div>

                  <span className="absolute top-3 right-3 px-2 py-0.5 bg-white/95 text-slate-700 border border-slate-200 text-[11px] font-mono font-semibold rounded shadow-sm">
                    {service.typicalTimeline}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-500 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Bullet Highlights */}
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                    {service.keyFeatures.slice(0, 3).map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-500">
                        <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
                >
                  View Spec
                </button>

                <button
                  onClick={() => onInquireService(service.title)}
                  className="px-3.5 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-3.5 h-3.5 text-orange-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Modal */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onInquireService={onInquireService}
      />
    </section>
  );
};
