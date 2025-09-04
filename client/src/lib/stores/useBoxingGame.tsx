
import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type BoxingGameState = 'menu' | 'playing' | 'paused' | 'finished';

interface BoxerStats {
  health: number;
  stamina: number;
  power: number;
}

interface GameStats {
  round: number;
  timeLeft: number;
  playerScore: number;
  opponentScore: number;
}

interface BoxingGameStore {
  gameState: BoxingGameState;
  playerStats: BoxerStats;
  opponentStats: BoxerStats;
  gameStats: GameStats;
  winner: string | null;
  
  // Actions
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: (winner: string) => void;
  resetGame: () => void;
  
  // Combat actions
  playerPunch: (type: 'left' | 'right') => void;
  opponentPunch: (type: 'left' | 'right') => void;
  playerBlock: () => void;
  updateStats: (updates: Partial<BoxingGameStore>) => void;
}

const initialPlayerStats: BoxerStats = {
  health: 100,
  stamina: 100,
  power: 80
};

const initialOpponentStats: BoxerStats = {
  health: 100,
  stamina: 100,
  power: 75
};

const initialGameStats: GameStats = {
  round: 1,
  timeLeft: 180, // 3 minutes per round
  playerScore: 0,
  opponentScore: 0
};

export const useBoxingGame = create<BoxingGameStore>()(
  subscribeWithSelector((set, get) => ({
    gameState: 'menu',
    playerStats: initialPlayerStats,
    opponentStats: initialOpponentStats,
    gameStats: initialGameStats,
    winner: null,
    
    startGame: () => {
      set({
        gameState: 'playing',
        playerStats: initialPlayerStats,
        opponentStats: initialOpponentStats,
        gameStats: initialGameStats,
        winner: null
      });
    },
    
    pauseGame: () => {
      const { gameState } = get();
      if (gameState === 'playing') {
        set({ gameState: 'paused' });
      }
    },
    
    resumeGame: () => {
      const { gameState } = get();
      if (gameState === 'paused') {
        set({ gameState: 'playing' });
      }
    },
    
    endGame: (winner: string) => {
      set({ gameState: 'finished', winner });
    },
    
    resetGame: () => {
      set({
        gameState: 'menu',
        playerStats: initialPlayerStats,
        opponentStats: initialOpponentStats,
        gameStats: initialGameStats,
        winner: null
      });
    },
    
    playerPunch: (type: 'left' | 'right') => {
      const { playerStats, opponentStats, gameState } = get();
      if (gameState !== 'playing' || playerStats.stamina < 10) return;
      
      const damage = type === 'right' ? 15 : 10;
      const staminaCost = type === 'right' ? 15 : 10;
      
      set({
        playerStats: {
          ...playerStats,
          stamina: Math.max(0, playerStats.stamina - staminaCost)
        },
        opponentStats: {
          ...opponentStats,
          health: Math.max(0, opponentStats.health - damage)
        }
      });
      
      // Check for knockout
      if (opponentStats.health - damage <= 0) {
        get().endGame('اللاعب');
      }
    },
    
    opponentPunch: (type: 'left' | 'right') => {
      const { playerStats, opponentStats, gameState } = get();
      if (gameState !== 'playing' || opponentStats.stamina < 10) return;
      
      const damage = type === 'right' ? 12 : 8;
      const staminaCost = type === 'right' ? 15 : 10;
      
      set({
        opponentStats: {
          ...opponentStats,
          stamina: Math.max(0, opponentStats.stamina - staminaCost)
        },
        playerStats: {
          ...playerStats,
          health: Math.max(0, playerStats.health - damage)
        }
      });
      
      // Check for knockout
      if (playerStats.health - damage <= 0) {
        get().endGame('الخصم');
      }
    },
    
    playerBlock: () => {
      const { playerStats } = get();
      if (playerStats.stamina >= 5) {
        set({
          playerStats: {
            ...playerStats,
            stamina: Math.max(0, playerStats.stamina - 5)
          }
        });
      }
    },
    
    updateStats: (updates) => {
      set(updates);
    }
  }))
);
