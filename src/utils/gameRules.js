import { TILE_CATEGORIES } from '../constants/tiles';

/**
 * Calculates the total value of a hand
 * @param {Array} hand - Array of tile instances
 * @returns {number} Sum of currentValue of all tiles
 */
export function calculateHandValue(hand) {
  return hand.reduce((sum, tile) => sum + tile.currentValue, 0);
}

/**
 * Applies value scaling to non-number tiles based on bet result
 * - Win: +1 to currentValue (max 9)
 * - Lose: -1 to currentValue (min 1)
 * - Number tiles are NOT affected
 * @param {Array} hand - Array of tile instances
 * @param {string} result - 'win' | 'lose' | 'push'
 * @param {Object} tileValueMap - Current tile value mapping { [definitionId]: currentValue }
 * @returns {Object} Updated tileValueMap
 */
export function applyValueScaling(hand, result, tileValueMap) {
  if (result === 'push') {
    return { ...tileValueMap };
  }

  const updatedMap = { ...tileValueMap };
  const delta = result === 'win' ? 1 : -1;

  hand.forEach(tile => {
    const { definition } = tile;

    // Only scale non-number tiles
    if (definition.category !== TILE_CATEGORIES.NUMBER) {
      const currentValue = updatedMap[definition.id] || definition.baseValue;
      const newValue = Math.max(1, Math.min(9, currentValue + delta));
      updatedMap[definition.id] = newValue;
    }
  });

  return updatedMap;
}

/**
 * Checks if the game is over
 * @param {Object} tileValueMap - Current tile value mapping
 * @param {number} reshuffleCount - Number of times deck has been reshuffled
 * @returns {Object} { isOver: boolean, reason: string | null }
 */
export function checkGameOver(tileValueMap, reshuffleCount) {
  for (const [definitionId, value] of Object.entries(tileValueMap)) {
    if (value <= 0) {
      return {
        isOver: true,
        reason: `A tile (${definitionId}) has reached value 0!`,
      };
    }
    if (value >= 10) {
      return {
        isOver: true,
        reason: `A tile (${definitionId}) has reached value 10!`,
      };
    }
  }

  if (reshuffleCount >= 3) {
    return {
      isOver: true,
      reason: 'Maximum reshuffles (3) reached!',
    };
  }

  return {
    isOver: false,
    reason: null,
  };
}
