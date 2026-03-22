import React, { useEffect } from 'react';
import { useLeaderboard } from '../../hooks/useLeaderboard';
import './GameOverScreen.css';

/**
 * GameOverScreen component - displayed when game ends
 * @param {number} finalScore - Final score achieved
 * @param {string} reason - Reason for game over
 * @param {Function} onPlayAgain - Callback to start new game
 * @param {Function} onMainMenu - Callback to return to main menu
 */
function GameOverScreen({ finalScore, reason, onPlayAgain, onMainMenu }) {
  const { saveScore } = useLeaderboard();

  useEffect(() => {
    if (finalScore > 0) {
      saveScore(finalScore);
    }
  }, [finalScore, saveScore]);

  return (
    <div className="game-over">
      <div className="game-over__overlay"></div>
      <div className="game-over__modal">
        <div className="game-over__icon">🀄</div>
        <h1 className="game-over__title">GAME OVER</h1>
        <p className="game-over__subtitle">Final Results</p>

        <div className="game-over__score-container">
          <div className="game-over__score-label">FINAL SCORE</div>
          <div className="game-over__score">{finalScore}</div>
        </div>

        {reason && (
          <div className="game-over__reason">
            {reason}
          </div>
        )}

        <div className="game-over__buttons">
          <button className="btn btn-primary" onClick={onPlayAgain}>
            ▶ PLAY AGAIN
          </button>
          <button className="btn btn-secondary" onClick={onMainMenu}>
            ← MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
}

export default GameOverScreen;
