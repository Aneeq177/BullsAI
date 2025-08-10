import React, { useEffect, useRef, useState } from 'react';
import { createChart, ColorType } from 'lightweight-charts';

const CandlestickChart = ({ data, predictions, height = 400 }) => {
  const chartContainerRef = useRef();
  const chartRef = useRef(null);
  const candlestickSeriesRef = useRef(null);
  const predictionSeriesRef = useRef(null);
  const volumeSeriesRef = useRef(null);
  const [isChartReady, setIsChartReady] = useState(false);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Get container width dynamically
    const containerWidth = chartContainerRef.current.offsetWidth;

    // Create chart with professional styling
    chartRef.current = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#1e1e1e' },
        textColor: '#d1d4dc',
      },
      grid: {
        vertLines: { color: '#2b2b43' },
        horzLines: { color: '#2b2b43' },
      },
      crosshair: {
        mode: 1,
      },
      rightPriceScale: {
        borderColor: '#485c7b',
      },
      timeScale: {
        borderColor: '#485c7b',
        timeVisible: true,
        secondsVisible: false,
      },
      width: containerWidth - 20, // Subtract padding to prevent overflow
      height: height,
    });

    // Add candlestick series
    candlestickSeriesRef.current = chartRef.current.addCandlestickSeries({
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderVisible: false,
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350',
    });

    // Add volume series
    volumeSeriesRef.current = chartRef.current.addHistogramSeries({
      color: '#26a69a',
      priceFormat: {
        type: 'volume',
      },
      priceScaleId: 'volume',
    });

    chartRef.current.priceScale('volume').applyOptions({
      scaleMargins: {
        top: 0.7,
        bottom: 0,
      },
    });

    // Add prediction overlay as line series
    predictionSeriesRef.current = chartRef.current.addLineSeries({
      color: '#ff6b35',
      lineWidth: 2,
      lineStyle: 2, // Dashed line for predictions
      crosshairMarkerVisible: true,
      lastValueVisible: true,
      priceLineVisible: false,
      title: 'AI Prediction',
    });

    setIsChartReady(true);

    return () => {
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
      }
    };
  }, [height]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (chartRef.current && chartContainerRef.current) {
        const containerWidth = chartContainerRef.current.offsetWidth;
        chartRef.current.applyOptions({ 
          width: containerWidth - 20 
        });
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isChartReady]);

  // Update chart data
  useEffect(() => {
    if (!isChartReady || !data || data.length === 0) return;

    try {
      // Update candlestick data
      candlestickSeriesRef.current.setData(data);

      // Update volume data
      const volumeData = data.map(item => ({
        time: item.time,
        value: item.volume,
        color: item.close > item.open ? '#26a69a50' : '#ef535050',
      }));
      volumeSeriesRef.current.setData(volumeData);

      chartRef.current.timeScale().fitContent();
    } catch (error) {
      console.error('Error updating chart data:', error);
    }
  }, [isChartReady, data]);

  // Update predictions
  useEffect(() => {
    if (!isChartReady || !predictions || !predictions.predictions) return;

    try {
      const predictionData = predictions.predictions.map(pred => ({
        time: pred.time,
        value: pred.value,
      }));

      predictionSeriesRef.current.setData(predictionData);
    } catch (error) {
      console.error('Error updating predictions:', error);
    }
  }, [isChartReady, predictions]);

  return (
    <div className="relative">
      <div ref={chartContainerRef} style={{ width: '100%', height }} />
      {!isChartReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-trading-dark">
          <div className="text-trading-text">Loading chart...</div>
        </div>
      )}
    </div>
  );
};

export default CandlestickChart;