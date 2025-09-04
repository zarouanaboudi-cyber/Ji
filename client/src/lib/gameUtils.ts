import * as THREE from "three";

interface Player {
  position: THREE.Vector3;
  team: 'home' | 'away';
  id: string;
}

interface Ball {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
}

export function updateAIPlayer(
  player: Player, 
  ball: Ball, 
  allPlayers: Record<string, Player>, 
  delta: number
): THREE.Vector3 {
  const newPosition = player.position.clone();
  const speed = 4; // AI players are slightly slower
  
  // Get distance to ball
  const distanceToBall = player.position.distanceTo(ball.position);
  
  // AI behavior based on team and ball position
  if (player.team === 'home') {
    // Home team defends the bottom goal (positive Z)
    if (ball.position.z > 0) {
      // Ball is in our half, go towards it
      const directionToBall = ball.position.clone().sub(player.position).normalize();
      newPosition.add(directionToBall.multiplyScalar(speed * delta));
    } else {
      // Ball is in opponent's half, maintain formation
      const homeFormationZ = Math.max(ball.position.z + 5, 0);
      if (Math.abs(player.position.z - homeFormationZ) > 1) {
        const moveDirection = homeFormationZ > player.position.z ? 1 : -1;
        newPosition.z += moveDirection * speed * delta;
      }
    }
  } else {
    // Away team defends the top goal (negative Z)
    if (ball.position.z < 0) {
      // Ball is in our half, go towards it
      const directionToBall = ball.position.clone().sub(player.position).normalize();
      newPosition.add(directionToBall.multiplyScalar(speed * delta));
    } else {
      // Ball is in opponent's half, maintain formation
      const awayFormationZ = Math.min(ball.position.z - 5, 0);
      if (Math.abs(player.position.z - awayFormationZ) > 1) {
        const moveDirection = awayFormationZ > player.position.z ? 1 : -1;
        newPosition.z += moveDirection * speed * delta;
      }
    }
  }
  
  // Keep reasonable distance from other players
  Object.values(allPlayers).forEach(otherPlayer => {
    if (otherPlayer.id !== player.id) {
      const distance = player.position.distanceTo(otherPlayer.position);
      if (distance < 2) {
        const awayDirection = player.position.clone().sub(otherPlayer.position).normalize();
        newPosition.add(awayDirection.multiplyScalar(0.5 * delta));
      }
    }
  });
  
  return newPosition;
}

export function calculateBallInteraction(playerPos: THREE.Vector3, ballPos: THREE.Vector3): THREE.Vector3 {
  const distance = playerPos.distanceTo(ballPos);
  if (distance < 1.2) {
    // Player is close enough to influence ball
    const direction = ballPos.clone().sub(playerPos).normalize();
    return direction.multiplyScalar(5); // Push ball away from player
  }
  return new THREE.Vector3(0, 0, 0);
}
