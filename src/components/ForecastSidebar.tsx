'use client';

import { Cloud, CloudRain } from 'lucide-react';

const forecastData = [
  { day: 'Today', icon: Cloud, high: '32°', low: '27°' },
  { day: 'Sat', icon: Cloud, high: '32°', low: '26°' },
  { day: 'Sun', icon: Cloud, high: '31°', low: '28°' },
  { day: 'Mon', icon: Cloud, high: '31°', low: '27°' },
  { day: 'Tue', icon: Cloud, high: '30°', low: '27°' },
  { day: 'Wed', icon: Cloud, high: '32°', low: '27°' },
  { day: 'Thu', icon: Cloud, high: '32°', low: '27°' },
  { day: 'Fri', icon: Cloud, high: '33°', low: '26°' },
];

export default function ForecastSidebar() {
  return (
    <div className="weather-card p-4">
      <h3 className="text-lg font-medium mb-4">10 Day Forecast</h3>
      
      <div className="space-y-3">
        {forecastData.map((day, index) => (
          <div key={index} className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3 flex-1">
              <span className="text-sm text-gray-400 w-12">{day.day}</span>
              <day.icon className="w-5 h-5 text-gray-300" />
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium w-8 text-right">{day.high}</span>
              <div className="w-16 h-1 bg-white/20 rounded-full mx-2">
                <div className="w-8 h-1 bg-white/60 rounded-full"></div>
              </div>
              <span className="text-sm text-gray-400 w-8">{day.low}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}