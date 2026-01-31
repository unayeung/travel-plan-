
import React, { useState } from 'react';
import { Trip, Location, User } from '../types';
import { optimizeRoute, getRealtimeWeather } from '../services/geminiService';

interface TimelineProps {
  trip: Trip;
  onUpdateTrip: (trip: Trip) => void;
  collaborators: User[];
}

const Timeline: React.FC<TimelineProps> = ({ trip, onUpdateTrip, collaborators }) => {
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [weatherLoading, setWeatherLoading] = useState<string | null>(null);

  const currentDay = trip.days[selectedDayIdx];

  const handleOptimize = async () => {
    if (!currentDay.locations.length) return;
    setIsOptimizing(true);
    const optimized = await optimizeRoute(currentDay.locations, trip.destination);
    
    if (optimized) {
      const locMap = new Map<string, Location>(currentDay.locations.map(l => [l.name, l]));
      const newLocations: Location[] = (optimized as any[])
        .map((opt: any) => {
          const original = locMap.get(opt.locationName);
          if (!original) return null;
          return {
            ...original,
            time: opt.suggestedTime,
            note: opt.weatherAdvice ? `${opt.weatherAdvice}\n\n${original.note}` : original.note
          } as Location;
        })
        .filter((loc): loc is Location => loc !== null);

      const newTrip: Trip = { 
        ...trip,
        days: trip.days.map((day, idx) => 
          idx === selectedDayIdx ? { ...day, locations: newLocations } : day
        )
      };
      onUpdateTrip(newTrip);
    }
    setIsOptimizing(false);
  };

  const updateWeather = async (locId: string, locName: string) => {
    setWeatherLoading(locId);
    const weatherData = await getRealtimeWeather(locName, trip.destination);
    if (weatherData) {
      const newTrip: Trip = {
        ...trip,
        days: trip.days.map(day => ({
          ...day,
          locations: day.locations.map(loc => 
            loc.id === locId ? { ...loc, weather: weatherData } : loc
          )
        }))
      };
      onUpdateTrip(newTrip);
    }
    setWeatherLoading(null);
  };

  const updateLocationNote = (locId: string, note: string) => {
    const newTrip: Trip = {
      ...trip,
      days: trip.days.map(day => ({
        ...day,
        locations: day.locations.map(loc => 
          loc.id === locId ? { ...loc, note } : loc
        )
      }))
    };
    onUpdateTrip(newTrip);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* 天數選擇器 */}
      <div className="flex overflow-x-auto p-4 gap-3 bg-slate-50 border-b border-slate-200 custom-scrollbar">
        {trip.days.map((day, idx) => (
          <button
            key={day.id}
            onClick={() => setSelectedDayIdx(idx)}
            className={`px-6 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedDayIdx === idx 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            第 {idx + 1} 天
            <span className="block text-[10px] opacity-70">
              {new Date(day.date).toLocaleDateString('zh-TW', { month: 'short', day: 'numeric' })}
            </span>
          </button>
        ))}
      </div>

      <div className="p-6 flex-1 overflow-y-auto custom-scrollbar pb-24">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <i className="fa-solid fa-map-location-dot text-indigo-500"></i>
            今日行程
          </h2>
          <button
            onClick={handleOptimize}
            disabled={isOptimizing}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white font-medium transition-all ${
              isOptimizing ? 'bg-slate-400 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-600 shadow-sm'
            }`}
          >
            {isOptimizing ? <i className="fa-solid fa-spinner animate-spin"></i> : <i className="fa-solid fa-wand-magic-sparkles"></i>}
            {isOptimizing ? 'AI 優化中...' : 'AI 建議'}
          </button>
        </div>

        {currentDay.locations.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
            <i className="fa-solid fa-calendar-plus text-4xl text-slate-300 mb-4"></i>
            <p className="text-slate-500 font-medium">這一天還沒有安排行程。</p>
          </div>
        ) : (
          <div className="relative pl-6 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
            {currentDay.locations.map((loc) => (
              <div key={loc.id} className="relative group">
                <div className="absolute -left-9 top-1 w-6 h-6 rounded-full bg-white border-2 border-indigo-500 z-10 flex items-center justify-center">
                  <i className={`fa-solid ${loc.transport === 'walk' ? 'fa-person-walking' : 'fa-car'} text-[10px] text-indigo-500`}></i>
                </div>
                
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{loc.time} ({loc.duration})</span>
                      <h3 className="text-lg font-bold text-slate-800">{loc.name}</h3>
                    </div>
                    
                    <button 
                      onClick={() => updateWeather(loc.id, loc.name)}
                      className="text-indigo-500 hover:bg-indigo-50 p-2 rounded-lg transition-all"
                    >
                      {weatherLoading === loc.id ? <i className="fa-solid fa-spinner animate-spin"></i> : <i className="fa-solid fa-cloud-sun text-lg"></i>}
                    </button>
                  </div>

                  {loc.weather && (
                    <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-2">
                      <div className="bg-amber-50 p-2 rounded-lg border border-amber-100 flex items-center gap-2">
                        <i className={`fa-solid ${loc.weather.icon} text-amber-600`}></i>
                        <span className="text-xs font-bold text-amber-900">{loc.weather.temp}°C {loc.weather.condition}</span>
                      </div>
                      <div className="bg-blue-50 p-2 rounded-lg border border-blue-100 flex items-center gap-2">
                        <i className="fa-solid fa-droplet text-blue-600 text-[10px]"></i>
                        <span className="text-[10px] font-bold text-blue-900">濕度 {loc.weather.humidity}</span>
                      </div>
                      <div className="bg-purple-50 p-2 rounded-lg border border-purple-100 flex items-center gap-2">
                        <i className="fa-solid fa-sun text-purple-600 text-[10px]"></i>
                        <span className="text-[10px] font-bold text-purple-900">UV 指數 {loc.weather.uvIndex}</span>
                      </div>
                      {loc.weather.snowfall && loc.weather.snowfall !== "0mm" && (
                        <div className="bg-slate-50 p-2 rounded-lg border border-slate-200 flex items-center gap-2">
                          <i className="fa-solid fa-snowflake text-slate-400 text-[10px]"></i>
                          <span className="text-[10px] font-bold text-slate-600">降雪 {loc.weather.snowfall}</span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-3 relative">
                    <div className="flex items-center gap-2 mb-1">
                       <i className="fa-regular fa-note-sticky text-slate-400 text-xs"></i>
                       <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">備忘錄</span>
                    </div>
                    <textarea
                      value={loc.note}
                      onChange={(e) => updateLocationNote(loc.id, e.target.value)}
                      placeholder="輸入預約編號、必吃清單或注意事項..."
                      className="w-full text-xs text-slate-600 bg-slate-50 border-none rounded-lg p-3 focus:ring-1 focus:ring-indigo-200 transition-all resize-none min-h-[60px]"
                    />
                  </div>

                  <div className="flex gap-4 mt-4 pt-4 border-t border-slate-50">
                    <button className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase tracking-tighter">
                      <i className="fa-solid fa-diamond-turn-right"></i>
                      導航
                    </button>
                    <button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-red-500 transition-colors uppercase tracking-tighter">
                      <i className="fa-solid fa-trash-can"></i>
                      移除
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <button className="m-4 mb-28 bg-indigo-600 text-white p-4 rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95">
        + 新增行程活動
      </button>
    </div>
  );
};

export default Timeline;
