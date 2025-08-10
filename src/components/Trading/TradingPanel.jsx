import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentSymbol } from '../../store/slices/marketDataSlice';
import { addOrder } from '../../store/slices/tradingSlice';
import { Search, TrendingUp, TrendingDown } from 'lucide-react';

const TradingPanel = () => {
  const dispatch = useDispatch();
  const { currentSymbol } = useSelector(state => state.marketData);
  const { data } = useSelector(state => state.marketData);
  const [orderType, setOrderType] = useState('buy');
  const [quantity, setQuantity] = useState(100);
  const [orderStyle, setOrderStyle] = useState('market');
  const [limitPrice, setLimitPrice] = useState('');

  const currentPrice = data.length > 0 ? data[data.length - 1].close : 0;

  const handleSymbolChange = (e) => {
    dispatch(setCurrentSymbol(e.target.value.toUpperCase()));
  };

  const handlePlaceOrder = () => {
    const order = {
      symbol: currentSymbol,
      type: orderType,
      quantity: parseInt(quantity),
      orderStyle,
      price: orderStyle === 'limit' ? parseFloat(limitPrice) : currentPrice,
      timestamp: new Date().toISOString(),
    };

    dispatch(addOrder(order));
    
    // Reset form
    setQuantity(100);
    setLimitPrice('');
  };

  return (
    <div className="bg-trading-darker p-4 rounded-lg">
      <h3 className="text-lg font-semibold text-trading-text mb-4">Trade Execution</h3>

      {/* Symbol Selection */}
      <div className="mb-4">
        <label className="block text-sm text-trading-muted mb-2">Symbol</label>
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-trading-muted" />
          <input
            type="text"
            value={currentSymbol}
            onChange={handleSymbolChange}
            className="w-full pl-10 pr-4 py-2 bg-trading-dark border border-trading-muted rounded-lg text-trading-text focus:border-trading-accent focus:outline-none"
            placeholder="Enter symbol..."
          />
        </div>
      </div>

      {/* Current Price */}
      <div className="mb-4 p-3 bg-trading-dark rounded-lg">
        <div className="text-sm text-trading-muted">Current Price</div>
        <div className="text-lg font-bold text-trading-text">
          ${currentPrice.toFixed(2)}
        </div>
      </div>

      {/* Order Type */}
      <div className="mb-4">
        <label className="block text-sm text-trading-muted mb-2">Order Type</label>
        <div className="flex space-x-2">
          <button
            onClick={() => setOrderType('buy')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-colors ${
              orderType === 'buy'
                ? 'bg-trading-success text-white'
                : 'bg-trading-dark text-trading-muted hover:text-trading-text'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Buy</span>
          </button>
          <button
            onClick={() => setOrderType('sell')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-colors ${
              orderType === 'sell'
                ? 'bg-trading-danger text-white'
                : 'bg-trading-dark text-trading-muted hover:text-trading-text'
            }`}
          >
            <TrendingDown className="w-4 h-4" />
            <span>Sell</span>
          </button>
        </div>
      </div>

      {/* Quantity */}
      <div className="mb-4">
        <label className="block text-sm text-trading-muted mb-2">Quantity</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full px-4 py-2 bg-trading-dark border border-trading-muted rounded-lg text-trading-text focus:border-trading-accent focus:outline-none"
          placeholder="Enter quantity..."
        />
      </div>

      {/* Order Style */}
      <div className="mb-4">
        <label className="block text-sm text-trading-muted mb-2">Order Style</label>
        <select
          value={orderStyle}
          onChange={(e) => setOrderStyle(e.target.value)}
          className="w-full px-4 py-2 bg-trading-dark border border-trading-muted rounded-lg text-trading-text focus:border-trading-accent focus:outline-none"
        >
          <option value="market">Market</option>
          <option value="limit">Limit</option>
          <option value="stop">Stop</option>
        </select>
      </div>

      {/* Limit Price */}
      {orderStyle === 'limit' && (
        <div className="mb-4">
          <label className="block text-sm text-trading-muted mb-2">Limit Price</label>
          <input
            type="number"
            step="0.01"
            value={limitPrice}
            onChange={(e) => setLimitPrice(e.target.value)}
            className="w-full px-4 py-2 bg-trading-dark border border-trading-muted rounded-lg text-trading-text focus:border-trading-accent focus:outline-none"
            placeholder="Enter limit price..."
          />
        </div>
      )}

      {/* Order Summary */}
      <div className="mb-4 p-3 bg-trading-dark rounded-lg">
        <div className="text-sm text-trading-muted mb-1">Order Value</div>
        <div className="text-lg font-bold text-trading-text">
          ${(quantity * currentPrice).toLocaleString()}
        </div>
      </div>

      {/* Place Order Button */}
      <button
        onClick={handlePlaceOrder}
        className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
          orderType === 'buy'
            ? 'bg-trading-success hover:bg-green-600 text-white'
            : 'bg-trading-danger hover:bg-red-600 text-white'
        }`}
      >
        Place {orderType.toUpperCase()} Order
      </button>
    </div>
  );
};

export default TradingPanel;