import React from 'react';
import { Service } from '../types';
import { X, CheckCircle2, Clock, Wrench, Shield, ArrowRight } from 'lucide-react';

interface ServiceModalProps {
  service: Service | null;
  onClose: () => void;
  onInquireService: (serviceName: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onInquireService,
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-48 sm:h-64 w-full bg-slate-100">
          <img
            src={service.image}
            alt={service.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title Badge */}
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block px-3 py-1 bg-orange-500 text-white text-xs font-bold uppercase tracking-wider rounded mb-2">
              Construction Division
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{service.title}</h2>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {service.fullDesc}
          </p>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-orange-500 shrink-0" />
              <div>
                <p className="text-xs text-slate-500 font-mono">TYPICAL DURATION</p>
                <p className="text-sm font-semibold text-slate-900">{service.typicalTimeline}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="text-xs text-slate-500 font-mono">QUALITY GUARANTEE</p>
                <p className="text-sm font-semibold text-slate-900">NCA Certified Structural Assurance</p>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-orange-500 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-orange-500" />
              Key Service Capabilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Standard Materials & Equipment */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-orange-500 mb-3 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-orange-500" />
              Materials & Equipment Specifications
            </h3>
            <div className="flex flex-wrap gap-2">
              {service.standardMaterials.map((mat, idx) => (
                <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 border border-slate-200 text-xs rounded-full font-medium">
                  {mat}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-500">
            Have structural blueprints ready? Our quantity surveyors provide free preliminary consultations.
          </p>
          <button
            onClick={() => {
              onClose();
              onInquireService(service.title);
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
          >
            <span>Inquire About {service.title}</span>
            <ArrowRight className="w-4 h-4 text-orange-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
