'use client';

import { Sunrise, Sunset, Wind, Eye, Droplets, Gauge, ArrowRight } from 'lucide-react';

export default function WeatherCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Air Quality Index */}
      <div className="weather-card p-4 col-span-1 sm:col-span-2">
        <div className="text-sm text-gray-400 mb-2">Air Quality Index</div>
        <div className="text-4xl font-light mb-3">56</div>
        <div className="gradient-bar h-2 mb-2 relative">
          <div className="absolute w-3 h-3 bg-white rounded-full -top-0.5 left-[20%] border-2 border-[#1a1a1a]"></div>
        </div>
        <div className="text-sm text-gray-400">Air Quality is Moderate.</div>
      </div>
      
      {/* Sunrise/Sunset */}
      <div className="weather-card p-4">
        <div className="text-sm text-gray-400 mb-2">Sunrise</div>
        <div className="text-2xl font-light mb-1">5:33 AM</div>
        <div className="text-sm text-gray-400 mb-4">Sunset: 5:52 PM</div>
        <div className="flex items-center justify-center">
          <Sunrise className="w-8 h-8 text-yellow-400" />
        </div>
      </div>
      
      {/* Winds */}
      <div className="weather-card p-4">
        <div className="text-sm text-gray-400 mb-2">Winds</div>
        <div className="flex items-center justify-center mb-4">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 border border-white/20 rounded-full"></div>
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
              <div className="w-0.5 h-4 bg-white"></div>
            </div>
            <div className="absolute bottom-4 right-4">
              <Wind className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-medium">11m/s</div>
          <div className="text-sm text-gray-400">E</div>
        </div>
      </div>
      
      {/* UV Index */}
      <div className="weather-card p-4">
        <div className="text-sm text-gray-400 mb-2">UV Index</div>
        <div className="text-2xl font-light mb-3">No Data</div>
        <div className="gradient-bar h-2 mb-2"></div>
        <div className="flex items-center gap-1 text-sm text-green-400">
          <span>No Data</span>
          <ArrowRight className="w-3 h-3" />
        </div>
      </div>
      
      {/* Precipitation */}
      <div className="weather-card p-4">
        <div className="text-sm text-gray-400 mb-2">Precipitation</div>
        <div className="text-2xl font-light mb-1">0 mm</div>
        <div className="text-sm text-gray-400 mb-2">Precipitation in the last hour</div>
        <div className="text-sm text-gray-400">80% chance of precipitation today</div>
      </div>
      
      {/* Feels Like */}
      <div className="weather-card p-4">
        <div className="text-sm text-gray-400 mb-2">Feels Like</div>
        <div className="text-3xl font-light">34.1°C</div>
      </div>
      
      {/* Humidity */}
      <div className="weather-card p-4">
        <div className="text-sm text-gray-400 mb-2">Humidity</div>
        <div className="text-3xl font-light">86%</div>
      </div>
      
      {/* Visibility */}
      <div className="weather-card p-4">
        <div className="text-sm text-gray-400 mb-2">Visibility</div>
        <div className="text-3xl font-light">24140 m</div>
      </div>
      
      {/* Pressure */}
      <div className="weather-card p-4">
        <div className="text-sm text-gray-400 mb-2">Pressure</div>
        <div className="text-3xl font-light">1000.9 hPa</div>
      </div>
    </div>
  );
}