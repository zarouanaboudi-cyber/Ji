import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { useFootballGame } from "../../lib/stores/useFootballGame";
import { updateAIPlayer } from "../../lib/gameUtils";

interface PlayerProps {
  position?: [number, number, number];
  color: string;
  isPlayerControlled?: boolean;
  team: 'home' | 'away';
  playerId: string;
}

enum Controls {
  forward = 'forward',
  backward = 'backward',
  left = 'left',
  right = 'right',
  kick = 'kick',
  pass = 'pass',
  sprint = 'sprint'
}

export function Player({ 
  position = [0, 0.5, 0], 
  color, 
  isPlayerControlled = false, 
  team, 
  playerId 
}: PlayerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [subscribe, getState] = useKeyboardControls<Controls>();
  const { ball, players, updatePlayerPosition, kickBall } = useFootballGame();
  
  const playerData = players[playerId] || {
    position: new THREE.Vector3(...position),
    team,
    id: playerId
  };

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    let newPosition = playerData.position.clone();
    const speed = 8;
    const sprintMultiplier = 1.5;

    if (isPlayerControlled) {
      // Handle player controls
      const controls = getState();
      const actualSpeed = controls.sprint ? speed * sprintMultiplier : speed;
      
      if (controls.forward) {
        newPosition.z -= actualSpeed * delta;
        console.log("Moving forward");
      }
      if (controls.backward) {
        newPosition.z += actualSpeed * delta;
        console.log("Moving backward");
      }
      if (controls.left) {
        newPosition.x -= actualSpeed * delta;
        console.log("Moving left");
      }
      if (controls.right) {
        newPosition.x += actualSpeed * delta;
        console.log("Moving right");
      }

      // Kick ball if close enough
      if (controls.kick) {
        const distanceToBall = newPosition.distanceTo(ball.position);
        if (distanceToBall < 1.5) {
          const kickDirection = ball.position.clone().sub(newPosition).normalize();
          const kickForce = 15;
          kickBall(kickDirection.multiplyScalar(kickForce));
          console.log("Ball kicked!");
        }
      }

      // Pass ball (lighter kick)
      if (controls.pass) {
        const distanceToBall = newPosition.distanceTo(ball.position);
        if (distanceToBall < 1.5) {
          const passDirection = ball.position.clone().sub(newPosition).normalize();
          const passForce = 8;
          kickBall(passDirection.multiplyScalar(passForce));
          console.log("Ball passed!");
        }
      }
    } else {
      // AI behavior
      newPosition = updateAIPlayer(playerData, ball, players, delta);
    }

    // Keep player on field
    newPosition.x = Math.max(-19, Math.min(19, newPosition.x));
    newPosition.z = Math.max(-28, Math.min(28, newPosition.z));
    newPosition.y = 0.5;

    // Update position
    updatePlayerPosition(playerId, newPosition);
    meshRef.current.position.copy(newPosition);
  });

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.position.copy(playerData.position);
    }
  }, [playerData.position]);

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <boxGeometry args={[0.8, 1.6, 0.4]} />
      <meshLambertMaterial color={color} />
    </mesh>
  );
}
