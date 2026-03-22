export const TILE_CATEGORIES = {
  NUMBER: 'number',
  DRAGON: 'dragon',
  WIND: 'wind',
};

export const DRAGONS = [
  { id: 'dragon_red', name: 'Red Dragon', category: TILE_CATEGORIES.DRAGON, symbol: '中', emoji: '🀄', baseValue: 5 },
  { id: 'dragon_green', name: 'Green Dragon', category: TILE_CATEGORIES.DRAGON, symbol: '發', emoji: '🀅', baseValue: 5 },
  { id: 'dragon_white', name: 'White Dragon', category: TILE_CATEGORIES.DRAGON, symbol: '白', emoji: '🀆', baseValue: 5 },
];

export const WINDS = [
  { id: 'wind_east', name: 'East Wind', category: TILE_CATEGORIES.WIND, symbol: '東', emoji: '🀀', baseValue: 5 },
  { id: 'wind_south', name: 'South Wind', category: TILE_CATEGORIES.WIND, symbol: '南', emoji: '🀁', baseValue: 5 },
  { id: 'wind_west', name: 'West Wind', category: TILE_CATEGORIES.WIND, symbol: '西', emoji: '🀂', baseValue: 5 },
  { id: 'wind_north', name: 'North Wind', category: TILE_CATEGORIES.WIND, symbol: '北', emoji: '🀃', baseValue: 5 },
];

const SUIT_EMOJIS = {
  bamboo: ['🎋', '🎋', '🎋', '🎋', '🎋', '🎋', '🎋', '🎋', '🎋'],
  character: ['🀇', '🀈', '🀉', '🀊', '🀋', '🀌', '🀍', '🀎', '🀏'],
  circle: ['🀙', '🀚', '🀛', '🀜', '🀝', '🀞', '🀟', '🀠', '🀡'],
};

export const NUMBER_TILES = ['bamboo', 'character', 'circle'].flatMap(suit =>
  Array.from({ length: 9 }, (_, i) => ({
    id: `${suit}_${i + 1}`,
    name: `${i + 1} ${suit}`,
    category: TILE_CATEGORIES.NUMBER,
    suit,
    faceValue: i + 1,
    symbol: String(i + 1),
    emoji: SUIT_EMOJIS[suit][i],
    baseValue: i + 1,
  }))
);

export const ALL_TILE_DEFINITIONS = [...DRAGONS, ...WINDS, ...NUMBER_TILES];
