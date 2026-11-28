import React, { useState } from 'react';
import {
  Workflow,
  Cpu,
  Network,
  Target,
  Rocket,
  Code2,
  Quote,
  Briefcase,
  Calendar,
  Sparkles,
  BookOpen,
  Layers,
  MessageSquareQuote,
  Check,
  Send,
  ArrowRight
} from 'lucide-react';
import {
  EDITORIAL_STORIES,
  CLOSER_LOOK_PILLARS,
  INTERN_REFLECTIONS
} from '../data/internShowcaseData';
import ShareExperienceModal from './ShareExperienceModal';
import '../styles/intern-showcase.css';

export default function InternExperienceShowcase() {
  const [editorialStories, setEditorialStories] = useState(() => {
    try {
      const stored = localStorage.getItem('placed_showcase_stories_v3');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return EDITORIAL_STORIES;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddExperience = (newExp) => {
    setEditorialStories((prev) => {
      const updated = [newExp, ...prev];
      try {
        localStorage.setItem('placed_showcase_stories_v3', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const renderPillarIcon = (iconName) => {
    const iconProps = { size: 22, strokeWidth: 1.8 };
    switch (iconName) {
      case 'Workflow':
      case 'FolderKanban':
        return <Workflow {...iconProps} />;
      case 'Cpu':
      case 'Code2':
        return <Cpu {...iconProps} />;
      case 'Network':
      case 'Users':
        return <Network {...iconProps} />;
      case 'Target':
      case 'Puzzle':
        return <Target {...iconProps} />;
      case 'Rocket':
      case 'TrendingUp':
        return <Rocket {...iconProps} />;
      default:
        return <Workflow {...iconProps} />;
    }
  };

  return (
    <div className="placed-intern-showcase" id="placed-intern-showcase">
      {/* ====================================================================
          SECTION A: INTRODUCTION
          ==================================================================== */}
      <section className="intro-section" aria-labelledby="showcase-intro-title">
        <div className="showcase-container">
          <div className="intro-content-wrap">
            <div className="intro-brand-accent" aria-hidden="true">
              <span className="brand-accent-line"></span>
              <Sparkles size={14} strokeWidth={2} className="text-teal" />
              <span className="intro-context-label">PLACED Internship Perspectives</span>
            </div>

            <h1 id="showcase-intro-title" className="intro-headline">
              LIFE AT <span className="text-teal">PLACED,</span> THROUGH OUR INTERNS' EYES.
            </h1>

            <p className="intro-description">
              Every internship is a journey of learning, challenges, collaboration, and growth.
              Explore the experiences of people who have been part of PLACED.
            </p>

            <div className="intro-subtle-divider" aria-hidden="true"></div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION B: INTERN EXPERIENCES (UNIFORM EDITORIAL GRID)
          ==================================================================== */}
      <section className="showcase-section showcase-section-stories" aria-labelledby="experiences-heading">
        <div className="showcase-container">
          <div className="section-intro-block">
            <span className="section-label-chip">
              <BookOpen size={13} strokeWidth={2.2} className="chip-icon" />
              <span>Journeys & Contributions</span>
            </span>
            <h2 id="experiences-heading" className="section-primary-heading">
              STORIES FROM THE <span className="text-teal">TEAM</span>
            </h2>
            <p className="section-lead-text">
              Real projects, cross-functional collaboration, and the daily craft of building placement intelligence.
            </p>
          </div>

          {/* All intern experiences in uniform size and layout */}
          <div className="compact-editorial-grid">
            {editorialStories.map((story) => (
              <article
                key={story.id}
                className="compact-editorial-card"
                aria-label={`Intern experience of ${story.name}`}
              >
                <div className="compact-card-header">
                  <div className="compact-avatar-frame">
                    {story.avatar ? (
                      <img
                        src={story.avatar}
                        alt={story.name}
                        className="compact-avatar-img"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div
                      className="compact-avatar-fallback"
                      style={{ display: story.avatar ? 'none' : 'flex' }}
                      aria-hidden="true"
                    >
                      {story.initials || story.name.substring(0, 2).toUpperCase()}
                    </div>
                  </div>

                  <div className="compact-author-details">
                    <h3 className="compact-author-name">{story.name}</h3>
                    <div className="compact-author-role">{story.role}</div>
                    <div className="compact-meta-row">
                      <span className="meta-item">
                        <Briefcase size={12} strokeWidth={1.8} className="meta-icon" />
                        <span>{story.department}</span>
                      </span>
                      <span className="meta-sep" aria-hidden="true">·</span>
                      <span className="meta-item">
                        <Calendar size={12} strokeWidth={1.8} className="meta-icon" />
                        <span>{story.duration}</span>
                      </span>
                      {story.isSample && (
                        <>
                          <span className="meta-sep" aria-hidden="true">·</span>
                          <span className="sample-badge">
                            <Sparkles size={10} strokeWidth={2} />
                            <span>Sample</span>
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="card-quote-icon-wrap" aria-hidden="true">
                  <Quote size={20} strokeWidth={1.8} className="card-quote-icon" />
                </div>

                <p className="compact-narrative">{story.experience}</p>

                {story.skills && story.skills.length > 0 && (
                  <div className="skills-group">
                    <div className="skills-heading">
                      <Code2 size={12} strokeWidth={2} className="skills-heading-icon" />
                      <span>Learned & Used</span>
                    </div>
                    <div className="skills-chip-list">
                      {story.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="skill-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION C: A CLOSER LOOK AT THE EXPERIENCE (5 PILLARS)
          ==================================================================== */}
      <section className="showcase-section showcase-section-pillars" aria-labelledby="pillars-heading">
        <div className="showcase-container">
          <div className="section-intro-block">
            <span className="section-label-chip">
              <Layers size={13} strokeWidth={2.2} className="chip-icon" />
              <span>Core Pillars</span>
            </span>
            <h2 id="pillars-heading" className="section-primary-heading">
              A CLOSER LOOK AT THE <span className="text-teal">EXPERIENCE</span>
            </h2>
            <p className="section-lead-text">
              What interns gain from their time at PLACED: five foundational principles that anchor every role.
            </p>
          </div>

          <div className="pillars-grid">
            {CLOSER_LOOK_PILLARS.map((pillar) => (
              <div key={pillar.id} className="pillar-card">
                <div className="pillar-card-header">
                  <div className="pillar-icon-box" aria-hidden="true">
                    {renderPillarIcon(pillar.icon)}
                  </div>
                  <h3 className="pillar-card-title">{pillar.title}</h3>
                </div>

                <p className="pillar-card-desc">{pillar.description}</p>

                {/* Structured check items */}
                <ul className="pillar-points-list">
                  {pillar.points.map((point, pIdx) => (
                    <li key={pIdx} className="pillar-point-item">
                      <span className="pillar-point-icon" aria-hidden="true">
                        <Check size={13} strokeWidth={2.4} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION D: INTERN REFLECTIONS (AUTHENTIC SHORT QUOTATIONS)
          ==================================================================== */}
      <section className="showcase-section showcase-section-reflections" aria-labelledby="reflections-heading">
        <div className="showcase-container">
          <div className="section-intro-block">
            <span className="section-label-chip">
              <MessageSquareQuote size={13} strokeWidth={2.2} className="chip-icon" />
              <span>Reflections</span>
            </span>
            <h2 id="reflections-heading" className="section-primary-heading">
              IN THEIR OWN <span className="text-teal">WORDS</span>
            </h2>
            <p className="section-lead-text">
              Direct perspectives from team members on mentorship, ownership, and personal growth at PLACED.
            </p>
          </div>

          <div className="reflections-grid">
            {INTERN_REFLECTIONS.map((item) => (
              <blockquote key={item.id} className="reflection-quote-card">
                <div className="card-quote-icon-wrap" aria-hidden="true">
                  <Quote size={20} strokeWidth={1.8} className="card-quote-icon" />
                </div>
                <p className="reflection-quote-text">"{item.quote}"</p>
                <footer className="reflection-author-meta">
                  <cite className="reflection-author-name" style={{ fontStyle: 'normal' }}>
                    {item.author}
                  </cite>
                  <div className="reflection-author-role">{item.role}</div>
                  <div className="reflection-author-team">
                    <span className="meta-item">
                      <Briefcase size={11} strokeWidth={1.8} className="meta-icon" />
                      <span>{item.team}</span>
                    </span>
                    <span className="meta-sep" aria-hidden="true">·</span>
                    <span className="meta-item">
                      <Calendar size={11} strokeWidth={1.8} className="meta-icon" />
                      <span>{item.duration}</span>
                    </span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION E: SHARE YOUR EXPERIENCE (CLOSING CALLOUT)
          ==================================================================== */}
      <section className="share-experience-section" aria-labelledby="share-heading">
        <div className="showcase-container">
          <div className="share-experience-box">
            <h2 id="share-heading" className="share-heading">
              YOUR EXPERIENCE <span className="text-teal">MATTERS.</span>
            </h2>
            <p className="share-supporting-text">
              Every journey adds something valuable to the PLACED story. Share what you learned
              and how your experience helped you grow.
            </p>
            <button
              type="button"
              className="btn-share-experience"
              onClick={() => setIsModalOpen(true)}
            >
              <Send size={15} strokeWidth={2} className="btn-icon" />
              <span>Share Your Experience</span>
              <ArrowRight size={15} strokeWidth={2} className="btn-icon-arrow" />
            </button>
          </div>
        </div>
      </section>

      {/* Functional Experience Submission Modal */}
      <ShareExperienceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddExperience={handleAddExperience}
      />
    </div>
  );
}
