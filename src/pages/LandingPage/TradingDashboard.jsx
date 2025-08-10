import React, { useEffect, useState } from 'react';
import { useMarketData } from '../../hooks/useMarketData';
import { usePredictions } from '../../hooks/usePredictions';
import { useAlerts } from '../../hooks/useAlerts';
import CandlestickChart from '../../components/Chart/CandlestickChart';
import ChartControls from '../../components/Chart/ChartControls';
import MarketStatus from './MarketStatus';
import ConfidenceIndicator from '../../components/Trading/ConfidenceIndicator';
import RiskManagementPanel from '../../components/Trading/RiskManagementPanel';
import WatchlistPanel from '../../components/Watchlist/WatchlistPanel';
import AlertsPanel from '../../components/Alerts/AlertsPanel';
import BacktestingPanel from '../../components/Backtesting/BacktestingPanel';
import AIInsightPanel from '../../components/AI/AIInsightPanel';
import { Link } from 'react-router-dom';
const TradingDashboard = () => {
  const { data, isLoading } = useMarketData();
  const { currentPrediction, confidence, riskMetrics, isGenerating } = usePredictions();
  useAlerts(); // Initialize alert monitoring

  // Start of AI Insight integration
const [suggestion, setSuggestion] = useState("AI insight will appear here...");
const [isFetchingSuggestion, setIsFetchingSuggestion] = useState(false);

useEffect(() => {
  if (currentPrediction && confidence > 0) {
    setIsFetchingSuggestion(true);

    const predictionData = {
      ticker: "AAPL",
      current_price: currentPrice,
      predicted_price_5min: currentPrediction.price,
      confidence_score: confidence,
      sentiment: "Positive"
    };

    const fetchSuggestion = async () => {
      const backendUrl = "http://127.0.0.1:8000";
      try {
        const response = await fetch(`${backendUrl}/generate-suggestion`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(predictionData),
        });
        const result = await response.json();
        if (result.suggestion) {
          setSuggestion(result.suggestion);
        }
      } catch (error) {
        console.error("Failed to fetch suggestion:", error);
        setSuggestion("Could not retrieve AI insight at this time.");
      } finally {
        setIsFetchingSuggestion(false);
      }
    };

    fetchSuggestion();
  }
}, [currentPrediction, confidence]);
  // End of AI Insight integration

  // Request notification permission
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const currentPrice = data.length > 0 ? data[data.length - 1].close : 0;

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6 px-2">
        {/* This empty div is a spacer to help with centering */}
        <div className="w-32"></div>

        {/* Centered Title */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-trading-text mb-2">
            Bulls<span className="text-trading-accent">AI</span>
          </h1>
          <p className="text-trading-muted">AI-Powered Trading Dashboard</p>
        </div>

        {/* Your New "How It Works" Button */}
        <div className="w-32 flex justify-end">
          <Link 
            to="/how-it-works" 
            className="bg-trading-accent text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-80 transition-colors"
          >
            How It Works
          </Link>
        </div>
      </div>

      {/* Market Status */}
      <MarketStatus />

      {/* Main Content Grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* Left Sidebar */}
        <div className="col-span-3 space-y-4">
          <WatchlistPanel />
          <AlertsPanel />
        </div>

        {/* Center - Chart Area */}
        <div className="col-span-6 space-y-4">
          <ChartControls />
          <div className="bg-trading-darker rounded-lg p-4">
            {isLoading ? (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-trading-accent mx-auto mb-4"></div>
                  <div className="text-trading-text">Loading market data...</div>
                </div>
              </div>
            ) : (
              <CandlestickChart
                data={data}
                predictions={currentPrediction}
                height={500}
              />
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="col-span-3 space-y-4">
          <ConfidenceIndicator
            confidence={confidence}
            prediction={currentPrediction}
            isGenerating={isGenerating}
          />
          <RiskManagementPanel
            riskMetrics={riskMetrics}
            currentPrice={currentPrice}
          />
          <AIInsightPanel 
            suggestion={suggestion} 
            isLoading={isFetchingSuggestion} 
          />
        </div>
      </div>

      {/* Bottom Panel - Backtesting */}
      <div className="grid grid-cols-1">
        <BacktestingPanel />
      </div>

      {/* Footer */}
      <div className="text-center text-trading-muted text-sm py-4">
        <p>© 2025 BullsAI - Advanced AI Trading Platform</p>
      </div>
    </div>
  );
};

export default TradingDashboard;