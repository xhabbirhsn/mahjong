import React from 'react';
import { useGameEngine } from './hooks/useGameEngine';
import LandingPage from './components/LandingPage/LandingPage';
import GamePage from './components/GamePage/GamePage';
import GameOverScreen from './components/GameOverScreen/GameOverScreen';
import './App.css';

function App() {
  const engine = useGameEngine();

  if (engine.gameState === 'landing') {
    return <LandingPage onStart={engine.startGame} />;
  }

  if (engine.gameState === 'playing') {
    return <GamePage engine={engine} />;
  }

  if (engine.gameState === 'gameover') {
    return (
      <>
        <GamePage engine={engine} />
        <GameOverScreen
          finalScore={engine.score}
          reason={engine.gameOverReason}
          onPlayAgain={engine.startGame}
          onMainMenu={engine.exitGame}
        />
      </>
    );
  }

  return null;
}

export default App;
