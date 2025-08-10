import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage/TradingDashboard';
import HowItWorksPage from './pages/HowItWorksPage';

function App() {
  return (
    <div>
      {/* This is correct because the BrowserRouter is in index.js */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
      </Routes>
    </div>
  );
}

export default App;