// GeneratorPage.jsx
import React, { useState } from 'react';
import { Upload, Loader2 } from 'lucide-react';

const GeneratorPage = () => {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    setProgress(0);

    // Simulate progress
    const interval = setInterval(() => {
      setProgress(prev => (prev >= 90 ? prev : prev + 10));
    }, 500);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await fetch('/upload', {
        method: 'POST',
        body: formData
      });

      clearInterval(interval);
      setProgress(100);
      
      if (response.ok) {
        const data = await response.json();
        alert(`Payload generated! Download: ${data.downloadUrl}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to generate payload');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Upload className="w-6 h-6" /> Payload Generator
      </h2>
      
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Upload File (EXE, PDF, IMG)</label>
        <input 
          type="file" 
          onChange={handleUpload}
          className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
        />
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span>Injection Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
          <div 
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <button 
        disabled={!file || loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded disabled:opacity-50"
      >
        {loading ? <Loader2 className="animate-spin inline w-5 h-5" /> : 'Generate & Send'}
      </button>
    </div>
  );
};

export default GeneratorPage;
