import React from 'react';
import { TIME_ZONES } from '../constants';

interface OffsetSelectorProps {
  currentOffset: number;
  onOffsetChange: (newOffset: number) => void;
}

const OffsetSelector: React.FC<OffsetSelectorProps> = ({ currentOffset, onOffsetChange }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700 w-full max-w-2xl mx-auto mb-8">
      <div className="flex-1">
        <label htmlFor="user-location" className="block text-sm font-medium text-slate-400 mb-1">
          Your Simulated Location (Time Zone)
        </label>
        <p className="text-xs text-slate-500 mb-2">
          This determines the "Local Time" shown in the table below.
        </p>
        <div className="relative">
          <select
            id="user-location"
            value={currentOffset}
            onChange={(e) => onOffsetChange(parseFloat(e.target.value))}
            className="block w-full rounded-md border-slate-600 bg-slate-900 text-slate-100 py-2.5 pl-3 pr-10 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-base appearance-none shadow-sm cursor-pointer hover:bg-slate-850 transition-colors"
          >
            {TIME_ZONES.map((zone) => (
              <option key={zone.offsetString} value={zone.offset}>
                {zone.offsetString} — {zone.places.split(',')[0]}...
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
      
      <div className="text-right hidden sm:block">
        <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
           Current Selection
        </div>
        <div className="text-2xl font-bold text-indigo-400 tabular-nums">
           UTC{currentOffset >= 0 ? '+' : ''}{currentOffset}
        </div>
      </div>
    </div>
  );
};

export default OffsetSelector;
