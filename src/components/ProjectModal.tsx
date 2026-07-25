import React, { useState } from 'react';
import { Project } from '../types';
import { X, MapPin, Calendar, Building, DollarSign, CheckCircle2, User, Quote, ArrowRight, ShieldCheck } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onInquireSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onInquireSimilar,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!project) return null;

  const images = project.galleryImages && project.galleryImages.length > 0 
    ? project.galleryImages 
    : [project.image];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery / Image Header */}
        <div className="relative h-64 sm:h-80 bg-slate-100">
          <img
            src={images[activeImageIndex]}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

          {/* Category & Status Overlay */}
          <div className="absolute top-4 left-6 flex items-center gap-2">
            <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold uppercase tracking-wider rounded shadow-sm">
              {project.category}
            </span>
            <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded border ${
              project.status === 'completed' 
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-orange-500/20 text-orange-300 border-orange-500/40'
            }`}>
              {project.status === 'completed' ? 'Completed Project' : 'Under Active Construction'}
            </span>
          </div>

          {/* Project Title & Location */}
          <div className="absolute bottom-4 left-6 right-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{project.title}</h2>
            <p className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-200 mt-1">
              <MapPin className="w-4 h-4 text-orange-400" />
              <span>{project.location}</span>
            </p>
          </div>
        </div>

        {/* Gallery Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 p-3 bg-slate-50 border-b border-slate-200 overflow-x-auto">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                  activeImageIndex === idx ? 'border-orange-500 scale-105' : 'border-slate-200 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Key Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
            <div className="space-y-1">
              <span className="text-slate-500 font-mono flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-orange-500" /> Total Built Area
              </span>
              <p className="text-sm font-bold text-slate-900 font-mono">{project.sizeSqFt.toLocaleString()} Sq. Ft</p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-500 font-mono flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-orange-500" /> Contract Value
              </span>
              <p className="text-sm font-bold text-slate-900 font-mono">{project.contractValue}</p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-500 font-mono flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-orange-500" /> Completion
              </span>
              <p className="text-sm font-bold text-slate-900 font-mono">{project.completionYear}</p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-500 font-mono flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-orange-500" /> Project Client
              </span>
              <p className="text-sm font-bold text-slate-900 truncate">{project.client}</p>
            </div>
          </div>

          {/* Project Narrative */}
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-orange-500">Project Overview</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{project.description}</p>
          </div>

          {/* Architectural Features */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-orange-500 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-orange-500" /> Key Structural & Architectural Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sustainability Rating if any */}
          {project.sustainabilityRating && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3 text-xs text-emerald-800">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <span className="font-bold text-emerald-900 block">Green Building & Sustainability Benchmark</span>
                <span>{project.sustainabilityRating}</span>
              </div>
            </div>
          )}

          {/* Client Testimonial */}
          {project.testimonial && (
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 relative text-xs">
              <Quote className="w-6 h-6 text-orange-500/20 absolute top-3 right-3" />
              <p className="text-slate-700 italic leading-relaxed">"{project.testimonial.quote}"</p>
              <div className="mt-3 pt-2 border-t border-slate-200 text-orange-600 font-semibold">
                — {project.testimonial.author}, <span className="text-slate-500 font-normal">{project.testimonial.title}</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-500">
            Planning a similar development? Canton Construction delivers end-to-end EPC execution.
          </p>
          <button
            onClick={() => {
              onClose();
              onInquireSimilar(project.title);
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
          >
            <span>Request Quote Like This</span>
            <ArrowRight className="w-4 h-4 text-orange-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
