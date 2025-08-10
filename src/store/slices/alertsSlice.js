import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  alerts: [
    {
      id: 1,
      symbol: 'AAPL',
      type: 'price',
      condition: 'above',
      value: 155,
      message: 'AAPL above $155',
      isActive: true,
      triggered: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 2,
      symbol: 'TSLA',
      type: 'prediction',
      condition: 'confidence_above',
      value: 80,
      message: 'TSLA prediction confidence above 80%',
      isActive: true,
      triggered: false,
      createdAt: new Date().toISOString(),
    },
  ],
  notifications: [],
  settings: {
    emailEnabled: true,
    pushEnabled: true,
    soundEnabled: false,
  },
};

export const alertsSlice = createSlice({
  name: 'alerts',
  initialState,
  reducers: {
    addAlert: (state, action) => {
      const newAlert = {
        id: Date.now(),
        ...action.payload,
        isActive: true,
        triggered: false,
        createdAt: new Date().toISOString(),
      };
      state.alerts.push(newAlert);
    },
    removeAlert: (state, action) => {
      state.alerts = state.alerts.filter(alert => alert.id !== action.payload);
    },
    toggleAlert: (state, action) => {
      const alertIndex = state.alerts.findIndex(alert => alert.id === action.payload);
      if (alertIndex !== -1) {
        state.alerts[alertIndex].isActive = !state.alerts[alertIndex].isActive;
      }
    },
    triggerAlert: (state, action) => {
      const { id, timestamp } = action.payload;
      const alertIndex = state.alerts.findIndex(alert => alert.id === id);
      if (alertIndex !== -1) {
        state.alerts[alertIndex].triggered = true;
        state.alerts[alertIndex].triggeredAt = timestamp;
        
        // Add notification
        state.notifications.push({
          id: Date.now(),
          message: state.alerts[alertIndex].message,
          timestamp,
          type: 'alert',
        });
      }
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },
    updateSettings: (state, action) => {
      state.settings = { ...state.settings, ...action.payload };
    },
  },
});

export const { 
  addAlert, 
  removeAlert, 
  toggleAlert, 
  triggerAlert, 
  clearNotifications, 
  updateSettings 
} = alertsSlice.actions;

export default alertsSlice.reducer;