# BullsAI Trading Dashboard

A comprehensive AI-powered trading dashboard built with React and TradingView Lightweight Charts. This application provides real-time market data visualization, AI-powered price predictions, risk management tools, customizable watchlists, smart alerts, and backtesting capabilities.

## 🚀 Features

### Core Features
- **Interactive Candlestick Charts** with TradingView Lightweight Charts
- **AI-Powered Price Predictions** for 1-5 minute intervals
- **Confidence Scoring** for each prediction with visual indicators
- **Real-time Market Data** simulation with WebSocket-like updates
- **Risk Management Tools** with stop-loss and take-profit calculations

### Advanced Features
- **Customizable Watchlists** with drag-and-drop functionality
- **Smart Alert System** with price and prediction-based triggers
- **Backtesting Mode** to simulate historical trading strategies
- **Portfolio Management** with position tracking
- **Real-time Notifications** with browser notification support

## 🛠 Technology Stack

- **Frontend**: React 18 with Hooks and Redux Toolkit
- **Charts**: TradingView Lightweight Charts
- **Styling**: Tailwind CSS with custom trading theme
- **State Management**: Redux Toolkit
- **Icons**: Lucide React
- **Data**: Simulated market data compatible with Kaggle datasets

## 📦 Installation & Setup

### Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm start
```

The application will open at `http://localhost:3000`

## 🎮 Usage Guide

### Getting Started
1. **Dashboard Overview**: The main interface displays real-time charts, watchlist, and trading tools
2. **Symbol Selection**: Use the watchlist or trading panel to switch between stocks
3. **AI Predictions**: View confidence scores and predicted price movements
4. **Risk Management**: Monitor suggested stop-loss and take-profit levels

### Key Features

#### Watchlist Management
- **Add Symbols**: Click the + button and enter stock symbols
- **Remove Symbols**: Click the trash icon next to any symbol
- **Switch Symbols**: Click any symbol to view its chart

#### Alert System
- **Create Alerts**: Click + in Alerts panel
- **Price Alerts**: Set alerts for price levels
- **AI Alerts**: Set alerts for prediction confidence levels
- **Notifications**: Receive browser notifications when alerts trigger

#### Risk Management
- **Automatic Calculations**: Stop-loss and take-profit levels calculated automatically
- **Risk/Reward Ratios**: Visual risk-reward analysis
- **Position Sizing**: Recommended position sizes based on risk parameters

#### Backtesting
- **Strategy Testing**: Test AI prediction strategies
- **Performance Metrics**: View returns, win rates, and drawdowns
- **Historical Analysis**: Analyze past trading performance

### Data Integration

#### Kaggle Dataset Integration
The app works with standard OHLCV format:
```csv
Date,Open,High,Low,Close,Volume
2024-01-01,150.25,155.80,149.50,154.30,1234567
```

## 🚀 Production Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `build` folder to Netlify

## 🧪 Testing

### Run Tests
```bash
npm test
```

## 📄 License

This project is open source and available under the MIT License.

---

**⚠️ Disclaimer**: This is a demonstration trading dashboard with simulated data. Do not use for actual trading without proper risk management and real market data integration.

**Built with ❤️ for the trading community**