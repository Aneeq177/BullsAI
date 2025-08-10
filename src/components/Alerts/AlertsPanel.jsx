import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addAlert, removeAlert, toggleAlert, clearNotifications } from '../../store/slices/alertsSlice';
import { Bell, Plus, Trash2, ToggleLeft, ToggleRight, CheckCircle } from 'lucide-react';

const AlertsPanel = () => {
  const dispatch = useDispatch();
  const { alerts, notifications } = useSelector(state => state.alerts);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAlert, setNewAlert] = useState({
    symbol: 'AAPL',
    type: 'price',
    condition: 'above',
    value: '',
    message: '',
  });

  const handleAddAlert = () => {
    if (newAlert.value && newAlert.message) {
      dispatch(addAlert({
        ...newAlert,
        value: parseFloat(newAlert.value),
      }));
      setNewAlert({
        symbol: 'AAPL',
        type: 'price',
        condition: 'above',
        value: '',
        message: '',
      });
      setShowAddForm(false);
    }
  };

  const handleRemoveAlert = (id) => {
    dispatch(removeAlert(id));
  };

  const handleToggleAlert = (id) => {
    dispatch(toggleAlert(id));
  };

  return (
    <div className="bg-trading-darker p-4 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Bell className="w-5 h-5 text-trading-accent" />
          <h3 className="text-lg font-semibold text-trading-text">Alerts</h3>
          {notifications.length > 0 && (
            <span className="bg-trading-accent text-white text-xs px-2 py-1 rounded-full">
              {notifications.length}
            </span>
          )}
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="p-2 text-trading-muted hover:text-trading-text transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="mb-4 p-3 bg-trading-success bg-opacity-10 border border-trading-success rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-trading-success" />
              <span className="text-sm font-medium text-trading-success">Active Alerts</span>
            </div>
            <button
              onClick={() => dispatch(clearNotifications())}
              className="text-xs text-trading-success hover:text-green-400 transition-colors"
            >
              Clear All
            </button>
          </div>
          <div className="space-y-1">
            {notifications.slice(0, 3).map((notification) => (
              <div key={notification.id} className="text-sm text-trading-text">
                {notification.message}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Alert Form */}
      {showAddForm && (
        <div className="mb-4 p-3 bg-trading-dark rounded-lg space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Symbol"
              value={newAlert.symbol}
              onChange={(e) => setNewAlert({...newAlert, symbol: e.target.value.toUpperCase()})}
              className="px-3 py-2 bg-trading-darker border border-trading-muted rounded text-trading-text focus:border-trading-accent focus:outline-none"
            />
            <select
              value={newAlert.type}
              onChange={(e) => setNewAlert({...newAlert, type: e.target.value})}
              className="px-3 py-2 bg-trading-darker border border-trading-muted rounded text-trading-text focus:border-trading-accent focus:outline-none"
            >
              <option value="price">Price</option>
              <option value="prediction">Prediction</option>
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <select
              value={newAlert.condition}
              onChange={(e) => setNewAlert({...newAlert, condition: e.target.value})}
              className="px-3 py-2 bg-trading-darker border border-trading-muted rounded text-trading-text focus:border-trading-accent focus:outline-none"
            >
              {newAlert.type === 'price' ? (
                <>
                  <option value="above">Above</option>
                  <option value="below">Below</option>
                </>
              ) : (
                <>
                  <option value="confidence_above">Confidence Above</option>
                  <option value="confidence_below">Confidence Below</option>
                </>
              )}
            </select>
            <input
              type="number"
              placeholder="Value"
              value={newAlert.value}
              onChange={(e) => setNewAlert({...newAlert, value: e.target.value})}
              className="px-3 py-2 bg-trading-darker border border-trading-muted rounded text-trading-text focus:border-trading-accent focus:outline-none"
            />
          </div>

          <input
            type="text"
            placeholder="Alert message"
            value={newAlert.message}
            onChange={(e) => setNewAlert({...newAlert, message: e.target.value})}
            className="w-full px-3 py-2 bg-trading-darker border border-trading-muted rounded text-trading-text focus:border-trading-accent focus:outline-none"
          />

          <button
            onClick={handleAddAlert}
            className="w-full py-2 bg-trading-accent text-white rounded hover:bg-orange-600 transition-colors"
          >
            Create Alert
          </button>
        </div>
      )}

      {/* Alerts List */}
      <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-3 rounded-lg border ${
              alert.isActive 
                ? 'bg-trading-dark border-trading-muted' 
                : 'bg-gray-800 border-gray-600 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-trading-text">{alert.symbol}</span>
                <span className="text-xs bg-trading-accent text-white px-2 py-1 rounded">
                  {alert.type}
                </span>
                {alert.triggered && (
                  <span className="text-xs bg-trading-success text-white px-2 py-1 rounded">
                    Triggered
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleToggleAlert(alert.id)}
                  className="text-trading-muted hover:text-trading-text transition-colors"
                >
                  {alert.isActive ? (
                    <ToggleRight className="w-5 h-5 text-trading-success" />
                  ) : (
                    <ToggleLeft className="w-5 h-5" />
                  )}
                </button>
                <button
                  onClick={() => handleRemoveAlert(alert.id)}
                  className="text-trading-muted hover:text-trading-danger transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="text-sm text-trading-muted">
              {alert.condition.replace('_', ' ')} {alert.value}
              {alert.type === 'prediction' && '%'}
            </div>
            
            <div className="text-sm text-trading-text mt-1">
              {alert.message}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertsPanel;