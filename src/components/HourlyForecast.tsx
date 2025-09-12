'use client';

import { Cloud, CloudRain } from 'lucide-react';

const hourlyData = [
  { time: 'Now', icon: Cloud, temp: '28°', active: true },
  { time: '8 PM', icon: Cloud, temp: '28°' },
  { time: '9 PM', icon: Cloud, temp: '27°' },
  { time: '10 PM', icon: Cloud, temp: '27°' },
  { time: '11 PM', icon: Cloud, temp: '27°' },
  { time: '12 AM', icon: Cloud, temp: '27°' },
  { time: '1 AM', icon: Cloud, temp: '26°' },
  { time: '2 AM', icon: CloudRain, temp: '26°' },
];

export default function HourlyForecast() {
  return (
    <div className="weather-card p-4">
      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {hourlyData.map((hour, index) => (
          <div
            key={index}
            className={`flex flex-col items-center gap-2 min-w-[60px] py-2 px-3 rounded-lg transition-colors ${
              hour.active ? 'bg-white/10' : 'hover:bg-white/5'
            }`}
          >
            <span className="text-sm text-gray-400">{hour.time}</span>
            <hour.icon className="w-6 h-6 text-gray-300" />
            <span className="text-sm font-medium">{hour.temp}</span>
          </div>
        ))}
      </div>
    </div>
  );
}