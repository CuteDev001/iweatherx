'use client';

const nearbyPlaces = [
  'Raj Path',
  'Bapuji Nagar',
  'Bhubaneswar',
  'Khordha',
  'Odisha'
];

export default function NearbyPlaces() {
  return (
    <div className="space-y-4">
      {/* Nearby Places */}
      <div className="weather-card p-4">
        <h3 className="text-lg font-medium mb-4">Nearby Places</h3>
        
        <div className="space-y-2">
          {nearbyPlaces.map((place, index) => (
            <button
              key={index}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 transition-colors text-sm"
            >
              {place}
            </button>
          ))}
        </div>
      </div>
      
      {/* Made with love attribution */}
      <div className="text-center text-xs text-gray-500">
        Made with ❤️ by{' '}
        <span className="text-blue-400">Arghya Ghosh</span>
      </div>
    </div>
  );
}