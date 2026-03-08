// typicalMins = realistic time to finish one of these drinks (used for units/hour calculation)
export const drinks = [
  // Beer
  { id: 'lager-can',      name: 'Lager Can',            emoji: '🍺', abv: 4.5,  volume: 440,  category: 'Beer',     typicalMins: 50  },
  { id: 'pint-lager',     name: 'Pint of Lager',        emoji: '🍺', abv: 4.5,  volume: 568,  category: 'Beer',     typicalMins: 65  },
  { id: 'beer-bottle',    name: 'Beer Bottle (330ml)',   emoji: '🍺', abv: 5.0,  volume: 330,  category: 'Beer',     typicalMins: 35  },
  { id: 'peroni',         name: 'Peroni (330ml)',        emoji: '🍺', abv: 5.1,  volume: 330,  category: 'Beer',     typicalMins: 35  },

  // Wine
  { id: 'wine-bottle',    name: 'Bottle of Wine',       emoji: '🍾', abv: 13.5, volume: 750,  category: 'Wine',     typicalMins: 150 },
  { id: 'wine-small',     name: 'Wine — Small Glass',   emoji: '🍷', abv: 13.5, volume: 125,  category: 'Wine',     typicalMins: 25  },
  { id: 'wine-large',     name: 'Wine — Large Glass',   emoji: '🍷', abv: 13.5, volume: 250,  category: 'Wine',     typicalMins: 40  },

  // Sparkling
  { id: 'prosecco-bottle', name: 'Prosecco Bottle',     emoji: '🥂', abv: 11.5, volume: 750,  category: 'Sparkling', typicalMins: 120 },
  { id: 'prosecco-glass',  name: 'Prosecco Glass',      emoji: '🥂', abv: 11.5, volume: 125,  category: 'Sparkling', typicalMins: 20  },
  { id: 'champagne-glass', name: 'Champagne Flute',     emoji: '🥂', abv: 12.0, volume: 125,  category: 'Sparkling', typicalMins: 20  },

  // Alcopops
  { id: 'wkd',            name: 'WKD Blue',             emoji: '🍹', abv: 4.0,  volume: 275,  category: 'Alcopop',  typicalMins: 35  },
  { id: 'smirnoff-ice',   name: 'Smirnoff Ice',         emoji: '🍋', abv: 4.0,  volume: 275,  category: 'Alcopop',  typicalMins: 35  },
  { id: 'vk-watermelon',  name: 'VK Watermelon',        emoji: '🍉', abv: 4.0,  volume: 275,  category: 'Alcopop',  typicalMins: 35  },
  { id: 'bacardi-breezer', name: 'Bacardi Breezer',     emoji: '🏝️', abv: 5.0,  volume: 275,  category: 'Alcopop',  typicalMins: 35  },

  // Spirits
  { id: 'spirit-single',  name: 'Spirit — Single',      emoji: '🥃', abv: 37.5, volume: 25,   category: 'Spirits',  typicalMins: 5   },
  { id: 'spirit-double',  name: 'Spirit — Double',      emoji: '🥃', abv: 40.0, volume: 50,   category: 'Spirits',  typicalMins: 10  },
  { id: 'gin-tonic',      name: 'Gin & Tonic (single)', emoji: '🍸', abv: 37.5, volume: 25,   category: 'Spirits',  typicalMins: 40  },

  // RTD / Cocktails
  { id: 'buzzballz',      name: 'BuzzBallz',            emoji: '🎱', abv: 15.0, volume: 200,  category: 'RTD',      typicalMins: 40  },
  { id: 'cocktail-bar',   name: 'Bar Cocktail',         emoji: '🍹', abv: 15.0, volume: 150,  category: 'RTD',      typicalMins: 45  },
  { id: 'hard-seltzer',   name: 'Hard Seltzer',         emoji: '💧', abv: 5.0,  volume: 330,  category: 'Seltzer',  typicalMins: 35  },
  { id: 'white-claw',     name: 'White Claw (330ml)',   emoji: '💧', abv: 4.5,  volume: 330,  category: 'Seltzer',  typicalMins: 35  },

  // Cider
  { id: 'cider-can',      name: 'Cider Can (440ml)',    emoji: '🍎', abv: 4.5,  volume: 440,  category: 'Cider',    typicalMins: 50  },
  { id: 'dark-fruits',    name: 'Dark Fruits Cider',    emoji: '🍒', abv: 4.0,  volume: 500,  category: 'Cider',    typicalMins: 55  },
  { id: 'kopparberg',     name: 'Kopparberg Fruit',     emoji: '🍏', abv: 4.5,  volume: 500,  category: 'Cider',    typicalMins: 55  },
  { id: 'magners-pint',   name: 'Magners (Pint)',       emoji: '🍏', abv: 4.5,  volume: 568,  category: 'Cider',    typicalMins: 65  },
];
