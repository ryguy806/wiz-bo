import type { Player, CardSource } from "../../helpers/types"
import Deck from "../Deck/Deck"
import Hand from "../Hand/Hand"
import DiscardPile from "../Deck/DiscardPile"

type PlayerAreaProps = {
    active: Player
    me: Player
    isComputerTurn: boolean
    instruction: string
    winner: string | null
    color: string
    selected: CardSource | null
    setSelected: (selected: CardSource | null) => void
    onDiscard: (cardId: string, discardIndex: number) => void
}

const PlayerArea = ({active, me, isComputerTurn, instruction, winner, color, selected, setSelected, onDiscard}: PlayerAreaProps) => {

    const isSelected = (source: CardSource) => {
        if (!selected || selected.from !== source.from) return false
        if (source.from === "hand" && selected.from === "hand") return source.cardId === selected.cardId
        if (source.from === "discard" && selected.from === "discard") return source.pile === selected.pile
        return true
    }
    
    const toggleSelect = (source: CardSource) => {
        if (isComputerTurn) return
        setSelected(isSelected(source) ? null : source)
    }

    return (
          <div className="relative flex flex-col h-[33dvh] overflow-hidden pt-1 lg:w-full lg:px-5 lg:h-auto lg:overflow-visible lg:flex-row lg:pt-5">
            {/* Mobile: compact one-line header. lg+: absolute side label as before. */}
            <div className="flex flex-col items-center shrink-0 items-baseline gap-2 px-2 text-center lg:absolute lg:block lg:px-0 lg:text-left lg:left-10 lg:top-1/5">
                <p className="flex justify-center text-base font-semibold wrap-word lg:text-2xl lg:w-64" style={{color: color}}>
                    {active.name}{isComputerTurn && "'s Turn (thinking...)"}
                </p>
                {!isComputerTurn && <p className="text-xs lg:text-sm wrap-word text-center w-full absolute top-8 pt-4 lg:w-64">{instruction}</p>}
            </div>
            <div className="flex w-full flex-1 min-h-0 flex-col lg:block lg:flex-none">
                {/* Discard piles + stock */}
                <div className="flex flex-1 min-h-0 gap-4 flex-row items-center justify-between gap-2 lg:block lg:flex-none">
                    <div className="flex flex-1 min-w-0 flex-row items-start justify-center gap-1 [zoom:0.75] lg:[zoom:1] lg:pb-3 lg:flex lg:flex-wrap lg:items-start lg:justify-center lg:gap-8">
                        {me.discardPiles.map((pile, i) => (
                            <div key={i}>
                                <DiscardPile 
                                    active={active}
                                    pile={pile}
                                    isComputerTurn={isComputerTurn}
                                    winner={winner}
                                    pileNumber={i}
                                    selected={selected}
                                    isSelected={isSelected}
                                    color={color} 
                                    setSelected={setSelected}
                                    onDiscard={onDiscard}
                                    toggleSelect={toggleSelect}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex shrink-0 flex-col items-center mt-15 pb-3 [zoom:0.75] lg:[zoom:1] lg:mt-0 lg:block lg:flex-none lg:absolute lg:right-20 lg:top-1/3 lg:scale-150">
                        <Deck
                            name="Stock"
                            deck={me.stockPile}
                            draggable={!isComputerTurn && !winner}
                            faceUp={true}
                            selected={isSelected({from: "stock"})}
                            onClick={() => toggleSelect({from: "stock"})}
                            color={color}
                        />
                        <p className="text-xs lg:text-base">Stock Pile</p>
                    </div>
                </div>
                {/* Hand */}
                <div className="shrink-0 min-h-15 pb-3 [zoom:0.8] lg:[zoom:1]">
                    <Hand
                        faceUp={true}
                        cards={me.hand}
                        selectedId={selected?.from === "hand" ? selected.cardId : null}
                        onSelect={(card) => toggleSelect({from: "hand", cardId: card.id})}
                        dragDisabled={isComputerTurn || !!winner}
                    />
                </div>
            </div>
        </div>
    )
}

export default PlayerArea