import React, { useState, useEffect } from "react";
import ReadMode from "./ReadMode";
import GameMode from "./GameMode";
import CustomCursor from "./components/CustomCursor";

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
      <CustomCursor />
      {mode === "read" ? <ReadMode /> : <GameMode />}

      <button
        className="toggle-mode-btn"
        onClick={() => setMode(mode === "read" ? "game" : "read")}
        aria-label="Toggle antara Mode Baca dan Mode Game 3D"
      >
        {mode === "read" ? "🎮 Masuk 3D Career Adventure" : "📖 Kembali ke Mode Baca"}
      </button>
    </>
  );
}
