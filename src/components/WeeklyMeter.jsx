const NHS_LIMIT = 14;

export default function WeeklyMeter({ units, drinkName, region, compact = false }) {
  const isIE = region.id === 'ie';
  const referenceLimit = region.weeklyLimit;
  const upperLimit = region.weeklyLimitMale;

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
      return { text: `Over the female HSE weekly limit — but still under the male limit (${upperLimit}).`, style: 'orange' };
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
    red:     'bg-red-50 border-red-200 text-red-700',
    orange:  'bg-orange-50 border-orange-200 text-orange-700',
    amber:   'bg-amber-50 border-amber-200 text-amber-700',
    neutral: 'bg-slate-50 border-slate-200 text-slate-500',
  };

  if (compact) {
    return (
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-slate-400">
          <span>{drinkName}</span>
          <span>{units.toFixed(2)} {region.unitLabel} · {isOverLower ? '100+' : Math.round(pct)}% of limit</span>
        </div>
        <div className="relative h-3 bg-slate-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-500`}
            style={{ width: `${Math.max(pct, 1)}%` }}
          />
          <div className="absolute right-0 top-0 bottom-0 w-px bg-slate-400/50" />
          {isIE && (
            <div
              className="absolute top-0 bottom-0 w-px bg-blue-400/60"
              style={{ left: `${Math.min((upperLimit / referenceLimit) * 100, 100)}%` }}
            />
          )}
        </div>
        {isIE && (
          <div className="flex justify-between text-xs text-slate-300">
            <span>Women's limit: {referenceLimit}</span>
            <span>Men's limit: {upperLimit}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-1">
        <h2 className="text-slate-400 text-xs font-semibold uppercase tracking-widest">
          {region.flag} Weekly Limit Meter
        </h2>
        <span className="text-slate-400 text-xs">{region.weeklyLimitNote}</span>
      </div>

      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-slate-400">
          <span>0</span>
          <span className="font-semibold text-slate-500">
            ↑ {referenceLimit} {region.unitLabel}{isIE ? ' (women)' : ''} weekly limit
          </span>
        </div>
        <div className="relative h-7 bg-slate-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-500 ease-out`}
            style={{ width: `${Math.max(pct, 1.5)}%` }}
          />
          <div className="absolute right-0 top-0 bottom-0 border-r-2 border-dashed border-slate-400/60" />
          {isIE && upperLimit > referenceLimit && (
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-blue-400/50"
              style={{ left: `${Math.min((upperLimit / (referenceLimit * 1.5)) * 100, 97)}%` }}
            />
          )}
          {pct > 20 && (
            <div className="absolute inset-0 flex items-center pl-4">
              <span className="text-white text-sm font-bold drop-shadow">
                {units.toFixed(2)} {region.unitLabel}
              </span>
            </div>
          )}
        </div>
        {pct <= 20 && (
          <div className="text-slate-600 text-sm font-bold font-mono pl-1">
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

      {msg && (
        <div className={`rounded-xl border px-4 py-3 text-sm ${msgStyles[msg.style]}`}>
          {msg.text}
        </div>
      )}

      {units > 0 && !isOverLower && drinksToLimit && (
        <p className="text-center text-slate-400 text-xs">
          Weekly limit reached after{' '}
          <span className="text-slate-600 font-semibold">{drinksToLimit.toFixed(1)}</span> of these
        </p>
      )}
    </div>
  );
}

function StatBox({ label, value, unit, highlight, danger }) {
  return (
    <div className="bg-slate-50 border border-slate-100 rounded-xl p-2.5 text-center">
      <div
        className={`text-lg font-black leading-tight ${
          danger ? 'text-red-500' : highlight ? 'text-amber-500' : 'text-slate-800'
        }`}
      >
        {value}
        <span className="text-xs font-normal text-slate-400 ml-0.5">{unit}</span>
      </div>
      <div className="text-slate-400 text-xs mt-0.5 leading-tight">{label}</div>
    </div>
  );
}
