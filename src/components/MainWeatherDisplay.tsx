'use client';

import { Cloud, MapPin } from 'lucide-react';

export default function MainWeatherDisplay() {
  return (
    <div className="weather-card p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
        {/* Left side - Temperature and location */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-gray-400 mb-2">
            <span>Friday</span>
            <span>7:59:50 PM</span>
          </div>
          
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-white font-medium">Bhubaneswar</span>
            <div className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-xs">i</span>
            </div>
          </div>
          
          <div className="text-6xl sm:text-8xl font-light mb-2">
            28<span className="text-3xl sm:text-4xl">°C</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-400">
            <Cloud className="w-5 h-5" />
            <span>Overcast</span>
          </div>
          
          <div className="flex gap-4 mt-2 text-sm text-gray-400">
            <span>H: 32°C</span>
            <span>L: 27°C</span>
          </div>
        </div>
        
        {/* Right side - Weather icon */}
        <div className="flex flex-col items-center sm:items-end">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/10 rounded-full flex items-center justify-center mb-2">
            <Cloud className="w-10 h-10 sm:w-12 sm:h-12 text-gray-300" />
          </div>
        </div>
      </div>
    </div>
  );
}