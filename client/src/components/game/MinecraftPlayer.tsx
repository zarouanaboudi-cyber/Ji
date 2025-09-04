
import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { useMinecraftGame } from "../../lib/stores/useMinecraftGame";

export function Player() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { player, gameState, updatePlayer, blocks, placeBlock } = useMinecraftGame();
  const [, get] = useKeyboardControls();
  
  useFrame((state, delta) => {
    if (!meshRef.current || gameState !== "playing") return;

    const { forward, backward, left, right, jump, place } = get();
    
    let newPosition = player.position.clone();
    let newVelocity = player.velocity.clone();
    const speed = 5;
    
    // Movement
    if (forward) newPosition.z -= speed * delta;
    if (backward) newPosition.z += speed * delta;
    if (left) newPosition.x -= speed * delta;
    if (right) newPosition.x += speed * delta;
    
    // Gravity
    if (!player.isGrounded) {
      newVelocity.y -= 9.8 * delta;
    }
    
    // Jump
    if (jump && player.isGrounded) {
      newVelocity.y = 5;
    }
    
    // Apply velocity
    newPosition.add(newVelocity.clone().multiplyScalar(delta));
    
    // Check collision with blocks
    let isGrounded = false;
    const playerBox = new THREE.Box3().setFromCenterAndSize(
      newPosition,
      new THREE.Vector3(0.8, 1.8, 0.8)
    );
    
    blocks.forEach(block => {
      if (block.type === "air") return;
      
      const blockBox = new THREE.Box3().setFromCenterAndSize(
        block.position,
        new THREE.Vector3(1, 1, 1)
      );
      
      if (playerBox.intersectsBox(blockBox)) {
        // Simple collision - stop falling
        if (newVelocity.y < 0) {
          newPosition.y = block.position.y + 1.4;
          newVelocity.y = 0;
          isGrounded = true;
        }
      }
    });
    
    // Place block
    if (place) {
      const direction = new THREE.Vector3(0, 0, -1);
      const placePosition = newPosition.clone().add(direction.multiplyScalar(2));
      placePosition.y = Math.floor(placePosition.y);
      placeBlock(placePosition);
    }
    
    // Keep player above ground
    if (newPosition.y < -10) {
      newPosition.y = 10;
      newVelocity.y = 0;
    }
    
    updatePlayer(newPosition, newVelocity, isGrounded);
    meshRef.current.position.copy(newPosition);
  });

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.position.copy(player.position);
    }
  }, [player.position]);

  return (
    <mesh ref={meshRef} castShadow>
      <boxGeometry args={[0.8, 1.8, 0.4]} />
      <meshLambertMaterial color="#4FC3F7" />
    </mesh>
  );
}
