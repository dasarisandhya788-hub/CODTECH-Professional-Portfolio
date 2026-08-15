import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ activeView, setActiveView, theme, toggleTheme }) => {
  const [collapsed, setCollapsed] = useState(true);

  const handleNavClick = (view) => {
    setActiveView(view);
    setCollapsed(true); // Close mobile navbar on link click
  };

  return (
    <nav className="navbar navbar-expand-lg glass-navbar shadow-sm py-3">
      <div className="container">
        <a 
          className="navbar-brand d-flex align-items-center fw-bold fs-4 text-primary" 
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <span className="me-2 fs-3">💼</span>
          <span style={{ 
            fontFamily: 'var(--font-heading)', 
            background: 'linear-gradient(135deg, var(--accent-color) 0%, var(--secondary-color) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Portfoliio
          </span>
        </a>
        
        <div className="d-flex align-items-center d-lg-none">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button 
            className="navbar-toggler border-0" 
            type="button" 
            onClick={() => setCollapsed(!collapsed)}
            aria-controls="navbarNav" 
            aria-expanded={!collapsed} 
            aria-label="Toggle navigation"
          >
            <i className={`bi ${collapsed ? 'bi-list' : 'bi-x-lg'} fs-3 text-secondary`}></i>
          </button>
        </div>

        <div className={`collapse navbar-collapse ${collapsed ? '' : 'show'}`} id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            <li className="nav-item px-2">
              <a 
                className={`nav-link fw-semibold ${activeView === 'home' ? 'text-primary border-bottom border-primary border-2' : 'text-secondary'}`} 
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('home');
                }}
              >
                Home
              </a>
            </li>
            <li className="nav-item px-2">
              <a 
                className={`nav-link fw-semibold ${activeView === 'builder' ? 'text-primary border-bottom border-primary border-2' : 'text-secondary'}`} 
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('builder');
                }}
              >
                Dashboard
              </a>
            </li>
            <li className="nav-item px-2">
              <a 
                className={`nav-link fw-semibold ${activeView === 'preview' ? 'text-primary border-bottom border-primary border-2' : 'text-secondary'}`} 
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('preview');
                }}
              >
                Preview Portfolio
              </a>
            </li>
            <li className="nav-item d-none d-lg-block ps-3">
              <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            </li>
            <li className="nav-item ps-lg-2 mt-2 mt-lg-0">
              <button 
                className="btn btn-primary-custom"
                onClick={() => handleNavClick(activeView === 'builder' ? 'preview' : 'builder')}
              >
                {activeView === 'builder' ? 'Preview Live' : 'Get Started'}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
