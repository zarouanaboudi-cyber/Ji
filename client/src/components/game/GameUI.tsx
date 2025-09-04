import { useFlappyGame } from "@/lib/stores/useFlappyGame";
import { useEffect } from "react";

export function GameUI() {
  const {
    gameState,
    score,
    bestScore,
    resetGame
  } = useFlappyGame();

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'r' || event.key === 'R') {
        resetGame();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [resetGame]);

  if (gameState === 'menu') return null;

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Score display */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
        <div className="bg-white bg-opacity-90 px-6 py-3 rounded-lg shadow-lg">
          <div className="text-3xl font-bold text-gray-800 text-center">{score}</div>
        </div>
      </div>

      {/* Game Over screen */}
      {gameState === 'gameOver' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60 pointer-events-auto">
          <div className="bg-white p-8 rounded-lg text-center shadow-xl max-w-sm mx-4">
            <h2 className="text-3xl font-bold mb-4 text-red-600">انتهت اللعبة!</h2>

            <div className="mb-6 space-y-3">
              <div className="bg-gray-100 p-3 rounded">
                <div className="text-sm text-gray-600">النقاط</div>
                <div className="text-2xl font-bold text-gray-800">{score}</div>
              </div>

              <div className="bg-yellow-100 p-3 rounded">
                <div className="text-sm text-yellow-700">أفضل نتيجة</div>
                <div className="text-2xl font-bold text-yellow-800">{bestScore}</div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={resetGame}
                className="w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors font-bold"
              >
                العب مرة أخرى
              </button>

              <p className="text-sm text-gray-500">
                اضغط R لإعادة التشغيل
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      {gameState === 'playing' && score === 0 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="bg-white bg-opacity-90 px-4 py-2 rounded-lg shadow-lg">
            <p className="text-sm text-gray-700 text-center">اضغط Space للقفز</p>
          </div>
        </div>
      )}
    </div>
  );
}