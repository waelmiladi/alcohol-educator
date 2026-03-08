import { useState } from 'react';
import { drinks } from './data/drinks';
import { regions } from './data/regions';
import { calcUnits } from './utils';
import DrinkPicker from './components/DrinkPicker';
import DrinkControls from './components/DrinkControls';
import UnitBreakdown from './components/UnitBreakdown';
import WeeklyMeter from './components/WeeklyMeter';
import CompareMode from './components/CompareMode';

export default function App() {
  const [activeTab, setActiveTab] = useState('compare');
  const [regionId, setRegionId] = useState('ie');

  const [selectedDrink, setSelectedDrink] = useState(drinks[0]);
  const [abv, setAbv] = useState(drinks[0].abv);
  const [volume, setVolume] = useState(drinks[0].volume);

  const handleSelect = (drink) => {
    setSelectedDrink(drink);
    setAbv(drink.abv);
    setVolume(drink.volume);
  };

  const region = regions[regionId];
  const units = calcUnits(abv, volume, regionId);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 pb-24">
      {/* Sticky header */}
      <div className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-20">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-2xl font-black tracking-tight leading-none">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">
                Unit Check
              </span>
            </h1>
            <p className="text-slate-400 text-xs mt-0.5">What's actually in your drink?</p>
          </div>

          {/* Region toggle */}
          <div className="flex-shrink-0 flex items-center gap-1 bg-slate-100 rounded-xl p-1 border border-slate-200">
            {Object.values(regions).map((r) => (
              <button
                key={r.id}
                onClick={() => setRegionId(r.id)}
                title={`Switch to ${r.name} guidelines`}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  regionId === r.id
                    ? 'bg-white text-slate-800 shadow-sm border border-slate-200'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <span className="text-base leading-none">{r.flag}</span>
                <span className="hidden sm:inline">{r.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="max-w-2xl mx-auto px-4 pt-4 pb-2">
        <div className="flex bg-white rounded-xl p-1 gap-1 border border-slate-200 shadow-sm">
          <TabButton active={activeTab === 'calc'} onClick={() => setActiveTab('calc')} icon="🧮" label="Calculator" />
          <TabButton active={activeTab === 'compare'} onClick={() => setActiveTab('compare')} icon="⚖️" label="Compare" />
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 space-y-4 pb-4">
        {activeTab === 'calc' ? (
          <>
            <DrinkPicker drinks={drinks} selected={selectedDrink} onSelect={handleSelect} />
            <DrinkControls
              drink={selectedDrink}
              abv={abv}
              volume={volume}
              onAbvChange={setAbv}
              onVolumeChange={setVolume}
            />
            <UnitBreakdown abv={abv} volume={volume} units={units} region={region} />
            <WeeklyMeter units={units} drinkName={selectedDrink.name} region={region} />
          </>
        ) : (
          <CompareMode drinks={drinks} region={region} />
        )}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200">
        <p className="text-center text-slate-400 text-xs py-2 px-4">
          Educational tool for classroom use only · PSHE / SPHE / Health Education · Not a guide to drinking
        </p>
      </footer>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
        active
          ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md'
          : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
      }`}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
}
