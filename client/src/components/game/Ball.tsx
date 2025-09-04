import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useFootballGame } from "../../lib/stores/useFootballGame";
import { checkBallCollisions, applyPhysics } from "../../lib/physics";

export function Ball() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { ball, updateBallPosition, players, checkGoal } = useFootballGame();

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Apply physics to ball
    const newBall = applyPhysics(ball, delta);
    
    // Check collisions with players and field boundaries
    const ballAfterCollisions = checkBallCollisions(newBall, players);
    
    // Update position
    updateBallPosition(ballAfterCollisions.position, ballAfterCollisions.velocity);
    
    // Update mesh position
    meshRef.current.position.copy(ballAfterCollisions.position);
    
    // Check for goals
    if (Math.abs(ballAfterCollisions.position.z) > 28) {
      if (Math.abs(ballAfterCollisions.position.x) <= 3.5 && ballAfterCollisions.position.y <= 2) {
        checkGoal(ballAfterCollisions.position.z > 0 ? 'away' : 'home');
      }
    }
  });

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.position.copy(ball.position);
    }
  }, [ball.position]);

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <sphereGeometry args={[0.3, 16, 16]} />
      <meshLambertMaterial color="white" />
    </mesh>
  );
}
