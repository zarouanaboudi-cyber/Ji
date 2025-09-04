import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import * as THREE from "three";

export type GameState = "menu" | "playing" | "paused" | "goal" | "ended";

interface Player {
  position: THREE.Vector3;
  team: 'home' | 'away';
  id: string;
}

interface Ball {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
}

interface Score {
  home: number;
  away: number;
}

interface FootballGameState {
  gameState: GameState;
  gameTime: number;
  score: Score;
  ball: Ball;
  players: Record<string, Player>;
  isPaused: boolean;
  
  // Actions
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  resetGame: () => void;
  updateGameTime: (delta: number) => void;
  updateBallPosition: (position: THREE.Vector3, velocity: THREE.Vector3) => void;
  updatePlayerPosition: (playerId: string, position: THREE.Vector3) => void;
  kickBall: (force: THREE.Vector3) => void;
  checkGoal: (team: 'home' | 'away') => void;
}

export const useFootballGame = create<FootballGameState>()(
  subscribeWithSelector((set, get) => ({
    gameState: "menu",
    gameTime: 0,
    score: { home: 0, away: 0 },
    ball: {
      position: new THREE.Vector3(0, 0.3, 0),
      velocity: new THREE.Vector3(0, 0, 0)
    },
    players: {},
    isPaused: false,
    
    startGame: () => {
      set(() => ({ 
        gameState: "playing",
        gameTime: 0,
        score: { home: 0, away: 0 },
        ball: {
          position: new THREE.Vector3(0, 0.3, 0),
          velocity: new THREE.Vector3(0, 0, 0)
        }
      }));
    },
    
    pauseGame: () => {
      set(() => ({ isPaused: true }));
    },
    
    resumeGame: () => {
      set(() => ({ isPaused: false }));
    },
    
    resetGame: () => {
      set(() => ({ 
        gameState: "menu",
        gameTime: 0,
        score: { home: 0, away: 0 },
        ball: {
          position: new THREE.Vector3(0, 0.3, 0),
          velocity: new THREE.Vector3(0, 0, 0)
        },
        isPaused: false
      }));
    },
    
    updateGameTime: (delta) => {
      const { gameState, isPaused } = get();
      if (gameState === "playing" && !isPaused) {
        set((state) => {
          const newTime = state.gameTime + delta;
          // End game after 5 minutes (300 seconds)
          if (newTime >= 300) {
            return { gameTime: 300, gameState: "ended" };
          }
          return { gameTime: newTime };
        });
      }
    },
    
    updateBallPosition: (position, velocity) => {
      set((state) => ({
        ball: { ...state.ball, position: position.clone(), velocity: velocity.clone() }
      }));
    },
    
    updatePlayerPosition: (playerId, position) => {
      set((state) => ({
        players: {
          ...state.players,
          [playerId]: {
            ...state.players[playerId],
            position: position.clone(),
            team: state.players[playerId]?.team || 'home',
            id: playerId
          }
        }
      }));
    },
    
    kickBall: (force) => {
      set((state) => ({
        ball: {
          ...state.ball,
          velocity: force.clone()
        }
      }));
    },
    
    checkGoal: (scoringTeam) => {
      set((state) => {
        const newScore = { ...state.score };
        if (scoringTeam === 'home') {
          newScore.home++;
        } else {
          newScore.away++;
        }
        
        return {
          score: newScore,
          gameState: "goal",
          ball: {
            position: new THREE.Vector3(0, 0.3, 0),
            velocity: new THREE.Vector3(0, 0, 0)
          }
        };
      });
      
      // Resume playing after 3 seconds
      setTimeout(() => {
        set((state) => ({ 
          gameState: state.gameTime >= 300 ? "ended" : "playing" 
        }));
      }, 3000);
    }
  }))
);

// Subscribe to game time updates
let lastTime = 0;
const updateGameTime = () => {
  const currentTime = Date.now();
  const delta = (currentTime - lastTime) / 1000;
  lastTime = currentTime;
  
  if (delta > 0 && delta < 0.1) { // Prevent huge deltas
    useFootballGame.getState().updateGameTime(delta);
  }
  
  requestAnimationFrame(updateGameTime);
};

// Start the game timer
requestAnimationFrame(updateGameTime);
