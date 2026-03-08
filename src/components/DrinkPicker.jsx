import { useState } from 'react';

const ALL = 'All';

export default function DrinkPicker({ drinks, selected, onSelect }) {
  const categories = [ALL, ...new Set(drinks.map((d) => d.category))];
  const [activeCategory, setActiveCategory] = useState(ALL);

  const filtered =
    activeCategory === ALL ? drinks : drinks.filter((d) => d.category === activeCategory);

  return (
    <div className="space-y-3">
      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-purple-500/30'
                : 'bg-white/10 text-white/60 hover:text-white hover:bg-white/15'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Drink grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {filtered.map((drink) => {
          const isSelected = selected.id === drink.id;
          return (
            <button
              key={drink.id}
              onClick={() => onSelect(drink)}
              className={`relative flex flex-col items-center gap-1 p-3 rounded-xl border transition-all duration-200 text-left ${
                isSelected
                  ? 'border-pink-500 bg-pink-500/15 shadow-lg shadow-pink-500/20'
                  : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25'
              }`}
            >
              {isSelected && (
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
              )}
              <span className="text-2xl leading-none">{drink.emoji}</span>
              <span className="text-white/80 text-xs text-center leading-tight line-clamp-2">
                {drink.name}
              </span>
              <span className="text-white/40 text-xs">{drink.abv}%</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
