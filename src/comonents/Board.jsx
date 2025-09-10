import { useState } from "react";
import Square from "./Square";

export default function Board() {
  // State für das Spielfeld - Array mit 9 Feldern (null = leer)
  const [squares, setSquares] = useState(Array(9).fill(null));

  // State für Spielerwechsel - true = X ist dran, false = O ist dran
  const [xIsNext, setXIsNext] = useState(true);

  // Funktion prüft alle möglichen Gewinn-Kombinationen
  function calculateWinner(squares) {
    // Alle 8 Gewinn-Möglichkeiten: 3 Reihen, 3 Spalten, 2 Diagonalen
    const lines = [
      [0, 1, 2], // erste Reihe (horizontal)
      [3, 4, 5], // zweite Reihe (horizontal)
      [6, 7, 8], // dritte Reihe (horizontal)
      [0, 3, 6], // erste Spalte (vertikal)
      [1, 4, 7], // zweite Spalte (vertikal)
      [2, 5, 8], // dritte Spalte (vertikal)
      [0, 4, 8], // Diagonale von oben links nach unten rechts
      [2, 4, 6], // Diagonale von oben rechts nach unten links
    ];
    let status;
    // Prüfe jede Gewinn-Kombination
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      // Wenn alle 3 Felder gleich und nicht leer sind = Gewinner!
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a]; // Gibt 'X' oder 'O' zurück
      }
    }
    return null; // Kein Gewinner gefunden
  }
  // Prüfe aktuellen Gewinner
  const winner = calculateWinner(squares);

  // Bestimme Status-Text für Anzeige
  let status;
  if (winner) {
    status = "Gewinner: " + winner + " 🎉";
  } else if (squares.every((square) => square !== null)) {
    // Alle Felder voll aber kein Gewinner = Unentschieden
    status = "Unentschieden! 🤝";
  } else {
    // Spiel läuft noch - zeige nächsten Spieler
    status = "Nächster Spieler: " + (xIsNext ? "X" : "O");
  }

  // Wird aufgerufen wenn ein Feld geklickt wird
  function handleClick(i) {
    // Stoppe wenn Spiel vorbei oder Feld bereits belegt
    if (calculateWinner(squares) || squares[i]) {
      return;
    }

    // Erstelle Kopie des Arrays (React best practice - Immutability)
    const nextSquares = squares.slice();

    // Setze X oder O je nach aktuellem Spieler
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }

    // Aktualisiere State
    setSquares(nextSquares); // Neues Spielfeld
    setXIsNext(!xIsNext); // Spieler wechseln
  }

  // Setzt das komplette Spiel zurück
  function resetGame() {
    setSquares(Array(9).fill(null)); // Spielfeld leeren
    setXIsNext(true); // X beginnt wieder
  }

  return (
    // Haupt-Container mit Gradient-Hintergrund
    <div className="pb-3 p-8 bg-gradient-to-br from-blue-100 to-purple-100 min-h-screen flex items-center justify-center">
      {/* Spiel-Card mit weißem Hintergrund */}
      <div className="w-96 h-96 bg-cyan-200 rounded-lg shadow-xl shadow-blue-950 p-6">
        {/* Titel */}
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Tic Tac Toe
        </h1>

        {/* Status-Anzeige (Gewinner/nächster Spieler) */}
        <p className="text-lg text-center mb-4 text-gray-600">{status}</p>

        {/* Reset-Button */}
        <div className="flex justify-center mb-4">
          <button
            onClick={resetGame}
            className=" text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Neues Spiel
          </button>
        </div>

        {/* 3x3 Spielfeld Grid */}
        <div className="w-96 h-96 grid grid-cols-3 gap-1 bg-gray-400 rounded-lg">
          {/* 9 Square-Komponenten mit ihren Click-Handlers */}
          <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
          <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
          <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
          <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
          <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
          <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
          <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
          <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
          <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
        </div>
      </div>
    </div>
  );

  // Reset Game Function
  function resetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }
}
