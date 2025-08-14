import { resetGame } from "../../logic/board";

export function Header({update}){
  const {setBoard, setGamerTurn, setWinner} = update;
    return (
        <>
            <h1>Tic Tac Toe</h1>
            <button onClick={() => resetGame(setBoard, setGamerTurn, setWinner)}>Reset Game</button>
        </>
    )
}