import { useReducer, useCallback, useMemo } from 'react';
import { buildDeck, shuffleDeck, drawHand } from '../utils/deck';
import { calculateHandValue, applyValueScaling, checkGameOver } from '../utils/gameRules';
import { calculateScore, getBetResult } from '../utils/scoring';
import { ALL_TILE_DEFINITIONS } from '../constants/tiles';

const ACTIONS = {
  START_GAME: 'START_GAME',
  PLACE_BET: 'PLACE_BET',
  EXIT_GAME: 'EXIT_GAME',
};

function createInitialState() {
  const initialTileValueMap = {};
  ALL_TILE_DEFINITIONS.forEach(def => {
    initialTileValueMap[def.id] = def.baseValue;
  });

  return {
    gameState: 'landing',
    currentHand: [],
    previousHand: null,
    drawPile: [],
    discardPile: [],
    score: 0,
    reshuffleCount: 0,
    tileValueMap: initialTileValueMap,
    handHistory: [],
    gameOverReason: null,
  };
}

function applyTileValueMapToDeck(deck, tileValueMap) {
  return deck.map(tile => ({
    ...tile,
    currentValue: tileValueMap[tile.definitionId] || tile.currentValue,
  }));
}

function performReshuffle(discardPile, tileValueMap) {
  const freshDeck = buildDeck();
  const updatedFreshDeck = applyTileValueMapToDeck(freshDeck, tileValueMap);
  const combinedDeck = [...discardPile, ...updatedFreshDeck];
  return shuffleDeck(combinedDeck);
}

function gameReducer(state, action) {
  switch (action.type) {
    case ACTIONS.START_GAME: {
      const deck = buildDeck();
      const shuffled = shuffleDeck(deck);
      const { hand, remainingDraw } = drawHand(shuffled, 5);

      return {
        ...createInitialState(),
        gameState: 'playing',
        currentHand: hand,
        drawPile: remainingDraw,
        tileValueMap: state.tileValueMap,
      };
    }

    case ACTIONS.PLACE_BET: {
      const { bet } = action.payload;
      let { drawPile, discardPile, reshuffleCount, tileValueMap } = state;

      // Reshuffle if draw pile is too low
      if (drawPile.length < 5) {
        drawPile = performReshuffle(discardPile, tileValueMap);
        discardPile = [];
        reshuffleCount += 1;

        const gameOverCheck = checkGameOver(tileValueMap, reshuffleCount);
        if (gameOverCheck.isOver) {
          return {
            ...state,
            gameState: 'gameover',
            gameOverReason: gameOverCheck.reason,
            reshuffleCount,
          };
        }
      }

      const { hand: newHand, remainingDraw } = drawHand(drawPile, 5);
      const updatedHand = applyTileValueMapToDeck(newHand, tileValueMap);
      const newHandValue = calculateHandValue(updatedHand);

      const previousHandValue = calculateHandValue(state.currentHand);
      const betResult = getBetResult(bet, newHandValue, previousHandValue);
      const newScore = calculateScore(state.score, bet, newHandValue, previousHandValue);

      // Scale non-number tile values based on win/lose
      const updatedTileValueMap = applyValueScaling(updatedHand, betResult, tileValueMap);

      const newDiscardPile = [...discardPile, ...state.currentHand];

      const historyEntry = {
        tiles: state.currentHand,
        totalValue: previousHandValue,
        betResult,
        bet,
      };
      const newHandHistory = [historyEntry, ...state.handHistory].slice(0, 10);

      const gameOverCheck = checkGameOver(updatedTileValueMap, reshuffleCount);
      if (gameOverCheck.isOver) {
        return {
          ...state,
          currentHand: updatedHand,
          previousHand: state.currentHand,
          drawPile: remainingDraw,
          discardPile: newDiscardPile,
          score: newScore,
          tileValueMap: updatedTileValueMap,
          handHistory: newHandHistory,
          reshuffleCount,
          gameState: 'gameover',
          gameOverReason: gameOverCheck.reason,
        };
      }

      return {
        ...state,
        currentHand: updatedHand,
        previousHand: state.currentHand,
        drawPile: remainingDraw,
        discardPile: newDiscardPile,
        score: newScore,
        tileValueMap: updatedTileValueMap,
        handHistory: newHandHistory,
        reshuffleCount,
      };
    }

    case ACTIONS.EXIT_GAME: {
      return createInitialState();
    }

    default:
      return state;
  }
}

export function useGameEngine() {
  const [state, dispatch] = useReducer(gameReducer, null, createInitialState);

  const startGame = useCallback(() => {
    dispatch({ type: ACTIONS.START_GAME });
  }, []);

  const placeBet = useCallback((bet) => {
    dispatch({ type: ACTIONS.PLACE_BET, payload: { bet } });
  }, []);

  const exitGame = useCallback(() => {
    dispatch({ type: ACTIONS.EXIT_GAME });
  }, []);

  const currentHandValue = useMemo(
    () => calculateHandValue(state.currentHand),
    [state.currentHand]
  );

  const previousHandValue = useMemo(
    () => (state.previousHand ? calculateHandValue(state.previousHand) : null),
    [state.previousHand]
  );

  return {
    gameState: state.gameState,
    currentHand: state.currentHand,
    previousHand: state.previousHand,
    drawPile: state.drawPile,
    discardPile: state.discardPile,
    score: state.score,
    reshuffleCount: state.reshuffleCount,
    tileValueMap: state.tileValueMap,
    handHistory: state.handHistory,
    gameOverReason: state.gameOverReason,
    currentHandValue,
    previousHandValue,
    startGame,
    placeBet,
    exitGame,
  };
}
