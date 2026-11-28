import React, { useState, useMemo } from 'react';
import { Search, Filter, Calendar, Award, BookOpen, Quote, Sparkles, Building2, Star } from 'lucide-react';
import { CATEGORIES } from '../data/internStories';

export default function InternExperiences({ stories, onOpenShareModal }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStories = useMemo(() => {
    return stories.filter((story) => {
      const matchesCategory =
        activeCategory === 'all' ||
        story.category === activeCategory ||
        (story.department && story.department.toLowerCase().includes(activeCategory));

      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCategory;

      const matchesSearch =
        story.name.toLowerCase().includes(query) ||
        story.role.toLowerCase().includes(query) ||
        story.department.toLowerCase().includes(query) ||
        (story.skills && story.skills.some((s) => s.toLowerCase().includes(query))) ||
        (story.highlight && story.highlight.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [stories, activeCategory, searchQuery]);

  return (
    <section id="intern-experiences" className="section section-light">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header">
          <div className="section-tag">
            <Quote size={14} className="teal-icon" />
            <span>Voices of PLACED</span>
          </div>
          <h2 className="section-title">Intern Experiences & Learning Journeys</h2>
          <p className="section-subtitle">
            Read first-hand testimonials from interns across engineering, product design, data science, and campus operations.
          </p>
          <div className="sample-indicator-wrap">
            <span className="sample-badge-pill">
              <span className="sample-dot"></span>
              Cohort Archive · Sample intern profiles shown for preview
            </span>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="experience-controls">
          <div className="category-filter-list" role="tablist" aria-label="Filter by department">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`category-pill ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="search-box-wrapper">
            <Search size={17} className="search-icon" />
            <input
              type="text"
              placeholder="Search by name, skill, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
              aria-label="Search intern experiences"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Experiences Grid */}
        {filteredStories.length === 0 ? (
          <div className="empty-state-box">
            <p className="empty-title">No matching experiences found</p>
            <p className="empty-desc">Try selecting a different department or clear your search term.</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="experiences-grid">
            {filteredStories.map((story, index) => {
              // Create layout variety: every 3rd card can have an accent layout or highlight border
              const isAccentCard = index === 0 || index === 3;

              return (
                <article
                  key={story.id}
                  className={`experience-card ${isAccentCard ? 'experience-card-accent' : ''}`}
                >
                  {/* Card Header: Profile Info */}
                  <div className="card-top">
                    <div className="avatar-group">
                      {story.avatar ? (
                        <img
                          src={story.avatar}
                          alt={story.name}
                          className="card-avatar-img"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextSibling.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div
                        className="card-avatar-fallback"
                        style={{ display: story.avatar ? 'none' : 'flex' }}
                        aria-hidden="true"
                      >
                        {story.initials || story.name.substring(0, 2).toUpperCase()}
                      </div>
                    </div>

                    <div className="author-meta">
                      <div className="name-row">
                        <h3 className="author-name">{story.name}</h3>
                        {story.rating && (
                          <div className="rating-pill" title={`${story.rating} out of 5 stars`}>
                            <Star size={13} className="star-filled" fill="#0DABAE" color="#0DABAE" />
                            <span>{story.rating}.0</span>
                          </div>
                        )}
                      </div>
                      <div className="author-role">{story.role}</div>
                      <div className="author-dept-badge">{story.department}</div>
                    </div>
                  </div>

                  {/* Duration and University info */}
                  <div className="card-context-row">
                    <div className="context-item">
                      <Calendar size={14} className="teal-icon" />
                      <span>{story.duration}</span>
                    </div>
                    {story.university && (
                      <div className="context-item">
                        <Building2 size={14} className="teal-icon" />
                        <span className="truncate-text">{story.university}</span>
                      </div>
                    )}
                  </div>

                  {/* Pull Quote if available */}
                  {story.quote && (
                    <blockquote className="card-pullquote">
                      <Quote size={15} className="quote-glyph" />
                      <span>"{story.quote}"</span>
                    </blockquote>
                  )}

                  {/* Description */}
                  <p className="card-description">{story.description}</p>

                  {/* Key Skills Learned */}
                  {story.skills && story.skills.length > 0 && (
                    <div className="skills-section">
                      <div className="skills-heading">
                        <BookOpen size={13} className="teal-icon" />
                        <span>Key Skills Learned:</span>
                      </div>
                      <div className="skills-tag-list">
                        {story.skills.map((skill, sIdx) => (
                          <span key={sIdx} className="skill-tag">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Personal Highlight / Achievement Box */}
                  {story.highlight && (
                    <div className="highlight-callout-box">
                      <div className="highlight-header">
                        <Award size={15} className="teal-icon" />
                        <span className="highlight-title">Key Highlight & Impact</span>
                      </div>
                      <p className="highlight-text">{story.highlight}</p>
                    </div>
                  )}

                  {/* Card Footer: Cohort & sample tag */}
                  <div className="card-footer-meta">
                    <span className="cohort-text">{story.cohort || '2024 Intern Cohort'}</span>
                    <span className="verified-tag">Sample Profile</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom invitation card */}
        <div className="experiences-bottom-invitation">
          <div className="invitation-text">
            <h4>Were you an intern with PLACED?</h4>
            <p>Your authentic experience will help prospective interns discover the right career path.</p>
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={onOpenShareModal}
          >
            <Sparkles size={16} />
            <span>Add Your Experience</span>
          </button>
        </div>
      </div>
    </section>
  );
}
