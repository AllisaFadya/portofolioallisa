import React, { useState, useEffect } from "react";
import ReadMode from "./ReadMode";
import GameMode from "./GameMode";

export default function App() {
  const [mode, setMode] = useState("read"); // 'read' atau 'game'

  useEffect(() => {
    const handleExitGame = () => {
      setMode("read");
    };
    window.addEventListener("exitGameMode", handleExitGame);
    return () => window.removeEventListener("exitGameMode", handleExitGame);
  }, []);

  return (
    <>
      {mode === "read" ? <ReadMode /> : <GameMode />}

      <button
        className="toggle-mode-btn"
        onClick={() => setMode(mode === "read" ? "game" : "read")}
      >
        {mode === "read" ? "🎮 Masuk Mode Game 3D" : "📖 Kembali ke Mode Baca"}
      </button>
    </>
  );
}
