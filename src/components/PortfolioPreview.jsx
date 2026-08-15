import React, { useState } from 'react';

const PortfolioPreview = ({ portfolioData, setActiveView }) => {
  const { personal, skills, education, projects, certifications } = portfolioData;

  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [sentStatus, setSentStatus] = useState(false);

  // Group skills by category
  const groupedSkills = skills.reduce((groups, skill) => {
    const category = skill.category || 'Other';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(skill);
    return groups;
  }, {});

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      alert("Please fill in all fields.");
      return;
    }
    setSentStatus(true);
    setTimeout(() => {
      setSentStatus(false);
      setContactForm({ name: '', email: '', message: '' });
    }, 4000);
  };

  // Helper to check if portfolio is completely empty
  const isPortfolioEmpty = 
    !personal.fullName && 
    !personal.title && 
    !personal.bio && 
    skills.length === 0 && 
    education.length === 0 && 
    projects.length === 0 && 
    certifications.length === 0;

  if (isPortfolioEmpty) {
    return (
      <div className="container section-padding text-center fade-in">
        <div className="glass-panel p-5 max-w-700 mx-auto border border-secondary-subtle shadow-sm">
          <i className="bi bi-folder-x fs-1 text-danger d-block mb-3"></i>
          <h3 className="fw-bold mb-3">Your Portfolio is Empty!</h3>
          <p className="text-secondary mb-4">
            It looks like you cleared all details or haven't entered anything yet. 
            To see a beautiful portfolio layout, head over to the dashboard and fill in your details or reset with our pre-configured sample developer profile.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <button className="btn btn-primary-custom" onClick={() => setActiveView('builder')}>
              <i className="bi bi-pencil-square me-2"></i> Open Builder Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in">
      {/* Portfolio Hero Section */}
      <section className="portfolio-hero-section section-padding position-relative">
        <div className="decor-blob blob-1"></div>
        <div className="decor-blob blob-2"></div>
        <div className="container">
          <div className="row align-items-center flex-column-reverse flex-md-row">
            <div className="col-md-7 text-center text-md-start mt-4 mt-md-0">
              <span className="badge bg-indigo-subtle text-primary border border-primary-subtle px-3 py-1 rounded-pill fw-semibold mb-3">
                👋 Welcome To My Space
              </span>
              <h1 className="portfolio-hero-title">
                {personal.fullName || 'Your Name'}
              </h1>
              <h3 className="portfolio-hero-subtitle">
                {personal.title || 'Professional Title'}
              </h3>
              
              {/* Short Bio snippet */}
              {personal.bio && <p className="lead text-secondary mb-4" style={{ maxWidth: '600px' }}>{personal.bio}</p>}
              
              {/* Contact Quick Details */}
              <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3 mb-4 text-secondary small">
                {personal.location && (
                  <span className="d-flex align-items-center">
                    <i className="bi bi-geo-alt-fill text-indigo me-2"></i> {personal.location}
                  </span>
                )}
                {personal.email && (
                  <a href={`mailto:${personal.email}`} className="text-secondary d-flex align-items-center">
                    <i className="bi bi-envelope-fill text-indigo me-2"></i> {personal.email}
                  </a>
                )}
                {personal.phone && (
                  <a href={`tel:${personal.phone}`} className="text-secondary d-flex align-items-center">
                    <i className="bi bi-telephone-fill text-indigo me-2"></i> {personal.phone}
                  </a>
                )}
              </div>

              {/* Social and Main CTA */}
              <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3">
                <a href="#contact" className="btn btn-primary-custom px-4 py-2">
                  <i className="bi bi-chat-left-dots-fill me-2"></i> Hire Me
                </a>
                
                {personal.githubUrl && (
                  <a href={personal.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary-custom px-3 py-2">
                    <i className="bi bi-github fs-5 me-1"></i> GitHub
                  </a>
                )}
                {personal.linkedinUrl && (
                  <a href={personal.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary-custom px-3 py-2">
                    <i className="bi bi-linkedin fs-5 me-1"></i> LinkedIn
                  </a>
                )}
              </div>
            </div>

            {/* Profile Avatar Column */}
            <div className="col-md-5 text-center">
              <div className="profile-avatar-container">
                <img 
                  src={personal.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=80'} 
                  alt={personal.fullName || 'User Avatar'} 
                  className="profile-avatar"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=80';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      {personal.bio && (
        <section id="about" className="section-padding bg-body-tertiary">
          <div className="container">
            <div className="section-header">
              <h2>About Me</h2>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="card glass-panel p-4 p-md-5 shadow-sm border border-secondary-subtle text-center text-md-start">
                  <h4 className="fw-bold mb-3 text-primary">A brief introduction</h4>
                  <p className="text-secondary fs-5 lh-lg mb-0">{personal.bio}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {skills.length > 0 && (
        <section id="skills" className="section-padding">
          <div className="container">
            <div className="section-header">
              <h2>My Expertise</h2>
            </div>
            
            <div className="row g-4 justify-content-center">
              {Object.keys(groupedSkills).map((category, index) => (
                <div className="col-md-6 col-lg-4" key={index}>
                  <div className="card portfolio-card p-4 shadow-sm border border-secondary-subtle">
                    <h5 className="fw-bold border-bottom pb-2 mb-3 text-indigo">
                      <i className="bi bi-bookmark-star-fill me-2"></i> {category}
                    </h5>
                    <div className="d-flex flex-wrap">
                      {groupedSkills[category].map((skill) => (
                        <span key={skill.id} className="skill-badge">
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {projects.length > 0 && (
        <section id="projects" className="section-padding bg-body-tertiary">
          <div className="container">
            <div className="section-header">
              <h2>Featured Work</h2>
            </div>

            <div className="row g-4">
              {projects.map((proj) => (
                <div className="col-md-6 col-lg-4" key={proj.id}>
                  <div className="card portfolio-card shadow-sm border border-secondary-subtle">
                    <div className="p-4 d-flex flex-column h-100">
                      <h4 className="fw-bold mb-2 text-primary">{proj.title}</h4>
                      <p className="text-secondary small flex-grow-1">{proj.description}</p>
                      
                      <div className="d-flex flex-wrap gap-1 mb-4">
                        {proj.tags && proj.tags.map((tag, idx) => (
                          <span key={idx} className="badge bg-indigo-subtle text-primary border border-primary-subtle rounded-pill px-2 py-1 small">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="d-flex justify-content-between mt-auto border-top pt-3 border-secondary-subtle">
                        {proj.codeLink && proj.codeLink !== '#' && (
                          <a href={proj.codeLink} target="_blank" rel="noopener noreferrer" className="text-secondary small fw-bold d-flex align-items-center">
                            <i className="bi bi-github me-1 fs-5"></i> View Source
                          </a>
                        )}
                        {proj.demoLink && proj.demoLink !== '#' && (
                          <a href={proj.demoLink} target="_blank" rel="noopener noreferrer" className="text-primary small fw-bold d-flex align-items-center">
                            <i className="bi bi-box-arrow-up-right me-1 fs-5"></i> Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Education Section */}
      {education.length > 0 && (
        <section id="education" className="section-padding">
          <div className="container">
            <div className="section-header">
              <h2>Learning History</h2>
            </div>
            
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="card glass-panel p-4 p-md-5 shadow-sm border border-secondary-subtle">
                  <div className="timeline-container">
                    {education.map((edu) => (
                      <div className="timeline-item" key={edu.id}>
                        <div className="timeline-dot"></div>
                        <div className="timeline-date">{edu.startDate} - {edu.endDate || 'Present'}</div>
                        <h4 className="fw-bold mb-1 text-primary">{edu.degree}</h4>
                        <h6 className="text-indigo mb-2 fw-semibold">{edu.institution}</h6>
                        {edu.description && <p className="text-secondary mb-0 small">{edu.description}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Certifications Section */}
      {certifications.length > 0 && (
        <section id="certifications" className="section-padding bg-body-tertiary">
          <div className="container">
            <div className="section-header">
              <h2>Licenses & Certifications</h2>
            </div>

            <div className="row g-4 justify-content-center">
              {certifications.map((c) => (
                <div className="col-md-6" key={c.id}>
                  <div className="card portfolio-card p-4 shadow-sm border border-secondary-subtle">
                    <div className="d-flex align-items-start gap-3">
                      <div className="fs-1 text-indigo">
                        <i className="bi bi-patch-check-fill"></i>
                      </div>
                      <div className="flex-grow-1">
                        <h5 className="fw-bold mb-1 text-primary">{c.name}</h5>
                        <p className="text-secondary small mb-2">Issued by: <strong>{c.authority}</strong> {c.date && `| Issued Date: ${c.date}`}</p>
                        {c.credentialUrl && c.credentialUrl !== '#' && (
                          <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary px-3 rounded-pill">
                            <i className="bi bi-box-arrow-up-right me-1"></i> Verify Credentials
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="section-padding">
        <div className="container">
          <div className="section-header">
            <h2>Get In Touch</h2>
          </div>
          
          <div className="row g-4 justify-content-center">
            {/* Contact Details Cards */}
            <div className="col-lg-5 col-md-6">
              <div className="card glass-panel p-4 shadow-sm border border-secondary-subtle h-100 d-flex flex-column justify-content-center">
                <h4 className="fw-bold mb-4 text-primary">Contact Information</h4>
                
                {personal.email && (
                  <div className="d-flex align-items-center mb-4">
                    <div className="feature-icon-wrapper mb-0 me-3">
                      <i className="bi bi-envelope-fill"></i>
                    </div>
                    <div>
                      <span className="text-muted d-block small">Email Address</span>
                      <a href={`mailto:${personal.email}`} className="fw-semibold text-primary">{personal.email}</a>
                    </div>
                  </div>
                )}

                {personal.phone && (
                  <div className="d-flex align-items-center mb-4">
                    <div className="feature-icon-wrapper mb-0 me-3">
                      <i className="bi bi-telephone-fill"></i>
                    </div>
                    <div>
                      <span className="text-muted d-block small">Phone Number</span>
                      <a href={`tel:${personal.phone}`} className="fw-semibold text-primary">{personal.phone}</a>
                    </div>
                  </div>
                )}

                {personal.location && (
                  <div className="d-flex align-items-center mb-4">
                    <div className="feature-icon-wrapper mb-0 me-3">
                      <i className="bi bi-geo-alt-fill"></i>
                    </div>
                    <div>
                      <span className="text-muted d-block small">Office Location</span>
                      <span className="fw-semibold text-primary">{personal.location}</span>
                    </div>
                  </div>
                )}

                <div className="d-flex gap-2 justify-content-start border-top pt-4 border-secondary-subtle">
                  {personal.githubUrl && (
                    <a href={personal.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary rounded-circle" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className="bi bi-github"></i>
                    </a>
                  )}
                  {personal.linkedinUrl && (
                    <a href={personal.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary rounded-circle" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className="bi bi-linkedin"></i>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Mock Message Box */}
            <div className="col-lg-5 col-md-6">
              <div className="card glass-panel p-4 shadow-sm border border-secondary-subtle">
                <h4 className="fw-bold mb-4 text-primary">Send A Message</h4>
                
                {sentStatus ? (
                  <div className="alert alert-success border-0 text-center py-4 rounded-3" role="alert">
                    <i className="bi bi-check2-circle fs-1 d-block mb-2"></i>
                    <h5 className="fw-bold mb-1">Message Sent Successfully!</h5>
                    <p className="small mb-0">Thank you for reaching out. We will get back to you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit}>
                    <div className="mb-3">
                      <label className="form-label-custom">Your Name</label>
                      <input 
                        type="text" 
                        className="form-control form-control-custom" 
                        placeholder="e.g. John Doe"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label-custom">Email Address</label>
                      <input 
                        type="email" 
                        className="form-control form-control-custom" 
                        placeholder="e.g. john@example.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label-custom">Message</label>
                      <textarea 
                        rows="4" 
                        className="form-control form-control-custom" 
                        placeholder="Say hello, describe your project details, or specify freelance vacancies..."
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary-custom w-100 py-2">
                      <i className="bi bi-send-fill me-2"></i> Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mini Footer */}
      <footer className="py-4 border-top border-secondary-subtle bg-body">
        <div className="container text-center">
          <p className="mb-0 text-muted small">
            Designed and developed by <strong>{personal.fullName || 'Dasari Sandhya'}</strong>. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PortfolioPreview;
