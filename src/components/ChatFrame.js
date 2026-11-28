import React, { useState, useRef } from 'react';
import logo from '../assets/logo.jpg';
import './ChatFrame.css';

const CHATGPT_URL = 'https://chatgpt.com';

function ChatFrame() {
  const iframeRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const handleLoad = () => setLoaded(true);
  const handleError = () => setError(true);

  return (
    <div className="chat-root">
      {/* Top bar */}
      <div className="topbar">
        <img src={logo} alt="logo" className="topbar-logo" />
        <span className="topbar-title">CTG CHAT GPT</span>
        <div className="topbar-brand">
          <span>Rafionix</span>
        </div>
      </div>

      {/* iframe wrapper */}
      <div className="frame-wrap">
        {!loaded && !error && (
          <div className="loading-screen">
            <img src={logo} alt="loading" className="loading-logo" />
            <div className="spinner" />
            <p className="loading-text">Loading ChatGPT...</p>
          </div>
        )}

        {error ? (
          <div className="error-screen">
            <img src={logo} alt="logo" className="error-logo" />
            <h2>CTG CHAT GPT</h2>
            <p>ChatGPT ব্রাউজারে খুলছে না।</p>
            <a
              href={CHATGPT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="open-btn"
            >
              ChatGPT খুলুন →
            </a>
            <p className="error-note">
              ⓘ Browser security policy blocks embedding chatgpt.com in iframes.
              Click above to open in a new tab.
            </p>
          </div>
        ) : (
          <iframe
            ref={iframeRef}
            src={CHATGPT_URL}
            title="CTG CHAT GPT"
            className={`chatframe${loaded ? ' visible' : ''}`}
            onLoad={handleLoad}
            onError={handleError}
            allow="microphone; camera; clipboard-read; clipboard-write"
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals"
          />
        )}
      </div>

      {/* Footer */}
      <div className="footer-bar">
        <span>Developer: <strong>Rafi Chowdhury</strong></span>
        <span className="sep">|</span>
        <span><strong>Rafionix</strong></span>
      </div>
    </div>
  );
}

export default ChatFrame;
