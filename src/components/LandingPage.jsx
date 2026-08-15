import React from 'react';

const LandingPage = ({ setActiveView }) => {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <header className="landing-hero section-padding position-relative">
        <div className="decor-blob blob-1"></div>
        <div className="decor-blob blob-2"></div>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0 text-center text-lg-start">
              <span className="badge bg-indigo-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill fw-semibold mb-3">
                ✨ The Ultimate Developer Tool
              </span>
              <h1 className="landing-title">
                Create Your Professional <span>Portfolio</span> in Minutes.
              </h1>
              <p className="hero-tagline">
                Build, edit, and preview a modern, high-converting developer portfolio. Free, responsive, offline-first, and completely customizable.
              </p>
              <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-3">
                <button 
                  className="btn btn-primary-custom px-4 py-3 fs-5"
                  onClick={() => setActiveView('builder')}
                >
                  <i className="bi bi-rocket-takeoff-fill me-2"></i> Get Started Free
                </button>
                <button 
                  className="btn btn-secondary-custom px-4 py-3 fs-5"
                  onClick={() => setActiveView('preview')}
                >
                  <i className="bi bi-eye-fill me-2"></i> View Sample Preview
                </button>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="glass-panel p-4 p-md-5 shadow-lg border-1 rounded-4 position-relative">
                <div className="d-flex align-items-center justify-content-between mb-4 border-bottom pb-3 border-secondary-subtle">
                  <div className="d-flex gap-2">
                    <span className="bg-danger rounded-circle d-inline-block" style={{ width: '12px', height: '12px' }}></span>
                    <span className="bg-warning rounded-circle d-inline-block" style={{ width: '12px', height: '12px' }}></span>
                    <span className="bg-success rounded-circle d-inline-block" style={{ width: '12px', height: '12px' }}></span>
                  </div>
                  <span className="badge bg-success-subtle text-success px-2 py-1 rounded">Live Sync Active</span>
                </div>
                
                {/* Visual Representation of Builder */}
                <div className="mb-4">
                  <h4 className="fw-bold mb-2">Dasari Sandhya</h4>
                  <p className="text-muted mb-3"><i className="bi bi-briefcase-fill me-2"></i> Full Stack Web Developer</p>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill">React.js</span>
                    <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill">Node.js</span>
                    <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill">Bootstrap</span>
                    <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill">REST APIs</span>
                  </div>
                  <div className="text-secondary small border-top pt-3">
                    "Passionate and detail-oriented Full Stack Web Development Intern..."
                  </div>
                </div>
                
                <div className="bg-body-secondary p-3 rounded-3 d-flex align-items-center justify-content-between">
                  <span className="small text-secondary fw-semibold">Want to edit this content?</span>
                  <button 
                    className="btn btn-sm btn-primary-custom rounded-pill"
                    onClick={() => setActiveView('builder')}
                  >
                    Open Editor <i className="bi bi-arrow-right-short ms-1"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="section-padding bg-body-tertiary">
        <div className="container">
          <div className="section-header">
            <span className="text-uppercase tracking-wider text-muted fw-bold small">Outstanding Benefits</span>
            <h2 className="mt-2">Why Use Our Portfolio Builder?</h2>
          </div>
          
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card feature-card p-4">
                <div className="feature-icon-wrapper">
                  <i className="bi bi-lightning-charge-fill"></i>
                </div>
                <h4 className="fw-bold mb-2">Instant Preview</h4>
                <p className="text-secondary mb-0">
                  Any changes you make in the editor are immediately visible. Preview your design across desktop, tablet, and mobile layouts in real time.
                </p>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card feature-card p-4">
                <div className="feature-icon-wrapper">
                  <i className="bi bi-shield-lock-fill"></i>
                </div>
                <h4 className="fw-bold mb-2">Offline Persistence</h4>
                <p className="text-secondary mb-0">
                  Your portfolio data is saved directly in your browser's local storage. Refresh, edit, or close the page—your details are always safe.
                </p>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card feature-card p-4">
                <div className="feature-icon-wrapper">
                  <i className="bi bi-brush-fill"></i>
                </div>
                <h4 className="fw-bold mb-2">Premium Styling</h4>
                <p className="text-secondary mb-0">
                  Built with polished animations, glassmorphism, responsive grids, and standard bootstrap icons that make you stand out to hiring managers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <span className="text-uppercase tracking-wider text-muted fw-bold small">Process Workflow</span>
            <h2 className="mt-2">How It Works</h2>
          </div>
          
          <div className="row g-4 justify-content-center text-center">
            <div className="col-md-4">
              <div className="p-3">
                <div className="fs-1 fw-extrabold text-indigo mb-3" style={{ opacity: 0.3 }}>01</div>
                <h4 className="fw-bold">Input Information</h4>
                <p className="text-secondary">Fill in your professional profile, skills, education history, certificates, and portfolio projects.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3">
                <div className="fs-1 fw-extrabold text-indigo mb-3" style={{ opacity: 0.3 }}>02</div>
                <h4 className="fw-bold">Live Customization</h4>
                <p className="text-secondary">Add and delete projects or skills dynamically. The builder handles empty states gracefully.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3">
                <div className="fs-1 fw-extrabold text-indigo mb-3" style={{ opacity: 0.3 }}>03</div>
                <h4 className="fw-bold">Showcase Portfolio</h4>
                <p className="text-secondary">Switch to preview mode to show off a high-quality responsive presentation of your developer profile.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Call-to-Action */}
      <section className="section-padding text-center bg-body-tertiary">
        <div className="container">
          <div className="glass-panel p-5 max-w-700 mx-auto shadow-sm border border-secondary-subtle">
            <h2 className="fw-bold mb-3">Ready to showcase your talent?</h2>
            <p className="text-secondary mb-4 max-w-500 mx-auto">
              Skip coding a portfolio site from scratch. Use our optimized dashboard tool and get a fully formatted, beautiful developer profile ready instantly.
            </p>
            <button 
              className="btn btn-primary-custom px-5 py-3 fs-5"
              onClick={() => setActiveView('builder')}
            >
              Start Building Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 border-top border-secondary-subtle mt-auto bg-body">
        <div className="container text-center text-md-start">
          <div className="row align-items-center">
            <div className="col-md-6 mb-3 mb-md-0 text-center text-md-start">
              <p className="mb-0 text-muted small">
                © {new Date().getFullYear()} Portfoliio SaaS Builder. Built for CODTECH IT Solutions Internship.
              </p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <span className="text-muted small">
                Intern: <strong>Dasari Sandhya</strong> | Project: <strong>Professional Portfolio SaaS</strong>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
