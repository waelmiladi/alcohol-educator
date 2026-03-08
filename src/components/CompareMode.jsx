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
          <ComparisonStatement drinkA={drinkA} drinkB={drinkB} unitsA={unitsA} unitsB={unitsB} ratio={ratio} sameUnits={sameUnits} unitLabel={region.unitLabel} />
          <VisualComparison drinkA={drinkA} drinkB={drinkB} unitsA={unitsA} unitsB={unitsB} ratio={ratio} sameUnits={sameUnits} unitLabel={region.unitLabel} />
          <TimeContext
            drinkA={drinkA} unitsA={unitsA} durationA={durationA} onDurationAChange={setDurationA}
            drinkB={drinkB} unitsB={unitsB} durationB={durationB} onDurationBChange={setDurationB}
            ratio={ratio} sameUnits={sameUnits}
          />
          <WeeklyLimitComparison drinkA={drinkA} drinkB={drinkB} unitsA={unitsA} unitsB={unitsB} region={region} />
        </>
      )}
    </div>
  );
}

/* ── Time Context ─────────────────────────────────────────── */
function TimeContext({ drinkA, unitsA, durationA, onDurationAChange, drinkB, unitsB, durationB, onDurationBChange, ratio, sameUnits }) {
  // Units per hour for a single drink of each
  const rateA = durationA > 0 ? (unitsA / durationA) * 60 : 0;
  const rateB = durationB > 0 ? (unitsB / durationB) * 60 : 0;

  // For equivalent comparison: how long would it take to drink `ratio` of drink B?
  const equivalentDurationB = ratio * durationB; // mins to drink ratio × B
  const equivalentRateB = equivalentDurationB > 0 ? (unitsA / equivalentDurationB) * 60 : 0;

  const fasterDrink = rateA > equivalentRateB ? drinkA : drinkB;
  const slowerDrink = rateA > equivalentRateB ? drinkB : drinkA;
  const speedRatio = equivalentRateB > 0
    ? Math.max(rateA, equivalentRateB) / Math.min(rateA, equivalentRateB)
    : 0;

  const vsBodyA = rateA / BODY_CLEARANCE_PH;
  const vsBodyB = rateB / BODY_CLEARANCE_PH;

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-lg">⏱</span>
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest">Time Context</h3>
      </div>

      {/* Two drink rate cards */}
      <div className="grid grid-cols-2 gap-3">
        <RateCard
          drink={drinkA}
          units={unitsA}
          duration={durationA}
          rate={rateA}
          vsBody={vsBodyA}
          onChange={onDurationAChange}
          textAccent="text-pink-500"
          bgAccent="bg-pink-50 border-pink-200"
        />
        <RateCard
          drink={drinkB}
          units={unitsB}
          duration={durationB}
          rate={rateB}
          vsBody={vsBodyB}
          onChange={onDurationBChange}
          textAccent="text-purple-500"
          bgAccent="bg-purple-50 border-purple-200"
        />
      </div>

      {/* Body clearance note */}
      <div className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm text-slate-500 text-center">
        The body clears roughly{' '}
        <strong className="text-slate-700">1 unit per hour</strong> on average —
        this varies by body weight, food, and metabolism.
      </div>

      {/* Equivalent-amount insight */}
      {!sameUnits && ratio > 0.1 && speedRatio > 1.1 && (
        <div className="bg-cyan-50 border border-cyan-200 rounded-xl p-4 space-y-2">
          <p className="text-cyan-800 text-sm font-semibold">
            💡 Same total alcohol, very different pace
          </p>
          <p className="text-cyan-700 text-sm leading-relaxed">
            Drinking 1 {drinkA.emoji} <strong>{drinkA.name}</strong> ({fmtDuration(durationA)}) delivers
            alcohol into the bloodstream{' '}
            <strong className="text-cyan-900">{speedRatio.toFixed(1)}× faster</strong> than
            drinking the equivalent amount as {ratio.toFixed(1)} {drinkB.emoji} <strong>{drinkB.name}s</strong>{' '}
            would ({fmtDuration(Math.round(equivalentDurationB))}).
          </p>
          <p className="text-cyan-600 text-xs">
            {fmtDuration(durationA)} vs {fmtDuration(Math.round(equivalentDurationB))} for the same total alcohol.
          </p>
        </div>
      )}
    </div>
  );
}

function RateCard({ drink, units, duration, rate, vsBody, onChange, textAccent, bgAccent }) {
  const overBody = vsBody > 1;

  return (
    <div className={`rounded-xl border p-3 space-y-3 ${bgAccent}`}>
      <div className="flex items-center gap-2">
        <span className="text-2xl leading-none">{drink.emoji}</span>
        <span className={`text-xs font-semibold ${textAccent} leading-tight`}>{drink.name}</span>
      </div>

      {/* Duration slider */}
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-slate-400 text-xs">Drinking time</span>
          <span className="text-slate-600 text-xs font-semibold">{fmtDuration(duration)}</span>
        </div>
        <div className="relative">
          <input
            type="range"
            min={5}
            max={300}
            step={5}
            value={duration}
            onChange={(e) => onChange(parseInt(e.target.value))}
            className="w-full"
          />
          <div
            className="absolute top-1/2 left-0 h-[6px] -translate-y-1/2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 pointer-events-none"
            style={{ width: `${((duration - 5) / (300 - 5)) * 100}%` }}
          />
        </div>
      </div>

      {/* Rate stat */}
      <div className="space-y-1">
        <div className={`text-center rounded-lg py-1.5 px-2 ${overBody ? 'bg-orange-100 border border-orange-200' : 'bg-white border border-slate-200'}`}>
          <div className={`text-lg font-black ${overBody ? 'text-orange-500' : textAccent}`}>
            {rate.toFixed(1)}
          </div>
          <div className="text-slate-400 text-xs">units/hour</div>
        </div>
        <p className="text-center text-xs text-slate-400">
          {vsBody.toFixed(1)}× body's clearance rate
        </p>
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
      <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 text-center space-y-2">
        <div className="text-3xl">🤝</div>
        <p className="text-slate-800 font-bold text-lg">These are basically identical!</p>
        <p className="text-slate-400 text-sm">{unitsA.toFixed(2)} vs {unitsB.toFixed(2)} {unitLabel} — barely any difference.</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-white border border-pink-200 rounded-2xl p-5 space-y-3 shadow-sm">
      <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold">So here's the thing…</p>
      <p className="text-xl sm:text-2xl font-black text-slate-800 leading-snug">
        1 {drinkA.emoji} {drinkA.name}{' '}
        <span className="text-slate-300">=</span>{' '}
        <span className="text-pink-500">{displayRatioRounded}</span>{' '}
        {drinkB.emoji} {drinkB.name}{plural ? 's' : ''}
      </p>
      <p className="text-slate-400 text-sm font-mono">
        {unitsA.toFixed(2)} {unitLabel} ÷ {unitsB.toFixed(2)} {unitLabel} = {displayRatio}×
      </p>
      {ratio >= 5 && (
        <div className="flex items-center gap-2 bg-cyan-50 border border-cyan-200 rounded-xl px-3 py-2">
          <span className="text-xl">😲</span>
          <span className="text-cyan-700 text-sm font-medium">Wait, really? That's a big difference.</span>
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
