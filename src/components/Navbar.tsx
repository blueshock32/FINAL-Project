import React from 'react';
import './Navbar.css';

interface NavbarProps {
  onShowDetails: () => void;
  onNavigate: (section: 'venue' | 'addons' | 'meals') => void;
  activeSection: 'venue' | 'addons' | 'meals';
}

const Navbar: React.FC<NavbarProps> = ({ onShowDetails, onNavigate, activeSection }) => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="nav-app-title">Conference Expense Planner</span>
      </div>
      <div className="nav-center">
        <span
          className={`nav-link${activeSection === 'venue' ? ' active' : ''}`}
          onClick={() => onNavigate('venue')}
        >Venue</span>
        <span
          className={`nav-link${activeSection === 'addons' ? ' active' : ''}`}
          onClick={() => onNavigate('addons')}
        >Add-ons</span>
        <span
          className={`nav-link${activeSection === 'meals' ? ' active' : ''}`}
          onClick={() => onNavigate('meals')}
        >Meals</span>
      </div>
      <div className="nav-right">
        <button className="nav-btn" onClick={onShowDetails}>Show Details</button>
      </div>
    </nav>
  );
};

export default Navbar; 