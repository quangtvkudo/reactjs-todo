import { useState } from "react";
import Square from "./Square";

export default function BoardGame() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  function handleClick(i) {
    if (squares[i] != null) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = isXTurn ? "X" : "O";
    setSquares(nextSquares);
    setIsXTurn(!isXTurn);
  }

  return (
    <>
      <p>Next player: {isXTurn ? "X" : "O"}</p>
      <div className="board-row">
        <Square value={squares[0]} handleClick={() => handleClick(0)} />
        <Square value={squares[1]} handleClick={() => handleClick(1)} />
        <Square value={squares[2]} handleClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} handleClick={() => handleClick(3)} />
        <Square value={squares[4]} handleClick={() => handleClick(4)} />
        <Square value={squares[5]} handleClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} handleClick={() => handleClick(6)} />
        <Square value={squares[7]} handleClick={() => handleClick(7)} />
        <Square value={squares[8]} handleClick={() => handleClick(8)} />
      </div>
    </>
  );
}
