import React from 'react';
import { useSelector } from 'react-redux';
import { Clock, TrendingUp, TrendingDown, Activity } from 'lucide-react';

const MarketStatus = () => {
  const { currentSymbol, marketStatus, lastUpdate } = useSelector(state => state.marketData);
  const { data } = useSelector(state => state.marketData);

  const currentPrice = data.length > 0 ? data[data.length - 1].close : 0;
  const previousPrice = data.length > 1 ? data[data.length - 2].close : currentPrice;
  const change = currentPrice - previousPrice;
  const changePercent = previousPrice > 0 ? (change / previousPrice) * 100 : 0;

  const formatTime = (timestamp) => {
    if (!timestamp) return '--:--';
    return new Date(timestamp).toLocaleTimeString();
  };

  return (
    <div className="bg-trading-darker p-4 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl font-bold text-trading-text">{currentSymbol}</div>
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${
            marketStatus === 'open' ? 'bg-trading-success bg-opacity-20 text-trading-success' : 'bg-trading-danger bg-opacity-20 text-trading-danger'
          }`}>
            <Activity className="w-3 h-3" />
            <span>{marketStatus === 'open' ? 'Market Open' : 'Market Closed'}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-trading-muted">
          <Clock className="w-4 h-4" />
          <span>Last update: {formatTime(lastUpdate)}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <div className="text-sm text-trading-muted mb-1">Current Price</div>
          <div className="text-2xl font-bold text-trading-text">
            ${currentPrice.toFixed(2)}
          </div>
        </div>

        <div>
          <div className="text-sm text-trading-muted mb-1">Change</div>
          <div className={`text-xl font-bold flex items-center space-x-1 ${
            change >= 0 ? 'text-trading-success' : 'text-trading-danger'
          }`}>
            {change >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
            <span>{change >= 0 ? '+' : ''}{change.toFixed(2)}</span>
          </div>
        </div>

        <div>
          <div className="text-sm text-trading-muted mb-1">Change %</div>
          <div className={`text-xl font-bold ${
            changePercent >= 0 ? 'text-trading-success' : 'text-trading-danger'
          }`}>
            {changePercent >= 0 ? '+' : ''}{changePercent.toFixed(2)}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketStatus;