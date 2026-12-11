GeneratorPage.jsx
import React, { useState } from 'react';
import { Upload, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const GeneratorPage = () => {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, uploading, success, error
  const [message, setMessage] = useState('');

  // HARDCODED REARND BACKEND URL
  const BACKEND_URL = "https://auto-rat-backend.onrender.com";

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setStatus('idle');
      setMessage('');
    }
  };

  const handleGenerate = async () => {
    if (!file) {
      setStatus('error');
      setMessage('Please select a file first.');
      return;
    }

    setStatus('uploading');
    setMessage('Injecting payload...');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${BACKEND_URL}/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      
      setStatus('success');
      setMessage('Payload generated successfully! Downloading...');

      // Trigger Download
      const link = document.createElement('a');
      link.href = `${BACKEND_URL}${data.downloadUrl}`;
      link.download = `payload_${Date.now()}.html`; // Default extension
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (error) {
      console.error('Error:', error);
      setStatus('error');
      setMessage(`Failed: ${error.message}`);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold mb-6 text-center flex items-center justify-center gap-2">
        <Upload className="w-6 h-6 text-blue-500" />
        Payload Generator
      </h2>

      {/* File Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          Select Target File (EXE, PDF, DOCX, etc.)
        </label>
        <input 
          type="file" 
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100
            dark:file:bg-gray-700 dark:file:text-gray-300
            cursor-pointer bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg"
        />
        {file && (
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            Selected: {file.name} ({(file.size / 1024).toFixed(2)} KB)
          </p>
        )}
      </div>

      {/* Generate Button */}
      <button 
        onClick={handleGenerate}
        disabled={status === 'uploading' || !file}
        className={`w-full py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all
          ${status === 'uploading' ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} 
          text-white shadow-md disabled:opacity-70`}
      >
        {status === 'uploading' ? (
          <>
            <Loader2 className="animate-spin w-5 h-5" />
            Generating...
          </>
        ) : (
          <>
            <Upload className="w-5 h-5" />
            Generate & Inject
          </>
        )}
      </button>

      {/* Status Messages */}
      <div className="mt-4 min-h-[24px]">
        {status === 'success' && (
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm">
            <CheckCircle className="w-4 h-4" />
            {message}
          </div>
        )}
        {status === 'error' && (
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm">
            <AlertCircle className="w-4 h-4" />
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default GeneratorPage;
