

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Phone, Mail, Calendar, Menu, X } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  
  const navigationItems = [
    { title: "Home", url: createPageUrl("Home") },
    { title: "About", url: createPageUrl("About") },
    { title: "Services", url: createPageUrl("Services") },
    { title: "Why Groe", url: createPageUrl("WhyGroe") },
    { title: "Technology", url: createPageUrl("Technology") },
    { title: "Brokers", url: createPageUrl("Partners") }, // Updated "Partners" navigation item to "Brokers"
    { title: "Contact", url: createPageUrl("Contact") }
  ];

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        :root {
          --groe-navy: #00192f;
          --groe-yellow: #f9b91f;
          --groe-silver: #e2e8f0;
          --groe-light: #f8fafc;
        }
        
        /* Enhanced focus styles for accessibility */
        button:focus,
        a:focus,
        input:focus,
        select:focus,
        textarea:focus {
          outline: 2px solid var(--groe-yellow);
          outline-offset: 2px;
        }
      `}</style>
      
      {/* Enhanced Header with better semantic structure */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Enhanced Logo with better alt text */}
            <Link to={createPageUrl("Home")} className="flex items-center" aria-label="Groe Global Homepage">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/f0e765123_groelogoyellow-21.png" 
                alt="Groe Global - Expert Franchise Management Services" 
                className="h-10 w-auto" 
                width="120"
                height="40"
              />
            </Link>

            {/* Enhanced Desktop Navigation with better semantic structure */}
            <nav className="hidden lg:flex items-center space-x-8" role="navigation" aria-label="Main navigation">
              {navigationItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.url}
                  className={`text-sm font-medium transition-all duration-200 hover:text-[var(--groe-yellow)] ${
                    location.pathname === item.url 
                      ? 'text-[var(--groe-yellow)] border-b-2 border-[var(--groe-yellow)] pb-1' 
                      : 'text-gray-700'
                  }`}
                  aria-current={location.pathname === item.url ? 'page' : undefined}
                >
                  {item.title}
                </Link>
              ))}
            </nav>

            {/* CTA Button Desktop */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link to={createPageUrl("Contact")}>
                <button className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-all duration-200 shadow-lg hover:shadow-xl">
                  Book a Call
                </button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button onClick={() => setIsMenuOpen(true)} aria-label="Open menu">
                <Menu className="w-8 h-8 text-[var(--groe-navy)]" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white z-[100] p-6 flex flex-col">
          <div className="flex justify-between items-center mb-12">
             <Link to={createPageUrl("Home")} onClick={() => setIsMenuOpen(false)}>
              <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/f0e765123_groelogoyellow-21.png" alt="Groe Global Logo" className="h-10 w-auto" />
            </Link>
            <button onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
              <X className="w-8 h-8 text-[var(--groe-navy)]" />
            </button>
          </div>
          <nav className="flex flex-col items-center justify-center flex-grow space-y-8">
            {navigationItems.map((item) => (
              <Link
                key={item.title}
                to={item.url}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-medium text-gray-700 hover:text-[var(--groe-yellow)]"
              >
                {item.title}
              </Link>
            ))}
            <Link to={createPageUrl("Contact")} onClick={() => setIsMenuOpen(false)} className="mt-8 w-full max-w-xs">
              <button className="bg-[var(--groe-yellow)] text-[var(--groe-navy)] px-8 py-4 rounded-lg font-semibold w-full text-lg">
                Book a Call
              </button>
            </Link>
          </nav>
        </div>
      )}

      {/* Enhanced Main Content with better semantic structure */}
      <main className="pt-20" role="main">
        {children}
      </main>

      {/* Enhanced Footer with better internal linking and semantic structure */}
      <footer className="bg-[var(--groe-navy)] text-white" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Enhanced Brand section */}
            <div className="col-span-1 md:col-span-2">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/5f92eff92_groelogoyellow-11.png" 
                alt="Groe Global - Franchise Management Excellence" 
                className="h-10 w-auto mb-4"
                width="120"
                height="40"
              />
              <p className="text-gray-300 mb-6 leading-relaxed">
                <strong>The Perfect Extension To An Overstretched Franchise HQ Team</strong><br />
                As a franchisor, hiring additional support personel can put a heavy strain on your finances. Groe Global supports your <strong>core team</strong> and instantly extends your team size and <strong>franchising expertise</strong> too.
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center text-gray-300">
                  <Phone className="w-5 h-5 mr-2" />
                  <span>Whatsapp: +1 (805) 705 8020</span>
                </div>
              </div>
            </div>

            {/* Enhanced Quick Links */}
            <div>
              <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
              <ul className="space-y-3">
                {navigationItems.map((item) => (
                  <li key={item.title}>
                    <Link 
                      to={item.url} 
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Enhanced Services with internal links */}
            <div>
              <h3 className="font-semibold mb-4 text-lg">
                <Link to={createPageUrl("Services")} className="hover:text-[var(--groe-yellow)] transition-colors duration-200">
                    Franchise Services
                </Link>
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li><Link to={createPageUrl("Services")} className="hover:text-white transition-colors">Franchise Management</Link></li>
                <li><Link to={createPageUrl("Services")} className="hover:text-white transition-colors">Store Buildouts</Link></li>
                <li><Link to={createPageUrl("Services")} className="hover:text-white transition-colors">Franchisee Recruitment</Link></li>
                <li><Link to={createPageUrl("Technology")} className="hover:text-white transition-colors">AI-Powered Tools</Link></li>
                <li><Link to={createPageUrl("Services")} className="hover:text-white transition-colors">International Expansion</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Groe Global. All rights reserved. Built for <strong>franchise excellence</strong>.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

