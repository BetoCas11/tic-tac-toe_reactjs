import Square from "../square"
export function SectionGame ({board, refreshBoard:updateBoard}) {
    return (
        <section className='game'>
            {board.map((item, index) => {
                return (
                    <Square key={index} index={index} updateBoard={updateBoard}>
                        {board[index]}
                    </Square>
                )
            })}
      </section>
    )
}