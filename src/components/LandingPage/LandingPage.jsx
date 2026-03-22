import React, { useState } from 'react';
import Leaderboard from '../LeaderBoard/Leaderboard';
import './LandingPage.css';

/**
 * LandingPage component - main menu
 * @param {Function} onStart - Callback to start new game
 */
function LandingPage({ onStart }) {
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  if (showLeaderboard) {
    return <Leaderboard onBack={() => setShowLeaderboard(false)} />;
  }

  return (
    <div className="landing-page">
      <div className="landing-inner">
        <div className="logo-area">
          <div className="logo-tiles">
            <div className="logo-tile">🀄</div>
            <div className="logo-tile">🀅</div>
            <div className="logo-tile">🀆</div>
            <div className="logo-tile">🀀</div>
            <div className="logo-tile">🀁</div>
          </div>
          <h1 className="game-title">Hand Bet</h1>
          <p className="game-subtitle">Mahjong Betting Game</p>
        </div>

        <div className="landing-divider"></div>

        <div className="landing-actions">
          <button className="btn btn-primary" onClick={onStart}>
            ▶ NEW GAME
          </button>
          <button className="btn btn-secondary" onClick={() => setShowLeaderboard(true)}>
            🏆 LEADERBOARD
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
