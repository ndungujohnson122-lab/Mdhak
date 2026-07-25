import React, { useState } from 'react';
import { Building2, Phone, Mail, MapPin, Clock, Menu, X, FileText, HardHat } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenInquiry: () => void;
  submittedCount: number;
  onOpenSubmittedInquiries: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection,
  onOpenInquiry,
  submittedCount,
  onOpenSubmittedInquiries,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'timeline', label: 'Company History' },
    { id: 'blog', label: 'Industry Blog' },
    { id: 'about', label: 'About Us' },
    { id: 'inquiry', label: 'Inquiry & Estimate' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white text-slate-800 shadow-sm border-b border-slate-200">
      {/* Top Bar with Info & Emergency Contacts */}
      <div className="bg-slate-900 border-b border-slate-800 text-xs text-slate-300 py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 hover:text-orange-400 transition-colors">
              <MapPin className="w-3.5 h-3.5 text-orange-500" />
              <span>Headquarters: Upper Hill, Nairobi, Kenya</span>
            </span>
            <span className="flex items-center gap-1.5 hover:text-orange-400 transition-colors">
              <Clock className="w-3.5 h-3.5 text-orange-500" />
              <span>Mon - Sat: 7:30 AM - 6:00 PM</span>
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <HardHat className="w-3.5 h-3.5 text-emerald-400" />
              <span>NCA Category 1 Certified</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a href="tel:+254700000000" className="flex items-center gap-1.5 hover:text-orange-400 font-medium transition-colors">
              <Phone className="w-3.5 h-3.5 text-orange-500" />
              <span>+254 712 345 678 / +254 20 890 123</span>
            </a>
            <a href="mailto:info@cantonbuilding.co.ke" className="flex items-center gap-1.5 hover:text-orange-400 transition-colors">
              <Mail className="w-3.5 h-3.5 text-orange-500" />
              <span>info@cantonbuilding.co.ke</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 bg-orange-500 text-white font-black italic flex items-center justify-center rounded-sm text-lg shadow-sm group-hover:bg-orange-600 transition-colors">
            C
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-xl font-bold tracking-tight text-slate-900 font-sans uppercase">
                CANTON
              </span>
              <span className="text-xs font-black uppercase text-orange-500 align-top">
                Building
              </span>
            </div>
            <p className="text-[10px] text-slate-500 tracking-wider font-semibold uppercase -mt-0.5">
              Infrastructure & Engineering
            </p>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-colors ${
                activeSection === item.id
                  ? 'text-orange-500 bg-orange-50 font-bold'
                  : 'text-slate-600 hover:text-orange-500 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {submittedCount > 0 && (
            <button
              onClick={onOpenSubmittedInquiries}
              className="flex items-center gap-1.5 px-3 py-2 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-semibold transition-all"
              title="View my submitted inquiries"
            >
              <FileText className="w-4 h-4 text-orange-500" />
              <span>Inquiries</span>
              <span className="ml-1 px-1.5 py-0.2 bg-orange-500 text-white rounded-full text-[10px] font-bold">
                {submittedCount}
              </span>
            </button>
          )}

          <button
            onClick={onOpenInquiry}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs uppercase tracking-wider shadow-md transition-colors cursor-pointer"
          >
            <Building2 className="w-4 h-4 text-orange-400" />
            <span>Get Free Quote</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          {submittedCount > 0 && (
            <button
              onClick={onOpenSubmittedInquiries}
              className="p-2 rounded-md bg-slate-100 text-slate-800 relative"
            >
              <FileText className="w-5 h-5 text-orange-500" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                {submittedCount}
              </span>
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md bg-slate-100 text-slate-700 hover:text-slate-900 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left px-4 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                activeSection === item.id
                  ? 'bg-orange-50 text-orange-500 font-bold border-l-4 border-orange-500'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="w-full py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider text-center shadow"
            >
              Request Inquiry & Estimate
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
