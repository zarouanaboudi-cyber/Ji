
import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import * as THREE from "three";

export type GameState = "menu" | "playing" | "paused";

export type BlockType = "grass" | "dirt" | "stone" | "wood" | "air";

interface Block {
  type: BlockType;
  position: THREE.Vector3;
}

interface Player {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  isGrounded: boolean;
}

interface MinecraftGameState {
  gameState: GameState;
  player: Player;
  blocks: Block[];
  selectedBlock: BlockType;
  
  // Actions
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  updatePlayer: (position: THREE.Vector3, velocity: THREE.Vector3, isGrounded: boolean) => void;
  placeBlock: (position: THREE.Vector3) => void;
  destroyBlock: (position: THREE.Vector3) => void;
  setSelectedBlock: (type: BlockType) => void;
  generateWorld: () => void;
}

const INITIAL_PLAYER: Player = {
  position: new THREE.Vector3(0, 5, 0),
  velocity: new THREE.Vector3(0, 0, 0),
  isGrounded: false
};

// Generate simple world
const generateInitialWorld = (): Block[] => {
  const blocks: Block[] = [];
  const size = 20;
  
  // Generate grass layer
  for (let x = -size; x <= size; x++) {
    for (let z = -size; z <= size; z++) {
      // Ground layer
      blocks.push({
        type: "grass",
        position: new THREE.Vector3(x, 0, z)
      });
      
      // Some trees
      if (Math.random() > 0.95) {
        // Tree trunk
        for (let y = 1; y <= 3; y++) {
          blocks.push({
            type: "wood",
            position: new THREE.Vector3(x, y, z)
          });
        }
      }
      
      // Some stones
      if (Math.random() > 0.98) {
        blocks.push({
          type: "stone",
          position: new THREE.Vector3(x, 1, z)
        });
      }
    }
  }
  
  return blocks;
};

export const useMinecraftGame = create<MinecraftGameState>()(
  subscribeWithSelector((set, get) => ({
    gameState: "menu",
    player: INITIAL_PLAYER,
    blocks: [],
    selectedBlock: "grass",
    
    startGame: () => {
      set({
        gameState: "playing",
        blocks: generateInitialWorld(),
        player: { ...INITIAL_PLAYER }
      });
    },
    
    pauseGame: () => {
      set({ gameState: "paused" });
    },
    
    resumeGame: () => {
      set({ gameState: "playing" });
    },
    
    updatePlayer: (position, velocity, isGrounded) => {
      set((state) => ({
        player: {
          ...state.player,
          position: position.clone(),
          velocity: velocity.clone(),
          isGrounded
        }
      }));
    },
    
    placeBlock: (position) => {
      const { blocks, selectedBlock } = get();
      const blockExists = blocks.some(block => 
        block.position.x === Math.round(position.x) &&
        block.position.y === Math.round(position.y) &&
        block.position.z === Math.round(position.z)
      );
      
      if (!blockExists) {
        set({
          blocks: [...blocks, {
            type: selectedBlock,
            position: new THREE.Vector3(
              Math.round(position.x),
              Math.round(position.y),
              Math.round(position.z)
            )
          }]
        });
      }
    },
    
    destroyBlock: (position) => {
      const { blocks } = get();
      set({
        blocks: blocks.filter(block => 
          !(block.position.x === Math.round(position.x) &&
            block.position.y === Math.round(position.y) &&
            block.position.z === Math.round(position.z))
        )
      });
    },
    
    setSelectedBlock: (type) => {
      set({ selectedBlock: type });
    },
    
    generateWorld: () => {
      set({ blocks: generateInitialWorld() });
    }
  }))
);
