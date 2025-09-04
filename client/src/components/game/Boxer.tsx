
import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import { Mesh, Vector3 } from "three";
import { useBoxingGame } from "@/lib/stores/useBoxingGame";

interface BoxerProps {
  position: [number, number, number];
  color: string;
  isPlayerControlled: boolean;
  boxerId: string;
  name: string;
}

export function Boxer({ position, color, isPlayerControlled, boxerId, name }: BoxerProps) {
  const meshRef = useRef<Mesh>(null);
  const leftArmRef = useRef<Mesh>(null);
  const rightArmRef = useRef<Mesh>(null);
  const [, get] = useKeyboardControls();
  const { gameState, playerPunch, opponentPunch, playerBlock } = useBoxingGame();
  
  const [boxerPosition, setBoxerPosition] = useState(new Vector3(...position));
  const [isPunching, setIsPunching] = useState({ left: false, right: false });
  const [isBlocking, setIsBlocking] = useState(false);
  const [isDucking, setIsDucking] = useState(false);
  
  const speed = 0.05;
  const ringBounds = 5.5;
  
  useFrame((state, delta) => {
    if (!meshRef.current || gameState !== 'playing') return;
    
    if (isPlayerControlled) {
      // Player controls
      const { forward, backward, left, right, leftPunch, rightPunch, block, duck } = get();
      
      // Movement
      const newPosition = boxerPosition.clone();
      if (forward && newPosition.z > -ringBounds) newPosition.z -= speed;
      if (backward && newPosition.z < ringBounds) newPosition.z += speed;
      if (left && newPosition.x > -ringBounds) newPosition.x -= speed;
      if (right && newPosition.x < ringBounds) newPosition.x += speed;
      
      setBoxerPosition(newPosition);
      meshRef.current.position.copy(newPosition);
      
      // Combat actions
      if (leftPunch && !isPunching.left) {
        setIsPunching(prev => ({ ...prev, left: true }));
        playerPunch('left');
        setTimeout(() => setIsPunching(prev => ({ ...prev, left: false })), 300);
      }
      
      if (rightPunch && !isPunching.right) {
        setIsPunching(prev => ({ ...prev, right: true }));
        playerPunch('right');
        setTimeout(() => setIsPunching(prev => ({ ...prev, right: false })), 300);
      }
      
      setIsBlocking(block);
      setIsDucking(duck);
      
    } else {
      // AI opponent behavior
      if (Math.random() < 0.01) { // 1% chance each frame to punch
        const punchType = Math.random() > 0.5 ? 'left' : 'right';
        setIsPunching(prev => ({ ...prev, [punchType]: true }));
        opponentPunch(punchType);
        setTimeout(() => setIsPunching(prev => ({ ...prev, [punchType]: false })), 300);
      }
      
      // AI movement (simple following behavior)
      const playerDistance = boxerPosition.distanceTo(new Vector3(0, 0, 2));
      if (playerDistance > 3) {
        const newPosition = boxerPosition.clone();
        newPosition.z += speed * 0.5;
        if (newPosition.z < ringBounds) {
          setBoxerPosition(newPosition);
          meshRef.current.position.copy(newPosition);
        }
      }
    }
    
    // Animate arms based on punching
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = isPunching.left ? -Math.PI/2 : 0;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = isPunching.right ? -Math.PI/2 : 0;
    }
    
    // Animate body based on blocking/ducking
    if (meshRef.current) {
      meshRef.current.scale.y = isDucking ? 0.7 : 1;
      meshRef.current.position.y = isDucking ? -0.3 : 0;
    }
  });
  
  return (
    <group>
      {/* Boxer body */}
      <mesh ref={meshRef} position={position} castShadow>
        <boxGeometry args={[0.6, 1.8, 0.4]} />
        <meshStandardMaterial color={color} />
      </mesh>
      
      {/* Head */}
      <mesh position={[position[0], position[1] + 1.2, position[2]]} castShadow>
        <sphereGeometry args={[0.25]} />
        <meshStandardMaterial color="#FFDBAC" />
      </mesh>
      
      {/* Boxing gloves */}
      <mesh 
        ref={leftArmRef} 
        position={[position[0] - 0.4, position[1] + 0.5, position[2]]} 
        castShadow
      >
        <sphereGeometry args={[0.15]} />
        <meshStandardMaterial color="#8B0000" />
      </mesh>
      
      <mesh 
        ref={rightArmRef} 
        position={[position[0] + 0.4, position[1] + 0.5, position[2]]} 
        castShadow
      >
        <sphereGeometry args={[0.15]} />
        <meshStandardMaterial color="#8B0000" />
      </mesh>
      
      {/* Legs */}
      <mesh position={[position[0] - 0.15, position[1] - 1.2, position[2]]} castShadow>
        <boxGeometry args={[0.2, 0.8, 0.2]} />
        <meshStandardMaterial color="#000080" />
      </mesh>
      <mesh position={[position[0] + 0.15, position[1] - 1.2, position[2]]} castShadow>
        <boxGeometry args={[0.2, 0.8, 0.2]} />
        <meshStandardMaterial color="#000080" />
      </mesh>
      
      {/* Name tag */}
      <mesh position={[position[0], position[1] + 2, position[2]]}>
        <planeGeometry args={[1, 0.3]} />
        <meshBasicMaterial color="white" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}
