import type { Side } from "./types"

export const SEAT_SCALE = 0.6
export const SEAT_THICKNESS = "9rem"
export const SEAT_ROTATION: Record<Side, number> = {top: 0, left: 90, right: -90}

export const MOBILE_SEAT: Record<number, {scale: number, showDiscards: boolean}> = {
    1: {scale: 0.75, showDiscards: true},   // full width: stock + discards on their turn
    2: {scale: 0.7,  showDiscards: false},
    3: {scale: 0.65, showDiscards: false},
}