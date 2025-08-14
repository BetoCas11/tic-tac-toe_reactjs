import { useState } from 'react'
import confetti from 'canvas-confetti';
const TURNS = {
  X: 'x',
  O: 'o'
};
const WINNER_COMBOS = [
  [0,1,2],
  [3,4,5],
  [6,7,8],

  [0,3,6],
  [1,4,7],
  [2,5,8],

  [0,4,8],
  [2,4,6]

]; 

function Square ({ children, isSelected, updateBoard, index }) {
  const className = `square ${isSelected ? 'is-selected' : ''}`;
  const handleClick = () => {
    updateBoard(index);
  };

  return (
    <div className={className} onClick={handleClick}>{children}</div>
  );
}; 
 



function App() {
const [board, setBoard] = useState(Array(9).fill(null)); 
const [gamerTurn, setGamerTurn] = useState(TURNS.X);
const [winner, setWinner] = useState(null); 


const checkWinner = (boardToCheck) => {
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

const resetGame = ()  => {
  // location.reload(); Dentro de React, y en general, es más conveniente actualizar los propios estados para que no recargue los recursos:
  setBoard(Array(9).fill(null));
  setGamerTurn(TURNS.X);
  setWinner(null);
};

const updateBoard = (itemIndex) => {
  if (board[itemIndex] || winner) return; 

  const newTurn = gamerTurn === TURNS.X ? TURNS.O : TURNS.X; 
  setGamerTurn(newTurn);

  const newBoard = [...board];
  newBoard[itemIndex] = gamerTurn;
  setBoard(newBoard); 

  const newWinner = checkWinner(newBoard);
  if(newWinner) {
    confetti();
    setWinner(newWinner);
  } 
  else if (checkEndGame(newBoard)) {
    setWinner(false);
  }
  };

  return (
    <>
    <main className='board'>
      <h1>Tic Tac Toe</h1>
      <button onClick={resetGame}>Reset Game</button>
      <section className='game'>
        {board.map((item, index) => {
          return (
            <Square key={index} index={index} updateBoard={updateBoard}>
              {board[index]}
            </Square>
          )
        })}
      </section>
      <section className="turn">
        <Square isSelected={gamerTurn == TURNS.X}>{TURNS.X}</Square>
        <Square isSelected={gamerTurn == TURNS.O}>{TURNS.O}</Square>
        
      </section>

      {
        winner !== null && (
          <section className="winner">
            <div className="text">
              <h2>
                {winner === false ? 'Empate' : `Ganador:`}
              </h2>
              <header className="win">
              {winner && <Square>{winner}</Square> }
              </header>
              <footer>
              <button onClick={resetGame}>Empezar de nuevo</button>
              </footer>
            </div>
          </section>
        )
      }
    </main>
    </>
  );
};

export default App
