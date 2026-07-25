import React, { useState, useMemo } from 'react';
import { PROJECTS_DATA } from '../data/mockData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { 
  Building2, Search, Filter, MapPin, Calendar, Layers, Eye, Grid, List 
} from 'lucide-react';

interface ProjectGalleryProps {
  onInquireSimilar: (projectTitle: string) => void;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({ onInquireSimilar }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeStatus, setActiveStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'commercial', label: 'Commercial & High-Rise' },
    { id: 'residential', label: 'Residential & Estates' },
    { id: 'civil', label: 'Civil & Infrastructure' },
    { id: 'renovation', label: 'Renovation & Overhauls' },
    { id: 'industrial', label: 'Industrial & Warehousing' },
  ];

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      const matchesStatus = activeStatus === 'all' || p.status === activeStatus;
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery = 
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query) ||
        p.client.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);

      return matchesCat && matchesStatus && matchesQuery;
    });
  }, [activeCategory, activeStatus, searchQuery]);

  return (
    <section id="projects" className="py-16 bg-slate-50 text-slate-800 border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <h3 className="text-xs font-black uppercase tracking-widest text-orange-500">Structural Portfolio</h3>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            PROJECT GALLERY & LANDMARKS
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Explore our completed and ongoing structural developments across East Africa, showcasing high-rise engineering, luxury estates, and civil infrastructure.
          </p>
        </div>

        {/* Filter & Search Bar Controls */}
        <div className="space-y-4 mb-8 bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm">
          {/* Top Control Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search by project, city, or client..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
              />
            </div>

            {/* Status Filter & View Toggle */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
                <Filter className="w-3.5 h-3.5 text-slate-500 ml-2" />
                <button
                  onClick={() => setActiveStatus('all')}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                    activeStatus === 'all' ? 'bg-orange-500 text-white font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All Status
                </button>
                <button
                  onClick={() => setActiveStatus('completed')}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                    activeStatus === 'completed' ? 'bg-orange-500 text-white font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Completed
                </button>
                <button
                  onClick={() => setActiveStatus('ongoing')}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                    activeStatus === 'ongoing' ? 'bg-orange-500 text-white font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Ongoing
                </button>
              </div>

              {/* View Toggle Buttons */}
              <div className="hidden sm:flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded transition-colors ${viewMode === 'grid' ? 'bg-white text-orange-500 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                  aria-label="Grid view"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded transition-colors ${viewMode === 'list' ? 'bg-white text-orange-500 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                  aria-label="List view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Category Pill Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 border-t border-slate-100 pt-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-orange-500 text-white shadow-sm font-bold'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 flex justify-between items-center text-xs text-slate-500">
          <span>Showing <strong className="text-orange-600">{filteredProjects.length}</strong> project developments</span>
          {searchQuery && (
            <button 
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); setActiveStatus('all'); }}
              className="text-orange-500 hover:underline cursor-pointer font-semibold"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
            <Layers className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800 mb-1">No Projects Found</h3>
            <p className="text-xs text-slate-500">Try adjusting your category pills or search query.</p>
          </div>
        )}

        {/* Grid View Mode */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-orange-500/50 hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-sm"
              >
                <div>
                  {/* Image Header */}
                  <div className="relative h-52 overflow-hidden bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

                    {/* Category pill */}
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-slate-900/80 text-white text-[10px] font-bold uppercase tracking-wider rounded">
                      {project.category}
                    </span>

                    {/* Status pill */}
                    <span className={`absolute top-3 right-3 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${
                      project.status === 'completed'
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : 'bg-orange-100 text-orange-800 border-orange-300'
                    }`}>
                      {project.status === 'completed' ? 'Completed' : 'Ongoing'}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-2.5">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-500 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </p>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer Stats */}
                <div className="p-5 pt-0 border-t border-slate-100 mt-2 pt-3 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-1 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{project.completionYear}</span>
                  </div>
                  <div className="font-mono text-slate-900 font-bold">
                    {project.sizeSqFt.toLocaleString()} Sq Ft
                  </div>
                  <span className="text-orange-500 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Spec</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List View Mode */}
        {viewMode === 'list' && (
          <div className="space-y-4">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group bg-white border border-slate-200 rounded-xl p-4 hover:border-orange-500/50 hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row items-center gap-5 cursor-pointer shadow-sm"
              >
                <div className="w-full sm:w-48 h-32 rounded-lg overflow-hidden shrink-0 bg-slate-100 relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-slate-900/80 text-white text-[10px] font-bold rounded">
                    {project.category}
                  </span>
                </div>

                <div className="flex-1 space-y-1.5 w-full">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-500 transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-mono text-orange-600 font-bold">
                      {project.contractValue}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-500" />
                    <span>{project.location} • Client: {project.client}</span>
                  </p>

                  <p className="text-xs text-slate-600 line-clamp-1">
                    {project.description}
                  </p>

                  <div className="pt-2 flex items-center gap-4 text-xs font-mono text-slate-500">
                    <span>Year: {project.completionYear}</span>
                    <span>Area: {project.sizeSqFt.toLocaleString()} sq. ft</span>
                    <span className="text-emerald-600 font-semibold">{project.status === 'completed' ? 'Completed' : 'Active'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireSimilar={onInquireSimilar}
      />
    </section>
  );
};
