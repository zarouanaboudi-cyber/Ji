
import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import * as THREE from "three";

export type GameState = "menu" | "playing" | "gameOver";

interface Bird {
  position: THREE.Vector3;
  velocity: number;
  rotation: number;
}

interface Pipe {
  id: string;
  x: number;
  gapY: number;
  passed: boolean;
}

interface FlappyGameState {
  gameState: GameState;
  bird: Bird;
  pipes: Pipe[];
  score: number;
  bestScore: number;
  
  // Actions
  startGame: () => void;
  resetGame: () => void;
  gameOver: () => void;
  jump: () => void;
  updateBird: (position: THREE.Vector3, velocity: number, rotation: number) => void;
  updatePipes: (pipes: Pipe[]) => void;
  addScore: () => void;
}

const INITIAL_BIRD: Bird = {
  position: new THREE.Vector3(-2, 0, 0),
  velocity: 0,
  rotation: 0
};

export const useFlappyGame = create<FlappyGameState>()(
  subscribeWithSelector((set, get) => ({
    gameState: "menu",
    bird: INITIAL_BIRD,
    pipes: [],
    score: 0,
    bestScore: parseInt(localStorage.getItem('flappyBestScore') || '0'),
    
    startGame: () => {
      set({
        gameState: "playing",
        bird: { ...INITIAL_BIRD },
        pipes: [],
        score: 0
      });
    },
    
    resetGame: () => {
      set({
        gameState: "menu",
        bird: { ...INITIAL_BIRD },
        pipes: [],
        score: 0
      });
    },
    
    gameOver: () => {
      const { score, bestScore } = get();
      const newBestScore = Math.max(score, bestScore);
      
      if (newBestScore > bestScore) {
        localStorage.setItem('flappyBestScore', newBestScore.toString());
      }
      
      set({
        gameState: "gameOver",
        bestScore: newBestScore
      });
    },
    
    jump: () => {
      const { gameState } = get();
      if (gameState === "playing") {
        set(state => ({
          bird: {
            ...state.bird,
            velocity: 0.3
          }
        }));
      }
    },
    
    updateBird: (position: THREE.Vector3, velocity: number, rotation: number) => {
      set(state => ({
        bird: {
          ...state.bird,
          position,
          velocity,
          rotation
        }
      }));
    },
    
    updatePipes: (pipes: Pipe[]) => {
      set({ pipes });
    },
    
    addScore: () => {
      set(state => ({ score: state.score + 1 }));
    }
  }))
);
