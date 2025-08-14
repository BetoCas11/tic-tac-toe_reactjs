import { useState } from 'react';
import confetti from 'canvas-confetti';
import { TURNS } from './configConstants';
import { checkWinnerFrom, checkEndGame, resetGame } from './logic/board';
import { WinnerModal } from './components/winnerModal/indes';
import { SectionGame } from './components/game';
import { SectionTurn } from './components/turn';
import { Header } from './components/header';


function App() {
const [board, setBoard] = useState(() => {
  return JSON.parse(localStorage.getItem('board')) ??  Array(9).fill(null);
}); 
const [gamerTurn, setGamerTurn] = useState(() => {
  return  JSON.parse(localStorage.getItem('turn')) ??  TURNS.X;
});
const [winner, setWinner] = useState(null); 
const updates = {
  setBoard, 
  setGamerTurn,
  setWinner
};

const updateBoard = (itemIndex) => {
  if (board[itemIndex] || winner) return; 

  const newTurn = gamerTurn === TURNS.X ? TURNS.O : TURNS.X; 
  setGamerTurn(() => {
    localStorage.setItem('turn', JSON.stringify(newTurn));
    return newTurn;
  });

  const newBoard = [...board];
  newBoard[itemIndex] = gamerTurn;
  setBoard(prevV => { 
    localStorage.setItem('board', JSON.stringify(newBoard));
    return newBoard;
  }); 


  const newWinner = checkWinnerFrom(newBoard);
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
      <Header update={updates}/>
      <SectionGame board={board} refreshBoard={updateBoard}/>
      <SectionTurn gamerTurn={gamerTurn}/>
      <WinnerModal winner={winner} update={updates} ></WinnerModal>
    </main>
    </>
  );
};

export default App
