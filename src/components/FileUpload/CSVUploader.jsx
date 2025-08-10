import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateMarketData } from '../../store/slices/marketDataSlice';
import { uploadCSVFile, validateCSVStructure } from '../../utils/fileUploader';
import { processKaggleData } from '../../utils/marketDataProcessor';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';

const CSVUploader = () => {
  const dispatch = useDispatch();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFileUpload = async (file) => {
    if (!file || !file.name.endsWith('.csv')) {
      setUploadStatus({ type: 'error', message: 'Please select a CSV file' });
      return;
    }

    setIsUploading(true);
    setUploadStatus(null);

    try {
      const csvData = await uploadCSVFile(file);
      validateCSVStructure(csvData);
      
      const processedData = processKaggleData(csvData);
      
      if (processedData.length === 0) {
        throw new Error('No valid data found in CSV file');
      }

      dispatch(updateMarketData(processedData));
      setUploadStatus({ 
        type: 'success', 
        message: `Successfully loaded ${processedData.length} data points` 
      });
    } catch (error) {
      setUploadStatus({ type: 'error', message: error.message });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileUpload(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  return (
    <div className="bg-trading-darker p-4 rounded-lg">
      <h3 className="text-lg font-semibold text-trading-text mb-4 flex items-center space-x-2">
        <FileText className="w-5 h-5" />
        <span>Upload Market Data</span>
      </h3>

      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          dragOver
            ? 'border-trading-accent bg-trading-accent bg-opacity-10'
            : 'border-trading-muted'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {isUploading ? (
          <div className="flex flex-col items-center space-y-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-trading-accent"></div>
            <span className="text-trading-text">Processing CSV file...</span>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-3">
            <Upload className="w-12 h-12 text-trading-muted" />
            <div>
              <p className="text-trading-text font-medium">
                Drop your CSV file here or click to browse
              </p>
              <p className="text-sm text-trading-muted mt-1">
                Supports Kaggle stock price format (Date, Open, High, Low, Close, Volume)
              </p>
            </div>
            <input
              type="file"
              accept=".csv"
              onChange={(e) => handleFileUpload(e.target.files[0])}
              className="hidden"
              id="csv-upload"
            />
            <label
              htmlFor="csv-upload"
              className="px-4 py-2 bg-trading-accent text-white rounded-lg cursor-pointer hover:bg-orange-600 transition-colors"
            >
              Select CSV File
            </label>
          </div>
        )}
      </div>

      {/* Upload Status */}
      {uploadStatus && (
        <div className={`mt-4 p-3 rounded-lg flex items-center space-x-2 ${
          uploadStatus.type === 'success'
            ? 'bg-trading-success bg-opacity-10 border border-trading-success'
            : 'bg-trading-danger bg-opacity-10 border border-trading-danger'
        }`}>
          {uploadStatus.type === 'success' ? (
            <CheckCircle className="w-5 h-5 text-trading-success" />
          ) : (
            <AlertCircle className="w-5 h-5 text-trading-danger" />
          )}
          <span className={`text-sm ${
            uploadStatus.type === 'success' ? 'text-trading-success' : 'text-trading-danger'
          }`}>
            {uploadStatus.message}
          </span>
        </div>
      )}
    </div>
  );
};

export default CSVUploader;