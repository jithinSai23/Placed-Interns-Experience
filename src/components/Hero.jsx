import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

export default function Hero({ onOpenShareModal }) {
  return (
    <section id="hero" className="hero-section">
      {/* Subtle background growth & learning vector graphic */}
      <div className="hero-ambient-graphic" aria-hidden="true">
        <svg viewBox="0 0 1200 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="ambient-svg">
          {/* Subtle connected nodes & upward growth curve */}
          <path
            d="M 50 350 C 300 320, 450 180, 700 160 C 950 140, 1050 70, 1150 40"
            stroke="#0DABAE"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            strokeOpacity="0.22"
          />
          <path
            d="M 120 380 C 400 340, 600 240, 850 130 C 980 80, 1080 50, 1180 30"
            stroke="#052742"
            strokeWidth="1.2"
            strokeDasharray="6 8"
            strokeOpacity="0.12"
          />
          {/* Subtle nodes representing teamwork & learning milestones */}
          <circle cx="280" cy="300" r="4" fill="#0DABAE" fillOpacity="0.3" />
          <circle cx="550" cy="180" r="5" fill="#0DABAE" fillOpacity="0.35" />
          <circle cx="820" cy="140" r="4" fill="#052742" fillOpacity="0.25" />
          <circle cx="1020" cy="80" r="6" fill="#0DABAE" fillOpacity="0.4" />
        </svg>
      </div>

      <div className="container hero-container-centered">
        <div className="hero-content-centered">
          <div className="hero-badge">
            <span className="badge-pulse" aria-hidden="true"></span>
            <span className="badge-text">PLACED Internship Network</span>
          </div>

          <h1 className="hero-heading">
            Every Experience Has a <span className="highlight-teal">Story.</span>
          </h1>

          <p className="hero-subtext">
            Discover the journeys, lessons, and achievements of interns who grew, learned, and made an impact with PLACED.
          </p>

          <div className="hero-cta-group">
            <a href="#intern-experiences" className="btn-navy hero-explore-btn">
              <span>Read Experiences</span>
              <ArrowDown size={17} />
            </a>
            <button
              type="button"
              className="btn-primary hero-share-btn"
              onClick={onOpenShareModal}
            >
              <Sparkles size={17} />
              <span>Share Your Story</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
