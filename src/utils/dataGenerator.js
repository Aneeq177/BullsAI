export const generateDummyData = (symbol = 'AAPL', count = 1000) => {
  const data = [];
  let basePrice = getBasePrice(symbol);
  let currentTime = Math.floor(Date.now() / 1000) - (count * 60); // Start from count minutes ago

  for (let i = 0; i < count; i++) {
    const volatility = 0.02; // 2% volatility
    const change = (Math.random() - 0.5) * volatility * basePrice;
    
    const open = basePrice;
    const close = basePrice + change;
    const high = Math.max(open, close) + Math.random() * volatility * basePrice * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * basePrice * 0.5;
    const volume = Math.floor(Math.random() * 1000000 + 100000);

    data.push({
      time: currentTime + (i * 60), // 1-minute intervals
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume,
    });

    basePrice = close;
  }

  return data;
};

export const generateRealtimeData = (lastDataPoint) => {
  const volatility = 0.01;
  const change = (Math.random() - 0.5) * volatility * lastDataPoint.close;
  
  const open = lastDataPoint.close;
  const close = open + change;
  const high = Math.max(open, close) + Math.random() * volatility * lastDataPoint.close * 0.3;
  const low = Math.min(open, close) - Math.random() * volatility * lastDataPoint.close * 0.3;
  const volume = Math.floor(Math.random() * 500000 + 50000);

  return {
    time: lastDataPoint.time + 60, // Next minute
    open: parseFloat(open.toFixed(2)),
    high: parseFloat(high.toFixed(2)),
    low: parseFloat(low.toFixed(2)),
    close: parseFloat(close.toFixed(2)),
    volume,
  };
};

const getBasePrice = (symbol) => {
  const basePrices = {
    'AAPL': 150,
    'GOOGL': 2750,
    'MSFT': 310,
    'TSLA': 245,
    'AMZN': 3180,
    'NVDA': 450,
    'META': 320,
    'NFLX': 400,
  };
  return basePrices[symbol] || 100;
};