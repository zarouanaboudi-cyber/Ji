
import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { useFlappyGame } from "../../lib/stores/useFlappyGame";

export function Bird() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { bird, gameState, jump, updateBird, gameOver, pipes } = useFlappyGame();
  const [, get] = useKeyboardControls();
  
  useFrame((state, delta) => {
    if (!meshRef.current || gameState !== "playing") return;

    const { jump: jumpPressed } = get();
    if (jumpPressed) {
      jump();
    }

    // Apply gravity
    let newVelocity = bird.velocity - 1.2 * delta;
    
    // Update position
    const newPosition = bird.position.clone();
    newPosition.y += newVelocity * delta * 10;
    
    // Calculate rotation based on velocity
    const newRotation = Math.max(-0.5, Math.min(0.5, newVelocity * 2));
    
    // Check boundaries
    if (newPosition.y > 4 || newPosition.y < -4) {
      gameOver();
      return;
    }
    
    // Check pipe collisions
    for (const pipe of pipes) {
      const birdX = newPosition.x;
      const birdY = newPosition.y;
      const pipeX = pipe.x;
      const gapY = pipe.gapY;
      
      // Check if bird is in pipe's x range
      if (birdX > pipeX - 0.6 && birdX < pipeX + 0.6) {
        // Check if bird is not in gap
        if (birdY > gapY + 1.5 || birdY < gapY - 1.5) {
          gameOver();
          return;
        }
      }
    }
    
    updateBird(newPosition, newVelocity, newRotation);
    
    if (meshRef.current) {
      meshRef.current.position.copy(newPosition);
      meshRef.current.rotation.z = newRotation;
    }
  });

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.position.copy(bird.position);
    }
  }, [bird.position]);

  return (
    <group>
      <mesh ref={meshRef} castShadow>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshLambertMaterial color="#FFD700" />
      </mesh>
      
      {/* Bird beak */}
      <mesh position={[bird.position.x + 0.2, bird.position.y, bird.position.z]} rotation={[0, 0, bird.rotation]}>
        <coneGeometry args={[0.1, 0.3, 8]} />
        <meshLambertMaterial color="#FFA500" />
      </mesh>
      
      {/* Bird eyes */}
      <mesh position={[bird.position.x + 0.1, bird.position.y + 0.1, bird.position.z + 0.2]} rotation={[0, 0, bird.rotation]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color="white" />
      </mesh>
      
      <mesh position={[bird.position.x + 0.15, bird.position.y + 0.1, bird.position.z + 0.2]} rotation={[0, 0, bird.rotation]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="black" />
      </mesh>
    </group>
  );
}
