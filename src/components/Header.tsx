'use client';

import { Search, HelpCircle, Info } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-white/10 gap-4">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <span className="text-black font-bold text-sm">W</span>
        </div>
        <span className="text-xl font-semibold">WeatherEx</span>
      </div>
      
      {/* Search Bar */}
      <div className="flex-1 w-full sm:max-w-md sm:mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Bhubaneswar, Odisha, India"
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-white/20"
          />
          <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1">
            <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center">
              <span className="text-xs">×</span>
            </div>
          </button>
        </div>
      </div>
      
      {/* Right Icons */}
      <div className="flex items-center gap-3">
        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
          <Info className="w-5 h-5 text-gray-400" />
        </button>
        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
          <HelpCircle className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </header>
  );
}