import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  symbols: [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 2.35, changePercent: 1.59 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2750.80, change: -15.20, changePercent: -0.55 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 310.45, change: 5.67, changePercent: 1.86 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.67, change: 12.34, changePercent: 5.28 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 3180.25, change: -25.45, changePercent: -0.79 },
  ],
  customLists: [
    { id: 1, name: 'Tech Giants', symbols: ['AAPL', 'GOOGL', 'MSFT'] },
    { id: 2, name: 'AI Stocks', symbols: ['NVDA', 'AMD', 'INTC'] },
  ],
  isLoading: false,
};

export const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState,
  reducers: {
    addSymbol: (state, action) => {
      const exists = state.symbols.find(s => s.symbol === action.payload.symbol);
      if (!exists) {
        state.symbols.push(action.payload);
      }
    },
    removeSymbol: (state, action) => {
      state.symbols = state.symbols.filter(s => s.symbol !== action.payload);
    },
    updateSymbolData: (state, action) => {
      const { symbol, data } = action.payload;
      const symbolIndex = state.symbols.findIndex(s => s.symbol === symbol);
      if (symbolIndex !== -1) {
        state.symbols[symbolIndex] = { ...state.symbols[symbolIndex], ...data };
      }
    },
    createCustomList: (state, action) => {
      const newList = {
        id: Date.now(),
        name: action.payload.name,
        symbols: action.payload.symbols || [],
      };
      state.customLists.push(newList);
    },
    updateCustomList: (state, action) => {
      const { id, ...updates } = action.payload;
      const listIndex = state.customLists.findIndex(list => list.id === id);
      if (listIndex !== -1) {
        state.customLists[listIndex] = { ...state.customLists[listIndex], ...updates };
      }
    },
    deleteCustomList: (state, action) => {
      state.customLists = state.customLists.filter(list => list.id !== action.payload);
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { 
  addSymbol, 
  removeSymbol, 
  updateSymbolData, 
  createCustomList, 
  updateCustomList, 
  deleteCustomList, 
  setLoading 
} = watchlistSlice.actions;

export default watchlistSlice.reducer;