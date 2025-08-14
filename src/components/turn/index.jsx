import Square from "../square";
import { TURNS } from "../../configConstants";

export function SectionTurn ({gamerTurn}) {
    return (
        <section className="turn">
            <Square isSelected={gamerTurn == TURNS.X}>{TURNS.X}</Square>
            <Square isSelected={gamerTurn == TURNS.O}>{TURNS.O}</Square>
        </section>
    )
}