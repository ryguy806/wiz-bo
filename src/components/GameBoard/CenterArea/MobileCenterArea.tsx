import { validatePlay } from "../../../helpers/gameStateHelper"
import type { CenterAreaProps } from "../../../helpers/types"
import BuildingPiles from "../../Deck/BuildingPiles"
import Deck from "../../Deck/Deck"

const MobileCenterArea = ({buildingPiles, handleBuildingClick, isComputerTurn, selectedCard, color, drawPile}: CenterAreaProps) => {

    return (
        <div className="grid h-full max-h-full w-full max-w-sm grid-cols-3 grid-rows-3 place-items-center lg:hidden">
            {/* Corners */}
            {[
                {i: 0, pos: "col-start-1 row-start-1"}, // top-left
                {i: 1, pos: "col-start-3 row-start-1"}, // top-right
                {i: 2, pos: "col-start-1 row-start-3"}, // bottom-left
                {i: 3, pos: "col-start-3 row-start-3"}, // bottom-right
            ].map(({i, pos}) =>
                buildingPiles[i] ? (
                    <div key={i} className={pos}>
                        <BuildingPiles
                            name={`Build ${i + 1}`}
                            dropId={`build-${i}`}
                            cards={buildingPiles[i]}
                            onClick={() => handleBuildingClick(i)}
                            highlight={!isComputerTurn && !!selectedCard && validatePlay(selectedCard, buildingPiles[i])}
                            color={color}
                        />
                    </div>
                ) : null
            )}

            {/* Center */}
            <div className="col-start-2 row-start-2 flex flex-col items-center gap-1">
                <Deck name="Draw Pile" deck={drawPile} faceUp={false} />
                <span className="text-xs text-white/70">Draw Pile</span>
            </div>
        </div>
    )
}

export default MobileCenterArea