import magicBubble from "../../assets/images/magic-bubble.png"
import type { Card } from "../../helpers/types"
import { getTextIcon } from "../../helpers/gameStateHelper"
import { PIP_LAYOUTS } from "../../helpers/constants"

const CardFrontItem = ({id, value}: Card) => {

    const num = parseInt(value.toString())
    const icon = getTextIcon(num)
    const pips = PIP_LAYOUTS[num] ?? []
    const pipSize = num >= 9 ? "text-base" : num === 1 ? "text-4xl" : "text-xl"

    return (
        <div id={id} className="border-3 border-gray-600 bg-white w-24 h-32 flex items-center justify-center rounded">
            <div className={`isolate relative text-black size-full flex justify-center items-center`}>
                {!(value === 'WIZ-BO') ? (
                    <>
                         <div className="absolute top-1 left-1.5 flex flex-col items-center font-bold leading-none">
                            <span className="text-sm">{value}</span>
                        </div>
                        <div className="absolute inset-y-5 inset-x-5">
                            {pips.map(([x, y], i) => (
                                <span
                                    key={i}
                                    role="img"
                                    aria-label="icon"
                                    className={`-z-5 absolute -translate-x-1/2 -translate-y-1/2 leading-none ${pipSize} ${value == 1 ? "rotate-20 pl-6" : "opacity-80"}`}
                                    style={{ left: `${x}%`, top: `${y}%` }}
                                >
                                    {icon}
                                </span>
                            ))}
                            <span role="contentinfo" aria-label={value.toString()} className="text-7xl flex justify-center pt-1 font-manufacturing text-black z-10">
                                {value}
                            </span>
                        </div>
                    </>
                ) : (
                    <span className="motion-safe:animate-spin">
                        <img src={magicBubble} alt="Wiz-Bo" className="animate-pulse"/>
                    </span>)}
            </div>
        </div>
    )
}

export default CardFrontItem