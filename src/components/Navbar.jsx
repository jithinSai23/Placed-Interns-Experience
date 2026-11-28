import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, ChevronRight } from 'lucide-react';

export default function Navbar({ onOpenShareModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('experiences');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);

      const sections = ['hero', 'intern-experiences', 'featured-story', 'what-interns-gain', 'share-cta'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            if (sectionId === 'intern-experiences') setActiveSection('experiences');
            else if (sectionId === 'what-interns-gain') setActiveSection('about');
            else if (sectionId === 'share-cta') setActiveSection('contact');
            else if (sectionId === 'hero') setActiveSection('home');
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', href: '#hero' },
    { id: 'about', label: 'About Us', href: '#what-interns-gain' },
    { id: 'experiences', label: 'Intern Experiences', href: '#intern-experiences' },
    { id: 'contact', label: 'Contact', href: '#share-cta' }
  ];

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        {/* PLACED Logo */}
        <a href="#hero" className="nav-brand" aria-label="PLACED Home">
          <img
            src="/placeduplogo.jpg"
            alt="PLACED Logo"
            className="brand-logo"
            onError={(e) => {
              // Fallback to placed-logo.png if needed
              e.currentTarget.src = '/placed-logo.png';
            }}
          />
          <span className="brand-divider"></span>
          <span className="brand-tagline">Careers & Stories</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id} className="nav-item">
                  <a
                    href={link.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveSection(link.id)}
                  >
                    {link.label}
                    {isActive && <span className="active-dot" aria-hidden="true" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Action Button */}
        <div className="nav-actions">
          <button
            type="button"
            className="btn-primary nav-share-btn"
            onClick={onOpenShareModal}
            aria-label="Share Your Experience"
          >
            <Sparkles size={16} className="btn-icon" />
            <span>Share Your Experience</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-menu-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <span className="mobile-menu-title">Navigation</span>
              <button
                type="button"
                className="close-drawer-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <ul className="mobile-nav-list">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        setActiveSection(link.id);
                        setMobileMenuOpen(false);
                      }}
                    >
                      <span>{link.label}</span>
                      <ChevronRight size={16} className="mobile-chevron" />
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mobile-menu-footer">
              <button
                type="button"
                className="btn-primary full-width-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenShareModal();
                }}
              >
                <Sparkles size={16} />
                <span>Share Your Experience</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
