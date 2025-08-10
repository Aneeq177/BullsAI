import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateMarketData, addNewDataPoint, setLoading } from '../store/slices/marketDataSlice';
import { generateDummyData, generateRealtimeData } from '../utils/dataGenerator';

export const useMarketData = () => {
  const dispatch = useDispatch();
  const { currentSymbol, timeframe, data, isLoading } = useSelector(state => state.marketData);

  const loadInitialData = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generate dummy data for the symbol
      const dummyData = generateDummyData(currentSymbol, 1000);
      dispatch(updateMarketData(dummyData));
    } catch (error) {
      console.error('Error loading market data:', error);
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, currentSymbol]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (data.length > 0) {
        const lastDataPoint = data[data.length - 1];
        const newDataPoint = generateRealtimeData(lastDataPoint);
        dispatch(addNewDataPoint(newDataPoint));
      }
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [dispatch, data]);

  return {
    data,
    isLoading,
    currentSymbol,
    timeframe,
    refreshData: loadInitialData,
  };
};