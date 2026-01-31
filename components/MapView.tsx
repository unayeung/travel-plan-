
import React from 'react';
import { Trip } from '../types';

interface MapViewProps {
  trip: Trip;
}

const MapView: React.FC<MapViewProps> = ({ trip }) => {
  return (
    <div className="h-full bg-slate-200 rounded-2xl relative overflow-hidden flex items-center justify-center border border-slate-300 shadow-inner">
      {/* 地圖模擬 */}
      <img 
        src="https://picsum.photos/seed/mapview/1200/800" 
        className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale-[0.5]" 
        alt="地圖背景"
      />
      
      <div className="absolute inset-0 bg-indigo-900/10 pointer-events-none"></div>

      {/* 標記 */}
      <div className="relative z-10 w-full h-full p-20">
        <div className="absolute top-1/4 left-1/3 group">
          <div className="bg-white px-3 py-1 rounded-full shadow-lg text-xs font-bold mb-2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all">
            新宿御苑
          </div>
          <div className="w-8 h-8 bg-indigo-600 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-all">
            1
          </div>
        </div>

        <div className="absolute top-1/2 left-1/2 group">
           <div className="bg-white px-3 py-1 rounded-full shadow-lg text-xs font-bold mb-2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all">
            澀谷十字路口
          </div>
          <div className="w-8 h-8 bg-indigo-600 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-all">
            2
          </div>
        </div>

        <svg className="absolute inset-0 w-full h-full pointer-events-none">
           <path d="M 400 200 Q 500 300 600 400" fill="none" stroke="#6366f1" strokeWidth="3" strokeDasharray="10,5" opacity="0.6" />
        </svg>
      </div>

      <div className="absolute bottom-6 right-6 flex flex-col gap-2">
        <button className="bg-white p-3 rounded-full shadow-lg text-slate-700 hover:text-indigo-600"><i className="fa-solid fa-plus"></i></button>
        <button className="bg-white p-3 rounded-full shadow-lg text-slate-700 hover:text-indigo-600"><i className="fa-solid fa-minus"></i></button>
        <button className="bg-indigo-600 p-3 rounded-full shadow-lg text-white"><i className="fa-solid fa-location-crosshairs"></i></button>
      </div>

      <div className="absolute top-6 left-6 right-6">
        <div className="bg-white/90 backdrop-blur p-4 rounded-xl shadow-lg border border-white/50 flex items-center gap-4">
          <div className="bg-emerald-100 p-2 rounded-lg">
            <i className="fa-solid fa-route text-emerald-600"></i>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">選定路徑</p>
            <p className="text-sm font-bold text-slate-800">新宿 → 澀谷 (搭乘計程車約 15 分鐘)</p>
          </div>
          <button className="ml-auto bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-bold">開始導航</button>
        </div>
      </div>
    </div>
  );
};

export default MapView;
