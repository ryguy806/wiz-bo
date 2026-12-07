import type { Side } from "./types"

export const SEAT_SCALE = 0.6
export const SEAT_THICKNESS = "9rem"
export const SEAT_ROTATION: Record<Side, number> = {top: 0, left: 90, right: -90}

export const MOBILE_SEAT: Record<number, {scale: number, showDiscards: boolean}> = {
    1: {scale: 0.75, showDiscards: true},   // full width: stock + discards on their turn
    2: {scale: 0.7,  showDiscards: false},
    3: {scale: 0.65, showDiscards: false},
}

const L = 20, C = 50, R = 80
const SIDE_ROWS = [10, 36, 64, 90]

export const PIP_LAYOUTS: Record<number, [number, number][]> = {
    1: [[C, 50]],
    2: [[C, 10], [C, 90]],
    3: [[C, 10], [C, 50], [C, 90]],
    4: [[L, 10], [R, 10], [L, 90], [R, 90]],
    5: [[L, 10], [R, 10], [C, 50], [L, 90], [R, 90]],
    6: [[L, 10], [R, 10], [L, 50], [R, 50], [L, 90], [R, 90]],
    7: [[L, 10], [R, 10], [C, 30], [L, 50], [R, 50], [L, 90], [R, 90]],
    8: [[L, 10], [R, 10], [C, 30], [L, 50], [R, 50], [C, 70], [L, 90], [R, 90]],
    9: [...SIDE_ROWS.flatMap((y): [number, number][] => [[L, y], [R, y]]), [C, 50]],
    10: [...SIDE_ROWS.flatMap((y): [number, number][] => [[L, y], [R, y]]), [C, 23], [C, 77]],
    // 11 and 12 don't exist in a standard deck, so these are a 3x4 grid (11 = 12 minus one)
    11: [[L, 12], [C, 12], [R, 12], [L, 37], [R, 37], [L, 63], [C, 63], [R, 63], [L, 88], [C, 88], [R, 88]],
    12: [[L, 12], [C, 12], [R, 12], [L, 37], [C, 37], [R, 37], [L, 63], [C, 63], [R, 63], [L, 88], [C, 88], [R, 88]],
}

export const PEEK = 24   // px of each buried card that stays visible
export const MAX_VISIBLE = 3

export const COLORS = ["#ff3d81", "#ffd60a", "#00e5ff", "#7Cff4d"]

export const DURATION = 3.0; // seconds, keep in sync with the config
export const STAGGER = 0.1; // seconds of lag between adjacent letters

export const DEFAULT_COLORS = ["#ffc31f", "#cb0909", "#0ae93e", "#1e98f6"]
export const MAX_PARTICLES = 360

export const range = (from: number, to: number) => Array.from({length: Math.max(to - from + 1, 0)}, (_, i) => from + i)

export const HAND_SIZE = 5
export const BUILDING_PILE_COUNT = 4
export const DISCARD_PILE_COUNT = 4
export const MIN_PLAYERS = 2

// Card size multipliers by number of opponents. Tune these to taste.
export const PILE_SIZE: Record<number, { stock: number; discard: number }> = {
    1: { stock: 1.2, discard: 1.2 },
    2: { stock: 1, discard: 0.9 },
    3: { stock: 0.85, discard: 0.7 },
}