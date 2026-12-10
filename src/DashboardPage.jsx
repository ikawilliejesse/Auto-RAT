// DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { Monitor, Clock } from 'lucide-react';

const DashboardPage = ({ setView, setCurrentVictim }) => {
  const [victims, setVictims] = useState([]);

  useEffect(() => {
    const fetchVictims = async () => {
      const res = await fetch('/victims');
      const data = await res.json();
      setVictims(data);
    };
    fetchVictims();
    // Poll every 5 seconds
    const interval = setInterval(fetchVictims, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleVictimClick = (victim) => {
    setCurrentVictim(victim);
    setView('control');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {victims.map((victim) => (
        <div 
          key={victim._id} 
          onClick={() => handleVictimClick(victim)}
          className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow cursor-pointer hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-lg">{victim.name}</h3>
            <div className={`w-3 h-3 rounded-full ${victim.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
          </div>
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <Monitor className="w-4 h-4 mr-2" />
            <span>{victim.os}</span>
          </div>
          <div className="flex items-center text-xs text-gray-400 mt-2">
            <Clock className="w-3 h-3 mr-1" />
            Last Seen: {new Date(victim.lastSeen).toLocaleTimeString()}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardPage;
