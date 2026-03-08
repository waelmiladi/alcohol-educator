import { useState } from 'react';

const DEFAULT_A = 'wine-bottle';
const DEFAULT_B = 'lager-can';

const BODY_CLEARANCE_PH = 1; // ~1 unit/hour — approximate, varies by individual

function fmtDuration(mins) {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h} hr ${m} min` : `${h} hr${h > 1 ? 's' : ''}`;
}

export default function CompareMode({ drinks, region }) {
  const initDrink = (id) => drinks.find((d) => d.id === id) || drinks[0];

  const [drinkAId, setDrinkAId] = useState(DEFAULT_A);
  const [drinkBId, setDrinkBId] = useState(DEFAULT_B);
  const [abvA, setAbvA] = useState(initDrink(DEFAULT_A).abv);
  const [volA, setVolA] = useState(initDrink(DEFAULT_A).volume);
  const [abvB, setAbvB] = useState(initDrink(DEFAULT_B).abv);
  const [volB, setVolB] = useState(initDrink(DEFAULT_B).volume);
  const [durationA, setDurationA] = useState(initDrink(DEFAULT_A).typicalMins);
  const [durationB, setDurationB] = useState(initDrink(DEFAULT_B).typicalMins);

  const drinkA = drinks.find((d) => d.id === drinkAId);
  const drinkB = drinks.find((d) => d.id === drinkBId);
  const unitsA = region.calc(abvA, volA);
  const unitsB = region.calc(abvB, volB);

  const handleSelectA = (id) => {
    const d = drinks.find((x) => x.id === id);
    setDrinkAId(id); setAbvA(d.abv); setVolA(d.volume); setDurationA(d.typicalMins);
  };
  const handleSelectB = (id) => {
    const d = drinks.find((x) => x.id === id);
    setDrinkBId(id); setAbvB(d.abv); setVolB(d.volume); setDurationB(d.typicalMins);
  };

  const ratio = unitsB > 0 ? unitsA / unitsB : 0;
  const sameUnits = Math.abs(unitsA - unitsB) < 0.05;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <span>{region.flag}</span>
        <span>
          Showing <strong className="text-slate-600">{region.unitLabel}</strong> · {region.weeklyLimitNote}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <DrinkCard label="Drink A" drink={drinkA} drinks={drinks} abv={abvA} vol={volA} units={unitsA} unitLabel={region.unitLabel} onSelect={handleSelectA} onAbvChange={(v) => setAbvA(parseFloat(v))} onVolChange={(v) => setVolA(parseFloat(v))} accent="from-pink-500 to-rose-500" textAccent="text-pink-500" bgAccent="bg-pink-50 border-pink-200" />
        <DrinkCard label="Drink B" drink={drinkB} drinks={drinks} abv={abvB} vol={volB} units={unitsB} unitLabel={region.unitLabel} onSelect={handleSelectB} onAbvChange={(v) => setAbvB(parseFloat(v))} onVolChange={(v) => setVolB(parseFloat(v))} accent="from-purple-500 to-violet-600" textAccent="text-purple-500" bgAccent="bg-purple-50 border-purple-200" />
      </div>

      {unitsA > 0 && unitsB > 0 && (
        <>
          <ComparisonSummary
            drinkA={drinkA} unitsA={unitsA} durationA={durationA} onDurationAChange={setDurationA}
            drinkB={drinkB} unitsB={unitsB} durationB={durationB} onDurationBChange={setDurationB}
            ratio={ratio} sameUnits={sameUnits} unitLabel={region.unitLabel}
          />
          <VisualComparison drinkA={drinkA} drinkB={drinkB} unitsA={unitsA} unitsB={unitsB} ratio={ratio} sameUnits={sameUnits} unitLabel={region.unitLabel} />
          <WeeklyLimitComparison drinkA={drinkA} drinkB={drinkB} unitsA={unitsA} unitsB={unitsB} region={region} />
        </>
      )}
    </div>
  );
}

/* ── Compact drink card ───────────────────────────────────── */
function DrinkCard({ label, drink, drinks, abv, vol, units, unitLabel, onSelect, onAbvChange, onVolChange, accent, textAccent, bgAccent }) {
  const isCustom = abv !== drink.abv || vol !== drink.volume;

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-3 space-y-3">
      <div className={`inline-flex items-center gap-1.5 bg-gradient-to-r ${accent} rounded-full px-2.5 py-0.5`}>
        <span className="text-white text-xs font-bold">{label}</span>
      </div>

      <div className="relative">
        <select
          value={drink.id}
          onChange={(e) => onSelect(e.target.value)}
          className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 text-xs appearance-none focus:outline-none focus:border-pink-400 cursor-pointer pr-7"
        >
          {drinks.map((d) => (
            <option key={d.id} value={d.id}>{d.emoji} {d.name}</option>
          ))}
        </select>
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-xs">▾</div>
      </div>

      <div className={`flex items-center justify-between rounded-xl px-3 py-2 border ${bgAccent}`}>
        <span className="text-3xl leading-none">{drink.emoji}</span>
        <div className="text-right">
          <div className={`text-xl font-black ${textAccent}`}>{units.toFixed(2)}</div>
          <div className="text-slate-400 text-xs">{unitLabel}</div>
        </div>
      </div>

      <div className="space-y-2">
        <MiniSlider label="ABV" value={abv} min={0.5} max={75} step={0.1} unit="%" onChange={onAbvChange} />
        <MiniSlider label="Vol" value={vol} min={25} max={1500} step={5} unit="ml" onChange={onVolChange} />
      </div>

      {isCustom && (
        <button
          onClick={() => { onAbvChange(drink.abv); onVolChange(drink.volume); }}
          className="w-full text-xs text-slate-400 hover:text-slate-600 transition-colors"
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
      <span className="text-slate-400 text-xs w-6 flex-shrink-0">{label}</span>
      <div className="relative flex-1">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full"
          style={{ height: '4px' }}
        />
        <div
          className="absolute top-1/2 left-0 h-[4px] -translate-y-1/2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 pointer-events-none"
          style={{ width: `${((value - min) / (max - min)) * 100}%` }}
        />
      </div>
      <div className="flex items-center gap-0.5 flex-shrink-0">
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 bg-slate-100 border border-slate-200 rounded px-1 py-0.5 text-xs text-center text-slate-700 font-mono focus:outline-none focus:ring-1 focus:ring-pink-300"
        />
        <span className="text-slate-400 text-xs w-5">{unit}</span>
      </div>
    </div>
  );
}

/* ── Comparison Summary (equivalency + time context merged) ── */
function ComparisonSummary({ drinkA, unitsA, durationA, onDurationAChange, drinkB, unitsB, durationB, onDurationBChange, ratio, sameUnits, unitLabel }) {
  const displayRatioRounded = parseFloat(ratio.toFixed(1));
  const plural = displayRatioRounded !== 1;

  // Rate for 1 of drink A
  const rateA = durationA > 0 ? (unitsA / durationA) * 60 : 0;
  // Rate for the equivalent amount of drink B (ratio × one drink B duration)
  const totalDurationB = ratio * durationB;
  const rateEquivB = totalDurationB > 0 ? (unitsA / totalDurationB) * 60 : 0;

  const speedRatio = rateEquivB > 0 ? rateA / rateEquivB : 0;
  const aIsFaster = speedRatio >= 1;
  const fasterMultiple = aIsFaster ? speedRatio : 1 / speedRatio;

  if (sameUnits) {
    return (
      <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 text-center space-y-2">
        <div className="text-3xl">🤝</div>
        <p className="text-slate-800 font-bold text-lg">These are basically identical!</p>
        <p className="text-slate-400 text-sm">{unitsA.toFixed(2)} vs {unitsB.toFixed(2)} {unitLabel} — barely any difference.</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-white border border-pink-200 rounded-2xl p-5 space-y-4 shadow-sm">

      {/* Equivalency headline */}
      <div className="space-y-2">
        <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold">So here's the thing…</p>
        <p className="text-xl sm:text-2xl font-black text-slate-800 leading-snug">
          1 {drinkA.emoji} {drinkA.name}{' '}
          <span className="text-slate-300">=</span>{' '}
          <span className="text-pink-500">{displayRatioRounded}</span>{' '}
          {drinkB.emoji} {drinkB.name}{plural ? 's' : ''}
        </p>
        <p className="text-slate-400 text-sm font-mono">
          {unitsA.toFixed(2)} {unitLabel} ÷ {unitsB.toFixed(2)} {unitLabel} = {ratio.toFixed(2)}×
        </p>
      </div>

      {/* Divider */}
      <div className="border-t border-pink-100" />

      {/* Time comparison */}
      <div className="space-y-3">
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest">⏱ But how long does each take?</p>

        <div className="grid grid-cols-2 gap-3">
          {/* Drink A — 1 drink */}
          <TimeCol
            heading="1 drink"
            drink={drinkA}
            duration={durationA}
            rate={rateA}
            onChange={onDurationAChange}
            textAccent="text-pink-500"
            border="border-pink-200"
          />
          {/* Drink B — equivalent amount */}
          <TimeCol
            heading={`${displayRatioRounded} drink${plural ? 's' : ''}`}
            drink={drinkB}
            duration={durationB}
            totalDuration={totalDurationB}
            rate={rateEquivB}
            onChange={onDurationBChange}
            textAccent="text-purple-500"
            border="border-purple-200"
            isEquivalent
          />
        </div>

        {/* Body clearance note */}
        <p className="text-slate-400 text-xs text-center">
          Body clears ~<strong className="text-slate-600">1 unit/hr</strong> on average · varies by individual
        </p>

        {/* Key insight */}
        {fasterMultiple > 1.1 && (
          <div className="bg-cyan-50 border border-cyan-200 rounded-xl px-4 py-3 flex items-start gap-2">
            <span className="text-base mt-0.5">💡</span>
            <p className="text-cyan-700 text-sm leading-snug">
              Same total alcohol —{' '}
              <strong className="text-cyan-900">
                {aIsFaster ? `1 ${drinkA.name}` : `${displayRatioRounded} ${drinkB.name}${plural ? 's' : ''}`}
              </strong>{' '}
              delivers it{' '}
              <strong className="text-cyan-900">{fasterMultiple.toFixed(1)}× faster</strong>{' '}
              into the bloodstream than the equivalent in{' '}
              <strong className="text-cyan-900">
                {aIsFaster ? `${drinkB.name}s` : drinkA.name}
              </strong>.
            </p>
          </div>
        )}

        {ratio >= 5 && (
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
            <span className="text-lg">😲</span>
            <span className="text-amber-700 text-sm font-medium">Wait, really? That's a lot of cans.</span>
          </div>
        )}
      </div>
    </div>
  );
}

function TimeCol({ heading, drink, duration, totalDuration, rate, onChange, textAccent, border, isEquivalent }) {
  const vsBody = rate / BODY_CLEARANCE_PH;
  const overBody = vsBody > 1;
  const displayTime = isEquivalent ? Math.round(totalDuration) : duration;

  return (
    <div className={`bg-white rounded-xl border ${border} p-3 space-y-2.5`}>
      <div>
        <div className="text-slate-400 text-xs">{heading}</div>
        <div className={`text-xs font-semibold ${textAccent}`}>{drink.emoji} {drink.name}</div>
      </div>

      {/* Total time */}
      <div>
        <div className="text-slate-400 text-xs mb-0.5">
          {isEquivalent ? 'Total time' : 'Drinking time'}
        </div>
        <div className="text-slate-800 font-bold text-sm">~{fmtDuration(displayTime)}</div>
        {isEquivalent && (
          <div className="text-slate-400 text-xs">{fmtDuration(duration)} each</div>
        )}
      </div>

      {/* Duration slider */}
      <div className="space-y-1">
        <div className="text-slate-400 text-xs">
          {isEquivalent ? 'Adjust per-drink time' : 'Adjust time'}
        </div>
        <div className="relative">
          <input
            type="range" min={5} max={300} step={5} value={duration}
            onChange={(e) => onChange(parseInt(e.target.value))}
            className="w-full" style={{ height: '4px' }}
          />
          <div
            className="absolute top-1/2 left-0 h-[4px] -translate-y-1/2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 pointer-events-none"
            style={{ width: `${((duration - 5) / (300 - 5)) * 100}%` }}
          />
        </div>
      </div>

      {/* Rate */}
      <div className={`rounded-lg px-2 py-1.5 text-center ${overBody ? 'bg-orange-50 border border-orange-200' : 'bg-slate-50 border border-slate-100'}`}>
        <div className={`text-base font-black ${overBody ? 'text-orange-500' : textAccent}`}>
          {rate.toFixed(1)}<span className="text-xs font-normal text-slate-400 ml-0.5">units/hr</span>
        </div>
        <div className="text-slate-400 text-xs">{vsBody.toFixed(1)}× body's rate</div>
      </div>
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
  while (rem > 0) { rows.push(Math.min(rem, COLS)); rem -= COLS; }

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 space-y-4">
      <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest">Visual Comparison</h3>
      <div className="flex items-start justify-around gap-3">
        <div className="flex flex-col items-center gap-2 min-w-0">
          <div className="text-5xl leading-none">{drinkA.emoji}</div>
          <div className="text-center">
            <div className="text-slate-500 text-xs leading-tight">{drinkA.name}</div>
            <div className="text-pink-500 font-bold text-sm">{unitsA.toFixed(2)} {unitLabel}</div>
          </div>
        </div>
        <div className="pt-4 text-slate-300 text-2xl font-light select-none">=</div>
        <div className="flex flex-col items-center gap-2 flex-1 min-w-0">
          {sameUnits ? (
            <div className="text-5xl leading-none">{drinkB.emoji}</div>
          ) : ratio < 1 ? (
            <div className="text-5xl leading-none" style={{ opacity: 0.15 + ratio * 0.85 }}>{drinkB.emoji}</div>
          ) : (
            <div className="flex flex-col items-center gap-0.5">
              {rows.map((count, rowIdx) => (
                <div key={rowIdx} className="flex gap-0.5">
                  {Array.from({ length: count }).map((_, i) => <span key={i} className="text-2xl leading-none">{drinkB.emoji}</span>)}
                </div>
              ))}
              {!hasMore && fractional > 0.08 && (
                <div className="flex mt-0.5">
                  <span className="text-2xl leading-none" style={{ opacity: 0.15 + fractional * 0.85 }}>{drinkB.emoji}</span>
                </div>
              )}
              {hasMore && <p className="text-slate-400 text-xs font-semibold mt-1">+ {(ratio - MAX_ICONS).toFixed(1)} more</p>}
            </div>
          )}
          <div className="text-center">
            <div className="text-slate-500 text-xs leading-tight">{drinkB.name}</div>
            <div className="text-purple-500 font-bold text-sm">{unitsB.toFixed(2)} {unitLabel} each</div>
            {ratio < 1 && <div className="text-slate-400 text-xs mt-0.5">Only {(ratio * 100).toFixed(0)}% of one</div>}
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
    pct <= 25 ? 'from-emerald-400 to-green-500'
    : pct <= 50 ? 'from-yellow-400 to-amber-400'
    : pct <= 75 ? 'from-orange-400 to-orange-500'
    : 'from-red-400 to-red-600';

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest">{region.flag} Weekly Limit Context</h3>
        <span className="text-slate-400 text-xs">{isIE ? `${refLimit}/${maleLimit}` : refLimit} {region.unitLabel}/week</span>
      </div>
      <div className="space-y-3">
        <LimitBar label={`${drinkA.emoji} ${drinkA.name}`} units={unitsA} pct={pctA} barColor={barColor(pctA)} textColor="text-pink-500" refLimit={refLimit} maleLimit={maleLimit} isIE={isIE} unitLabel={region.unitLabel} />
        <LimitBar label={`${drinkB.emoji} ${drinkB.name}`} units={unitsB} pct={pctB} barColor={barColor(pctB)} textColor="text-purple-500" refLimit={refLimit} maleLimit={maleLimit} isIE={isIE} unitLabel={region.unitLabel} />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center">
          <div className="text-pink-500 font-black text-xl">{drinksAToLimit}</div>
          <div className="text-slate-400 text-xs mt-0.5 leading-tight">{drinkA.name}s to hit the {isIE ? "women's " : ''}limit</div>
        </div>
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center">
          <div className="text-purple-500 font-black text-xl">{drinksBToLimit}</div>
          <div className="text-slate-400 text-xs mt-0.5 leading-tight">{drinkB.name}s to hit the {isIE ? "women's " : ''}limit</div>
        </div>
      </div>
    </div>
  );
}

function LimitBar({ label, units, pct, barColor, textColor, refLimit, maleLimit, isIE, unitLabel }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className={`font-semibold ${textColor}`}>{label}</span>
        <span className="text-slate-400">{units.toFixed(2)} {unitLabel} · {Math.round(pct)}%{isIE ? ' of ♀ limit' : ''}</span>
      </div>
      <div className="relative h-4 bg-slate-200 rounded-full overflow-hidden">
        <div className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-500`} style={{ width: `${Math.max(pct, 1.5)}%` }} />
        <div className="absolute right-0 top-0 bottom-0 w-px bg-slate-400/50" />
        {isIE && <div className="absolute top-0 bottom-0 w-0.5 bg-blue-400/50" style={{ left: `${Math.min((maleLimit / refLimit) * 100, 97)}%` }} />}
      </div>
      {isIE && <div className="flex justify-between text-xs text-slate-300"><span>♀ {refLimit}</span><span>♂ {maleLimit}</span></div>}
    </div>
  );
}
