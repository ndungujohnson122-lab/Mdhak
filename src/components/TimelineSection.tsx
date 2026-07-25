import React, { useState } from 'react';
import { TimelineMilestone } from '../types';
import { AddMilestoneModal } from './AddMilestoneModal';
import { 
  History, Calendar, Award, ShieldCheck, PlusCircle, Building2, Flag 
} from 'lucide-react';

interface TimelineSectionProps {
  milestones: TimelineMilestone[];
  onAddMilestone: (m: TimelineMilestone) => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  milestones,
  onAddMilestone,
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredMilestones = milestones.filter(
    (m) => activeFilter === 'all' || m.category === activeFilter
  );

  const getCategoryIcon = (cat: TimelineMilestone['category']) => {
    switch (cat) {
      case 'founding': return <Building2 className="w-4 h-4 text-amber-400" />;
      case 'certification': return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
      case 'award': return <Award className="w-4 h-4 text-amber-400" />;
      case 'project': return <Flag className="w-4 h-4 text-blue-400" />;
      default: return <Calendar className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <section id="timeline" className="py-16 bg-slate-50 text-slate-800 border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xs font-black uppercase tracking-widest text-orange-500">18+ Years of Infrastructure Growth</h3>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              COMPANY HISTORY & MILESTONES
            </h2>
            <p className="text-slate-600 text-sm max-w-2xl">
              From our incorporation in 2008 to landmark high-rises and national civil infrastructure projects.
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 rounded bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow transition-all shrink-0 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-orange-400" />
            <span>Add History Milestone</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-slate-200">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-orange-500 text-white font-bold shadow-sm'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            All Milestones ({milestones.length})
          </button>
          <button
            onClick={() => setActiveFilter('founding')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeFilter === 'founding'
                ? 'bg-orange-500 text-white font-bold shadow-sm'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            Founding & Origins
          </button>
          <button
            onClick={() => setActiveFilter('certification')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeFilter === 'certification'
                ? 'bg-orange-500 text-white font-bold shadow-sm'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            Accreditations & NCA
          </button>
          <button
            onClick={() => setActiveFilter('expansion')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeFilter === 'expansion'
                ? 'bg-orange-500 text-white font-bold shadow-sm'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            Expansions
          </button>
        </div>

        {/* Timeline Visualization */}
        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-32 space-y-10 py-4">
          {filteredMilestones.map((item, idx) => (
            <div key={item.id || idx} className="relative pl-8 md:pl-10 group">
              {/* Year Marker Badge */}
              <div className="md:absolute md:-left-36 md:top-0 mb-1 md:mb-0 text-orange-500 font-mono font-black text-xl sm:text-2xl md:text-right md:w-28 tracking-tight">
                {item.year}
              </div>

              {/* Node Dot */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-white border-2 border-orange-500 flex items-center justify-center shadow-md group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all">
                {getCategoryIcon(item.category)}
              </div>

              {/* Milestone Card */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:border-orange-500/50 hover:shadow-md transition-all space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-orange-500 transition-colors">
                    {item.title}
                  </h3>
                  <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-mono rounded uppercase">
                    {item.category}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>

                {item.impactMetric && (
                  <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-orange-600">
                    <Award className="w-4 h-4 shrink-0" />
                    <span>Impact: {item.impactMetric}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Milestone Modal */}
      <AddMilestoneModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddMilestone={onAddMilestone}
      />
    </section>
  );
};
