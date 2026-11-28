import React from 'react';
import { Sparkles, HeartHandshake, ShieldCheck, ArrowRight, MessageSquareCheck } from 'lucide-react';

export default function ShareExperienceCTA({ onOpenShareModal }) {
  return (
    <section id="share-cta" className="section section-cta-wrap">
      <div className="container">
        <div className="cta-inner-card">
          {/* Subtle brand watermark/graphic element */}
          <div className="cta-watermark" aria-hidden="true">
            PLACED
          </div>

          <div className="cta-content-column">
            <div className="cta-tag">
              <HeartHandshake size={15} className="teal-icon" />
              <span>Community & Alumni</span>
            </div>

            <h2 className="cta-heading">Your Journey Could Inspire Someone.</h2>

            <p className="cta-supporting-text">
              Have you been part of PLACED? Share your experience and inspire future interns.
            </p>

            <div className="cta-action-row">
              <button
                type="button"
                className="btn-primary cta-prominent-btn"
                onClick={onOpenShareModal}
                aria-label="Open form to share your story"
              >
                <Sparkles size={18} />
                <span>Share Your Story</span>
                <ArrowRight size={16} />
              </button>

              <div className="cta-trust-pill">
                <ShieldCheck size={16} className="teal-icon" />
                <span>Review takes less than 3 minutes · Direct addition to story archive</span>
              </div>
            </div>
          </div>

          {/* Quick Stats or Micro-testimonials box */}
          <div className="cta-side-card">
            <div className="side-card-header">
              <MessageSquareCheck size={20} className="teal-icon" />
              <h4 className="side-card-title">What happens after you share?</h4>
            </div>
            <ul className="side-card-steps">
              <li>
                <strong>Instant Local Preview:</strong> Your testimonial immediately appears in the live experience showcase below.
              </li>
              <li>
                <strong>Cohort Spotlight:</strong> Selected stories get featured on PLACED’s LinkedIn and partner university channels.
              </li>
              <li>
                <strong>Alumni Network:</strong> Connect with fellow interns across India working in leading tech & product roles.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
