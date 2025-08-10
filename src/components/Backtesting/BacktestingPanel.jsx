import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { startBacktest, completeBacktest, updateBacktestParameters } from '../../store/slices/tradingSlice';
import { BarChart3, Play, Calendar, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

const BacktestingPanel = () => {
  const dispatch = useDispatch();
  const { backtesting } = useSelector(state => state.trading);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleStartBacktest = () => {
    dispatch(startBacktest());
    
    // Simulate backtesting process
    setTimeout(() => {
      const mockResults = {
        totalReturn: 15.7,
        totalTrades: 45,
        winRate: 62.2,
        profitFactor: 1.85,
        maxDrawdown: -8.3,
        sharpeRatio: 1.42,
      };
      dispatch(completeBacktest(mockResults));
    }, 3000);
  };

  const handleParameterChange = (key, value) => {
    dispatch(updateBacktestParameters({ [key]: value }));
  };

  return (
    <div className="bg-trading-darker p-4 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-trading-accent" />
          <h3 className="text-lg font-semibold text-trading-text">Backtesting</h3>
        </div>
        {!backtesting.isActive && (
          <button
            onClick={handleStartBacktest}
            disabled={backtesting.isActive}
            className="flex items-center space-x-2 px-4 py-2 bg-trading-accent text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            <span>Start Test</span>
          </button>
        )}
      </div>

      {/* Running Indicator */}
      {backtesting.isActive && (
        <div className="mb-4 p-3 bg-trading-accent bg-opacity-10 border border-trading-accent rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-trading-accent"></div>
            <span className="text-trading-text">Running backtest...</span>
          </div>
        </div>
      )}

      {/* Results */}
      {backtesting.results && !backtesting.isActive && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-trading-dark p-3 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-4 h-4 text-trading-success" />
                <span className="text-sm text-trading-muted">Total Return</span>
              </div>
              <div className="text-lg font-bold text-trading-success">
                +{backtesting.results.totalReturn}%
              </div>
            </div>

            <div className="bg-trading-dark p-3 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <BarChart3 className="w-4 h-4 text-trading-accent" />
                <span className="text-sm text-trading-muted">Win Rate</span>
              </div>
              <div className="text-lg font-bold text-trading-text">
                {backtesting.results.winRate}%
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BacktestingPanel;