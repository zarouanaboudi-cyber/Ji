
import { Canvas } from "@react-three/fiber";
import { KeyboardControls, OrbitControls } from "@react-three/drei";
import { Suspense, useState, useEffect } from "react";
import { useMinecraftGame } from "./lib/stores/useMinecraftGame";
import { World } from "./components/game/World";
import { Player } from "./components/game/MinecraftPlayer";
import { MinecraftUI } from "./components/game/MinecraftUI";

enum Controls {
  forward = 'forward',
  backward = 'backward',
  left = 'left',
  right = 'right',
  jump = 'jump',
  place = 'place',
  destroy = 'destroy'
}

const controls = [
  { name: Controls.forward, keys: ["KeyW", "ArrowUp"] },
  { name: Controls.backward, keys: ["KeyS", "ArrowDown"] },
  { name: Controls.left, keys: ["KeyA", "ArrowLeft"] },
  { name: Controls.right, keys: ["KeyD", "ArrowRight"] },
  { name: Controls.jump, keys: ["Space"] },
  { name: Controls.place, keys: ["Mouse0"] },
  { name: Controls.destroy, keys: ["Mouse2"] },
];

function App() {
  const { gameState, startGame } = useMinecraftGame();
  const [showCanvas, setShowCanvas] = useState(false);

  useEffect(() => {
    setShowCanvas(true);
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {showCanvas && (
        <KeyboardControls map={controls}>
          {gameState === 'menu' && (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-green-400 to-blue-600 z-10">
              <div className="bg-white p-8 rounded-lg text-center shadow-lg">
                <h1 className="text-6xl font-bold mb-4">🟫</h1>
                <h2 className="text-4xl font-bold mb-4 text-gray-800">ماين كرافت</h2>
                <div className="text-gray-600 mb-6">
                  <p className="text-lg">استخدم WASD للحركة</p>
                  <p className="text-sm">Space للقفز - الماوس لوضع/كسر البلوكات</p>
                </div>
                <button 
                  onClick={startGame}
                  className="bg-green-500 text-white px-8 py-4 rounded-lg hover:bg-green-600 transition-colors text-xl font-bold"
                >
                  ابدأ اللعب
                </button>
              </div>
            </div>
          )}

          <Canvas
            camera={{ position: [10, 10, 10], fov: 75 }}
            shadows
            style={{ background: 'linear-gradient(to bottom, #87CEEB 0%, #98FB98 100%)' }}
          >
            <Suspense fallback={null}>
              <ambientLight intensity={0.4} />
              <directionalLight position={[10, 20, 5]} intensity={0.8} castShadow />

              <World />
              <Player />
              
              <OrbitControls 
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                target={[0, 0, 0]}
              />
            </Suspense>
          </Canvas>

          <MinecraftUI />
        </KeyboardControls>
      )}
    </div>
  );
}

export default App;
