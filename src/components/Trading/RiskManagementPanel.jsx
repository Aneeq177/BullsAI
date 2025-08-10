import React from 'react';
import { Shield, Target, TrendingUp, DollarSign } from 'lucide-react';

const RiskManagementPanel = ({ riskMetrics, currentPrice }) => {
  const { stopLoss, takeProfit, riskReward, positionSize } = riskMetrics;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const getRiskRewardColor = (ratio) => {
    if (ratio >= 2) return '#26a69a';
    if (ratio >= 1) return '#ff9800';
    return '#ef5350';
  };

  return (
    <div className="bg-trading-darker p-4 rounded-lg">
      <div className="flex items-center space-x-2 mb-4">
        <Shield className="w-5 h-5 text-trading-accent" />
        <h3 className="text-lg font-semibold text-trading-text">Risk Management</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-trading-danger rounded-full"></div>
              <span className="text-sm text-trading-muted">Stop Loss</span>
            </div>
            <span className="text-sm font-medium text-trading-text">
              {formatCurrency(stopLoss)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Target className="w-4 h-4 text-trading-success" />
              <span className="text-sm text-trading-muted">Take Profit</span>
            </div>
            <span className="text-sm font-medium text-trading-text">
              {formatCurrency(takeProfit)}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-trading-warning" />
              <span className="text-sm text-trading-muted">Risk/Reward</span>
            </div>
            <span 
              className="text-sm font-medium"
              style={{ color: getRiskRewardColor(riskReward) }}
            >
              1:{riskReward.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-4 h-4 text-trading-accent" />
              <span className="text-sm text-trading-muted">Position Size</span>
            </div>
            <span className="text-sm font-medium text-trading-text">
              {positionSize.toLocaleString()} shares
            </span>
          </div>
        </div>
      </div>

      {/* Risk visualization */}
      <div className="mt-4 pt-4 border-t border-trading-dark">
        <div className="flex justify-between text-xs text-trading-muted mb-2">
          <span>Stop Loss ({stopLoss.toFixed(2)})</span>
          <span>Current ({currentPrice?.toFixed(2)})</span>
          <span>Take Profit ({takeProfit.toFixed(2)})</span>
        </div>
        <div className="relative h-2 bg-trading-dark rounded-full overflow-hidden">
          <div className="absolute left-0 w-1/3 h-full bg-trading-danger opacity-50"></div>
          <div className="absolute right-0 w-1/3 h-full bg-trading-success opacity-50"></div>
          <div 
            className="absolute w-1 h-full bg-white transform -translate-x-1/2"
            style={{ left: '50%' }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default RiskManagementPanel;