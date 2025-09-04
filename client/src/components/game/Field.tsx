import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export function Field() {
  const grassTexture = useTexture("/textures/grass.png");
  
  // Configure grass texture
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(20, 10);

  return (
    <group>
      {/* Main field */}
      <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 60]} />
        <meshLambertMaterial map={grassTexture} />
      </mesh>

      {/* Field lines */}
      {/* Center circle */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.9, 5, 32]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* Center line */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 0.2]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* Penalty areas */}
      <mesh position={[0, 0.01, 25]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 0.2]} />
        <meshBasicMaterial color="white" />
      </mesh>
      <mesh position={[0, 0.01, -25]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 0.2]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* Side penalty area lines */}
      <mesh position={[-9, 0.01, 17]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.2, 16]} />
        <meshBasicMaterial color="white" />
      </mesh>
      <mesh position={[9, 0.01, 17]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.2, 16]} />
        <meshBasicMaterial color="white" />
      </mesh>
      <mesh position={[-9, 0.01, -17]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.2, 16]} />
        <meshBasicMaterial color="white" />
      </mesh>
      <mesh position={[9, 0.01, -17]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.2, 16]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* Goals */}
      <group position={[0, 1, 30]}>
        <mesh position={[-3.5, 0, 0]}>
          <boxGeometry args={[0.2, 2, 0.2]} />
          <meshLambertMaterial color="white" />
        </mesh>
        <mesh position={[3.5, 0, 0]}>
          <boxGeometry args={[0.2, 2, 0.2]} />
          <meshLambertMaterial color="white" />
        </mesh>
        <mesh position={[0, 2, 0]}>
          <boxGeometry args={[7, 0.2, 0.2]} />
          <meshLambertMaterial color="white" />
        </mesh>
      </group>

      <group position={[0, 1, -30]}>
        <mesh position={[-3.5, 0, 0]}>
          <boxGeometry args={[0.2, 2, 0.2]} />
          <meshLambertMaterial color="white" />
        </mesh>
        <mesh position={[3.5, 0, 0]}>
          <boxGeometry args={[0.2, 2, 0.2]} />
          <meshLambertMaterial color="white" />
        </mesh>
        <mesh position={[0, 2, 0]}>
          <boxGeometry args={[7, 0.2, 0.2]} />
          <meshLambertMaterial color="white" />
        </mesh>
      </group>

      {/* Field boundaries (invisible collision boxes) */}
      <mesh position={[0, 0.5, 32]} visible={false}>
        <boxGeometry args={[40, 1, 2]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
      <mesh position={[0, 0.5, -32]} visible={false}>
        <boxGeometry args={[40, 1, 2]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
      <mesh position={[21, 0.5, 0]} visible={false}>
        <boxGeometry args={[2, 1, 60]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
      <mesh position={[-21, 0.5, 0]} visible={false}>
        <boxGeometry args={[2, 1, 60]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </group>
  );
}
