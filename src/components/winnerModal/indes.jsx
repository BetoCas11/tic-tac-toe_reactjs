import Square from "../square";
import { resetGame } from "../../logic/board";

export function WinnerModal({winner, update}){
  const {setBoard, setGamerTurn, setWinner} = update;
    if (winner === null) return null;

    const winnerText = winner === false ? 'Empate' : `Ganador:`
    return (
          <section className="winner">
            <div className="text">
              <h2>
                {winnerText}
              </h2>
              <header className="win">
                {winner && <Square>{winner}</Square> }
              </header>
              <footer>
              <button onClick={() => resetGame(setBoard, setGamerTurn, setWinner)}>Empezar de nuevo</button>
              </footer>
            </div>
          </section>
    );
      
}