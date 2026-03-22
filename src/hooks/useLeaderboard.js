import { useState, useEffect } from 'react';

const LEADERBOARD_KEY = 'mahjong_leaderboard';
const MAX_ENTRIES = 10;

/**
 * Custom hook for managing leaderboard in localStorage
 * @returns {Object} { leaderboard: Array, saveScore: Function }
 */
export function useLeaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LEADERBOARD_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setLeaderboard(parsed);
      }
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
      setLeaderboard([]);
    }
  }, []);

  const saveScore = (score) => {
    try {
      const newEntry = {
        score,
        date: new Date().toISOString(),
      };

      const updated = [...leaderboard, newEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_ENTRIES);

      setLeaderboard(updated);
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save score:', error);
    }
  };

  return {
    leaderboard,
    saveScore,
  };
}
