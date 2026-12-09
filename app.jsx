// App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GeneratorPage from './GeneratorPage';
import DashboardPage from './DashboardPage';
import ControlPage from './ControlPage';
import Navbar from './Navbar';
import { ThemeProvider } from './ThemeContext';
import socketService from './socketService';

function App() {
  const [view, setView] = useState('generator');

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Navbar currentView={view} setView={setView} />
        <div className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<GeneratorPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/control/:id" element={<ControlPage />} />
          </Routes>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
