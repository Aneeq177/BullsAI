export const generatePrediction = (historicalData, symbol) => {
  if (historicalData.length < 10) {
    return null;
  }

  const recentData = historicalData.slice(-10);
  const currentPrice = recentData[recentData.length - 1].close;
  
  // Simple momentum-based prediction
  const priceChanges = recentData.slice(1).map((point, i) => 
    point.close - recentData[i].close
  );
  
  const avgChange = priceChanges.reduce((sum, change) => sum + change, 0) / priceChanges.length;
  const volatility = Math.sqrt(
    priceChanges.reduce((sum, change) => sum + Math.pow(change - avgChange, 2), 0) / priceChanges.length
  );

  // Generate prediction for next 5 minutes
  const predictions = [];
  let predictedPrice = currentPrice;
  
  for (let i = 1; i <= 5; i++) {
    const trend = avgChange * 0.8; // Dampen the trend
    const noise = (Math.random() - 0.5) * volatility * 0.5;
    predictedPrice += trend + noise;
    
    predictions.push({
      time: recentData[recentData.length - 1].time + (i * 60),
      value: parseFloat(predictedPrice.toFixed(2)),
    });
  }

  // Calculate confidence based on recent volatility and trend consistency
  const trendConsistency = Math.abs(avgChange) / (volatility + 0.01);
  const baseConfidence = Math.min(85, Math.max(15, 50 + (trendConsistency * 20)));
  const confidence = parseFloat(baseConfidence.toFixed(1));

  const direction = avgChange > 0 ? 'bullish' : 'bearish';
  const magnitude = Math.abs((predictions[4].value - currentPrice) / currentPrice * 100);

  return {
    predictions,
    confidence,
    direction,
    magnitude: parseFloat(magnitude.toFixed(2)),
    timeframe: '5m',
    currentPrice,
    targetPrice: predictions[4].value,
  };
};

export const calculateRiskMetrics = (currentPrice, prediction) => {
  if (!prediction) {
    return {
      stopLoss: 0,
      takeProfit: 0,
      riskReward: 0,
      positionSize: 0,
    };
  }

  const targetPrice = prediction.targetPrice;
  const direction = prediction.direction;
  
  // Calculate stop loss (2% risk)
  const stopLossPercent = 0.02;
  const stopLoss = direction === 'bullish' 
    ? currentPrice * (1 - stopLossPercent)
    : currentPrice * (1 + stopLossPercent);

  // Take profit is the predicted target
  const takeProfit = targetPrice;

  // Calculate risk-reward ratio
  const risk = Math.abs(currentPrice - stopLoss);
  const reward = Math.abs(takeProfit - currentPrice);
  const riskReward = reward / risk;

  // Position sizing (risk 1% of account per trade)
  const accountBalance = 100000; // Default account balance
  const riskAmount = accountBalance * 0.01;
  const positionSize = Math.floor(riskAmount / risk);

  return {
    stopLoss: parseFloat(stopLoss.toFixed(2)),
    takeProfit: parseFloat(takeProfit.toFixed(2)),
    riskReward: parseFloat(riskReward.toFixed(2)),
    positionSize,
  };
};