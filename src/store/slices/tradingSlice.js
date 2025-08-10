import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  positions: [],
  orders: [],
  portfolio: {
    totalValue: 100000,
    cashBalance: 50000,
    dayChange: 1250.75,
    dayChangePercent: 1.27,
  },
  backtesting: {
    isActive: false,
    results: null,
    parameters: {
      startDate: null,
      endDate: null,
      initialCapital: 10000,
      strategy: 'ai_predictions',
    },
  },
};

export const tradingSlice = createSlice({
  name: 'trading',
  initialState,
  reducers: {
    addPosition: (state, action) => {
      state.positions.push({
        id: Date.now(),
        ...action.payload,
        openedAt: new Date().toISOString(),
      });
    },
    closePosition: (state, action) => {
      const positionIndex = state.positions.findIndex(pos => pos.id === action.payload);
      if (positionIndex !== -1) {
        state.positions[positionIndex].closedAt = new Date().toISOString();
        state.positions[positionIndex].status = 'closed';
      }
    },
    addOrder: (state, action) => {
      state.orders.push({
        id: Date.now(),
        ...action.payload,
        createdAt: new Date().toISOString(),
        status: 'pending',
      });
    },
    updateOrder: (state, action) => {
      const { id, ...updates } = action.payload;
      const orderIndex = state.orders.findIndex(order => order.id === id);
      if (orderIndex !== -1) {
        state.orders[orderIndex] = { ...state.orders[orderIndex], ...updates };
      }
    },
    updatePortfolio: (state, action) => {
      state.portfolio = { ...state.portfolio, ...action.payload };
    },
    startBacktest: (state, action) => {
      state.backtesting.isActive = true;
      state.backtesting.parameters = { ...state.backtesting.parameters, ...action.payload };
    },
    completeBacktest: (state, action) => {
      state.backtesting.isActive = false;
      state.backtesting.results = action.payload;
    },
    updateBacktestParameters: (state, action) => {
      state.backtesting.parameters = { ...state.backtesting.parameters, ...action.payload };
    },
  },
});

export const { 
  addPosition, 
  closePosition, 
  addOrder, 
  updateOrder, 
  updatePortfolio, 
  startBacktest, 
  completeBacktest, 
  updateBacktestParameters 
} = tradingSlice.actions;

export default tradingSlice.reducer;