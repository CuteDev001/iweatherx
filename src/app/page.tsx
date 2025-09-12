import Header from '@/components/Header';
import MainWeatherDisplay from '@/components/MainWeatherDisplay';
import HourlyForecast from '@/components/HourlyForecast';
import WeatherCards from '@/components/WeatherCards';
import ForecastSidebar from '@/components/ForecastSidebar';
import WeatherMap from '@/components/WeatherMap';
import NearbyPlaces from '@/components/NearbyPlaces';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      <Header />
      
      <div className="flex flex-col lg:flex-row gap-4 p-4 max-w-[1600px] mx-auto">
        {/* Left Sidebar - 10 Day Forecast */}
        <div className="w-full lg:w-80 lg:flex-shrink-0 order-2 lg:order-1">
          <ForecastSidebar />
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 space-y-4 order-1 lg:order-2">
          {/* Main Weather Display */}
          <MainWeatherDisplay />
          
          {/* Hourly Forecast */}
          <HourlyForecast />
          
          {/* Weather Cards Grid */}
          <WeatherCards />
          
          {/* Weather Map */}
          <WeatherMap />
        </div>
        
        {/* Right Sidebar - Additional Info */}
        <div className="w-full lg:w-80 lg:flex-shrink-0 order-3">
          <NearbyPlaces />
        </div>
      </div>
    </div>
  );
}