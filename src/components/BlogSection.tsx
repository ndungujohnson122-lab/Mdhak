import React, { useState } from 'react';
import { BlogPost } from '../types';
import { BlogModal } from './BlogModal';
import { AddBlogPostModal } from './AddBlogPostModal';
import { 
  BookOpen, Search, Clock, PlusCircle, ArrowRight, Sparkles 
} from 'lucide-react';

interface BlogSectionProps {
  posts: BlogPost[];
  onAddPost: (post: BlogPost) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ posts, onAddPost }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Articles' },
    { id: 'engineering', label: 'Structural Engineering' },
    { id: 'sustainability', label: 'Green Building & EDGE' },
    { id: 'market-trends', label: 'Market Trends & Costs' },
    { id: 'safety', label: 'Safety Protocols' },
  ];

  const filteredPosts = posts.filter((p) => {
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchQuery = 
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.excerpt.toLowerCase().includes(query) ||
      p.content.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  const featuredPost = posts.find((p) => p.featured) || posts[0];

  return (
    <section id="blog" className="py-16 bg-slate-50 text-slate-800 border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xs font-black uppercase tracking-widest text-orange-500">Industry Insights & Tech Publications</h3>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              CONSTRUCTION & ENGINEERING BLOG
            </h2>
            <p className="text-slate-600 text-sm max-w-2xl">
              Stay informed with technical structural analysis, cost benchmark reports, site safety standards, and sustainable building updates.
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 rounded bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow transition-all shrink-0 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-orange-400" />
            <span>Publish Article</span>
          </button>
        </div>

        {/* Featured Post Banner */}
        {featuredPost && !searchQuery && selectedCategory === 'all' && (
          <div 
            onClick={() => setSelectedPost(featuredPost)}
            className="group mb-12 bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-orange-500/50 transition-all cursor-pointer shadow-md grid grid-cols-1 lg:grid-cols-2"
          >
            <div className="relative h-64 lg:h-auto overflow-hidden bg-slate-100">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 px-3 py-1 bg-orange-500 text-white text-xs font-bold uppercase tracking-wider rounded flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3" /> Featured Publication
              </span>
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-500 font-mono">
                  {featuredPost.category} • {featuredPost.publishedAt}
                </span>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-orange-500 transition-colors leading-tight">
                  {featuredPost.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="flex items-center gap-3">
                  <img
                    src={featuredPost.author.avatar}
                    alt={featuredPost.author.name}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-800">{featuredPost.author.name}</p>
                    <p className="text-[10px] text-slate-500">{featuredPost.author.role}</p>
                  </div>
                </div>

                <span className="text-orange-500 font-bold text-xs flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="space-y-4 mb-8 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-orange-500 text-white font-bold shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-orange-500/50 hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-sm"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-slate-900/80 text-white text-[10px] font-bold uppercase tracking-wider rounded">
                    {post.category}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>{post.publishedAt}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-orange-500" /> {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-orange-500 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-5 pt-0 border-t border-slate-100 mt-2 pt-3 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-slate-200"
                  />
                  <span className="truncate max-w-[120px] text-slate-700 font-medium">{post.author.name}</span>
                </div>

                <span className="text-orange-500 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reader Modal */}
      <BlogModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />

      {/* Add Article Modal */}
      <AddBlogPostModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddPost={onAddPost}
      />
    </section>
  );
};
