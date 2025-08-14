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
    //Revisa que los espacios estén llenos, y ya que no hubo coincidencia con la otra función arroja el empate:
    return newBoard.every(square => square !== null);
  };

  const resetGame = (setBoard, setGamerTurn, setWinner)  => {
    // location.reload(); Dentro de React, y en general, es más conveniente actualizar los propios estados para que no recargue los recursos:
    setBoard(Array(9).fill(null));
    setGamerTurn(TURNS.X);
    setWinner(null);
  };

  export {checkEndGame, checkWinnerFrom, resetGame};