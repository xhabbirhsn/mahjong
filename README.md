# Mahjong Hand Betting Game

A production-grade web application built with React.js that simulates a mahjong hand betting game. This is a technical assessment showcasing code quality, UI polish, scalability, and architecture.

## Game Overview

A mahjong-inspired betting game where players bet whether the next hand will be higher or lower than the current one. Features dynamic tile values, strategic betting, and an elegant casino-inspired UI.

## Features

### Core Gameplay
- **Full Mahjong Tile Set**: 34 unique tiles (3 Dragons, 4 Winds, 27 Number tiles across 3 suits)
- **Dynamic Tile Values**: Non-number tiles scale between 1-9 based on win/loss
- **Strategic Betting**: Bet HIGHER or LOWER on the next hand
- **Reshuffle Mechanic**: Automatic deck reshuffling with 3-limit game over condition
- **Score Tracking**: Win points equal to hand value, lose previous hand value

### Technical Features
- **Pure React Hooks**: `useReducer` for complex state management
- **Modular Architecture**: Separated concerns (utils, hooks, components)
- **Performance Optimized**: `useMemo` for expensive calculations
- **LocalStorage Leaderboard**: Persistent top 10 scores
- **Pure CSS**: No CSS frameworks, custom animations

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the project directory:
```bash
cd mahjong-tiles
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Game Rules

### Starting a Game
1. Click "NEW GAME" from the landing page
2. You start with a score of 0 and a random hand of 5 tiles
3. Each hand has a total value (sum of all tile values)

### Betting
- **BET HIGHER ▲**: Next hand will have a higher total than current hand
- **BET LOWER ▼**: Next hand will have a lower total than current hand

### Scoring
- **Win**: Gain points equal to the new hand's value
- **Lose**: Lose points equal to the previous hand's value (minimum 0)
- **Push** (tie): No change to score

### Tile Values
- **Number Tiles** (1-9): Fixed value = face value
- **Dragon & Wind Tiles**: Start at 5, scale ±1 per win/loss (range: 1-9)

### Game Over Conditions
1. Any tile value reaches 0 or 10
2. 3 reshuffles have occurred
3. Draw pile empty triggers automatic reshuffle

### Deck Management
- **Draw Pile**: Tiles yet to be drawn
- **Discard Pile**: Previously played hands
- **Reshuffle**: Combines discard pile + fresh deck when draw pile is empty

## Design Philosophy

- **Dark Casino Aesthetic**: Deep navy/black backgrounds with gold accents
- **East Asian Elegance**: Chinese characters, Noto Serif SC font for authenticity
- **Visual Feedback**: Every action has smooth animations and clear feedback
- **Information Clarity**: All game state visible at a glance

## Leaderboard

- Automatically saves top 10 scores to browser localStorage
- Displays rank, score, and date achieved
- Persists across sessions

## License

This project is for educational/assessment purposes.

---

## Development Notes

**What I did:**
- Wrote the core gameplay logic (betting, scoring, tile values)
- Created React components (GamePage, TileCard, Leaderboard, etc.)
- Designed the UI/UX (dark casino theme, animations, layout)
- Tested and debugged the game

**Where AI helped:**
- Writing the initial code and components
- Debugging issues I ran into
- Generating CSS styles and animations
- Structuring the project files

It was a collaborative process - I drove the direction, AI handled the heavy lifting on implementation.

---

**Built with React.js and Claude AI**
