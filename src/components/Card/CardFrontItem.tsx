import type { Card } from "../../helpers/types"
import { getTextIcon } from "../../helpers/gameStateHelper"
import { PIP_LAYOUTS } from "../../helpers/constants"
import NormalCardFront from "./CardFrontOptions/NormalCardFront"
import WizBoCardFront from "./CardFrontOptions/WizBoCardFront"

const CardFrontItem = ({id, value}: Card) => {

    const num = parseInt(value.toString())
    const icon = getTextIcon(num)
    const pips = PIP_LAYOUTS[num] ?? []
    const pipSize = num >= 9 ? "text-base" : num === 1 ? "text-4xl" : "text-xl"

    return (
        <div id={id} className="border-3 border-gray-600 bg-white w-24 h-32 flex items-center justify-center rounded">
            <div className={`isolate relative text-black size-full flex justify-center items-center`}>
                {!(value === 'WIZ-BO') ? (
                    <NormalCardFront value={num} pips={pips} icon={icon} pipSize={pipSize} />
                ) : (
                    <WizBoCardFront />
                )}
            </div>
        </div>
    )
}

export default CardFrontItem