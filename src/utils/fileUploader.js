export const uploadCSVFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (event) => {
      try {
        const csvData = event.target.result;
        resolve(csvData);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    
    reader.readAsText(file);
  });
};

export const validateCSVStructure = (csvData) => {
  const lines = csvData.split('\n');
  if (lines.length < 2) {
    throw new Error('CSV file must have at least 2 lines (header + data)');
  }
  
  const headers = lines[0].toLowerCase().split(',');
  const requiredHeaders = ['date', 'open', 'high', 'low', 'close'];
  
  const missingHeaders = requiredHeaders.filter(header => 
    !headers.some(h => h.includes(header))
  );
  
  if (missingHeaders.length > 0) {
    throw new Error(`Missing required columns: ${missingHeaders.join(', ')}`);
  }
  
  return true;
};