import React, { useState } from "react";
import {
  Search,
  Sun,
  Moon,
  Droplets,
  Thermometer,
  Wind,
  Gauge,
} from "lucide-react";
import Ellipse1 from "./assets/Ellipse1.png";
import Ellipse2 from "./assets/Ellipse2.png";
import Ellipse3 from "./assets/Ellipse3.png";

export default function WeatherUI() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error("City not found");
      const weatherData = await res.json();
      setWeather(weatherData);

      const resForecast = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!resForecast.ok) throw new Error("Forecast not found");
      const forecastData = await resForecast.json();
      setForecast(forecastData.list.slice(0, 5));
    } catch (err) {
      setError(err.message || "City not found. Try again.");
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (dtTxt) => {
    const date = new Date(dtTxt);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const formatSunTime = (unix) => {
    if (!unix) return "--:--";
    const date = new Date(unix * 1000);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white">
      <img
        src={Ellipse1}
        alt="Blue orb"
        className="absolute top-[-170px] left-[-102px] w-[600px] sm:w-[700px] lg:w-[800px] h-auto opacity-100 z-0"
      />
      <img
        src={Ellipse3}
        alt="Pink orb"
        className="absolute right-[10%] sm:right-[20%]  lg:right-[600px] top-[10px] h-[55px] sm:h-[65px] lg:h-[75px] w-auto object-cover z-0"
      />
      <img
        src={Ellipse2}
        alt="Orange orb"
        className="absolute top-[70%] sm:top-[806px] left-[60%] sm:left-[70%] lg:left-[950px] max-h-[300px] sm:max-h-[380px] lg:max-h-[450px] w-auto opacity-90 object-cover z-0"
      />

      <div className="absolute left-4 sm:left-10 top-6 sm:top-8 z-30 flex items-center gap-2 sm:gap-3">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter City Name"
          className="h-10 w-[240px] rounded-lg border border-white/20 bg-white/95 px-4 text-sm font-medium text-gray-900 placeholder:text-gray-500 shadow-lg outline-none focus:border-white/40 focus:ring-2 focus:ring-white/20 transition-all"
          onKeyPress={(e) => e.key === 'Enter' && fetchWeather()}
        />
        <button
          onClick={fetchWeather}
          disabled={loading}
          className="flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-orange-400 to-yellow-400 px-6 text-sm font-semibold text-gray-900 shadow-lg hover:from-orange-500 hover:to-yellow-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>Search</span>
        </button>
      </div>

      <div className="absolute inset-0 flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-[380px] sm:max-w-[480px] lg:max-w-[648px] min-h-[600px] sm:min-h-[700px] lg:h-[760px]
                        rounded-[20px] sm:rounded-[24px] lg:rounded-[28px]
                        border border-white/10 bg-white/10 
                        p-6 sm:p-8 lg:p-12
                        shadow-[0_20px_40px_rgba(0,0,0,0.35)] sm:shadow-[0_25px_50px_rgba(0,0,0,0.4)] lg:shadow-[0_30px_60px_rgba(0,0,0,0.45)]
                        backdrop-blur-2xl
                        flex flex-col items-center space-y-6 sm:space-y-8 lg:space-y-12 overflow-hidden">
          {loading && <p className="text-lg">Loading...</p>}
          {error && <p className="text-red-400">{error}</p>}

          {!loading && weather && (
            <>
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="text-2xl sm:text-3xl lg:text-3xl font-normal tracking-normal text-white">
                  {weather.name}
                </div>

                <div className="text-[64px] sm:text-[80px] lg:text-[96px] leading-none font-normal text-white">
                  {Math.round(weather.main.temp)}°C
                </div>

                <div className="text-lg sm:text-xl lg:text-[22px] font-normal text-white/85 -mt-2">
                  {weather.weather[0].main}
                </div>
              </div>

              <div className="w-full space-y-6">
                <div className="flex items-end justify-between w-full px-2">
                  {forecast.map((f, idx) => {
                    const temp = Math.round(f.main.temp);
                    const time = formatTime(f.dt_txt);
                    const hour = new Date(f.dt_txt).getHours();
                    const isDay = hour >= 6 && hour <= 18;
                    return (
                      <div
                        key={idx}
                        className="flex w-[70px] sm:w-[80px] lg:w-[84px] shrink-0 flex-col items-center"
                      >
                        <div className="mb-1 sm:mb-2 text-xs sm:text-sm text-white/90 font-normal">{time}</div>
                        {isDay ? (
                          <Sun className="mb-1 sm:mb-2 h-4 w-4 sm:h-5 sm:w-5 text-yellow-500" />
                        ) : (
                          <Moon className="mb-1 sm:mb-2 h-4 w-4 sm:h-5 sm:w-5 text-yellow-500" />
                        )}
                        <div className="text-sm sm:text-[15px] text-white/90 font-normal">{temp}°C</div>
                      </div>
                    );
                  })}
                </div>

                <div className="border-b border-white/15 w-full" />

                <div className="flex flex-col items-start space-y-6 sm:space-y-8 w-full">
                  <div className="text-lg sm:text-xl lg:text-[16px]  font-medium text-white/95">Details</div>
                  
                  <div className="relative flex items-center justify-center w-full">
                    <div className="relative h-[140px] sm:h-[160px] lg:h-[180px] w-[320px] sm:w-[360px] lg:w-[400px]">
                      
                      <svg 
                        className="absolute inset-0 w-full h-full" 
                        viewBox="0 0 400 180"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <defs>
                          <linearGradient id="sunPathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" style={{stopColor: '#FFA726', stopOpacity: 0.4}} />
                            <stop offset="50%" style={{stopColor: '#FFD54F', stopOpacity: 0.6}} />
                            <stop offset="100%" style={{stopColor: '#FF7043', stopOpacity: 0.4}} />
                          </linearGradient>
                          <filter id="glow">
                            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                            <feMerge>
                              <feMergeNode in="coloredBlur"/>
                              <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                          </filter>
                        </defs>
                        
                        <path
                          d="M 40 140 Q 200 40 360 140"
                          stroke="rgba(255,255,255,0.15)"
                          strokeWidth="2"
                          fill="none"
                          strokeDasharray="4,4"
                        />
                        
                        <path
                          d="M 40 140 Q 200 40 360 140"
                          stroke="url(#sunPathGradient)"
                          strokeWidth="3"
                          fill="none"
                          filter="url(#glow)"
                        />
                        
                        <circle
                          cx={(() => {
                            const now = new Date();
                            const currentHour = now.getHours() + now.getMinutes() / 60;
                            const sunrise = new Date(weather.sys.sunrise * 1000).getHours();
                            const sunset = new Date(weather.sys.sunset * 1000).getHours();
                            
                            if (currentHour < sunrise || currentHour > sunset) {
                              return currentHour < sunrise ? 40 : 360;
                            }
                            
                            const progress = (currentHour - sunrise) / (sunset - sunrise);
                            const x = 40 + progress * 320;
                            return Math.max(40, Math.min(360, x));
                          })()}
                          cy={(() => {
                            const now = new Date();
                            const currentHour = now.getHours() + now.getMinutes() / 60;
                            const sunrise = new Date(weather.sys.sunrise * 1000).getHours();
                            const sunset = new Date(weather.sys.sunset * 1000).getHours();
                            
                            if (currentHour < sunrise || currentHour > sunset) {
                              return 140;
                            }
                            
                            const progress = (currentHour - sunrise) / (sunset - sunrise);
                            const angle = progress * Math.PI;
                            return 140 - Math.sin(angle) * 100;
                          })()}
                          r="6"
                          fill="#FFFFFF"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          className="drop-shadow-lg"
                        />
                      </svg>
                      
                     
                      <div className="absolute left-2 sm:left-4 bottom-4 sm:bottom-6 flex flex-col items-center gap-1 text-center">
                        <div className="relative">
                          <Sun className="h-5 w-5 sm:h-6 sm:w-6 text-orange-300 drop-shadow-md" />
                          <div className="absolute inset-0 h-5 w-5 sm:h-6 sm:w-6 bg-white rounded-full blur-sm" />
                        </div>
                        <span className="text-[10px] sm:text-xs font-medium text-white/90 bg-black/20 px-2 py-1  rounded-md backdrop-blur-sm">
                          {formatSunTime(weather.sys.sunrise)}
                        </span>
                        <span className="text-[8px] sm:text-[10px] text-white/60 font-normal"></span>
                      </div>
                      
                     
                      <div className="absolute right-2 sm:right-4 bottom-4 sm:bottom-6 flex flex-col items-center gap-1 text-center">
                        <div className="relative">
                          <Sun className="h-5 w-5 sm:h-6 sm:w-6 text-orange-400 drop-shadow-md" />
                          <div className="absolute inset-0 h-5 w-5 sm:h-6 sm:w-6 bg-white rounded-full blur-sm" />
                        </div>
                        <span className="text-[10px] sm:text-xs font-medium text-white/90 bg-black/20 px-2 py-1  rounded-md backdrop-blur-sm">
                          {formatSunTime(weather.sys.sunset)}
                        </span>
                        <span className="text-[8px] sm:text-[10px] text-white/60 font-normal"></span>
                      </div>
                      
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 text-center w-full">
                <div className="flex flex-col items-center gap-1 sm:gap-2">
                  <div className="flex items-center gap-1 text-lg sm:text-xl lg:text-[20px]">
                    <span className="font-semibold">
                      {Math.round(weather.main.feels_like)}
                    </span>
                    <span className="text-xs sm:text-sm lg:text-[14px]">°C</span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs text-white/75">
                    
                    <span className="hidden sm:inline">RealFeel</span>
                    <span className="sm:hidden">Feel</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-1 sm:gap-2">
                  <div className="text-lg sm:text-xl lg:text-[20px] font-semibold">
                    {weather.main.humidity}%
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs text-white/75">
                   
                    <span>Humidity</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-1 sm:gap-2">
                  <div className="text-lg sm:text-xl lg:text-[20px] font-semibold">
                    {weather.wind.speed}
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs text-white/75">
                    
                    <span className="hidden sm:inline">W. force</span>
                    <span className="sm:hidden">Wind</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-1 sm:gap-2">
                  <div className="text-lg sm:text-xl lg:text-[20px] font-semibold">
                    {weather.main.pressure}<span className="text-xs sm:text-sm lg:text-[14px] font-normal">hPa</span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs text-white/75">
                   
                    <span>Pressure</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
