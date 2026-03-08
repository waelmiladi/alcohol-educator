/**
 * Region configurations.
 *
 * UK  – NHS "unit" = 10ml of pure alcohol
 *        Formula: (ABV% × ml) ÷ 1,000
 *        Weekly guideline: 14 units for everyone
 *
 * IE  – HSE "standard drink" = 10g of pure alcohol ≈ 12.7ml
 *        Formula: (ABV% × ml × 0.789) ÷ 1,000
 *        (0.789 g/ml is the density of ethanol, converting volume → grams)
 *        Weekly guideline: 11 for women · 17 for men
 */
export const regions = {
  uk: {
    id: 'uk',
    flag: '🇬🇧',
    name: 'UK',
    unitLabel: 'units',
    unitLabelSingular: 'unit',
    weeklyLimit: 14,
    weeklyLimitNote: 'NHS guideline — 14 units/week for everyone',
    weeklyLimitMale: 14,
    weeklyLimitFemale: 14,
    showGenderSplit: false,
    // formula multiplier vs the base (ABV% × ml) / 1000
    multiplier: 1,
    formulaMultiplierLabel: null,
    calc: (abv, volume) => parseFloat(((abv * volume) / 1000).toFixed(2)),
  },
  ie: {
    id: 'ie',
    flag: '🇮🇪',
    name: 'Ireland',
    unitLabel: 'standard drinks',
    unitLabelSingular: 'standard drink',
    weeklyLimit: 11,          // women (lower / more conservative)
    weeklyLimitFemale: 11,
    weeklyLimitMale: 17,
    weeklyLimitNote: 'HSE guideline — 11 standard drinks/week (women) · 17 (men)',
    showGenderSplit: true,
    multiplier: 0.789,
    formulaMultiplierLabel: '× 0.789',  // density of ethanol (g/ml)
    calc: (abv, volume) => parseFloat(((abv * volume * 0.789) / 1000).toFixed(2)),
  },
};
