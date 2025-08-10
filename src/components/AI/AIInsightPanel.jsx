// src/components/AI/AIInsightPanel.jsx

import React from 'react';

const AIInsightPanel = ({ suggestion, isLoading }) => {
  return (
    <div className="bg-trading-darker rounded-lg p-4 h-full">
      <h3 className="text-lg font-bold text-trading-text mb-3">
        AI Insight
      </h3>
      <div className="text-trading-muted space-y-2">
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-trading-accent rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-trading-accent rounded-full animate-pulse delay-75"></div>
            <div className="w-2 h-2 bg-trading-accent rounded-full animate-pulse delay-150"></div>
            <span>Generating insight...</span>
          </div>
        ) : (
          <p className="text-sm leading-relaxed">{suggestion}</p>
        )}
      </div>
    </div>
  );
};

export default AIInsightPanel;