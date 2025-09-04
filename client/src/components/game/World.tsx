
import { useRef } from "react";
import * as THREE from "three";
import { useMinecraftGame, BlockType } from "../../lib/stores/useMinecraftGame";

const BLOCK_COLORS: Record<BlockType, string> = {
  grass: "#4CAF50",
  dirt: "#8D4B2D",
  stone: "#9E9E9E",
  wood: "#6D4C41",
  air: "transparent"
};

interface BlockProps {
  position: THREE.Vector3;
  type: BlockType;
  onClick: () => void;
}

function Block({ position, type, onClick }: BlockProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  if (type === "air") return null;
  
  return (
    <mesh
      ref={meshRef}
      position={[position.x, position.y, position.z]}
      onClick={onClick}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshLambertMaterial color={BLOCK_COLORS[type]} />
    </mesh>
  );
}

export function World() {
  const { blocks, destroyBlock } = useMinecraftGame();
  
  return (
    <group>
      {blocks.map((block, index) => (
        <Block
          key={`${block.position.x}-${block.position.y}-${block.position.z}-${index}`}
          position={block.position}
          type={block.type}
          onClick={() => destroyBlock(block.position)}
        />
      ))}
    </group>
  );
}
