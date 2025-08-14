import { WINNER_COMBOS } from "../configConstants";
import { TURNS } from "../configConstants";

const checkWinnerFrom = (boardToCheck) => {
    for (const combo of WINNER_COMBOS) {
      const [a, b, c] = combo;
      if (boardToCheck[a] && 
          boardToCheck[a] === boardToCheck[b] &&
          boardToCheck[a] === boardToCheck[c]
        ) {
        return boardToCheck[a];
      };
    };
    return null;
  };

const checkEndGame = (newBoard) => {
    return newBoard.every(square => square !== null);
  };

  const resetGame = (setBoard, setGamerTurn, setWinner)  => {
    localStorage.removeItem('board');
    localStorage.removeItem('turn');
    setBoard(Array(9).fill(null));
    setGamerTurn(TURNS.X);
    setWinner(null);
  };

  export {checkEndGame, checkWinnerFrom, resetGame};