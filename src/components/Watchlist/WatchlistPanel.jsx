import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCurrentSymbol } from '../../store/slices/marketDataSlice';
import { addSymbol, removeSymbol } from '../../store/slices/watchlistSlice';
import { Star, Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';

const WatchlistPanel = () => {
  const dispatch = useDispatch();
  const { symbols } = useSelector(state => state.watchlist);
  const { currentSymbol } = useSelector(state => state.marketData);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSymbol, setNewSymbol] = useState('');

  const handleSelectSymbol = (symbol) => {
    dispatch(setCurrentSymbol(symbol));
  };

  const handleAddSymbol = () => {
    if (newSymbol.trim()) {
      dispatch(addSymbol({
        symbol: newSymbol.toUpperCase(),
        name: `${newSymbol.toUpperCase()} Inc.`,
        price: Math.random() * 1000 + 50,
        change: (Math.random() - 0.5) * 20,
        changePercent: (Math.random() - 0.5) * 5,
      }));
      setNewSymbol('');
      setShowAddForm(false);
    }
  };

  const handleRemoveSymbol = (symbol, e) => {
    e.stopPropagation();
    dispatch(removeSymbol(symbol));
  };

  return (
    <div className="bg-trading-darker p-4 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Star className="w-5 h-5 text-trading-accent" />
          <h3 className="text-lg font-semibold text-trading-text">Watchlist</h3>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="p-2 text-trading-muted hover:text-trading-text transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Add Symbol Form */}
      {showAddForm && (
        <div className="mb-4 p-3 bg-trading-dark rounded-lg">
          <div className="flex space-x-2">
            <input
              type="text"
              value={newSymbol}
              onChange={(e) => setNewSymbol(e.target.value)}
              placeholder="Enter symbol..."
              className="flex-1 px-3 py-2 bg-trading-darker border border-trading-muted rounded text-trading-text focus:border-trading-accent focus:outline-none"
              onKeyPress={(e) => e.key === 'Enter' && handleAddSymbol()}
            />
            <button
              onClick={handleAddSymbol}
              className="px-4 py-2 bg-trading-accent text-white rounded hover:bg-orange-600 transition-colors"
            >
              Add
            </button>
          </div>
        </div>
      )}

      {/* Symbols List */}
      <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-thin">
        {symbols.map((symbol) => (
          <div
            key={symbol.symbol}
            onClick={() => handleSelectSymbol(symbol.symbol)}
            className={`p-3 rounded-lg cursor-pointer transition-colors ${
              currentSymbol === symbol.symbol
                ? 'bg-trading-accent bg-opacity-20 border border-trading-accent'
                : 'bg-trading-dark hover:bg-gray-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-trading-text">{symbol.symbol}</span>
                  <button
                    onClick={(e) => handleRemoveSymbol(symbol.symbol, e)}
                    className="text-trading-muted hover:text-trading-danger transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-sm text-trading-muted truncate">{symbol.name}</div>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-2">
              <span className="font-bold text-trading-text">
                ${symbol.price.toFixed(2)}
              </span>
              <div className={`flex items-center space-x-1 ${
                symbol.change >= 0 ? 'text-trading-success' : 'text-trading-danger'
              }`}>
                {symbol.change >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">
                  {symbol.change >= 0 ? '+' : ''}{symbol.change.toFixed(2)} 
                  ({symbol.changePercent >= 0 ? '+' : ''}{symbol.changePercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WatchlistPanel;