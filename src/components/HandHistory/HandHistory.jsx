import React from 'react';
import TileCard from '../TileCard/TileCard';
import './HandHistory.css';

/**
 * HandHistory component - displays previous hands in a horizontal strip
 * @param {Array} handHistory - Array of hand history entries
 */
function HandHistory({ handHistory }) {
  if (!handHistory || handHistory.length === 0) {
    return null;
  }

  const recentHands = handHistory.slice(0, 5);

  return (
    <div className="hand-history">
      <div className="hand-history__title">RECENT HANDS</div>
      <div className="hand-history__list">
        {recentHands.map((entry, index) => {
          const { tiles, totalValue, betResult, bet } = entry;

          return (
            <div key={index} className={`hand-history__entry ${betResult || ''}`}>
              <div className="hand-history__tiles">
                {tiles.slice(0, 5).map((tile, tileIndex) => (
                  <TileCard key={tile.instanceId || tileIndex} tile={tile} size="small" />
                ))}
              </div>
              <div className="hand-history__meta">
                <div className="hand-history__bet">
                  {bet === 'higher' ? '▲ HIGHER' : '▼ LOWER'}
                </div>
                <div className="hand-history__value">{totalValue}</div>
                <div className="hand-history__result">
                  {betResult === 'win' ? 'WIN' : betResult === 'lose' ? 'LOSS' : 'PUSH'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HandHistory;
