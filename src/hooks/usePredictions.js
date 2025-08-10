import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  updatePredictions, 
  setConfidence, 
  setCurrentPrediction, 
  updateRiskMetrics, 
  setGenerating,
  addPrediction 
} from '../store/slices/predictionsSlice';
import { generatePrediction, calculateRiskMetrics } from '../utils/predictionGenerator';

export const usePredictions = () => {
  const dispatch = useDispatch();
  const { predictions, confidence, currentPrediction, riskMetrics, isGenerating } = useSelector(state => state.predictions);
  const { data: marketData, currentSymbol } = useSelector(state => state.marketData);

  const generateNewPrediction = useCallback(async () => {
    if (marketData.length === 0) return;

    dispatch(setGenerating(true));
    try {
      // Simulate AI prediction generation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const lastPrice = marketData[marketData.length - 1].close;
      const prediction = generatePrediction(marketData, currentSymbol);
      const risks = calculateRiskMetrics(lastPrice, prediction);

      dispatch(setCurrentPrediction(prediction));
      dispatch(setConfidence(prediction.confidence));
      dispatch(updateRiskMetrics(risks));
      dispatch(addPrediction({
        ...prediction,
        timestamp: new Date().toISOString(),
        symbol: currentSymbol,
      }));
    } catch (error) {
      console.error('Error generating prediction:', error);
    } finally {
      dispatch(setGenerating(false));
    }
  }, [dispatch, marketData, currentSymbol]);

  useEffect(() => {
    if (marketData.length > 50) { // Only generate predictions with sufficient data
      generateNewPrediction();
    }
  }, [currentSymbol]); // Generate new prediction when symbol changes

  // Generate predictions periodically
  useEffect(() => {
    const interval = setInterval(() => {
      if (marketData.length > 50) {
        generateNewPrediction();
      }
    }, 30000); // Generate new prediction every 30 seconds

    return () => clearInterval(interval);
  }, [generateNewPrediction, marketData.length]);

  return {
    predictions,
    confidence,
    currentPrediction,
    riskMetrics,
    isGenerating,
    generatePrediction: generateNewPrediction,
  };
};