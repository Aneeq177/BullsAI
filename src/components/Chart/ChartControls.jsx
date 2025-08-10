import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTimeframe } from '../../store/slices/marketDataSlice';
import { BarChart3, TrendingUp, Settings } from 'lucide-react';

const ChartControls = () => {
  const dispatch = useDispatch();
  const { timeframe } = useSelector(state => state.marketData);

  const timeframes = [
    { value: '1m', label: '1M' },
    { value: '5m', label: '5M' },
    { value: '15m', label: '15M' },
    { value: '1h', label: '1H' },
    { value: '1d', label: '1D' },
  ];

  return (
    <div className="flex items-center space-x-4 p-4 bg-trading-darker rounded-lg">
      <div className="flex items-center space-x-2">
        <BarChart3 className="w-5 h-5 text-trading-muted" />
        <span className="text-sm text-trading-muted">Timeframe:</span>
      </div>
      
      <div className="flex space-x-1">
        {timeframes.map((tf) => (
          <button
            key={tf.value}
            onClick={() => dispatch(setTimeframe(tf.value))}
            className={`px-3 py-1 text-sm rounded ${
              timeframe === tf.value
                ? 'bg-trading-accent text-white'
                : 'bg-trading-dark text-trading-muted hover:text-trading-text'
            } transition-colors`}
          >
            {tf.label}
          </button>
        ))}
      </div>

      <div className="flex-1" />

      <div className="flex items-center space-x-2">
        <button className="p-2 text-trading-muted hover:text-trading-text transition-colors">
          <TrendingUp className="w-5 h-5" />
        </button>
        <button className="p-2 text-trading-muted hover:text-trading-text transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ChartControls;