import React, { useState, useEffect } from 'react';
import OffsetSelector from './components/OffsetSelector';
import TimeZoneTable from './components/TimeZoneTable';

const App: React.FC = () => {
  // Initialize userOffset with the browser's current offset
  // getTimezoneOffset() returns difference in minutes (UTC - Local). 
  // e.g. UTC-5 returns 300. We want -5. So: - (300 / 60) = -5.
  const [userOffset, setUserOffset] = useState<number>(0);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const browserOffset = -new Date().getTimezoneOffset() / 60;
    setUserOffset(browserOffset);
    setIsInitialized(true);
  }, []);

  if (!isInitialized) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">Loading Time Engines...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Header / Hero */}
      <header className="bg-slate-900 border-b border-slate-800 pt-12 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-4">
            2026 New Year Tracker
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Track the arrival of 2026 across the globe. See when different time zones celebrate, adjusted to your own local time.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Controls */}
        <OffsetSelector 
          currentOffset={userOffset} 
          onOffsetChange={setUserOffset} 
        />

        {/* Table */}
        <div className="space-y-4">
          <div className="flex justify-between items-end px-1">
            <h2 className="text-xl font-bold text-slate-200">
              Global Celebration Schedule
            </h2>
            <div className="text-xs text-slate-500 italic">
               * Calculated for January 1, 2026
            </div>
          </div>
          
          <TimeZoneTable userOffset={userOffset} />
          
          <div className="mt-6 text-center text-sm text-slate-600">
             <p>Data includes 38 standard time zone offsets ranging from UTC+14:00 to UTC-12:00.</p>
             <p className="mt-1">Times are calculated based on the standard offset and do not account for future political changes to DST rules.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
