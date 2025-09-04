
import { useTexture } from "@react-three/drei";
import { useMemo } from "react";

export function BoxingRing() {
  const ringTexture = useTexture("/textures/wood.jpg");
  
  const ringSize = 12;
  const ropeHeight = 1.2;
  
  return (
    <group>
      {/* Ring floor */}
      <mesh 
        position={[0, 0, 0]} 
        receiveShadow
      >
        <boxGeometry args={[ringSize, 0.1, ringSize]} />
        <meshStandardMaterial map={ringTexture} />
      </mesh>
      
      {/* Ring posts */}
      {[
        [-ringSize/2, 0, -ringSize/2],
        [ringSize/2, 0, -ringSize/2],
        [ringSize/2, 0, ringSize/2],
        [-ringSize/2, 0, ringSize/2]
      ].map((position, index) => (
        <mesh key={index} position={position} castShadow>
          <cylinderGeometry args={[0.1, 0.1, ropeHeight * 2]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
      ))}
      
      {/* Ring ropes */}
      {[0.4, 0.8, 1.2].map((height, heightIndex) => (
        <group key={heightIndex}>
          {/* Front rope */}
          <mesh position={[0, height, ringSize/2]}>
            <cylinderGeometry args={[0.02, 0.02, ringSize]} rotation={[0, 0, Math.PI/2]} />
            <meshStandardMaterial color="#ff0000" />
          </mesh>
          {/* Back rope */}
          <mesh position={[0, height, -ringSize/2]}>
            <cylinderGeometry args={[0.02, 0.02, ringSize]} rotation={[0, 0, Math.PI/2]} />
            <meshStandardMaterial color="#ff0000" />
          </mesh>
          {/* Left rope */}
          <mesh position={[-ringSize/2, height, 0]}>
            <cylinderGeometry args={[0.02, 0.02, ringSize]} rotation={[0, 0, 0]} />
            <meshStandardMaterial color="#ff0000" />
          </mesh>
          {/* Right rope */}
          <mesh position={[ringSize/2, height, 0]}>
            <cylinderGeometry args={[0.02, 0.02, ringSize]} rotation={[0, 0, 0]} />
            <meshStandardMaterial color="#ff0000" />
          </mesh>
        </group>
      ))}
      
      {/* Corner pads */}
      {[
        [-ringSize/2, ropeHeight/2, -ringSize/2],
        [ringSize/2, ropeHeight/2, -ringSize/2],
        [ringSize/2, ropeHeight/2, ringSize/2],
        [-ringSize/2, ropeHeight/2, ringSize/2]
      ].map((position, index) => (
        <mesh key={index} position={position}>
          <boxGeometry args={[0.3, ropeHeight, 0.3]} />
          <meshStandardMaterial color="#4a90e2" />
        </mesh>
      ))}
    </group>
  );
}
