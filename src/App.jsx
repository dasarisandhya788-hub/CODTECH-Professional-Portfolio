import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import PortfolioBuilder from './components/PortfolioBuilder';
import PortfolioPreview from './components/PortfolioPreview';
import { initialPortfolioData } from './utils/dummyData';

const LOCAL_STORAGE_KEY = 'codtech_portfolio_data';
const THEME_KEY = 'codtech_portfolio_theme';

function App() {
  // 1. Theme State Initialization
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) return savedTheme;
    // Default to dark mode for modern developer portfolio feel
    return 'dark';
  });

  // 2. View Router State
  const [activeView, setActiveView] = useState('home');

  // 3. Portfolio Data State Initialization
  const [portfolioData, setPortfolioData] = useState(() => {
    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedData) {
      try {
        return JSON.parse(savedData);
      } catch (e) {
        console.error("Error reading portfolio data from localStorage, resetting...", e);
      }
    }
    return initialPortfolioData;
  });

  // Apply theme to document documentElement
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // Sync portfolio data to localStorage on changes
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(portfolioData));
  }, [portfolioData]);

  // Toggle Theme Handler
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Reset to sample data
  const handleResetData = () => {
    if (window.confirm("Are you sure you want to reset your portfolio data to the sample developer profile? This will overwrite your current changes.")) {
      setPortfolioData(initialPortfolioData);
    }
  };

  // Clear all data
  const handleClearData = () => {
    if (window.confirm("Are you sure you want to clear all your portfolio information? This will reset all fields to blank.")) {
      setPortfolioData({
        personal: {
          fullName: '',
          title: '',
          bio: '',
          email: '',
          phone: '',
          location: '',
          githubUrl: '',
          linkedinUrl: '',
          profileImage: ''
        },
        skills: [],
        education: [],
        projects: [],
        certifications: []
      });
      setActiveView('builder');
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        theme={theme} 
        toggleTheme={toggleTheme} 
      />

      <main className="flex-grow-1">
        {activeView === 'home' && (
          <LandingPage setActiveView={setActiveView} />
        )}
        
        {activeView === 'builder' && (
          <PortfolioBuilder 
            portfolioData={portfolioData} 
            setPortfolioData={setPortfolioData} 
            onReset={handleResetData}
            onClear={handleClearData}
          />
        )}

        {activeView === 'preview' && (
          <PortfolioPreview 
            portfolioData={portfolioData} 
            setActiveView={setActiveView} 
          />
        )}
      </main>
    </div>
  );
}

export default App;
