import React, { useState, useEffect } from "react";
import ReadMode from "./ReadMode";
import GameMode from "./GameMode";
import CustomCursor from "./components/CustomCursor";
import LanguageProvider from "./context/LanguageProvider";

export default function App() {
  const [mode, setMode] = useState("read");

  useEffect(() => {
    const handleExitGame = () => setMode("read");
    const handleEnterGame = () => setMode("game");

    window.addEventListener("exitGameMode", handleExitGame);
    window.addEventListener("enterGameMode", handleEnterGame);

    return () => {
      window.removeEventListener("exitGameMode", handleExitGame);
      window.removeEventListener("enterGameMode", handleEnterGame);
    };
  }, []);

  return (
    <LanguageProvider>
      <CustomCursor />
      {mode === "read" ? <ReadMode /> : <GameMode />}
    </LanguageProvider>
  );
}
