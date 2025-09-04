
import { useMinecraftGame, BlockType } from "../../lib/stores/useMinecraftGame";

const BLOCK_TYPES: BlockType[] = ["grass", "dirt", "stone", "wood"];

export function MinecraftUI() {
  const { gameState, selectedBlock, setSelectedBlock, pauseGame, resumeGame } = useMinecraftGame();
  
  if (gameState === "menu") return null;
  
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Block selector */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 pointer-events-auto">
        {BLOCK_TYPES.map((blockType) => (
          <button
            key={blockType}
            onClick={() => setSelectedBlock(blockType)}
            className={`w-12 h-12 rounded-lg border-2 transition-all ${
              selectedBlock === blockType
                ? "border-yellow-400 scale-110"
                : "border-gray-300 hover:border-gray-400"
            }`}
            style={{
              backgroundColor: 
                blockType === "grass" ? "#4CAF50" :
                blockType === "dirt" ? "#8D4B2D" :
                blockType === "stone" ? "#9E9E9E" :
                blockType === "wood" ? "#6D4C41" : "#fff"
            }}
          >
            <span className="text-white font-bold text-xs">
              {blockType === "grass" ? "🌱" :
               blockType === "dirt" ? "🟤" :
               blockType === "stone" ? "🪨" :
               blockType === "wood" ? "🪵" : ""}
            </span>
          </button>
        ))}
      </div>
      
      {/* Controls info */}
      <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white p-4 rounded-lg">
        <h3 className="text-lg font-bold mb-2">التحكم</h3>
        <p>WASD - الحركة</p>
        <p>Space - القفز</p>
        <p>الماوس الأيسر - وضع بلوك</p>
        <p>الماوس الأيمن - كسر بلوك</p>
      </div>
      
      {/* Pause button */}
      <div className="absolute top-4 right-4 pointer-events-auto">
        <button
          onClick={gameState === "playing" ? pauseGame : resumeGame}
          className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          {gameState === "playing" ? "⏸️ إيقاف" : "▶️ استمرار"}
        </button>
      </div>
    </div>
  );
}
