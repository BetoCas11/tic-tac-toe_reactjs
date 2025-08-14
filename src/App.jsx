import { useState } from 'react'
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

]; //Con esto se determina la lógica para ver el patrón de los ganadores, y con ello cambiar el estado a lo que se encuetre en esta Matriz.

function Square ({ children, isSelected, updateBoard, index }) {
  const className = `square ${isSelected ? 'is-selected' : ''}`;
  const handleClick = () => {
    updateBoard(index);
  };

  return (
    <div className={className} onClick={handleClick}>{children}</div>
  );
}; //componente que imprime los cuadrados de las posiciones
 



function App() {
const [board, setBoard] = useState(Array(9).fill(null)); //Estado, que al iniciar sea un array vació, y que mediante las intervenciones de los clicks, este estado cambie con la actualizador.
const [gamerTurn, setGamerTurn] = useState(TURNS.X);
const [winner, setWinner] = useState(null); //Evento para el manejo de ganadores, donde null es, sin ganador; y false, empate.


const checkWinner = (boardToCheck) => {
  //Iteración que revisará las combinaciones ganadoras para el estado X u O;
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
}

const updateBoard = (itemIndex) => {
  if (board[itemIndex] || winner) return; //Validar si hay elementos en la posición y evitar que cuando se gane, que siga jugando.

  const newTurn = gamerTurn === TURNS.X ? TURNS.O : TURNS.X; //Cambiar el turno, una vez que se haga click en algún índice de los componentes Square
  setGamerTurn(newTurn);

  //Agregar los cambios en la UI. 
  const newBoard = [...board];
  newBoard[itemIndex] = gamerTurn;
  setBoard(newBoard); 

  //Ir comprondo las posiciones:
  const newWinner = checkWinner(newBoard);
  if(newWinner) setWinner(newWinner);
  };

  return (
    <>
    <main className='board'>
      <h1>Tic Tac Toe</h1>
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
    </main>
    </>
  );
};

export default App

/* Seguimiento: https://youtu.be/qkzcjwnueLA?t=2326 */