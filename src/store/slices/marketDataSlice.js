import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentSymbol: 'AAPL',
  timeframe: '1m',
  data: [],
  isLoading: false,
  lastUpdate: null,
  marketStatus: 'open',
};

export const marketDataSlice = createSlice({
  name: 'marketData',
  initialState,
  reducers: {
    setCurrentSymbol: (state, action) => {
      state.currentSymbol = action.payload;
    },
    setTimeframe: (state, action) => {
      state.timeframe = action.payload;
    },
    updateMarketData: (state, action) => {
      state.data = action.payload;
      state.lastUpdate = new Date().toISOString();
    },
    addNewDataPoint: (state, action) => {
      state.data.push(action.payload);
      if (state.data.length > 1000) {
        state.data = state.data.slice(-1000);
      }
      state.lastUpdate = new Date().toISOString();
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setMarketStatus: (state, action) => {
      state.marketStatus = action.payload;
    },
  },
});

export const { 
  setCurrentSymbol, 
  setTimeframe, 
  updateMarketData, 
  addNewDataPoint, 
  setLoading,
  setMarketStatus 
} = marketDataSlice.actions;

export default marketDataSlice.reducer;