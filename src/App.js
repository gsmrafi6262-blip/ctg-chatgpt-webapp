import React, { useState, useEffect, useRef } from 'react';
import SplashScreen from './components/SplashScreen';
import ChatFrame from './components/ChatFrame';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-root">
      {showSplash ? <SplashScreen /> : <ChatFrame />}
    </div>
  );
}

export default App;
