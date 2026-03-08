export default function DrinkControls({ drink, abv, volume, onAbvChange, onVolumeChange }) {
  const isCustom = abv !== drink.abv || volume !== drink.volume;

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 space-y-5">
      {/* Drink header */}
      <div className="flex items-center gap-3">
        <span className="text-4xl leading-none">{drink.emoji}</span>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-slate-800 truncate">{drink.name}</h3>
          <p className="text-slate-400 text-xs">
            Default: {drink.abv}% ABV · {drink.volume}ml
          </p>
        </div>
        {isCustom && (
          <button
            onClick={() => { onAbvChange(drink.abv); onVolumeChange(drink.volume); }}
            className="flex-shrink-0 text-xs text-pink-600 hover:text-pink-700 bg-pink-50 hover:bg-pink-100 px-2.5 py-1 rounded-lg transition-colors border border-pink-200"
          >
            Reset
          </button>
        )}
      </div>

      <SliderControl
        label="ABV — Alcohol By Volume"
        value={abv}
        min={0.5}
        max={75}
        step={0.1}
        unit="%"
        onChange={(v) => onAbvChange(parseFloat(v))}
      />

      <SliderControl
        label="Volume"
        value={volume}
        min={25}
        max={1500}
        step={5}
        unit="ml"
        onChange={(v) => onVolumeChange(parseFloat(v))}
      />
    </div>
  );
}

function SliderControl({ label, value, min, max, step, unit, onChange }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-slate-500 text-sm">{label}</label>
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(e.target.value)}
            className="w-16 bg-slate-100 border border-slate-200 rounded-lg px-2 py-1 text-sm text-center text-slate-800 font-mono focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-200 transition-colors"
          />
          <span className="text-slate-400 text-sm w-6">{unit}</span>
        </div>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full"
        />
        {/* Filled track overlay */}
        <div
          className="absolute top-1/2 left-0 h-[6px] -translate-y-1/2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 pointer-events-none"
          style={{ width: `${((value - min) / (max - min)) * 100}%` }}
        />
      </div>
    </div>
  );
}
