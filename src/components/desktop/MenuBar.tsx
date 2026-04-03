import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Wifi, Battery, Search, Command } from 'lucide-react';
export function MenuBar() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 h-8 bg-white/10 dark:bg-black/20 backdrop-blur-xl border-b border-white/10 z-[9999] flex items-center justify-between px-4 text-xs font-medium text-white/90 select-none">
      <div className="flex items-center gap-4">
        <div className="font-bold flex items-center gap-1">
          <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 shadow-sm" />
          AuraOS
        </div>
        <div className="hidden sm:flex gap-4">
          <span className="hover:bg-white/10 px-2 py-0.5 rounded transition-colors cursor-default">File</span>
          <span className="hover:bg-white/10 px-2 py-0.5 rounded transition-colors cursor-default">Edit</span>
          <span className="hover:bg-white/10 px-2 py-0.5 rounded transition-colors cursor-default">View</span>
          <span className="hover:bg-white/10 px-2 py-0.5 rounded transition-colors cursor-default">Go</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <Wifi size={14} className="opacity-80" />
          <div className="flex items-center gap-1">
            <span className="text-[10px]">84%</span>
            <Battery size={14} className="opacity-80 rotate-[-90deg]" />
          </div>
          <Search size={14} className="opacity-80" />
          <div className="flex items-center gap-1 opacity-80">
            <Command size={12} />
            <span>K</span>
          </div>
        </div>
        <div className="w-px h-4 bg-white/20 mx-1" />
        <div className="tabular-nums font-semibold tracking-tight">
          {format(time, 'EEE MMM d  h:mm:ss a')}
        </div>
      </div>
    </div>
  );
}