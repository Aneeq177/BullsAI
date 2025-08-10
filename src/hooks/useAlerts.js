import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { triggerAlert } from '../store/slices/alertsSlice';

export const useAlerts = () => {
  const dispatch = useDispatch();
  const { alerts } = useSelector(state => state.alerts);
  const { data: marketData } = useSelector(state => state.marketData);
  const { confidence } = useSelector(state => state.predictions);

  useEffect(() => {
    if (marketData.length === 0) return;

    const currentPrice = marketData[marketData.length - 1].close;
    const timestamp = new Date().toISOString();

    alerts.forEach(alert => {
      if (!alert.isActive || alert.triggered) return;

      let shouldTrigger = false;

      switch (alert.type) {
        case 'price':
          if (alert.condition === 'above' && currentPrice > alert.value) {
            shouldTrigger = true;
          } else if (alert.condition === 'below' && currentPrice < alert.value) {
            shouldTrigger = true;
          }
          break;
        
        case 'prediction':
          if (alert.condition === 'confidence_above' && confidence > alert.value) {
            shouldTrigger = true;
          } else if (alert.condition === 'confidence_below' && confidence < alert.value) {
            shouldTrigger = true;
          }
          break;
        
        default:
          break;
      }

      if (shouldTrigger) {
        dispatch(triggerAlert({ id: alert.id, timestamp }));
        
        // Show browser notification if supported
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('BullsAI Alert', {
            body: alert.message,
            icon: '/favicon.ico',
          });
        }
      }
    });
  }, [alerts, marketData, confidence, dispatch]);

  return { alerts };
};