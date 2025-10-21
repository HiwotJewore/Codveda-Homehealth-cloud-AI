import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import DigitalHealthDashboard from './components/DigitalHealthDashboard';
import PatientCareForms from './components/PatientCareForms';
import HealthcareMetrics from './components/HealthcareMetrics';
import './App.css';

function App() {
  const [currentApp, setCurrentApp] = useState('dashboard');

  const renderCurrentApp = () => {
    switch(currentApp) {
      case 'dashboard':
        return <DigitalHealthDashboard />;
      case 'forms':
        return <PatientCareForms />;
      case 'metrics':
        return <HealthcareMetrics />;
      default:
        return <DigitalHealthDashboard />;
    }
  };

  return (
    <div className="App">
      {/* Navigation Header */}
      <nav className="app-navigation">
        <div className="nav-container">
          <div className="nav-logo">
            🏥 HomeHealthCloud AI Portfolio
          </div>
          <div className="nav-subtitle">
            Codveda Technologies Front-End Development Internship
          </div>
          <div className="nav-menu">
            <button 
              className={`nav-button ${currentApp === 'dashboard' ? 'active' : ''}`}
              onClick={() => setCurrentApp('dashboard')}
            >
              📊 Digital Dashboard
            </button>
            <button 
              className={`nav-button ${currentApp === 'forms' ? 'active' : ''}`}
              onClick={() => setCurrentApp('forms')}
            >
              📋 Patient Forms
            </button>
            <button 
              className={`nav-button ${currentApp === 'metrics' ? 'active' : ''}`}
              onClick={() => setCurrentApp('metrics')}
            >
              📈 Healthcare Metrics
            </button>
          </div>
        </div>
      </nav>

      {/* Main Application Content */}
      <main className="app-main">
        {renderCurrentApp()}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-info">
            <h3>🎓 Codveda Technologies Internship Portfolio</h3>
            <p>Front-End Development transformed into Healthcare Innovation</p>
            <p><strong>Developer:</strong> Hiwot Jewore | AWS Cloud Developer | Healthcare AI Specialist</p>
          </div>
          <div className="footer-links">
            <a href="https://github.com/HiwotJewore/Codveda-Homehealth-cloud-AI" target="_blank" rel="noopener noreferrer">
              🐙 GitHub Repository
            </a>
            <a href="https://linkedin.com/in/hiwotjewore" target="_blank" rel="noopener noreferrer">
              💼 LinkedIn Profile
            </a>
            <a href="https://codveda.com" target="_blank" rel="noopener noreferrer">
              🎯 @Codveda Technologies
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;