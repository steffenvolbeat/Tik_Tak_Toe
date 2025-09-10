import React from "react";
import Board from "./comonents/Board"; // Haupt-Spielkomponente
import "./index.css"; // CSS-Styles

// Haupt-App-Komponente - rendert das Tic-Tac-Toe-Spiel
export default function App() {
  return (
    <>
      <Board /> {/* Das komplette Spiel */}
    </>
  );
}
