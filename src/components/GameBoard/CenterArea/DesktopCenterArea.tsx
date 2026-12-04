import { validatePlay } from "../../../helpers/gameStateHelper"
import BuildingPiles from "../../Deck/BuildingPiles"
import Deck from "../../Deck/Deck"
import type { CenterAreaProps } from "../../../helpers/types"

const DesktopCenterArea = ({buildingPiles, color, drawPile, handleBuildingClick, isComputerTurn, selectedCard}:CenterAreaProps) => {
    return (
        <section className="hidden lg:flex flex-wrap content-center items-start justify-center gap-5">
            <div className="flex flex-col items-center gap-1 pr-10">
                <Deck name="Draw Pile" deck={drawPile} faceUp={false} />
                <span className="text-xs text-white/70">Draw Pile</span>
            </div>
            <div className="flex flex-wrap items-start justify-center gap-12">
                {buildingPiles.map((pile, i) => (
                    <BuildingPiles
                        key={i}
                        name={`Build ${i + 1}`}
                        dropId={`build-${i}`}
                        cards={pile}
                        onClick={() => handleBuildingClick(i)}
                        highlight={!isComputerTurn && !!selectedCard && validatePlay(selectedCard, pile)}
                        color={color}
                    />
                ))}
            </div>
        </section>
    )
}

export default DesktopCenterArea