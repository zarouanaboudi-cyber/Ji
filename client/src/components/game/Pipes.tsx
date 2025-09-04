
import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useFlappyGame } from "../../lib/stores/useFlappyGame";

export function Pipes() {
  const groupRef = useRef<THREE.Group>(null);
  const { pipes, gameState, updatePipes, addScore } = useFlappyGame();
  const lastPipeTime = useRef(0);
  const nextPipeId = useRef(0);

  useFrame((state, delta) => {
    if (gameState !== "playing") return;

    const currentTime = state.clock.elapsedTime;
    
    // Generate new pipes
    if (currentTime - lastPipeTime.current > 2) {
      const newPipe = {
        id: `pipe-${nextPipeId.current++}`,
        x: 8,
        gapY: (Math.random() - 0.5) * 4,
        passed: false
      };
      
      updatePipes([...pipes, newPipe]);
      lastPipeTime.current = currentTime;
    }
    
    // Update pipe positions and check scoring
    const updatedPipes = pipes.map(pipe => {
      const newX = pipe.x - 3 * delta;
      
      // Check if bird passed this pipe
      if (!pipe.passed && newX < -2) {
        addScore();
        return { ...pipe, x: newX, passed: true };
      }
      
      return { ...pipe, x: newX };
    }).filter(pipe => pipe.x > -10); // Remove pipes that are off-screen
    
    if (updatedPipes.length !== pipes.length || updatedPipes.some((pipe, i) => pipe.x !== pipes[i]?.x)) {
      updatePipes(updatedPipes);
    }
  });

  return (
    <group ref={groupRef}>
      {pipes.map(pipe => (
        <group key={pipe.id} position={[pipe.x, 0, 0]}>
          {/* Top pipe */}
          <mesh position={[0, pipe.gapY + 1.5 + 2.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[1, 5, 1]} />
            <meshLambertMaterial color="#228B22" />
          </mesh>
          
          {/* Bottom pipe */}
          <mesh position={[0, pipe.gapY - 1.5 - 2.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[1, 5, 1]} />
            <meshLambertMaterial color="#228B22" />
          </mesh>
          
          {/* Pipe caps */}
          <mesh position={[0, pipe.gapY + 1.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.3, 0.3, 1.3]} />
            <meshLambertMaterial color="#32CD32" />
          </mesh>
          
          <mesh position={[0, pipe.gapY - 1.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.3, 0.3, 1.3]} />
            <meshLambertMaterial color="#32CD32" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
