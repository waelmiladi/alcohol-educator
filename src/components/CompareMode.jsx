import { useState } from 'react';

const DEFAULT_A = 'wine-bottle';
const DEFAULT_B = 'lager-can';

export default function CompareMode({ drinks, region }) {
  const initDrink = (id) => drinks.find((d) => d.id === id) || drinks[0];

  const [drinkAId, setDrinkAId] = useState(DEFAULT_A);
  const [drinkBId, setDrinkBId] = useState(DEFAULT_B);
  const [abvA, setAbvA] = useState(initDrink(DEFAULT_A).abv);
  const [volA, setVolA] = useState(initDrink(DEFAULT_A).volume);
  const [abvB, setAbvB] = useState(initDrink(DEFAULT_B).abv);
  const [volB, setVolB] = useState(initDrink(DEFAULT_B).volume);

  const drinkA = drinks.find((d) => d.id === drinkAId);
  const drinkB = drinks.find((d) => d.id === drinkBId);
  const unitsA = region.calc(abvA, volA);
  const unitsB = region.calc(abvB, volB);

  const handleSelectA = (id) => {
    const d = drinks.find((x) => x.id === id);
    setDrinkAId(id);
    setAbvA(d.abv);
    setVolA(d.volume);
  };

  const handleSelectB = (id) => {
    const d = drinks.find((x) => x.id === id);
    setDrinkBId(id);
    setAbvB(d.abv);
    setVolB(d.volume);
  };

  const ratio = unitsB > 0 ? unitsA / unitsB : 0;
  const sameUnits = Math.abs(unitsA - unitsB) < 0.05;

  return (
    <div className="space-y-4">
      {/* Region badge */}
      <div className="flex items-center gap-2 text-xs text-white/40">
        <span>{region.flag}</span>
        <span>Showing <strong className="text-white/60">{region.unitLabel}</strong> · {region.weeklyLimitNote}</span>
      </div>

      {/* Two drink selector cards */}
      <div className="grid grid-cols-2 gap-3">
        <DrinkCard
          label="Drink A"
          drink={drinkA}
          drinks={drinks}
          abv={abvA}
          vol={volA}
          units={unitsA}
          unitLabel={region.unitLabel}
          onSelect={handleSelectA}
          onAbvChange={(v) => setAbvA(parseFloat(v))}
          onVolChange={(v) => setVolA(parseFloat(v))}
          accent="from-pink-500 to-rose-600"
          textAccent="text-pink-400"
        />
        <DrinkCard
          label="Drink B"
          drink={drinkB}
          drinks={drinks}
          abv={abvB}
          vol={volB}
          units={unitsB}
          unitLabel={region.unitLabel}
          onSelect={handleSelectB}
          onAbvChange={(v) => setAbvB(parseFloat(v))}
          onVolChange={(v) => setVolB(parseFloat(v))}
          accent="from-purple-500 to-violet-600"
          textAccent="text-purple-400"
        />
      </div>

      {/* Results */}
      {unitsA > 0 && unitsB > 0 && (
        <>
          <ComparisonStatement
            drinkA={drinkA}
            drinkB={drinkB}
            unitsA={unitsA}
            unitsB={unitsB}
            ratio={ratio}
            sameUnits={sameUnits}
            unitLabel={region.unitLabel}
          />
          <VisualComparison
            drinkA={drinkA}
            drinkB={drinkB}
            unitsA={unitsA}
            unitsB={unitsB}
            ratio={ratio}
            sameUnits={sameUnits}
            unitLabel={region.unitLabel}
          />
          <WeeklyLimitComparison
            drinkA={drinkA}
            drinkB={drinkB}
            unitsA={unitsA}
            unitsB={unitsB}
            region={region}
          />
        </>
      )}
    </div>
  );
}

/* ── Compact drink selector card ──────────────────────────── */
function DrinkCard({ label, drink, drinks, abv, vol, units, unitLabel, onSelect, onAbvChange, onVolChange, accent, textAccent }) {
  const isCustom = abv !== drink.abv || vol !== drink.volume;

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-3 space-y-3">
      <div className={`inline-flex items-center gap-1.5 bg-gradient-to-r ${accent} rounded-full px-2.5 py-0.5`}>
        <span className="text-white text-xs font-bold">{label}</span>
      </div>

      {/* Drink dropdown */}
      <div className="relative">
        <select
          value={drink.id}
          onChange={(e) => onSelect(e.target.value)}
          className="w-full bg-slate-800 border border-white/15 rounded-xl px-3 py-2 text-white text-xs appearance-none focus:outline-none focus:border-pink-500 cursor-pointer pr-7"
        >
          {drinks.map((d) => (
            <option key={d.id} value={d.id} className="bg-slate-900">
              {d.emoji} {d.name}
            </option>
          ))}
        </select>
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none text-xs">
          ▾
        </div>
      </div>

      {/* Emoji + unit badge */}
      <div className="flex items-center justify-between">
        <span className="text-3xl leading-none">{drink.emoji}</span>
        <div className="text-right">
          <div className={`text-xl font-black ${textAccent}`}>{units.toFixed(2)}</div>
          <div className="text-white/30 text-xs">{unitLabel}</div>
        </div>
      </div>

      {/* Mini sliders */}
      <div className="space-y-2">
        <MiniSlider label="ABV" value={abv} min={0.5} max={75} step={0.1} unit="%" onChange={onAbvChange} />
        <MiniSlider label="Vol" value={vol} min={25} max={1500} step={5} unit="ml" onChange={onVolChange} />
      </div>

      {isCustom && (
        <button
          onClick={() => { onAbvChange(drink.abv); onVolChange(drink.volume); }}
          className="w-full text-xs text-white/30 hover:text-white/60 transition-colors"
        >
          ↺ reset to default
        </button>
      )}
    </div>
  );
}

function MiniSlider({ label, value, min, max, step, unit, onChange }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-white/30 text-xs w-6 flex-shrink-0">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1"
        style={{ height: '4px' }}
      />
      <div className="flex items-center gap-0.5 flex-shrink-0">
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 bg-white/10 rounded px-1 py-0.5 text-xs text-center text-white font-mono focus:outline-none focus:ring-1 focus:ring-pink-500"
        />
        <span className="text-white/30 text-xs w-5">{unit}</span>
      </div>
    </div>
  );
}

/* ── Comparison statement ─────────────────────────────────── */
function ComparisonStatement({ drinkA, drinkB, unitsA, unitsB, ratio, sameUnits, unitLabel }) {
  const displayRatio = parseFloat(ratio.toFixed(2));
  const displayRatioRounded = parseFloat(ratio.toFixed(1));
  const plural = displayRatioRounded !== 1;

  if (sameUnits) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center space-y-2">
        <div className="text-3xl">🤝</div>
        <p className="text-white font-bold text-lg">These are basically identical!</p>
        <p className="text-white/40 text-sm">
          {unitsA.toFixed(2)} vs {unitsB.toFixed(2)} {unitLabel} — barely any difference.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-pink-500/15 via-purple-500/10 to-transparent border border-pink-500/25 rounded-2xl p-5 space-y-3">
      <p className="text-white/50 text-xs uppercase tracking-widest font-semibold">So here's the thing…</p>
      <p className="text-xl sm:text-2xl font-black text-white leading-snug">
        1 {drinkA.emoji} {drinkA.name}{' '}
        <span className="text-white/40">=</span>{' '}
        <span className="text-pink-400">{displayRatioRounded}</span>{' '}
        {drinkB.emoji} {drinkB.name}{plural ? 's' : ''}
      </p>
      <p className="text-white/40 text-sm font-mono">
        {unitsA.toFixed(2)} {unitLabel} ÷ {unitsB.toFixed(2)} {unitLabel} = {displayRatio}×
      </p>
      {ratio >= 5 && (
        <div className="flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-xl px-3 py-2">
          <span className="text-xl">😲</span>
          <span className="text-cyan-300 text-sm font-medium">Wait, really? That's a big difference.</span>
        </div>
      )}
    </div>
  );
}

/* ── Visual emoji comparison ──────────────────────────────── */
function VisualComparison({ drinkA, drinkB, unitsA, unitsB, ratio, sameUnits, unitLabel }) {
  const MAX_ICONS = 20;
  const COLS = 5;

  const fullCount = Math.min(Math.floor(ratio), MAX_ICONS);
  const fractional = ratio - Math.floor(ratio);
  const hasMore = Math.floor(ratio) > MAX_ICONS;

  const rows = [];
  let rem = fullCount;
  while (rem > 0) {
    rows.push(Math.min(rem, COLS));
    rem -= COLS;
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
      <h3 className="text-white/50 text-xs font-semibold uppercase tracking-widest">Visual Comparison</h3>

      <div className="flex items-start justify-around gap-3">
        {/* Drink A — always 1 */}
        <div className="flex flex-col items-center gap-2 min-w-0">
          <div className="text-5xl leading-none">{drinkA.emoji}</div>
          <div className="text-center">
            <div className="text-white/60 text-xs leading-tight">{drinkA.name}</div>
            <div className="text-pink-400 font-bold text-sm">{unitsA.toFixed(2)} {unitLabel}</div>
          </div>
        </div>

        <div className="pt-4 text-white/30 text-2xl font-light select-none">=</div>

        {/* Drink B — stacked emojis */}
        <div className="flex flex-col items-center gap-2 flex-1 min-w-0">
          {sameUnits ? (
            <div className="text-5xl leading-none">{drinkB.emoji}</div>
          ) : ratio < 1 ? (
            <div className="text-5xl leading-none" style={{ opacity: 0.15 + ratio * 0.85 }}>
              {drinkB.emoji}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-0.5">
              {rows.map((count, rowIdx) => (
                <div key={rowIdx} className="flex gap-0.5">
                  {Array.from({ length: count }).map((_, i) => (
                    <span key={i} className="text-2xl leading-none">{drinkB.emoji}</span>
                  ))}
                </div>
              ))}
              {!hasMore && fractional > 0.08 && (
                <div className="flex mt-0.5">
                  <span
                    className="text-2xl leading-none"
                    style={{ opacity: 0.15 + fractional * 0.85 }}
                  >
                    {drinkB.emoji}
                  </span>
                </div>
              )}
              {hasMore && (
                <p className="text-white/40 text-xs font-semibold mt-1">
                  + {(ratio - MAX_ICONS).toFixed(1)} more
                </p>
              )}
            </div>
          )}

          <div className="text-center">
            <div className="text-white/60 text-xs leading-tight">{drinkB.name}</div>
            <div className="text-purple-400 font-bold text-sm">{unitsB.toFixed(2)} {unitLabel} each</div>
            {ratio < 1 && (
              <div className="text-white/30 text-xs mt-0.5">
                Only {(ratio * 100).toFixed(0)}% of one
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Weekly limit comparison bars ────────────────────────── */
function WeeklyLimitComparison({ drinkA, drinkB, unitsA, unitsB, region }) {
  const isIE = region.id === 'ie';
  const refLimit = region.weeklyLimit;
  const maleLimit = region.weeklyLimitMale;

  const pctA = Math.min((unitsA / refLimit) * 100, 100);
  const pctB = Math.min((unitsB / refLimit) * 100, 100);

  const drinksAToLimit = unitsA > 0 ? (refLimit / unitsA).toFixed(1) : '—';
  const drinksBToLimit = unitsB > 0 ? (refLimit / unitsB).toFixed(1) : '—';

  const barColor = (pct) =>
    pct <= 25
      ? 'from-emerald-400 to-green-500'
      : pct <= 50
      ? 'from-yellow-400 to-amber-400'
      : pct <= 75
      ? 'from-orange-400 to-orange-500'
      : 'from-red-400 to-red-600';

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-white/50 text-xs font-semibold uppercase tracking-widest">
          {region.flag} Weekly Limit Context
        </h3>
        <span className="text-white/25 text-xs">
          {isIE ? `${refLimit}/${maleLimit} ${region.unitLabel}/week` : `${refLimit} ${region.unitLabel}/week`}
        </span>
      </div>

      <div className="space-y-3">
        <LimitBar label={`${drinkA.emoji} ${drinkA.name}`} units={unitsA} pct={pctA} barColor={barColor(pctA)} textColor="text-pink-400" refLimit={refLimit} maleLimit={maleLimit} isIE={isIE} unitLabel={region.unitLabel} />
        <LimitBar label={`${drinkB.emoji} ${drinkB.name}`} units={unitsB} pct={pctB} barColor={barColor(pctB)} textColor="text-purple-400" refLimit={refLimit} maleLimit={maleLimit} isIE={isIE} unitLabel={region.unitLabel} />
      </div>

      {/* Drinks-to-limit grid */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-black/20 rounded-xl p-3 text-center">
          <div className="text-pink-400 font-black text-xl">{drinksAToLimit}</div>
          <div className="text-white/30 text-xs mt-0.5 leading-tight">
            {drinkA.name}s to hit the {isIE ? "women's " : ''}limit
          </div>
        </div>
        <div className="bg-black/20 rounded-xl p-3 text-center">
          <div className="text-purple-400 font-black text-xl">{drinksBToLimit}</div>
          <div className="text-white/30 text-xs mt-0.5 leading-tight">
            {drinkB.name}s to hit the {isIE ? "women's " : ''}limit
          </div>
        </div>
      </div>
    </div>
  );
}

function LimitBar({ label, units, pct, barColor, textColor, refLimit, maleLimit, isIE, unitLabel }) {
  const malePct = isIE ? Math.min((maleLimit / refLimit) * 100, 100) : 100;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className={`font-semibold ${textColor}`}>{label}</span>
        <span className="text-white/40">
          {units.toFixed(2)} {unitLabel} · {Math.round(pct)}%{isIE ? " of ♀ limit" : " of limit"}
        </span>
      </div>
      <div className="relative h-4 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-500`}
          style={{ width: `${Math.max(pct, 1.5)}%` }}
        />
        {/* Female limit marker (right edge = 100%) */}
        <div className="absolute right-0 top-0 bottom-0 w-px bg-white/30" />
        {/* Male limit marker */}
        {isIE && (
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-blue-400/50"
            style={{ left: `${Math.min(malePct, 97)}%` }}
          />
        )}
      </div>
      {isIE && (
        <div className="flex justify-between text-xs text-white/20">
          <span>♀ limit: {refLimit}</span>
          <span>♂ limit: {maleLimit}</span>
        </div>
      )}
    </div>
  );
}
