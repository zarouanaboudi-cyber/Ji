import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useFootballGame } from "../../lib/stores/useFootballGame";

export function Camera() {
  const { camera } = useThree();
  const { ball, players } = useFootballGame();
  
  const targetPosition = useRef(new THREE.Vector3());
  const currentPosition = useRef(new THREE.Vector3());
  
  useFrame(() => {
    // Get player position (assuming 'player' is the controlled player)
    const player = players['player'];
    if (!player) return;

    // Calculate camera target based on ball and player positions
    const ballPos = ball.position;
    const playerPos = player.position;
    
    // Position camera between player and ball, but elevated
    const midPoint = playerPos.clone().lerp(ballPos, 0.3);
    targetPosition.current.set(
      midPoint.x,
      15 + (Math.abs(ballPos.z - playerPos.z) * 0.2), // Higher when ball is further
      midPoint.z + 20 // Behind the action
    );

    // Smooth camera movement
    currentPosition.current.lerp(targetPosition.current, 0.05);
    camera.position.copy(currentPosition.current);
    
    // Look at point between player and ball
    const lookAtPoint = playerPos.clone().lerp(ballPos, 0.5);
    camera.lookAt(lookAtPoint);
  });

  return null;
}
