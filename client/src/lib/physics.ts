import * as THREE from "three";

interface Ball {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
}

interface Player {
  position: THREE.Vector3;
  team: 'home' | 'away';
  id: string;
}

export function applyPhysics(ball: Ball, delta: number): Ball {
  const newPosition = ball.position.clone();
  const newVelocity = ball.velocity.clone();
  
  // Apply gravity
  if (newPosition.y > 0.3) {
    newVelocity.y -= 15 * delta; // gravity
  } else {
    newPosition.y = 0.3;
    if (newVelocity.y < 0) {
      newVelocity.y *= -0.6; // bounce with energy loss
    }
  }
  
  // Apply friction
  newVelocity.x *= 0.98;
  newVelocity.z *= 0.98;
  
  // Apply air resistance
  newVelocity.multiplyScalar(0.995);
  
  // Update position
  newPosition.add(newVelocity.clone().multiplyScalar(delta));
  
  // Stop very slow movement
  if (newVelocity.length() < 0.1) {
    newVelocity.set(0, 0, 0);
  }
  
  return {
    position: newPosition,
    velocity: newVelocity
  };
}

export function checkBallCollisions(ball: Ball, players: Record<string, Player>): Ball {
  const newPosition = ball.position.clone();
  const newVelocity = ball.velocity.clone();
  
  // Check field boundaries
  if (Math.abs(newPosition.x) > 19) {
    newPosition.x = Math.sign(newPosition.x) * 19;
    newVelocity.x *= -0.8;
  }
  
  if (Math.abs(newPosition.z) > 29) {
    // Only bounce if not a goal
    if (Math.abs(newPosition.x) > 3.5 || newPosition.y > 2) {
      newPosition.z = Math.sign(newPosition.z) * 29;
      newVelocity.z *= -0.8;
    }
  }
  
  // Check collisions with players
  Object.values(players).forEach(player => {
    const distance = newPosition.distanceTo(player.position);
    if (distance < 1) {
      // Calculate collision response
      const collisionNormal = newPosition.clone().sub(player.position).normalize();
      const pushDistance = 1 - distance;
      
      // Push ball away from player
      newPosition.add(collisionNormal.multiplyScalar(pushDistance));
      
      // Add some velocity based on the collision
      const pushForce = collisionNormal.multiplyScalar(3);
      newVelocity.add(pushForce);
    }
  });
  
  return {
    position: newPosition,
    velocity: newVelocity
  };
}

export function checkAABBCollision(
  pos1: THREE.Vector3, 
  size1: THREE.Vector3, 
  pos2: THREE.Vector3, 
  size2: THREE.Vector3
): boolean {
  return (
    pos1.x - size1.x/2 < pos2.x + size2.x/2 &&
    pos1.x + size1.x/2 > pos2.x - size2.x/2 &&
    pos1.y - size1.y/2 < pos2.y + size2.y/2 &&
    pos1.y + size1.y/2 > pos2.y - size2.y/2 &&
    pos1.z - size1.z/2 < pos2.z + size2.z/2 &&
    pos1.z + size1.z/2 > pos2.z - size2.z/2
  );
}
