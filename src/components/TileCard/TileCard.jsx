import React from 'react';
import { TILE_CATEGORIES } from '../../constants/tiles';
import './TileCard.css';

/**
 * TileCard component - displays a single mahjong tile
 * @param {Object} tile - Tile instance
 * @param {string} size - 'normal' | 'small'
 * @param {boolean} isNew - Triggers enter animation
 * @param {number} animationDelay - Delay for staggered animation (ms)
 */
function TileCard({ tile, size = 'normal', isNew = false, animationDelay = 0 }) {
  const { definition, currentValue } = tile;
  const { category, emoji, suit, faceValue } = definition;

  const classes = [
    'tile-card',
    `tile-card--${size}`,
    `tile-card--${category}`,
    isNew ? 'tile-card--entering' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const style = animationDelay > 0 ? { animationDelay: `${animationDelay}ms` } : {};

  return (
    <div className={classes} style={style} data-type={category}>
      <div className="tile-card__emoji">{emoji}</div>
      {category === TILE_CATEGORIES.NUMBER && faceValue && (
        <div className="tile-card__value">{currentValue}</div>
      )}
      {category !== TILE_CATEGORIES.NUMBER && (
        <div className="tile-card__value">{currentValue}</div>
      )}
      {size === 'normal' && suit && category === TILE_CATEGORIES.NUMBER && (
        <div className="tile-card__suit">{suit}</div>
      )}
    </div>
  );
}

export default TileCard;
