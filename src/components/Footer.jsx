import React from 'react';
import { ArrowUp, Mail, MapPin, Globe, Sparkles } from 'lucide-react';

export default function Footer({ onOpenShareModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand Info */}
          <div className="footer-brand-col">
            <a href="#hero" className="footer-logo-link">
              <img
                src="/placeduplogo.jpg"
                alt="PLACED Logo"
                className="footer-logo"
                onError={(e) => {
                  e.currentTarget.src = '/placed-logo.png';
                }}
              />
              <span className="footer-brand-tag">Placement Intelligence</span>
            </a>
            <p className="footer-desc">
              Empowering students, universities, and corporate recruiters with AI-driven placement readiness,
              diagnostic assessments, and authentic career opportunities.
            </p>
            <div className="footer-contact-item">
              <Mail size={15} className="teal-icon" />
              <span>internships@placed.example.com</span>
            </div>
            <div className="footer-contact-item">
              <MapPin size={15} className="teal-icon" />
              <span>PLACED Innovation Hub, Tech Park, India</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-link-list">
              <li><a href="#hero">Home</a></li>
              <li><a href="#what-interns-gain">About Us</a></li>
              <li><a href="#intern-experiences">Intern Experiences</a></li>
              <li><a href="#featured-story">Featured Spotlight</a></li>
              <li><a href="#what-interns-gain">What Interns Gain</a></li>
              <li><a href="#share-cta">Contact & Submissions</a></li>
            </ul>
          </div>

          {/* Intern Categories */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Internship Tracks</h4>
            <ul className="footer-link-list">
              <li><a href="#intern-experiences">Full Stack Engineering</a></li>
              <li><a href="#intern-experiences">Frontend & UX Engineering</a></li>
              <li><a href="#intern-experiences">Product Design & Research</a></li>
              <li><a href="#intern-experiences">Data Science & AI / ML</a></li>
              <li><a href="#intern-experiences">Campus Operations & Strategy</a></li>
            </ul>
          </div>

          {/* Share CTA Col */}
          <div className="footer-action-col">
            <h4 className="footer-col-title">Be Part of PLACED</h4>
            <p className="footer-action-text">
              Have you interned with us? Help the next cohort by sharing your story.
            </p>
            <button
              type="button"
              className="btn-primary footer-btn"
              onClick={onOpenShareModal}
            >
              <Sparkles size={16} />
              <span>Share Your Story</span>
            </button>
            <div className="back-to-top-wrap">
              <button
                type="button"
                className="back-to-top-btn"
                onClick={scrollToTop}
                aria-label="Scroll back to top"
              >
                <span>Back to top</span>
                <ArrowUp size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-copy">
            © {new Date().getFullYear()} PLACED Platform Inc. All rights reserved.
          </div>
          <div className="footer-legal-note">
            Sample intern experiences displayed for preview & cohort review. PLACED brand colors: Navy (#052742) and Teal (#0DABAE).
          </div>
        </div>
      </div>
    </footer>
  );
}
