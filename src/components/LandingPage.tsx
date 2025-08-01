import React from 'react';
import './LandingPage.css';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="landing-page-bg">
      {/* Add landing page background image here */}
      <div className="landing-content">
        <div className="landing-left">
          <h1 className="company-title">Conference Expense Planner</h1>
          <div className="landing-subtitle">Plan your next major event with us!</div>
          <button className="get-started-btn" onClick={onGetStarted}>Get Started</button>
        </div>
        <div className="landing-right">
          <p className="company-desc">
            Welcome to BudgetEase Solutions, your trusted partner in simplifying budget management and financial solutions. At BudgetEase, we understand the importance of effective budget planning and strive to provide intuitive, user-friendly solutions to meet the diverse needs of our clients.<br/><br/>
            With a commitment to efficiency and innovation, we empower individuals and businesses to take control of their finances and achieve their goals with ease.<br/><br/>
            At BudgetEase Solutions, our mission is to make budgeting effortless and accessible for everyone. Whether you're a small business owner, a busy professional, or an individual looking to manage your personal finances, we offer tailored solutions to streamline your budgeting process.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
