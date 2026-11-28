import React from 'react';
import { Briefcase, Code2, Users, TrendingUp, Sparkles, Check } from 'lucide-react';
import { INTERN_BENEFITS } from '../data/internStories';

export default function InternGains() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Briefcase':
        return <Briefcase size={28} strokeWidth={1.8} className="gains-icon-teal" />;
      case 'Code2':
        return <Code2 size={28} strokeWidth={1.8} className="gains-icon-teal" />;
      case 'Users':
        return <Users size={28} strokeWidth={1.8} className="gains-icon-teal" />;
      case 'TrendingUp':
        return <TrendingUp size={28} strokeWidth={1.8} className="gains-icon-teal" />;
      default:
        return <Briefcase size={28} strokeWidth={1.8} className="gains-icon-teal" />;
    }
  };

  const additionalHighlights = [
    'Direct 1-on-1 mentorship with engineering and product leaders',
    'Real production access with agile two-week release cycles',
    'High conversion rate to full-time career offers at PLACED and partner firms',
    'Formal letters of recommendation and verified LinkedIn skill endorsements'
  ];

  return (
    <section id="what-interns-gain" className="section section-light">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} className="teal-icon" />
            <span>Value & Growth</span>
          </div>
          <h2 className="section-title">What Our Interns Gain</h2>
          <p className="section-subtitle">
            An internship at PLACED is crafted to bridge the gap between academic study and high-impact industry careers.
          </p>
        </div>

        {/* 4 Benefits Cards Grid */}
        <div className="benefits-grid">
          {INTERN_BENEFITS.map((b, idx) => (
            <div key={b.id} className="benefit-card">
              <div className="benefit-number-pill">0{idx + 1}</div>
              <div className="benefit-icon-wrapper">
                {getIcon(b.iconName)}
              </div>
              <h3 className="benefit-card-title">{b.title}</h3>
              <p className="benefit-card-desc">{b.description}</p>
            </div>
          ))}
        </div>

        {/* Supporting Summary Box */}
        <div className="benefits-summary-box">
          <h4 className="summary-box-title">Why the PLACED Internship Program Stands Out</h4>
          <div className="summary-checklist">
            {additionalHighlights.map((item, index) => (
              <div key={index} className="checklist-item">
                <div className="check-bullet">
                  <Check size={14} className="teal-check" />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
