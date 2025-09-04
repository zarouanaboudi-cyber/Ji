import { useEffect, useRef } from "react";
import { useFlappyGame } from "@/lib/stores/useFlappyGame";

export function SoundManager() {
  const { gameState, score } = useFlappyGame();
  const backgroundMusicRef = useRef<HTMLAudioElement | null>(null);
  const lastScore = useRef(0);

  useEffect(() => {
    // Play background music
    if (gameState === 'playing') {
      if (backgroundMusicRef.current) {
        backgroundMusicRef.current.play().catch(() => {});
      }
    } else {
      if (backgroundMusicRef.current) {
        backgroundMusicRef.current.pause();
      }
    }
  }, [gameState]);

  useEffect(() => {
    // Play score sound
    if (score > lastScore.current) {
      const audio = new Audio('/sounds/success.mp3');
      audio.volume = 0.3;
      audio.play().catch(() => {});
    }
    lastScore.current = score;
  }, [score]);

  useEffect(() => {
    // Play game over sound
    if (gameState === 'gameOver') {
      const audio = new Audio('/sounds/hit.mp3');
      audio.volume = 0.5;
      audio.play().catch(() => {});
    }
  }, [gameState]);

  return (
    <audio
      ref={backgroundMusicRef}
      src="/sounds/background.mp3"
      loop
      volume={0.2}
      preload="auto"
    />
  );
}