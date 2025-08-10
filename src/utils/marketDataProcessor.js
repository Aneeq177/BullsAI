export const processKaggleData = (csvData) => {
  // Process CSV data from Kaggle dataset
  const lines = csvData.split('\n');
  const headers = lines[0].split(',');
  
  const data = [];
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',');
    if (values.length === headers.length) {
      const dataPoint = {
        time: Math.floor(new Date(values[0]).getTime() / 1000),
        open: parseFloat(values[1]),
        high: parseFloat(values[2]),
        low: parseFloat(values[3]),
        close: parseFloat(values[4]),
        volume: parseInt(values[5]) || 0,
      };
      data.push(dataPoint);
    }
  }
  
  return data.sort((a, b) => a.time - b.time);
};

export const formatPriceData = (data) => {
  return data.map(item => ({
    ...item,
    open: parseFloat(item.open.toFixed(2)),
    high: parseFloat(item.high.toFixed(2)),
    low: parseFloat(item.low.toFixed(2)),
    close: parseFloat(item.close.toFixed(2)),
  }));
};

export const calculateTechnicalIndicators = (data, period = 14) => {
  const indicators = [];
  
  for (let i = period; i < data.length; i++) {
    const subset = data.slice(i - period, i);
    
    // Simple Moving Average
    const sma = subset.reduce((sum, item) => sum + item.close, 0) / period;
    
    // RSI calculation
    const gains = [];
    const losses = [];
    
    for (let j = 1; j < subset.length; j++) {
      const change = subset[j].close - subset[j - 1].close;
      if (change > 0) {
        gains.push(change);
        losses.push(0);
      } else {
        gains.push(0);
        losses.push(Math.abs(change));
      }
    }
    
    const avgGain = gains.reduce((sum, gain) => sum + gain, 0) / gains.length;
    const avgLoss = losses.reduce((sum, loss) => sum + loss, 0) / losses.length;
    const rs = avgGain / (avgLoss || 1);
    const rsi = 100 - (100 / (1 + rs));
    
    indicators.push({
      time: data[i].time,
      sma: parseFloat(sma.toFixed(2)),
      rsi: parseFloat(rsi.toFixed(2)),
    });
  }
  
  return indicators;
};