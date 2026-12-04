import { MOBILE_SEAT, SEAT_SCALE, SEAT_THICKNESS, SEAT_ROTATION } from "../../helpers/constants"
import type { Player, Side } from "../../helpers/types"
import { useMediaQuery } from "../../hooks/useMediaQuery"
import Deck from "../Deck/Deck"

type EdgeSeatProps = {
    player: Player
    side: Side
    seatCount: number
    isTurn: boolean
    color: string
}

const EdgeSeat = ({player, side, seatCount, isTurn, color}: EdgeSeatProps) => {
    const vertical = side !== "top"

    // (min-width: 1024px) is true on desktop, so name it for what it means
    const isDesktop = useMediaQuery("(min-width: 1024px)")

    const mobile = MOBILE_SEAT[seatCount] ?? MOBILE_SEAT[3]
    const scale = isDesktop ? SEAT_SCALE : mobile.scale
    const showDiscards = isTurn && (isDesktop || mobile.showDiscards)

    const wrapperStyle: React.CSSProperties = vertical
        ? {containerType: "size", width: SEAT_THICKNESS, height: "100%"}
        : {containerType: "size", height: SEAT_THICKNESS, width: "min(100%, 48rem)"}

    const innerStyle: React.CSSProperties & { "--player-color"?: string } = {
        width: `calc(${vertical ? "100cqh" : "100cqw"} / ${scale})`,
        height: `calc(${vertical ? "100cqw" : "100cqh"} / ${scale})`,
        transform: `translate(-50%, -50%) rotate(${SEAT_ROTATION[side]}deg) scale(${scale})`,
        "--player-color": color,
    }

    return (
        <div className="relative" style={wrapperStyle}>
            <div
                className={`absolute top-1/2 left-1/2 flex flex-col items-center justify-center rounded-lg ${
                    isTurn ? "bg-black/40 ring-4 ring-[color:var(--player-color)]" : "bg-black/20"
                }`}
                style={innerStyle}
            >
                <span className="text-base font-semibold pb-3">{player.name}</span>
                <div className="flex items-start justify-center gap-2">
                    <div className={`flex flex-col items-center ${isDesktop ? "pr-10" : ""}`}>
                        <Deck name="Stock" deck={player.stockPile} faceUp={true} draggable={false} />
                        <p>Stock</p>
                    </div>
                    {showDiscards && player.discardPiles.map((pile, i) => (
                        <Deck key={i} name={`Discard ${i + 1}`} deck={pile} faceUp={true} draggable={false} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default EdgeSeat