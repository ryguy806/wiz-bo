import { MOBILE_SEAT, SEAT_SCALE, SEAT_THICKNESS, SEAT_ROTATION, PILE_SIZE } from "../../helpers/constants"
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

    const pileSize = PILE_SIZE[seatCount] ?? PILE_SIZE[3]
    const stacked = seatCount === 3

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
            <div className="flex flex-row">
                <span className={`text-sm font-semibold pl-3 ${stacked ? "pb-1" : "pb-3"}`}>{player.name}</span>
                <div
                    className={`absolute top-1/2 left-1/2 flex flex-col items-center justify-center rounded-lg ${
                        isTurn ? "bg-black/40 ring-4 ring-[color:var(--player-color)]" : "bg-black/20"
                    }`}
                    style={innerStyle}
                >
                    <div className={`flex justify-center pt-3 gap-2 ${stacked ? "flex-col items-center" : "items-start"}`}>
                        <div className={`flex flex-col items-center ${isDesktop && !stacked ? "pr-10" : ""}`}>
                            {/* zoom (unlike transform: scale) also resizes the space the card takes up */}
                            <div style={{ zoom: pileSize.stock }}>
                                <Deck name="Stock" deck={player.stockPile} faceUp={true} draggable={false} />
                            </div>
                            <p>Stock</p>
                        </div>
                        <div className="flex items-start justify-center gap-5 pb-5" style={{ zoom: pileSize.discard }}>
                            {player.discardPiles.map((pile, i) => (
                                <Deck key={i} name={`Discard ${i + 1}`} deck={pile} faceUp={true} draggable={false} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EdgeSeat