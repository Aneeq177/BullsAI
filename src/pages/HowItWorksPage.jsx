// src/pages/HowItWorksPage.jsx

import React from 'react';

const HowItWorksPage = () => {
  return (
    <div className="min-h-screen bg-trading-dark text-trading-text p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          The Technology Behind <span className="text-trading-accent">BullsAI</span>
        </h1>
        <p className="text-trading-muted text-center mb-12">
          We combine cutting-edge AI models to deliver high-confidence trading insights in real-time.
        </p>

        {/* You can add more detailed sections here */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-2">1. Real-Time Data Ingestion</h2>
            <p>Our system connects directly to low-latency data feeds from Polygon.io, capturing market data every second.</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-2">2. Hybrid Forecasting Model</h2>
            <p>We use a state-of-the-art Transformer model to analyze time-series data, enriched with sentiment analysis from financial news to make short-term price predictions.</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-2">3. AI Insight Generation</h2>
            <p>The numerical prediction is sent to our Gemini-powered language model, which translates the data into a clear, human-readable trading insight and suggestion.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksPage;