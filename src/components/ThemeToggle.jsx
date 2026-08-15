import React from 'react';

const ThemeToggle = ({ theme, toggleTheme }) => {
  return (
    <div className="theme-switch-wrapper me-2">
      <button 
        className="theme-switch btn btn-link" 
        onClick={toggleTheme} 
        aria-label="Toggle Light/Dark Theme"
        title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {theme === 'dark' ? (
          <i className="bi bi-sun-fill fs-5 text-warning"></i>
        ) : (
          <i className="bi bi-moon-stars-fill fs-5 text-indigo"></i>
        )}
      </button>
    </div>
  );
};

export default ThemeToggle;
