export default function UnitBreakdown({ abv, volume, units, region }) {
  const raw = abv * volume;
  const rawIE = raw * 0.789;
  const isIE = region.id === 'ie';
  const shotEquiv = units.toFixed(1);

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 space-y-5">
      <h2 className="text-slate-400 text-xs font-semibold uppercase tracking-widest">
        {region.flag} {isIE ? 'Standard Drink Calculation' : 'Unit Calculation'}
      </h2>

      {/* Big unit display */}
      <div className="text-center py-1">
        <div
          key={`${units}-${region.id}`}
          className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 tabular-nums leading-none"
        >
          {units.toFixed(2)}
        </div>
        <div className="text-slate-400 text-sm mt-2 font-medium">{region.unitLabel}</div>
      </div>

      {/* Step-by-step formula */}
      <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 font-mono text-sm space-y-3">
        <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">How we got there</div>

        <div className="space-y-1">
          <div className="text-slate-400 text-xs">
            Step 1 — ABV% × Volume (ml){isIE ? ' × 0.789' : ''}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-pink-500 font-bold text-base">{abv}%</span>
            <span className="text-slate-300">×</span>
            <span className="text-purple-500 font-bold text-base">{volume}ml</span>
            {isIE && (
              <>
                <span className="text-slate-300">×</span>
                <span className="text-cyan-500 font-bold text-base">0.789</span>
              </>
            )}
            <span className="text-slate-300">=</span>
            <span className="text-slate-700 font-bold text-base">
              {isIE ? rawIE.toFixed(1) : raw.toLocaleString()}
            </span>
          </div>
          {isIE && (
            <div className="text-slate-400 text-xs pl-0.5">
              0.789 g/ml = density of ethanol (converts volume → grams of alcohol)
            </div>
          )}
        </div>

        <div className="border-t border-slate-200" />

        <div className="space-y-1">
          <div className="text-slate-400 text-xs">Step 2 — Divide by 1,000</div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-slate-700 font-bold text-base">
              {isIE ? rawIE.toFixed(1) : raw.toLocaleString()}
            </span>
            <span className="text-slate-300">÷</span>
            <span className="text-cyan-500 font-bold text-base">1,000</span>
            <span className="text-slate-300">=</span>
            <span className="text-emerald-500 font-bold text-lg">
              {units.toFixed(2)} {region.unitLabel}
            </span>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-2">
          <div className="text-slate-400 text-xs text-center font-sans">
            {isIE
              ? 'Formula: (ABV% × ml × 0.789) ÷ 1,000 = standard drinks'
              : 'Formula: (ABV% × ml) ÷ 1,000 = units'}
          </div>
        </div>
      </div>

      {/* Shot equivalent */}
      {units > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2">
          <span className="text-xl leading-none mt-0.5">💡</span>
          <p className="text-amber-700 text-sm leading-snug">
            That's roughly the same alcohol as{' '}
            <strong className="text-amber-900">
              {shotEquiv} single pub spirit{shotEquiv !== '1.0' ? 's' : ''}
            </strong>{' '}
            (25ml measures).
          </p>
        </div>
      )}

      {isIE && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-start gap-2">
          <span className="text-xl leading-none mt-0.5">{region.flag}</span>
          <p className="text-emerald-700 text-sm leading-snug">
            1 Irish <strong className="text-emerald-900">standard drink</strong> = 10g of alcohol ≈ 12.7ml —
            slightly more than a UK unit (10ml).
          </p>
        </div>
      )}
    </div>
  );
}
