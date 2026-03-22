import React, { useEffect, useState } from 'react';
import './PileCounter.css';

/**
 * PileCounter component - displays draw and discard pile counts
 * @param {number} drawCount - Number of tiles in draw pile
 * @param {number} discardCount - Number of tiles in discard pile
 */
function PileCounter({ drawCount, discardCount }) {
  const [prevDrawCount, setPrevDrawCount] = useState(drawCount);
  const [prevDiscardCount, setPrevDiscardCount] = useState(discardCount);
  const [drawPulse, setDrawPulse] = useState(false);
  const [discardPulse, setDiscardPulse] = useState(false);

  useEffect(() => {
    if (drawCount !== prevDrawCount) {
      setDrawPulse(true);
      setPrevDrawCount(drawCount);
      setTimeout(() => setDrawPulse(false), 300);
    }
  }, [drawCount, prevDrawCount]);

  useEffect(() => {
    if (discardCount !== prevDiscardCount) {
      setDiscardPulse(true);
      setPrevDiscardCount(discardCount);
      setTimeout(() => setDiscardPulse(false), 300);
    }
  }, [discardCount, prevDiscardCount]);

  return (
    <div className="pile-counter">
      <div className="pile-counter__item">
        <div className="pile-counter__label">Draw</div>
        <div className={`pile-counter__value ${drawPulse ? 'pile-counter__value--pulse' : ''}`}>
          {drawCount}
        </div>
      </div>
      <div className="pile-counter__divider">|</div>
      <div className="pile-counter__item">
        <div className="pile-counter__label">Discard</div>
        <div className={`pile-counter__value ${discardPulse ? 'pile-counter__value--pulse' : ''}`}>
          {discardCount}
        </div>
      </div>
    </div>
  );
}

export default PileCounter;
