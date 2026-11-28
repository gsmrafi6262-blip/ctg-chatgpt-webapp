import React, { useEffect, useState } from 'react';
import logo from '../assets/logo.jpg';
import './SplashScreen.css';

function SplashScreen() {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFade(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`splash${fade ? ' fade-out' : ''}`}>
      <div className="splash-glow" />
      <img src={logo} alt="CTG CHAT GPT Logo" className="splash-logo" />
      <h1 className="splash-title">CTG CHAT GPT</h1>
      <p className="splash-sub">Powered by ChatGPT</p>
      <div className="splash-footer">
        <span>by <strong>Rafi Chowdhury</strong></span>
        <span className="splash-dot">·</span>
        <span><strong>Rafionix</strong></span>
      </div>
    </div>
  );
}

export default SplashScreen;
