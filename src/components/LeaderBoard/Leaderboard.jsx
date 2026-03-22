import React from 'react';
import { useLeaderboard } from '../../hooks/useLeaderboard';
import './Leaderboard.css';

/**
 * Leaderboard component - displays top scores
 * @param {Function} onBack - Callback to return to landing page
 */
function Leaderboard({ onBack }) {
  const { leaderboard } = useLeaderboard();

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="leaderboard">
      <div className="leaderboard__container">
        <h1 className="leaderboard__title">Leaderboard</h1>
        <p className="leaderboard__subtitle">Top Scores</p>

        {leaderboard.length === 0 ? (
          <div className="leaderboard__empty">
            <p>No scores yet. Be the first to play!</p>
          </div>
        ) : (
          <div className="leaderboard__list">
            {leaderboard.slice(0, 5).map((entry, index) => (
              <div
                key={index}
                className="leaderboard__entry"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="leaderboard__rank">#{index + 1}</div>
                <div className="leaderboard__score">{entry.score}</div>
                <div className="leaderboard__date">{formatDate(entry.date)}</div>
              </div>
            ))}
          </div>
        )}

        <button className="leaderboard__back-button" onClick={onBack}>
          ← BACK TO MENU
        </button>
      </div>
    </div>
  );
}

export default Leaderboard;
