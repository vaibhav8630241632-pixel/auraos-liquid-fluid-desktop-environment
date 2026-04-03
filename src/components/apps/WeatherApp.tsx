import React from 'react';
import { Cloud, Sun, CloudRain, Wind, Droplets } from 'lucide-react';
export function WeatherApp() {
  const days = [
    { name: 'Mon', temp: 22, icon: <Sun className="text-yellow-400" /> },
    { name: 'Tue', temp: 19, icon: <Cloud className="text-gray-400" /> },
    { name: 'Wed', temp: 18, icon: <CloudRain className="text-blue-400" /> },
    { name: 'Thu', temp: 24, icon: <Sun className="text-yellow-400" /> },
    { name: 'Fri', temp: 23, icon: <Cloud className="text-gray-300" /> },
  ];
  return (
    <div className="h-full flex flex-col p-6 bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-white">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-4xl font-light tracking-tight">San Francisco</h2>
          <p className="text-white/60 font-medium">Mostly Sunny</p>
        </div>
        <div className="text-right">
          <div className="text-6xl font-thin">72°</div>
          <div className="text-sm text-white/40">H:75° L:64°</div>
        </div>
      </div>
      <div className="flex gap-4 mb-8">
        <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-2">
          <Wind size={20} className="text-white/40" />
          <span className="text-sm font-semibold">12 mph</span>
          <span className="text-[10px] text-white/30 uppercase tracking-widest">Wind</span>
        </div>
        <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-2">
          <Droplets size={20} className="text-white/40" />
          <span className="text-sm font-semibold">64%</span>
          <span className="text-[10px] text-white/30 uppercase tracking-widest">Humidity</span>
        </div>
      </div>
      <div className="mt-auto">
        <p className="text-[10px] text-white/30 uppercase tracking-widest mb-4">5-Day Forecast</p>
        <div className="flex justify-between">
          {days.map(d => (
            <div key={d.name} className="flex flex-col items-center gap-2">
              <span className="text-xs text-white/60">{d.name}</span>
              {d.icon}
              <span className="text-sm font-semibold">{d.temp}°</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}