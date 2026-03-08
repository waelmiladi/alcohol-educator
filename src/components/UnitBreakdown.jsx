export default function UnitBreakdown({ abv, volume, units, region }) {
  const raw = abv * volume;
  const rawIE = raw * 0.789; // used when region is IE
  const isIE = region.id === 'ie';

  // "equivalent shots" — always based on 25ml @ 37.5% ABV = 0.9375 units / 1 std drink
  const shotEquiv = units.toFixed(1);

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-white/50 text-xs font-semibold uppercase tracking-widest">
          {region.flag} {isIE ? 'Standard Drink Calculation' : 'Unit Calculation'}
        </h2>
      </div>

      {/* Big unit display */}
      <div className="text-center py-1">
        <div
          key={`${units}-${region.id}`}
          className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 tabular-nums leading-none"
        >
          {units.toFixed(2)}
        </div>
        <div className="text-white/40 text-sm mt-2 font-medium">{region.unitLabel}</div>
      </div>

      {/* Step-by-step formula */}
      <div className="bg-black/30 rounded-xl p-4 font-mono text-sm space-y-3">
        <div className="text-white/40 text-xs uppercase tracking-wider mb-1">How we got there</div>

        {/* Step 1 */}
        <div className="space-y-1">
          <div className="text-white/40 text-xs">
            Step 1 — ABV% × Volume (ml){isIE ? ' × 0.789' : ''}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-pink-400 font-bold text-base">{abv}%</span>
            <span className="text-white/30">×</span>
            <span className="text-purple-400 font-bold text-base">{volume}ml</span>
            {isIE && (
              <>
                <span className="text-white/30">×</span>
                <span className="text-cyan-400 font-bold text-base">0.789</span>
              </>
            )}
            <span className="text-white/30">=</span>
            <span className="text-white font-bold text-base">
              {isIE ? rawIE.toFixed(1) : raw.toLocaleString()}
            </span>
          </div>
          {isIE && (
            <div className="text-white/25 text-xs pl-0.5">
              0.789 g/ml = density of ethanol (converts volume → grams of alcohol)
            </div>
          )}
        </div>

        <div className="border-t border-white/10" />

        {/* Step 2 */}
        <div className="space-y-1">
          <div className="text-white/40 text-xs">Step 2 — Divide by 1,000</div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-white font-bold text-base">
              {isIE ? rawIE.toFixed(1) : raw.toLocaleString()}
            </span>
            <span className="text-white/30">÷</span>
            <span className="text-cyan-400 font-bold text-base">1,000</span>
            <span className="text-white/30">=</span>
            <span className="text-green-400 font-bold text-lg">
              {units.toFixed(2)} {region.unitLabel}
            </span>
          </div>
        </div>

        <div className="border-t border-white/10 pt-2">
          <div className="text-white/25 text-xs text-center font-sans">
            {isIE
              ? 'Formula: (ABV% × ml × 0.789) ÷ 1,000 = standard drinks'
              : 'Formula: (ABV% × ml) ÷ 1,000 = units'}
          </div>
        </div>
      </div>

      {/* Spirit-shot equivalent callout */}
      {units > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 flex items-start gap-2">
          <span className="text-xl leading-none mt-0.5">💡</span>
          <p className="text-amber-300 text-sm leading-snug">
            That's roughly the same alcohol as{' '}
            <strong className="text-white">
              {shotEquiv} single pub spirit{shotEquiv !== '1.0' ? 's' : ''}
            </strong>{' '}
            (25ml measures).
          </p>
        </div>
      )}

      {/* IE extra info */}
      {isIE && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-start gap-2">
          <span className="text-xl leading-none mt-0.5">{region.flag}</span>
          <p className="text-emerald-300 text-sm leading-snug">
            1 Irish <strong className="text-white">standard drink</strong> = 10g of alcohol ≈ 12.7ml —
            slightly more than a UK unit (10ml).
          </p>
        </div>
      )}
    </div>
  );
}
