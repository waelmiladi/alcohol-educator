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
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-purple-200'
                : 'bg-white text-slate-500 hover:text-slate-800 hover:bg-slate-50 border border-slate-200'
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
                  ? 'border-pink-400 bg-pink-50 shadow-md shadow-pink-100'
                  : 'border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 shadow-sm'
              }`}
            >
              {isSelected && (
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center shadow-md">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
              )}
              <span className="text-2xl leading-none">{drink.emoji}</span>
              <span className={`text-xs text-center leading-tight line-clamp-2 ${isSelected ? 'text-pink-700 font-medium' : 'text-slate-600'}`}>
                {drink.name}
              </span>
              <span className={`text-xs ${isSelected ? 'text-pink-400' : 'text-slate-400'}`}>
                {drink.abv}%
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
