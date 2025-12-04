import React, { useEffect, useState } from 'react';
import { TIME_ZONES, TARGET_YEAR, TARGET_MONTH, TARGET_DAY } from '../constants';

interface TimeZoneTableProps {
  userOffset: number;
}

const TimeZoneTable: React.FC<TimeZoneTableProps> = ({ userOffset }) => {
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format a date to HH:mm DD/MM
  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  };

  const calculateRowData = (zoneOffset: number) => {
    // 1. When is 00:00 Jan 1, 2026 in THIS zone (in UTC)?
    // Formula: TargetUTC = Midnight_Zone - ZoneOffset
    // We treat Midnight_Zone as timestamp 0 relative to itself, adjusted by offset.
    // Easier way:
    // Create a UTC date for 2026-01-01 00:00:00
    // Subtract the zone offset to find the absolute UTC moment it happens.
    
    // UTC timestamp of 2026-01-01 00:00:00 is not fixed; it depends on the zone.
    // We want the moment when the wall clock in Zone X reads 00:00.
    // WallClock = UTC + Offset => UTC = WallClock - Offset
    
    const targetWallClockISO = `${TARGET_YEAR}-01-01T00:00:00.000Z`; // Treat as base
    const baseTime = new Date(Date.UTC(TARGET_YEAR, TARGET_MONTH, TARGET_DAY, 0, 0, 0)).getTime();
    
    // The specific moment in global absolute time (UTC ms) when this zone hits midnight.
    // If zone is +14, it hits midnight 14 hours BEFORE UTC hits midnight.
    const celebrationMomentUTC = baseTime - (zoneOffset * 60 * 60 * 1000);

    // 2. What time is that for the USER?
    // User Local Time = UTC Moment + UserOffset
    const userLocalTimeMs = celebrationMomentUTC + (userOffset * 60 * 60 * 1000);
    const userLocalTimeDate = new Date(userLocalTimeMs);
    // Note: We use the UTC methods of this date object to display "User Local Time" 
    // because we manually shifted the MS by the offset.
    // Effectively, we are creating a "Fake UTC" date that looks like the user's local time.
    // However, Intl formatters usually use the browser's timezone. 
    // To strictly display the shifted time, we should treat the resulting Date 
    // as if we are reading its UTC components.
    
    const displayString = userLocalTimeDate.toLocaleDateString('en-US', {
        month: 'short', 
        day: 'numeric',
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true,
        timeZone: 'UTC' // Critical: Read the shifted time as UTC to avoid double shifting
    });


    // 3. Countdown
    // Difference between Celebration Moment and NOW (in absolute terms)
    const timeUntil = celebrationMomentUTC - now.getTime();
    
    let countdownString = "Passed";
    let isUrgent = false;

    if (timeUntil > 0) {
      const days = Math.floor(timeUntil / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeUntil % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeUntil % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeUntil % (1000 * 60)) / 1000);
      
      if (days > 365) {
         countdownString = `> 1 Year`;
      } else if (days > 0) {
         countdownString = `${days}d ${hours}h ${minutes}m`;
      } else {
         countdownString = `${hours}h ${minutes}m ${seconds}s`;
         isUrgent = true;
      }
    }

    return {
      localDisplay: displayString,
      countdown: countdownString,
      isUrgent,
      celebrationMomentUTC
    };
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-700 shadow-xl bg-slate-800">
      <table className="w-full text-left text-sm text-slate-300">
        <thead className="bg-slate-900 text-xs uppercase font-semibold text-slate-400 sticky top-0 z-10">
          <tr>
            <th scope="col" className="px-6 py-4 border-b border-slate-700 whitespace-nowrap">
              Offset
            </th>
            <th scope="col" className="px-6 py-4 border-b border-slate-700">
              Zone Codes
            </th>
            <th scope="col" className="px-6 py-4 border-b border-slate-700 min-w-[200px]">
              Prominent Locations
            </th>
            <th scope="col" className="px-6 py-4 border-b border-slate-700 whitespace-nowrap">
              Local Celebration Time
              <span className="block text-[10px] normal-case opacity-60 font-normal">
                (Relative to your selected location)
              </span>
            </th>
            <th scope="col" className="px-6 py-4 border-b border-slate-700 whitespace-nowrap text-right">
              Countdown
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/50">
          {TIME_ZONES.map((zone) => {
            const { localDisplay, countdown, isUrgent, celebrationMomentUTC } = calculateRowData(zone.offset);
            
            // Highlight row if it is the NEXT one to celebrate within 24 hours
            const isImminent = countdown.includes('h') && !countdown.includes('d') && !countdown.includes('Year');
            
            return (
              <tr 
                key={zone.offsetString} 
                className={`hover:bg-slate-700/40 transition-colors ${isImminent ? 'bg-indigo-900/10' : ''}`}
              >
                <td className="px-6 py-4 font-medium text-slate-100 whitespace-nowrap">
                  {zone.offsetString}
                </td>
                <td className="px-6 py-4 font-mono text-xs text-indigo-300">
                  {zone.names.join(', ')}
                </td>
                <td className="px-6 py-4 text-slate-300">
                  {zone.places}
                </td>
                <td className="px-6 py-4 text-slate-200 whitespace-nowrap font-medium">
                  {localDisplay}
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap font-mono">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${
                    isUrgent 
                      ? 'bg-green-900 text-green-200 animate-pulse' 
                      : 'bg-slate-700 text-slate-300'
                  }`}>
                    {countdown}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TimeZoneTable;
