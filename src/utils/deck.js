import { ALL_TILE_DEFINITIONS } from '../constants/tiles';

/**
 * Generates a unique instance ID
 * @returns {string} UUID-like string
 */
function generateInstanceId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Builds a complete deck with 4 copies of each tile definition
 * Each tile instance has: instanceId, definitionId, currentValue
 * @returns {Array} Array of tile instances
 */
export function buildDeck() {
  const deck = [];

  ALL_TILE_DEFINITIONS.forEach(definition => {
    for (let copy = 0; copy < 4; copy++) {
      deck.push({
        instanceId: generateInstanceId(),
        definitionId: definition.id,
        currentValue: definition.baseValue,
        definition: definition,
      });
    }
  });

  return deck;
}

/**
 * Shuffles a deck using Fisher-Yates algorithm
 * @param {Array} deck - The deck to shuffle
 * @returns {Array} A new shuffled array (does not mutate original)
 */
export function shuffleDeck(deck) {
  const shuffled = [...deck];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

/**
 * Draws a hand from the draw pile
 * @param {Array} drawPile - The current draw pile
 * @param {number} count - Number of tiles to draw (default 5)
 * @returns {Object} { hand: Array, remainingDraw: Array }
 */
export function drawHand(drawPile, count = 5) {
  const hand = drawPile.slice(0, count);
  const remainingDraw = drawPile.slice(count);

  return {
    hand,
    remainingDraw,
  };
}
