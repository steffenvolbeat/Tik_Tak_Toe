// Square-Komponente: Ein einzelnes Feld im Tic-Tac-Toe
// Props: value (X, O oder null), onSquareClick (Funktion beim Klick)
export default function Square({ value, onSquareClick }) {
  return (
    <button
      className="w-16 h-16 border-2 border-gray-400 bg-white hover:bg-gray-100 text-2xl font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
      onClick={onSquareClick} // Ruft handleClick in Board auf
    >
      {value} {/* Zeigt X, O oder nichts an */}
    </button>
  );
}
