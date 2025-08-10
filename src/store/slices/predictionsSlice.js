import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  predictions: [],
  confidence: 0,
  currentPrediction: null,
  riskMetrics: {
    stopLoss: 0,
    takeProfit: 0,
    riskReward: 0,
    positionSize: 0,
  },
  isGenerating: false,
};

export const predictionsSlice = createSlice({
  name: 'predictions',
  initialState,
  reducers: {
    updatePredictions: (state, action) => {
      state.predictions = action.payload;
    },
    setConfidence: (state, action) => {
      state.confidence = action.payload;
    },
    setCurrentPrediction: (state, action) => {
      state.currentPrediction = action.payload;
    },
    updateRiskMetrics: (state, action) => {
      state.riskMetrics = { ...state.riskMetrics, ...action.payload };
    },
    setGenerating: (state, action) => {
      state.isGenerating = action.payload;
    },
    addPrediction: (state, action) => {
      state.predictions.push(action.payload);
      if (state.predictions.length > 100) {
        state.predictions = state.predictions.slice(-100);
      }
    },
  },
});

export const { 
  updatePredictions, 
  setConfidence, 
  setCurrentPrediction, 
  updateRiskMetrics, 
  setGenerating,
  addPrediction 
} = predictionsSlice.actions;

export default predictionsSlice.reducer;