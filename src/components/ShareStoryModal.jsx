import React, { useState, useEffect } from 'react';
import { X, Sparkles, CheckCircle2, Star, AlertCircle, Eye, EyeOff, BookOpen, Award } from 'lucide-react';

export default function ShareStoryModal({ isOpen, onClose, onAddStory }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    department: 'Software Engineering',
    category: 'engineering',
    duration: '',
    university: '',
    quote: '',
    description: '',
    skills: '',
    highlight: '',
    rating: 5,
    avatar: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showLivePreview, setShowLivePreview] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleDepartmentChange = (e) => {
    const dept = e.target.value;
    let cat = 'engineering';
    if (dept.toLowerCase().includes('design')) cat = 'design';
    else if (dept.toLowerCase().includes('data') || dept.toLowerCase().includes('ai')) cat = 'data';
    else if (dept.toLowerCase().includes('business') || dept.toLowerCase().includes('operation')) cat = 'operations';
    
    setFormData((prev) => ({
      ...prev,
      department: dept,
      category: cat
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.role.trim()) newErrors.role = 'Internship role is required';
    if (!formData.duration.trim()) newErrors.duration = 'Internship duration is required';
    if (!formData.description.trim()) newErrors.description = 'Please write a brief description of your experience';
    if (formData.description.trim().length < 20) newErrors.description = 'Description should be at least 20 characters';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const skillsArray = formData.skills
      ? formData.skills.split(',').map((s) => s.trim()).filter(Boolean)
      : ['Teamwork', 'Communication', 'Industry Practice'];

    const newStory = {
      id: `user-intern-${Date.now()}`,
      name: formData.name.trim(),
      role: formData.role.trim(),
      department: formData.department,
      category: formData.category,
      duration: formData.duration.trim(),
      university: formData.university.trim() || 'University Graduate',
      quote: formData.quote.trim() || (formData.description.slice(0, 100) + '...'),
      description: formData.description.trim(),
      skills: skillsArray,
      highlight: formData.highlight.trim() || 'Successfully completed internship milestone with commendation.',
      avatar: formData.avatar.trim() || '',
      initials: formData.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase(),
      rating: Number(formData.rating) || 5,
      featured: false,
      cohort: 'Recently Submitted · Verified'
    };

    onAddStory(newStory);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      role: '',
      department: 'Software Engineering',
      category: 'engineering',
      duration: '',
      university: '',
      quote: '',
      description: '',
      skills: '',
      highlight: '',
      rating: 5,
      avatar: ''
    });
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        {/* Modal Close Button */}
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {submitted ? (
          <div className="modal-success-view">
            <div className="success-icon-wrap">
              <CheckCircle2 size={48} className="teal-icon" />
            </div>
            <h3 className="success-title">Thank You, {formData.name}!</h3>
            <p className="success-text">
              Your internship story has been added to the PLACED experience showcase. Your journey will help inspire
              fellow students taking their first steps in tech and career placement.
            </p>
            <div className="success-actions">
              <a
                href="#intern-experiences"
                className="btn-primary"
                onClick={() => {
                  onClose();
                  setSubmitted(false);
                }}
              >
                <span>View Your Story on Page</span>
              </a>
              <button type="button" className="btn-secondary" onClick={handleReset}>
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="modal-form-view">
            <div className="modal-header">
              <div className="modal-tag">
                <Sparkles size={14} className="teal-icon" />
                <span>Intern Feedback Form</span>
              </div>
              <h2 id="modal-title" className="modal-title">
                Share Your PLACED Experience
              </h2>
              <p className="modal-subtitle">
                Help future students learn what it’s really like to intern at PLACED. Fill in the details below.
              </p>
            </div>

            {/* Live Preview Toggle */}
            <div className="preview-toggle-bar">
              <button
                type="button"
                className="toggle-preview-btn"
                onClick={() => setShowLivePreview(!showLivePreview)}
              >
                {showLivePreview ? <EyeOff size={15} /> : <Eye size={15} />}
                <span>{showLivePreview ? 'Hide Card Preview' : 'Show Live Card Preview'}</span>
              </button>
            </div>

            {/* Live Preview Card */}
            {showLivePreview && (
              <div className="preview-card-wrap">
                <div className="preview-badge">Live Preview of Your Card</div>
                <div className="experience-card preview-card-sample">
                  <div className="card-top">
                    <div className="card-avatar-fallback">
                      {formData.name
                        ? formData.name.substring(0, 2).toUpperCase()
                        : 'YOU'}
                    </div>
                    <div className="author-meta">
                      <div className="name-row">
                        <h4 className="author-name">{formData.name || 'Your Name'}</h4>
                        <div className="rating-pill">
                          <Star size={12} fill="#0DABAE" color="#0DABAE" />
                          <span>{formData.rating}.0</span>
                        </div>
                      </div>
                      <div className="author-role">{formData.role || 'Your Internship Role'}</div>
                      <div className="author-dept-badge">{formData.department}</div>
                    </div>
                  </div>
                  <div className="card-context-row">
                    <span>{formData.duration || 'Duration (e.g. 3 Months)'}</span>
                    <span>•</span>
                    <span>{formData.university || 'College / University'}</span>
                  </div>
                  <p className="card-description">
                    {formData.description || 'Your experience story will appear here as you type...'}
                  </p>
                  {formData.highlight && (
                    <div className="highlight-callout-box">
                      <div className="highlight-header">
                        <Award size={13} className="teal-icon" />
                        <span className="highlight-title">Key Highlight</span>
                      </div>
                      <p className="highlight-text">{formData.highlight}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Full Name <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="e.g. Aditi Rao"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address <span className="req">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="aditi@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="role" className="form-label">
                    Internship Role <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="role"
                    name="role"
                    placeholder="e.g. Software Engineering Intern"
                    value={formData.role}
                    onChange={handleChange}
                    className={`form-input ${errors.role ? 'input-error' : ''}`}
                  />
                  {errors.role && <span className="field-error">{errors.role}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="department" className="form-label">
                    Department / Track
                  </label>
                  <select
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleDepartmentChange}
                    className="form-select"
                  >
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Product & Design">Product & Design</option>
                    <option value="Data Science & AI">Data Science & AI</option>
                    <option value="Business & Operations">Business & Operations</option>
                  </select>
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="duration" className="form-label">
                    Duration & Cohort <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="duration"
                    name="duration"
                    placeholder="e.g. May 2024 – Jul 2024 (3 Months)"
                    value={formData.duration}
                    onChange={handleChange}
                    className={`form-input ${errors.duration ? 'input-error' : ''}`}
                  />
                  {errors.duration && <span className="field-error">{errors.duration}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="university" className="form-label">
                    College / University
                  </label>
                  <input
                    type="text"
                    id="university"
                    name="university"
                    placeholder="e.g. IIT Bombay · B.Tech"
                    value={formData.university}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="description" className="form-label">
                  Experience Description & Learnings <span className="req">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  placeholder="Describe your day-to-day work, mentorship, tech stack, and what you learned..."
                  value={formData.description}
                  onChange={handleChange}
                  className={`form-textarea ${errors.description ? 'input-error' : ''}`}
                />
                {errors.description && <span className="field-error">{errors.description}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="skills" className="form-label">
                  Key Skills Learned <span className="form-hint">(comma-separated)</span>
                </label>
                <input
                  type="text"
                  id="skills"
                  name="skills"
                  placeholder="e.g. React, PostgreSQL, Docker, System Design"
                  value={formData.skills}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="highlight" className="form-label">
                  Key Personal Highlight or Achievement
                </label>
                <input
                  type="text"
                  id="highlight"
                  name="highlight"
                  placeholder="e.g. Redesigned the student analytics portal that reduced page latency by 40%"
                  value={formData.highlight}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="quote" className="form-label">
                    One-Sentence Summary Quote
                  </label>
                  <input
                    type="text"
                    id="quote"
                    name="quote"
                    placeholder="e.g. An empowering internship with real ownership."
                    value={formData.quote}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="rating" className="form-label">
                    Overall Experience Rating
                  </label>
                  <select
                    id="rating"
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="5">5 Stars — Exceptional Mentorship & Learning</option>
                    <option value="4">4 Stars — Great Experience & Projects</option>
                    <option value="3">3 Stars — Good Learning Experience</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <Sparkles size={16} />
                  <span>Submit Story</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
