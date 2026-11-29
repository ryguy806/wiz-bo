import type { Card } from "../../helpers/types"
import DraggableCard from "../Card/DraggableCard"

type HandProps = {
    faceUp: boolean
    cards: Card[]
    selectedId?: string | null
    onSelect?: (card: Card) => void
    dragDisabled: boolean
    playerColor?: string
}

const Hand = ({faceUp, cards, selectedId = null, onSelect, dragDisabled = false, playerColor="#000"}: HandProps) => {
  return (
    <div 
        className="
            flex flex-row flex-nowrap justify-center
            [&>*:not(:first-child)]:-ml-10
            lg:flex-wrap lg:gap-2
            lg:[&>*:not(:first-child)]:ml-0
        "
>
        {
            cards.map((card) => (
                <DraggableCard key={card.id} card={card} faceUp={faceUp} selected={card.id === selectedId} onClick={onSelect ? () => onSelect(card)  : undefined} disabled={dragDisabled} playerColor={playerColor} />
            ))
        }
    </div>
  )
}

export default Hand