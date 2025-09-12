'use client';

import { useState } from 'react';

export default function WeatherMap() {
  return (
    <div className="weather-card p-4 h-80">
      <div className="relative w-full h-full bg-gray-800 rounded-lg overflow-hidden">
        {/* Map placeholder - in a real app, this would be Mapbox */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900">
          {/* Simulated map with location marker */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-4 h-4 bg-white rounded-full border-2 border-blue-500 shadow-lg"></div>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-white bg-black/50 px-2 py-1 rounded">
              Bhubaneswar
            </div>
          </div>
          
          {/* Simulated map grid lines */}
          <div className="absolute inset-0 opacity-20">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="absolute border-gray-600" style={{
                left: `${i * 10}%`,
                top: 0,
                bottom: 0,
                borderLeft: '1px solid currentColor'
              }} />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="absolute border-gray-600" style={{
                top: `${i * 12.5}%`,
                left: 0,
                right: 0,
                borderTop: '1px solid currentColor'
              }} />
            ))}
          </div>
        </div>
        
        {/* Mapbox attribution */}
        <div className="absolute bottom-2 left-2 text-xs text-gray-400 bg-black/50 px-2 py-1 rounded">
          © mapbox
        </div>
        
        {/* Toggle button */}
        <div className="absolute bottom-2 right-2">
          <button className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
            <div className="w-4 h-4 border border-white/60 rounded-full"></div>
          </button>
        </div>
      </div>
    </div>
  );
}