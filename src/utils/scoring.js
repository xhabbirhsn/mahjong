/**
 * Determines the bet result
 * @param {string} bet - 'higher' | 'lower'
 * @param {number} handValue - Current hand value
 * @param {number} previousHandValue - Previous hand value
 * @returns {string} 'win' | 'lose' | 'push'
 */
export function getBetResult(bet, handValue, previousHandValue) {
  if (handValue === previousHandValue) {
    return 'push';
  }

  if (bet === 'higher') {
    return handValue > previousHandValue ? 'win' : 'lose';
  }

  if (bet === 'lower') {
    return handValue < previousHandValue ? 'win' : 'lose';
  }

  return 'push';
}

/**
 * Calculates the new score based on bet result
 * - Win: +handValue points
 * - Lose: -previousHandValue points (floor at 0)
 * - Push: no change
 * @param {number} currentScore - Current player score
 * @param {string} bet - 'higher' | 'lower'
 * @param {number} handValue - Current hand value
 * @param {number} previousHandValue - Previous hand value
 * @returns {number} Updated score
 */
export function calculateScore(currentScore, bet, handValue, previousHandValue) {
  const result = getBetResult(bet, handValue, previousHandValue);

  if (result === 'win') {
    return currentScore + handValue;
  }

  if (result === 'lose') {
    return Math.max(0, currentScore - previousHandValue);
  }

  return currentScore;
}
