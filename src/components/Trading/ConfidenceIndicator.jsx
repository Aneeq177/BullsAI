import React from 'react';
import { TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

const ConfidenceIndicator = ({ confidence, prediction, isGenerating }) => {
  const getConfidenceColor = (score) => {
    if (score > 70) return '#26a69a'; // Green for high confidence
    if (score > 40) return '#ff9800';  // Amber for medium confidence
    return '#ef5350';                   // Red for low confidence
  };

  const getConfidenceText = (score) => {
    if (score > 70) return 'High';
    if (score > 40) return 'Medium';
    return 'Low';
  };

  if (isGenerating) {
    return (
      <div className="bg-trading-darker p-4 rounded-lg">
        <div className="flex items-center space-x-3">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-trading-accent"></div>
          <span className="text-trading-text">Generating AI prediction...</span>
        </div>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="bg-trading-darker p-4 rounded-lg">
        <div className="flex items-center space-x-3">
          <AlertTriangle className="w-6 h-6 text-trading-warning" />
          <span className="text-trading-muted">No prediction available</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-trading-darker p-4 rounded-lg">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          {prediction.direction === 'bullish' ? (
            <TrendingUp className="w-5 h-5 text-trading-success" />
          ) : (
            <TrendingDown className="w-5 h-5 text-trading-danger" />
          )}
          <span className="text-trading-text font-medium">AI Prediction</span>
        </div>
        <div 
          className="text-lg font-bold"
          style={{ color: getConfidenceColor(confidence) }}
        >
          {confidence}%
        </div>
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-trading-muted">Confidence</span>
          <span 
            className="font-medium"
            style={{ color: getConfidenceColor(confidence) }}
          >
            {getConfidenceText(confidence)}
          </span>
        </div>
        <div className="w-full bg-trading-dark rounded-full h-2">
          <div 
            className="h-2 rounded-full transition-all duration-300"
            style={{ 
              width: `${confidence}%`, 
              backgroundColor: getConfidenceColor(confidence) 
            }} 
          />
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-trading-muted">Direction:</span>
          <span className={`font-medium ${
            prediction.direction === 'bullish' ? 'text-trading-success' : 'text-trading-danger'
          }`}>
            {prediction.direction.toUpperCase()}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-trading-muted">Expected Move:</span>
          <span className="text-trading-text font-medium">
            {prediction.magnitude.toFixed(2)}%
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-trading-muted">Target Price:</span>
          <span className="text-trading-text font-medium">
            ${prediction.targetPrice?.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-trading-muted">Timeframe:</span>
          <span className="text-trading-text font-medium">
            {prediction.timeframe}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ConfidenceIndicator;