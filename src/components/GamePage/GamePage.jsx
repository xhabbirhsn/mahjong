import React, { useState, useEffect } from 'react';
import TileCard from '../TileCard/TileCard';
import HandHistory from '../HandHistory/HandHistory';
import './GamePage.css';

function GamePage({ engine }) {
  const {
    currentHand,
    currentHandValue,
    drawPile,
    discardPile,
    score,
    reshuffleCount,
    handHistory,
    placeBet,
    exitGame,
  } = engine;

  const [betResult, setBetResult] = useState(null);
  const [isNewHand, setIsNewHand] = useState(true);
  const [isBetting, setIsBetting] = useState(false);
  const [previousScore, setPreviousScore] = useState(score);

  useEffect(() => {
    setIsNewHand(true);
    const timer = setTimeout(() => setIsNewHand(false), 500);
    return () => clearTimeout(timer);
  }, [currentHand]);

  useEffect(() => {
    if (handHistory.length > 0) {
      const lastResult = handHistory[0].betResult;
      setBetResult(lastResult);
      const timer = setTimeout(() => setBetResult(null), 1000);
      return () => clearTimeout(timer);
    }
  }, [handHistory]);

  useEffect(() => {
    if (score !== previousScore) {
      setPreviousScore(score);
    }
  }, [score, previousScore]);

  const handleBet = (bet) => {
    if (isBetting) return;

    setIsBetting(true);
    placeBet(bet);

    setTimeout(() => {
      setIsBetting(false);
    }, 300);
  };

  let gameAreaClass = 'game-page__game-area';
  if (betResult === 'win') {
    gameAreaClass += ' game-page__game-area--win';
  } else if (betResult === 'lose') {
    gameAreaClass += ' game-page__game-area--lose';
  }

  return (
    <div className="game-page">
      <header className="game-page__header">
        <button className="game-page__exit-button" onClick={exitGame}>
          ← EXIT
        </button>

        <div className="game-page__score-container">
          <div className="game-page__score-label">SCORE</div>
          <div
            className={`game-page__score ${
              score !== previousScore ? 'game-page__score--pulse' : ''
            }`}
          >
            {score}
          </div>
        </div>

        <div className="game-page__reshuffle-counter">
          Reshuffles: {reshuffleCount}/3
        </div>
      </header>

      <div className="game-page__deck-strip">
        <div className="game-page__deck-stat">
          <div className="game-page__deck-stat-label">DRAW PILE</div>
          <div className={`game-page__deck-stat-value ${drawPile.length < 10 ? 'warn' : ''}`}>
            {drawPile.length}
          </div>
        </div>
        <div className="game-page__deck-stat">
          <div className="game-page__deck-stat-label">DISCARD</div>
          <div className="game-page__deck-stat-value">{discardPile.length}</div>
        </div>
        <div className="game-page__deck-stat">
          <div className="game-page__deck-stat-label">HAND VALUE</div>
          <div className="game-page__deck-stat-value">{currentHandValue}</div>
        </div>
      </div>

      <div className={gameAreaClass}>
        <div className="game-page__hand-area">
          <div className="game-page__hand-label">CURRENT HAND</div>
          <div className="game-page__hand">
            {currentHand.map((tile, index) => (
              <TileCard
                key={tile.instanceId}
                tile={tile}
                size="normal"
                isNew={isNewHand}
                animationDelay={index * 50}
              />
            ))}
          </div>
          <div className="game-page__hand-total">
            <span className="game-page__hand-total-label">TOTAL</span>
            <span className={`game-page__hand-value ${betResult || ''}`}>
              {currentHandValue}
            </span>
          </div>
          {betResult && (
            <div className={`game-page__result-banner ${betResult} visible`}>
              {betResult === 'win' ? '✓ WIN' : betResult === 'lose' ? '✗ LOSE' : '— PUSH'}
            </div>
          )}
        </div>

        <div className="game-page__bet-area">
          <div className="game-page__bet-label">PLACE YOUR BET</div>
          <div className="game-page__bet-controls">
            <button
              className="game-page__bet-button game-page__bet-button--higher"
              onClick={() => handleBet('higher')}
              disabled={isBetting}
            >
              <span className="game-page__bet-icon">▲</span>
              <span>HIGHER</span>
            </button>
            <button
              className="game-page__bet-button game-page__bet-button--lower"
              onClick={() => handleBet('lower')}
              disabled={isBetting}
            >
              <span className="game-page__bet-icon">▼</span>
              <span>LOWER</span>
            </button>
          </div>
          <div className="game-page__bet-hint">
            Bet if the next hand will be higher or lower
          </div>
        </div>

        <HandHistory handHistory={handHistory} />
      </div>
    </div>
  );
}

export default GamePage;
