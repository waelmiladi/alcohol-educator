export default function DrinkControls({ drink, abv, volume, onAbvChange, onVolumeChange }) {
  const isCustom = abv !== drink.abv || volume !== drink.volume;

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-5">
      {/* Drink header */}
      <div className="flex items-center gap-3">
        <span className="text-4xl leading-none">{drink.emoji}</span>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-white truncate">{drink.name}</h3>
          <p className="text-white/40 text-xs">
            Default: {drink.abv}% ABV · {drink.volume}ml
          </p>
        </div>
        {isCustom && (
          <button
            onClick={() => { onAbvChange(drink.abv); onVolumeChange(drink.volume); }}
            className="flex-shrink-0 text-xs text-pink-400 hover:text-pink-300 bg-pink-500/10 hover:bg-pink-500/20 px-2.5 py-1 rounded-lg transition-colors border border-pink-500/20"
          >
            Reset
          </button>
        )}
      </div>

      {/* ABV slider */}
      <SliderControl
        label="ABV — Alcohol By Volume"
        value={abv}
        min={0.5}
        max={75}
        step={0.1}
        unit="%"
        onChange={(v) => onAbvChange(parseFloat(v))}
        displayValue={`${parseFloat(abv).toFixed(1)}%`}
      />

      {/* Volume slider */}
      <SliderControl
        label="Volume"
        value={volume}
        min={25}
        max={1500}
        step={5}
        unit="ml"
        onChange={(v) => onVolumeChange(parseFloat(v))}
        displayValue={`${volume}ml`}
      />
    </div>
  );
}

function SliderControl({ label, value, min, max, step, unit, onChange, displayValue }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-white/60 text-sm">{label}</label>
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(e.target.value)}
            className="w-16 bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-sm text-center text-white font-mono focus:outline-none focus:border-pink-500 focus:bg-white/15 transition-colors"
          />
          <span className="text-white/40 text-sm w-6">{unit}</span>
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
        {/* Track fill overlay */}
        <div
          className="absolute top-1/2 left-0 h-[6px] -translate-y-1/2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 pointer-events-none"
          style={{ width: `${((value - min) / (max - min)) * 100}%` }}
        />
      </div>
    </div>
  );
}
