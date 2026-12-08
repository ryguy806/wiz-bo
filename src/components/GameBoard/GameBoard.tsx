import { useEffect, useState } from "react"
import type { Card, CardSource, GameState, Player } from "../../helpers/types"
import { canPassTurn, getSourceCard, isDrawing } from "../../helpers/gameStateHelper"
import {
    DndContext,
    DragOverlay,
    PointerSensor,
    pointerWithin,
    useSensor,
    useSensors,
    type DragEndEvent,
    type DragStartEvent
} from '@dnd-kit/core'
import CardItem from "../Card/CardItem"
import Menu from "../Layout/Menu"
import EdgeSeat from "./EdgeSeat"
import { DEFAULT_COLORS } from "../../helpers/constants"
import GameWin from "./GameWin"
import PlayerArea from "../Players/PlayerArea"
import MobileCenterArea from "./CenterArea/MobileCenterArea"
import DesktopCenterArea from "./CenterArea/DesktopCenterArea"
import { useMediaQuery } from "../../hooks/useMediaQuery"

type GameBoardProps = {
    gameState: GameState
    onPlayCard: (source: CardSource, buildingIndex: number) => void
    onDiscard: (cardId: string, discardIndex: number) => void
    onPassTurn: () => void
    onNewGame: () => void
}

const GameBoard = ({gameState, onPlayCard, onDiscard, onPassTurn, onNewGame}: GameBoardProps) => {
    const {players, currentPlayer, drawPile, buildingPiles, winner} = gameState
    const [selected, setSelected] = useState<CardSource | null>(null)
    const [draggingCard, setDraggingCard] = useState<Card | null>(null)
    const [color, setColor] = useState(DEFAULT_COLORS[currentPlayer])

    const isMobile = useMediaQuery("(min-width: 1024px)")

    const sensors = useSensors(useSensor(PointerSensor, {activationConstraint: {distance: 8}}))

    const active = players[currentPlayer]
    const isComputerTurn = active.isComputer
    const selectedCard: Card | undefined = selected ? getSourceCard(active, selected) : undefined

    useEffect(()=> {setColor(DEFAULT_COLORS[currentPlayer])}, [currentPlayer])

    // "Me" is the human player, so my area stays on screen during computer turns
    const me: Player = isComputerTurn ? (players.find((p) => !p.isComputer) ?? active) : active
    const myIndex = players.findIndex((p) => p.id === me.id)

    // Opponents in turn order, starting with whoever plays right after me
    const opponents = [...players.slice(myIndex + 1), ...players.slice(0, myIndex)]

    const seats: {left?: Player, top?: Player, right?: Player} =
        opponents.length === 1 ? {top: opponents[0]}
        : opponents.length === 2 ? {left: opponents[0], right: opponents[1]}
        : {left: opponents[0], top: opponents[1], right: opponents[2]}

    

    const handleBuildingClick = (index: number) => {
        if (!selected || winner || isComputerTurn) return
        onPlayCard(selected, index)
        setSelected(null)
    }

    const findDragSource = (cardId: string): CardSource | null => {
        if (active.hand.some((c) => c.id === cardId)) return {from: "hand", cardId}
        const pile = active.discardPiles.findIndex((p) => p[p.length - 1]?.id === cardId)
        if (pile >= 0) return {from: "discard", pile}
        const stockTop = active.stockPile[active.stockPile.length - 1]
        return stockTop?.id === cardId ? {from: "stock"} : null
    }

    const handleDragStart = (event: DragStartEvent) => {
        if (winner || isComputerTurn) return
        const source = findDragSource(String(event.active.id))
        const card = source ? getSourceCard(active, source) : undefined
        if (!source || !card) return

        setSelected(source)
        setDraggingCard(card)
    }

    const handleDragEnd = (event: DragEndEvent) => {
        const cardId = String(event.active.id)
        const overId = event.over ? String(event.over.id) : null

        setSelected(null)
        setDraggingCard(null)

        if (!overId || winner || isComputerTurn) return
        const source = findDragSource(cardId)

        if (!source) return
        if (overId.startsWith("build-")) {
            onPlayCard(source, Number(overId.slice("build-".length)))
        } else if (overId.startsWith("discard-") && source.from === "hand") {
            onDiscard(cardId, Number(overId.slice("discard-".length)))
        }
    }

    const handleDragCancel = () => {
        setDraggingCard(null)
        setSelected(null)
    }

    let instruction = "Select a card from hand or discard pile to play or discard a card from hand."
    if(isDrawing(gameState)) instruction = "Drawing up to 5"
    if (selectedCard) {
        instruction = selected?.from === "hand"
            ? "Click a building pile to play it, or one of your discard piles to discard it and end your turn."
            : "Click a building pile to play it."
    }

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={pointerWithin}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragCancel={handleDragCancel}
        >
        {/* Fixed to the viewport so nothing ever scrolls */}
        <div className="relative grid h-dvh grid-rows-[auto_minmax(0,1fr)_33dvh] lg:grid-rows-[auto_minmax(0,1fr)_auto] gap-2 overflow-hidden p-2 text-white">
            <header className={`absolute ${!isMobile ? "top-3/8" : "top-3"} right-3 z-10`}>
                <Menu onNewGame={onNewGame}/>
            </header>

            {/* Top edge */}
            <div className="flex justify-center lg:w-5/6 lg:place-self-center gap-1">
                {seats.left ? <EdgeSeat player={seats.left} side="top" seatCount={opponents.length} isTurn={seats.left.id === active.id} color={color} /> : <div />}
                {seats.top && <EdgeSeat player={seats.top} side="top" seatCount={opponents.length} isTurn={seats.top.id === active.id} color={color} />}
                {seats.right ? <EdgeSeat player={seats.right} side="top" seatCount={opponents.length} isTurn={seats.right.id === active.id} color={color} /> : <div />}
            </div>

            <div className="flex min-h-0 lg:mt-20 lg:scale-130 items-center justify-center">
                {
                    !isMobile ? (<MobileCenterArea drawPile={drawPile} buildingPiles={buildingPiles} color={color} handleBuildingClick={handleBuildingClick} isComputerTurn={isComputerTurn} selectedCard={selectedCard} />) : 
                    (<DesktopCenterArea  drawPile={drawPile} buildingPiles={buildingPiles} color={color} handleBuildingClick={handleBuildingClick} isComputerTurn={isComputerTurn} selectedCard={selectedCard} />)
                }
            </div>

            <section className={`flex flex-col w-full h-full min-h-0 overflow-hidden lg:h-auto lg:overflow-visible lg:w-[calc(100%*5/6/0.7)] lg:justify-self-center lg:scale-70 lg:-mb-10 items-center gap-1 rounded-lg bg-black/30 p-1 ${!isComputerTurn ? "ring-4 ring-[color:var(--player-color)]" : ""}`} style={{"--player-color": color} as React.CSSProperties}>
                <PlayerArea 
                    active={active} 
                    me={me}
                    isComputerTurn={isComputerTurn}
                    instruction={instruction}
                    winner={winner} color={color}
                    selected={selected}
                    setSelected={setSelected}
                    onDiscard={onDiscard}
                />
            </section>

            {!isComputerTurn && canPassTurn(gameState) && (
                <div className="flex w-1/2 place-self-center gap-2">
                    <div className="w-3/4 rounded p-1 bg-cyan-900 text-white">
                        No cards left in hand:
                        <button
                            type="button"
                            onClick={() => { setSelected(null); onPassTurn() }}
                            className="rounded w-1/2 bg-yellow-500 ml-2 py-2 font-semibold text-black hover:bg-yellow-400"
                        >
                            Pass Turn
                        </button>
                    </div>
                </div>
            )}

            {winner && (
                <GameWin winner={winner} onNewGame={onNewGame} />
            )}

            <DragOverlay>
                {draggingCard && (
                    <div className="rotate-3 cursor-grabbing">
                        <CardItem card={{...draggingCard, id: `${draggingCard.id}-drag`}} faceUp={true} />
                    </div>
                )}
            </DragOverlay>
        </div>
        </DndContext>
    )
}

export default GameBoard
