import React from 'react';
import { useNavigate } from 'react-router-dom';
import { roleCards } from '../data/content';

export default function RoleSelectPage() {
  const navigate = useNavigate();

  const handleFarmerSelect = () => {
    navigate('/dashboard');
  };

  return (
    <div className="role-select-container">
      <div className="success-badge">✔ Login Successful</div>

      <div className="header-section">
        <h1 className="main-heading">Choose Your Path</h1>
        <p className="subheading">
          Select how you want to interact with the Kisan Sahayak ecosystem. Your journey starts here.
        </p>
      </div>

      <div className="cards-grid">
        {roleCards.map((card) => {
          const isFarmer = card.role === 'farmer';
          return (
            <div
              key={card.role}
              className={`role-card ${card.role}-card ${card.locked ? 'locked' : 'selected'}`}
              data-role={card.role}
              onClick={isFarmer ? handleFarmerSelect : undefined}
              role="button"
              tabIndex={isFarmer ? 0 : -1}
            >
              <div className="card-header">
                <div className={`card-icon-wrapper ${card.role}-icon`}>{card.icon}</div>
              </div>
              <h2 className="card-title">{card.title}</h2>
              <p className="card-description">{card.description}</p>
              {card.locked ? (
                <button className="card-button locked-button" disabled>Coming Soon</button>
              ) : (
                <button className="card-button farmer-button" onClick={handleFarmerSelect}>
                  Select & Continue
                  <span className="btn-arrow">→</span>
                </button>
              )}
              {card.locked ? <div className="lock-badge">🔒 Locked</div> : <div className="selected-badge">✓ Selected</div>}
            </div>
          );
        })}
      </div>

      <div className="help-section">
        <span className="help-icon">ℹ️</span>
        <span className="help-text">Need help choosing?</span>
      </div>
    </div>
  );
}
