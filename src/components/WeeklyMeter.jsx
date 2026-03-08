export default function WeeklyMeter({ units, drinkName, region, compact = false }) {
  const isIE = region.id === 'ie';

  // For the bar we use the lower limit as the 100% reference
  const referenceLimit = region.weeklyLimit; // 14 (UK) | 11 (IE women)
  const upperLimit = region.weeklyLimitMale;  // 14 (UK) | 17 (IE men)

  const pct = Math.min((units / referenceLimit) * 100, 100);
  const isOverLower = units > referenceLimit;
  const isOverUpper = units > upperLimit;
  const drinksToLimit = units > 0 ? referenceLimit / units : null;

  const barColor =
    pct <= 25
      ? 'from-emerald-400 to-green-500'
      : pct <= 50
      ? 'from-yellow-400 to-amber-400'
      : pct <= 75
      ? 'from-orange-400 to-orange-500'
      : 'from-red-400 to-red-600';

  const getMessage = () => {
    if (units === 0) return null;
    if (isOverUpper)
      return { text: `More than even the upper weekly limit in a single drink.`, style: 'red' };
    if (isOverLower && isIE)
      return { text: `Over the female HSE weekly limit — but still under the male limit (17).`, style: 'orange' };
    if (isOverLower)
      return { text: `That's more than the entire weekly limit in a single drink.`, style: 'red' };
    if (pct >= 75)
      return { text: `Nearly the full weekly limit — in one drink. Wait, really?`, style: 'orange' };
    if (pct >= 50)
      return { text: `Half the weekly limit in a single drink.`, style: 'amber' };
    if (pct >= 25)
      return { text: `A quarter of the weekly limit. These stack up fast.`, style: 'amber' };
    if (drinksToLimit)
      return {
        text: `You'd hit the ${isIE ? "women's " : ''}limit after ${drinksToLimit.toFixed(1)} × ${drinkName}.`,
        style: 'neutral',
      };
    return null;
  };

  const msg = getMessage();

  const msgStyles = {
    red: 'bg-red-500/15 border-red-500/30 text-red-300',
    orange: 'bg-orange-500/15 border-orange-500/30 text-orange-300',
    amber: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
    neutral: 'bg-white/5 border-white/10 text-white/50',
  };

  if (compact) {
    return (
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-white/40">
          <span>{drinkName}</span>
          <span>
            {units.toFixed(2)} {region.unitLabel} · {isOverLower ? '100+' : Math.round(pct)}% of limit
          </span>
        </div>
        <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-500`}
            style={{ width: `${Math.max(pct, 1)}%` }}
          />
          <div className="absolute right-0 top-0 bottom-0 w-px bg-white/30" />
          {/* IE male limit marker */}
          {isIE && (
            <div
              className="absolute top-0 bottom-0 w-px bg-blue-400/50"
              style={{ left: `${Math.min((upperLimit / referenceLimit) * 100, 100)}%` }}
            />
          )}
        </div>
        {isIE && (
          <div className="flex justify-between text-xs text-white/25">
            <span>Women's limit: {referenceLimit}</span>
            <span>Men's limit: {upperLimit}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-1">
        <h2 className="text-white/50 text-xs font-semibold uppercase tracking-widest">
          {region.flag} Weekly Limit Meter
        </h2>
        <span className="text-white/30 text-xs">{region.weeklyLimitNote}</span>
      </div>

      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-white/30">
          <span>0</span>
          <span className="font-semibold text-white/50">
            ↑ {referenceLimit} {region.unitLabel}{isIE ? ' (women)' : ''} weekly limit
          </span>
        </div>
        <div className="relative h-7 bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-500 ease-out`}
            style={{ width: `${Math.max(pct, 1.5)}%` }}
          />
          {/* Lower limit dashed marker (right edge = 100%) */}
          <div className="absolute right-0 top-0 bottom-0 border-r-2 border-dashed border-white/40" />
          {/* IE: male limit marker inside bar (at upperLimit/referenceLimit × 100 of bar width, capped at edge) */}
          {isIE && upperLimit > referenceLimit && (
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-blue-400/60"
              style={{ left: `${Math.min((upperLimit / (referenceLimit * 1.5)) * 100, 97)}%` }}
            />
          )}
          {/* Value label */}
          {pct > 20 && (
            <div className="absolute inset-0 flex items-center pl-4">
              <span className="text-white text-sm font-bold">
                {units.toFixed(2)} {region.unitLabel}
              </span>
            </div>
          )}
        </div>
        {pct <= 20 && (
          <div className="text-white/60 text-sm font-bold font-mono pl-1">
            {units.toFixed(2)} {region.unitLabel}
          </div>
        )}
      </div>

      {/* Stats row */}
      <div className={`grid gap-2 ${isIE ? 'grid-cols-4' : 'grid-cols-3'}`}>
        <StatBox label="This drink" value={units.toFixed(2)} unit={region.unitLabel} />
        {isIE ? (
          <>
            <StatBox label="Women's limit" value={referenceLimit} unit={region.unitLabel} />
            <StatBox label="Men's limit" value={upperLimit} unit={region.unitLabel} />
          </>
        ) : (
          <StatBox label="Weekly limit" value={referenceLimit} unit={region.unitLabel} />
        )}
        <StatBox
          label="% of limit"
          value={isOverLower ? '100+' : `${Math.round(pct)}`}
          unit="%"
          highlight={pct >= 50}
          danger={isOverLower}
        />
      </div>

      {/* Contextual message */}
      {msg && (
        <div className={`rounded-xl border px-4 py-3 text-sm ${msgStyles[msg.style]}`}>
          {msg.text}
        </div>
      )}

      {/* Drinks-to-limit footnote */}
      {units > 0 && !isOverLower && drinksToLimit && (
        <p className="text-center text-white/30 text-xs">
          Weekly limit reached after{' '}
          <span className="text-white/60 font-semibold">{drinksToLimit.toFixed(1)}</span> of these
        </p>
      )}
    </div>
  );
}

function StatBox({ label, value, unit, highlight, danger }) {
  return (
    <div className="bg-black/20 rounded-xl p-2.5 text-center">
      <div
        className={`text-lg font-black leading-tight ${
          danger ? 'text-red-400' : highlight ? 'text-amber-400' : 'text-white'
        }`}
      >
        {value}
        <span className="text-xs font-normal text-white/40 ml-0.5">{unit}</span>
      </div>
      <div className="text-white/30 text-xs mt-0.5 leading-tight">{label}</div>
    </div>
  );
}
