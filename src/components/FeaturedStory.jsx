import React from 'react';
import { Sparkles, Calendar, CheckCircle, Quote, ArrowRight, Award } from 'lucide-react';
import { FEATURED_INTERN_STORY } from '../data/internStories';

export default function FeaturedStory({ onOpenShareModal }) {
  const story = FEATURED_INTERN_STORY;

  return (
    <section id="featured-story" className="section section-white">
      <div className="container">
        {/* Section Tag */}
        <div className="featured-section-badge-wrap">
          <div className="section-tag">
            <Sparkles size={14} className="teal-icon" />
            <span>Spotlight Feature</span>
          </div>
          <span className="sample-badge-pill">Sample Story Profile</span>
        </div>

        {/* Split Layout Container */}
        <div className="featured-split-card">
          {/* Left Column: Comprehensive Story & Takeaways */}
          <div className="featured-story-col">
            <div className="featured-header-meta">
              <span className="featured-badge-pill">{story.badge}</span>
              <div className="featured-duration">
                <Calendar size={14} className="teal-icon" />
                <span>{story.duration}</span>
              </div>
            </div>

            <h2 className="featured-headline">{story.headline}</h2>

            <div className="featured-author-line">
              <h3 className="featured-author-name">{story.name}</h3>
              <span className="author-dot" aria-hidden="true">•</span>
              <span className="featured-author-role">{story.role}</span>
              <span className="author-dot" aria-hidden="true">•</span>
              <span className="featured-author-univ">{story.university}</span>
            </div>

            {/* Pull Quote */}
            <blockquote className="featured-quote-banner">
              <Quote size={20} className="featured-quote-icon" />
              <p>"{story.quote}"</p>
            </blockquote>

            {/* Long Description */}
            <div className="featured-narrative">
              {story.story.split('\n\n').map((paragraph, pIdx) => (
                <p key={pIdx} className="narrative-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Three Key Takeaways */}
            <div className="takeaways-wrapper">
              <h4 className="takeaways-heading">
                <Award size={16} className="teal-icon" />
                <span>Three Key Takeaways from the Internship</span>
              </h4>
              <div className="takeaways-list">
                {story.takeaways.map((item, tIdx) => (
                  <div key={tIdx} className="takeaway-card">
                    <div className="takeaway-check-icon">
                      <CheckCircle size={18} className="teal-icon" />
                    </div>
                    <div className="takeaway-body">
                      <h5 className="takeaway-title">{item.title}</h5>
                      <p className="takeaway-text">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Outcome / Transition */}
            {story.currentStatus && (
              <div className="featured-outcome-box">
                <div className="outcome-label">Post-Internship Milestone:</div>
                <div className="outcome-value">{story.currentStatus}</div>
              </div>
            )}
          </div>

          {/* Right Column: Intern Photograph & Accompanying Card */}
          <div className="featured-image-col">
            <div className="photo-card-frame">
              <div className="photo-wrapper">
                <img
                  src={story.avatar}
                  alt={`Portrait of ${story.name}`}
                  className="featured-intern-photo"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="photo-fallback-initials" style={{ display: 'none' }}>
                  {story.initials}
                </div>
                <div className="photo-overlay-badge">
                  <span>{story.department}</span>
                </div>
              </div>

              {/* Photo Caption Card */}
              <div className="photo-caption-card">
                <div className="caption-name">{story.name}</div>
                <div className="caption-sub">{story.role} · PLACED</div>
                <div className="caption-metric-row">
                  <div className="metric-box">
                    <div className="metric-num">6 Mos</div>
                    <div className="metric-sub">Duration</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-num">40k+</div>
                    <div className="metric-sub">Users Impacted</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-num">100%</div>
                    <div className="metric-sub">Offer Retained</div>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-secondary share-similar-btn"
                  onClick={onOpenShareModal}
                >
                  <span>Share Your Similar Journey</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
