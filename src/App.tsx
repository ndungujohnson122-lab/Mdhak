import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProjectGallery } from './components/ProjectGallery';
import { TimelineSection } from './components/TimelineSection';
import { BlogSection } from './components/BlogSection';
import { InquirySection } from './components/InquirySection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { SubmittedInquiriesModal } from './components/SubmittedInquiriesModal';

import { INITIAL_TIMELINE, INITIAL_BLOG_POSTS } from './data/mockData';
import { TimelineMilestone, BlogPost, InquiryRequest } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [preselectedService, setPreselectedService] = useState('');
  
  // State with LocalStorage persistence for user additions
  const [milestones, setMilestones] = useState<TimelineMilestone[]>(() => {
    const saved = localStorage.getItem('canton_milestones');
    return saved ? JSON.parse(saved) : INITIAL_TIMELINE;
  });

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('canton_blog_posts');
    return saved ? JSON.parse(saved) : INITIAL_BLOG_POSTS;
  });

  const [submittedInquiries, setSubmittedInquiries] = useState<InquiryRequest[]>(() => {
    const saved = localStorage.getItem('canton_inquiries');
    return saved ? JSON.parse(saved) : [];
  });

  const [submittedModalOpen, setSubmittedModalOpen] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('canton_milestones', JSON.stringify(milestones));
  }, [milestones]);

  useEffect(() => {
    localStorage.setItem('canton_blog_posts', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    localStorage.setItem('canton_inquiries', JSON.stringify(submittedInquiries));
  }, [submittedInquiries]);

  // Handlers
  const handleAddMilestone = (m: TimelineMilestone) => {
    setMilestones((prev) => [m, ...prev]);
  };

  const handleAddBlogPost = (post: BlogPost) => {
    setBlogPosts((prev) => [post, ...prev]);
  };

  const handleAddInquiry = (inquiry: InquiryRequest) => {
    setSubmittedInquiries((prev) => [inquiry, ...prev]);
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquireService = (serviceName: string) => {
    setPreselectedService(serviceName);
    scrollToSection('inquiry');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-orange-500 selection:text-white antialiased">
      {/* Header Navigation */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenInquiry={() => scrollToSection('inquiry')}
        submittedCount={submittedInquiries.length}
        onOpenSubmittedInquiries={() => setSubmittedModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Banner */}
        <Hero
          onOpenInquiry={() => scrollToSection('inquiry')}
          onExploreProjects={() => scrollToSection('projects')}
          onOpenEstimator={() => scrollToSection('inquiry')}
        />

        {/* Services List */}
        <ServicesSection onInquireService={handleInquireService} />

        {/* Project Gallery */}
        <ProjectGallery onInquireSimilar={handleInquireService} />

        {/* Company History Timeline */}
        <TimelineSection
          milestones={milestones}
          onAddMilestone={handleAddMilestone}
        />

        {/* Industry Updates Blog */}
        <BlogSection
          posts={blogPosts}
          onAddPost={handleAddBlogPost}
        />

        {/* Inquiry Form & Interactive Estimator */}
        <InquirySection
          initialService={preselectedService}
          onAddInquiry={handleAddInquiry}
        />

        {/* About Company & Accreditations */}
        <AboutSection />

        {/* Testimonials */}
        <TestimonialsSection />
      </main>

      {/* Footer */}
      <Footer
        onNavClick={scrollToSection}
        onOpenInquiry={() => scrollToSection('inquiry')}
      />

      {/* Submitted Inquiries Modal */}
      <SubmittedInquiriesModal
        isOpen={submittedModalOpen}
        onClose={() => setSubmittedModalOpen(false)}
        inquiries={submittedInquiries}
      />
    </div>
  );
}
