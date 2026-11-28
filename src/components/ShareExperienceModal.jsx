import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Sparkles,
  User,
  Briefcase,
  Building2,
  Calendar,
  FileText,
  Code2,
  Lightbulb,
  Send
} from 'lucide-react';

export default function ShareExperienceModal({ isOpen, onClose, onAddExperience }) {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    department: '',
    duration: '',
    experience: '',
    skills: '',
    keyTakeaway: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your full name';
    if (!formData.role.trim()) newErrors.role = 'Please specify your internship role';
    if (!formData.department.trim()) newErrors.department = 'Please specify your department or team';
    if (!formData.duration.trim()) newErrors.duration = 'Please provide the duration of your internship';
    if (!formData.experience.trim()) newErrors.experience = 'Please write a brief summary of your experience';
    if (formData.experience.trim().length < 25) newErrors.experience = 'Experience description should be at least 25 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const skillsArray = formData.skills.trim()
      ? formData.skills.split(',').map((s) => s.trim()).filter(Boolean)
      : ['Teamwork', 'Practical Engineering', 'Communication'];

    const initials = formData.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    const newExperience = {
      id: `user-submission-${Date.now()}`,
      name: formData.name.trim(),
      role: formData.role.trim(),
      department: formData.department.trim(),
      duration: formData.duration.trim(),
      experience: formData.experience.trim(),
      skills: skillsArray,
      keyTakeaway: formData.keyTakeaway.trim() || '',
      initials: initials || 'IN',
      avatar: '',
      isSample: false
    };

    onAddExperience(newExperience);
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setFormData({
      name: '',
      role: '',
      department: '',
      duration: '',
      experience: '',
      skills: '',
      keyTakeaway: ''
    });
    setIsSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="showcase-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      <div className="showcase-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X size={19} strokeWidth={2} />
        </button>

        {isSubmitted ? (
          <div className="modal-confirmed-view">
            <div className="confirmed-icon-circle">
              <CheckCircle2 size={32} strokeWidth={2} />
            </div>
            <h3 className="confirmed-title">Thank You, {formData.name}</h3>
            <p className="confirmed-text">
              Your internship experience has been recorded and added to the PLACED intern showcase.
              Thank you for sharing your learning journey with prospective interns.
            </p>
            <button
              type="button"
              className="btn-share-experience"
              onClick={handleResetAndClose}
            >
              <span>Done</span>
            </button>
          </div>
        ) : (
          <div>
            <div className="modal-header-block">
              <div className="modal-badge">
                <Sparkles size={13} strokeWidth={2} />
                <span>Intern Contribution</span>
              </div>
              <h2 id="modal-heading" className="modal-title">
                Share Your PLACED Experience
              </h2>
              <p className="modal-subtitle">
                Help prospective interns understand what it's like to learn, work, and grow with PLACED.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="modal-form-grid" noValidate>
              <div className="form-grid-2">
                <div className="form-field-group">
                  <label htmlFor="name" className="field-label">
                    <User size={13} strokeWidth={1.8} className="field-icon" />
                    <span>Full Name</span>
                    <span className="field-required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="e.g. Aditi Rao"
                    value={formData.name}
                    onChange={handleChange}
                    className="field-input"
                  />
                  {errors.name && <span className="field-error-msg">{errors.name}</span>}
                </div>

                <div className="form-field-group">
                  <label htmlFor="role" className="field-label">
                    <Briefcase size={13} strokeWidth={1.8} className="field-icon" />
                    <span>Internship Designation</span>
                    <span className="field-required">*</span>
                  </label>
                  <input
                    type="text"
                    id="role"
                    name="role"
                    placeholder="e.g. Frontend Engineering Intern"
                    value={formData.role}
                    onChange={handleChange}
                    className="field-input"
                  />
                  {errors.role && <span className="field-error-msg">{errors.role}</span>}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field-group">
                  <label htmlFor="department" className="field-label">
                    <Building2 size={13} strokeWidth={1.8} className="field-icon" />
                    <span>Department or Team</span>
                    <span className="field-required">*</span>
                  </label>
                  <input
                    type="text"
                    id="department"
                    name="department"
                    placeholder="e.g. Core Engineering"
                    value={formData.department}
                    onChange={handleChange}
                    className="field-input"
                  />
                  {errors.department && (
                    <span className="field-error-msg">{errors.department}</span>
                  )}
                </div>

                <div className="form-field-group">
                  <label htmlFor="duration" className="field-label">
                    <Calendar size={13} strokeWidth={1.8} className="field-icon" />
                    <span>Internship Duration</span>
                    <span className="field-required">*</span>
                  </label>
                  <input
                    type="text"
                    id="duration"
                    name="duration"
                    placeholder="e.g. 6 Months · Jan – Jun 2024"
                    value={formData.duration}
                    onChange={handleChange}
                    className="field-input"
                  />
                  {errors.duration && <span className="field-error-msg">{errors.duration}</span>}
                </div>
              </div>

              <div className="form-field-group">
                <label htmlFor="experience" className="field-label">
                  <FileText size={13} strokeWidth={1.8} className="field-icon" />
                  <span>Your Personal Experience & Learnings</span>
                  <span className="field-required">*</span>
                </label>
                <textarea
                  id="experience"
                  name="experience"
                  rows={4}
                  placeholder="Describe the projects you contributed to, challenges faced, team collaboration, and skills developed..."
                  value={formData.experience}
                  onChange={handleChange}
                  className="field-textarea"
                />
                {errors.experience && (
                  <span className="field-error-msg">{errors.experience}</span>
                )}
              </div>

              <div className="form-field-group">
                <label htmlFor="skills" className="field-label">
                  <Code2 size={13} strokeWidth={1.8} className="field-icon" />
                  <span>Key Skills or Technologies Learned</span>
                  <span style={{ fontWeight: 400, color: 'var(--placed-text-muted)' }}>
                    (comma separated)
                  </span>
                </label>
                <input
                  type="text"
                  id="skills"
                  name="skills"
                  placeholder="e.g. React, PostgreSQL, Docker, System Design"
                  value={formData.skills}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>

              <div className="form-field-group">
                <label htmlFor="keyTakeaway" className="field-label">
                  <Lightbulb size={13} strokeWidth={1.8} className="field-icon" />
                  <span>Key Learning Highlight</span>
                  <span style={{ fontWeight: 400, color: 'var(--placed-text-muted)' }}>
                    (optional)
                  </span>
                </label>
                <input
                  type="text"
                  id="keyTakeaway"
                  name="keyTakeaway"
                  placeholder="e.g. Learned how to design resilient services and communicate trade-offs"
                  value={formData.keyTakeaway}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>

              <div className="modal-actions-bar">
                <button
                  type="button"
                  className="btn-modal-cancel"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-modal-submit">
                  <Send size={14} strokeWidth={2} />
                  <span>Submit Experience</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
