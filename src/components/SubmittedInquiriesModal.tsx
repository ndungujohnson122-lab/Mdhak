import React from 'react';
import { InquiryRequest } from '../types';
import { X, FileText, Calendar, MapPin, DollarSign, Clock, Building2 } from 'lucide-react';

interface SubmittedInquiriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  inquiries: InquiryRequest[];
}

export const SubmittedInquiriesModal: React.FC<SubmittedInquiriesModalProps> = ({
  isOpen,
  onClose,
  inquiries,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-800 max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center border border-orange-200">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">My Submitted Project Inquiries</h2>
              <p className="text-xs text-slate-500">Track consultation requests and cost estimate summaries</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white text-slate-500 hover:text-slate-900 border border-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {inquiries.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              No submitted inquiries yet. Fill out the quote form below to submit a project inquiry.
            </div>
          ) : (
            inquiries.map((req) => (
              <div key={req.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <span className="font-mono text-xs font-bold text-orange-600">Ref: #{req.id}</span>
                    <span className="text-[10px] text-slate-400 ml-2 font-mono">{req.createdAt}</span>
                  </div>
                  <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-bold rounded">
                    {req.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-mono">Client Name</span>
                    <span className="font-semibold text-slate-900">{req.fullName} ({req.companyName || 'Private Client'})</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-mono">Service Division</span>
                    <span className="font-semibold text-orange-600">{req.serviceType}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-mono">Project Location</span>
                    <span className="text-slate-700 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-orange-500" /> {req.location}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-mono">Area & Finish</span>
                    <span className="text-slate-700 flex items-center gap-1">
                      <Building2 className="w-3 h-3 text-orange-500" /> {req.estimatedAreaSqFt.toLocaleString()} sq ft ({req.finishLevel})
                    </span>
                  </div>
                </div>

                {req.calculatedCostRange && (
                  <div className="p-2.5 bg-white rounded-lg border border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-600 flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5 text-orange-500" /> Indicative Budget Range:
                    </span>
                    <span className="font-mono font-bold text-emerald-700">
                      ${req.calculatedCostRange.min.toLocaleString()} - ${req.calculatedCostRange.max.toLocaleString()}
                    </span>
                  </div>
                )}

                <p className="text-xs text-slate-600 italic bg-white p-2.5 rounded border border-slate-200">
                  "{req.details}"
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
