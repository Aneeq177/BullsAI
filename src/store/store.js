import { configureStore } from '@reduxjs/toolkit';
import marketDataReducer from './slices/marketDataSlice';
import predictionsReducer from './slices/predictionsSlice';
import alertsReducer from './slices/alertsSlice';
import watchlistReducer from './slices/watchlistSlice';
import tradingReducer from './slices/tradingSlice';

export const store = configureStore({
  reducer: {
    marketData: marketDataReducer,
    predictions: predictionsReducer,
    alerts: alertsReducer,
    watchlist: watchlistReducer,
    trading: tradingReducer,
  },
});