
import React, { useState, useEffect } from 'react';
import { ViewMode, Trip } from './types';
import { MOCK_TRIP, MOCK_USERS, COLORS } from './constants';
import Timeline from './components/Timeline';
import Finance from './components/Finance';
import MapView from './components/MapView';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewMode>(ViewMode.TIMELINE);
  const [trip, setTrip] = useState<Trip>(MOCK_TRIP);
  const [showNotification, setShowNotification] = useState(false);

  // 模擬即時協作通知
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 5000);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const handleUpdateTrip = (newTrip: Trip) => {
    setTrip(newTrip);
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden text-slate-900">
      {/* 頂部標題欄 - 行動裝置優化 */}
      <header className="h-16 bg-white border-b border-slate-100 px-6 flex items-center justify-between z-40 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <i className="fa-solid fa-plane-departure text-sm"></i>
          </div>
          <div>
            <h2 className="text-sm font-black text-slate-800 leading-tight truncate max-w-[150px]">{trip.title}</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{trip.destination}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex -space-x-1.5">
            {trip.collaborators.slice(0, 3).map((user) => (
              <img 
                key={user.id} 
                src={user.avatar} 
                className={`w-6 h-6 rounded-full border-2 ${user.isEditing ? 'border-indigo-500' : 'border-white'} shadow-sm`} 
                alt={user.name}
              />
            ))}
          </div>
          <button className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500">
            <i className="fa-solid fa-ellipsis-vertical text-xs"></i>
          </button>
        </div>
      </header>

      {/* 主要內容區 */}
      <main className="flex-1 overflow-hidden relative">
        <section className="h-full overflow-y-auto custom-scrollbar">
          {showNotification && (
            <div className="fixed top-4 left-4 right-4 bg-white/90 backdrop-blur border border-emerald-100 shadow-xl rounded-2xl p-4 z-50 animate-bounce flex items-center gap-4">
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white">
                <i className="fa-solid fa-check text-xs"></i>
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-800">行程已同步</p>
                <p className="text-[10px] text-slate-500">小明剛剛更新了新宿御苑的備忘錄</p>
              </div>
              <button onClick={() => setShowNotification(false)} className="text-slate-400">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
          )}

          <div className="h-full">
            {activeView === ViewMode.TIMELINE && (
              <Timeline trip={trip} onUpdateTrip={handleUpdateTrip} collaborators={MOCK_USERS} />
            )}

            {activeView === ViewMode.MAP && (
              <div className="h-full pb-20">
                <MapView trip={trip} />
              </div>
            )}

            {activeView === ViewMode.FINANCE && (
              <div className="p-6 pb-24">
                <Finance users={MOCK_USERS} />
              </div>
            )}

            {activeView === ViewMode.LOGISTICS && (
              <div className="p-6 pb-24">
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <h2 className="text-lg font-black mb-6 flex items-center gap-3">
                    <i className="fa-solid fa-clipboard-check text-indigo-600"></i>
                    行李清單
                  </h2>
                  <div className="space-y-3">
                    <PackingItemRow name="萬用轉接頭" packed={false} />
                    <PackingItemRow name="防曬乳" packed={false} />
                    <PackingItemRow name="護照" packed={true} />
                    <PackingItemRow name="機票" packed={true} />
                  </div>
                </div>
              </div>
            )}

            {activeView === ViewMode.DOCS && (
              <div className="p-6 pb-24 grid grid-cols-2 gap-4">
                <DocCard title="護照副本" type="image" />
                <DocCard title="旅遊保險單" type="pdf" />
                <DocCard title="租車合約" type="pdf" />
                <div className="border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-6 text-slate-400">
                  <i className="fa-solid fa-plus text-xl mb-1"></i>
                  <span className="text-[10px] font-bold uppercase tracking-widest">新增文件</span>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* 底部導航欄 - 行動 App 設計 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 flex justify-around items-center h-20 px-4 pb-4 z-50">
        <NavIcon 
          icon="fa-calendar-days" 
          active={activeView === ViewMode.TIMELINE} 
          onClick={() => setActiveView(ViewMode.TIMELINE)} 
          label="行程" 
        />
        <NavIcon 
          icon="fa-map-location-dot" 
          active={activeView === ViewMode.MAP} 
          onClick={() => setActiveView(ViewMode.MAP)} 
          label="地圖" 
        />
        <div className="relative -top-6">
          <button className="w-14 h-14 bg-indigo-600 rounded-full shadow-xl shadow-indigo-200 text-white flex items-center justify-center text-xl active:scale-90 transition-all">
            <i className="fa-solid fa-plus"></i>
          </button>
        </div>
        <NavIcon 
          icon="fa-wallet" 
          active={activeView === ViewMode.FINANCE} 
          onClick={() => setActiveView(ViewMode.FINANCE)} 
          label="預算" 
        />
        <NavIcon 
          icon="fa-box-archive" 
          active={activeView === ViewMode.LOGISTICS} 
          onClick={() => setActiveView(ViewMode.LOGISTICS)} 
          label="清單" 
        />
      </nav>
    </div>
  );
};

// 輔助組件
const NavIcon: React.FC<{ icon: string, active: boolean, onClick: () => void, label: string }> = ({ icon, active, onClick, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-indigo-600 scale-110' : 'text-slate-400'}`}
  >
    <i className={`fa-solid ${icon} text-lg`}></i>
    <span className="text-[10px] font-black uppercase tracking-tighter">{label}</span>
  </button>
);

const PackingItemRow: React.FC<{ name: string, packed: boolean }> = ({ name, packed }) => (
  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
    <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${packed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'}`}>
      {packed && <i className="fa-solid fa-check text-[8px]"></i>}
    </div>
    <span className={`text-xs font-bold ${packed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{name}</span>
  </div>
);

const DocCard: React.FC<{ title: string, type: 'image' | 'pdf' }> = ({ title, type }) => (
  <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
    <div className="aspect-square bg-slate-50 rounded-xl mb-2 flex items-center justify-center">
       <i className={`fa-solid ${type === 'pdf' ? 'fa-file-pdf text-red-400' : 'fa-image text-blue-400'} text-2xl`}></i>
    </div>
    <p className="text-[10px] font-black text-slate-800 text-center truncate">{title}</p>
  </div>
);

export default App;
