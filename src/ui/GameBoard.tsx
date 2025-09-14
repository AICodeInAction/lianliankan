import React, { useCallback, useEffect, useMemo, useState } from 'react'
import type { IconPackKey } from './IconPackSelector'
import { iconPacks } from './IconPackSelector'

type Point = { r: number; c: number }

type Cell = {
	iconIndex: number | null
	cleared: boolean
}

function generateGrid(rows: number, cols: number, icons: number): Cell[][] {
	const total = rows * cols
	const even = total - (total % 2)
	const picks: number[] = []
	for (let i = 0; i < even / 2; i++) {
		picks.push(i % icons)
		picks.push(i % icons)
	}
	// shuffle
	for (let i = picks.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[picks[i], picks[j]] = [picks[j], picks[i]]
	}
	const grid: Cell[][] = []
	let k = 0
	for (let r = 0; r < rows; r++) {
		const row: Cell[] = []
		for (let c = 0; c < cols; c++) {
			const iconIndex = k < picks.length ? picks[k++] : null
			row.push({ iconIndex, cleared: false })
		}
		grid.push(row)
	}
	return grid
}

function isEmpty(grid: Cell[][], p: Point): boolean {
	const cell = grid[p.r]?.[p.c]
	return !cell || cell.iconIndex === null || cell.cleared
}

function within(grid: Cell[][], p: Point): boolean {
	return p.r >= 0 && p.c >= 0 && p.r < grid.length && p.c < grid[0].length
}

// BFS with up to 2 turns (3 straight segments). Treat cleared or null as passable.
function canLink(grid: Cell[][], a: Point, b: Point): { ok: boolean; path?: Point[] } {
	if (a.r === b.r && a.c === b.c) return { ok: false }
	const start = a
	const target = b

	// directions: up, right, down, left
	const dirs: Point[] = [
		{ r: -1, c: 0 },
		{ r: 0, c: 1 },
		{ r: 1, c: 0 },
		{ r: 0, c: -1 },
	]

	// visited[r][c][dirIndex] = min turns to reach
	const rows = grid.length
	const cols = grid[0].length
	const visited = Array.from({ length: rows }, () =>
		Array.from({ length: cols }, () => Array(4).fill(Infinity))
	)

	const queue: Array<{ p: Point; dir: number; turns: number; path: Point[] }> = []

	for (let d = 0; d < 4; d++) {
		visited[start.r][start.c][d] = 0
		queue.push({ p: start, dir: d, turns: 0, path: [start] })
	}

	const passable = (p: Point): boolean => {
		if (!within(grid, p)) return false
		if (p.r === target.r && p.c === target.c) return true
		return isEmpty(grid, p)
	}

	while (queue.length) {
		const cur = queue.shift()!
		if (cur.p.r === target.r && cur.p.c === target.c) return { ok: true, path: cur.path }

		for (let nd = 0; nd < 4; nd++) {
			let turns = cur.turns + (nd === cur.dir ? 0 : 1)
			if (turns > 2) continue
			let np: Point = { r: cur.p.r + dirs[nd].r, c: cur.p.c + dirs[nd].c }
			let path = cur.path
			while (passable(np)) {
				if (visited[np.r][np.c][nd] > turns) {
					visited[np.r][np.c][nd] = turns
					const newPath = [...path, np]
					if (np.r === target.r && np.c === target.c) return { ok: true, path: newPath }
					queue.push({ p: np, dir: nd, turns, path: newPath })
				}
				np = { r: np.r + dirs[nd].r, c: np.c + dirs[nd].c }
			}
		}
	}
	return { ok: false }
}

export const GameBoard: React.FC<{ rows: number; cols: number; pack: IconPackKey }> = ({ rows, cols, pack }) => {
	const icons = iconPacks[pack]
	const [grid, setGrid] = useState<Cell[][]>(() => generateGrid(rows, cols, icons.length))
	const [selected, setSelected] = useState<Point | null>(null)
	const [lines, setLines] = useState<Point[] | null>(null)
	const [clearedCount, setClearedCount] = useState<number>(0)

	const handleClick = useCallback(
		(r: number, c: number) => {
			const cell = grid[r][c]
			if (cell.iconIndex === null || cell.cleared) return
			const cur: Point = { r, c }
			if (!selected) {
				setSelected(cur)
				setLines(null)
				return
			}
			if (selected.r === r && selected.c === c) {
				setSelected(null)
				setLines(null)
				return
			}
			const a = grid[selected.r][selected.c]
			if (a.iconIndex !== cell.iconIndex) {
				setSelected(cur)
				setLines(null)
				return
			}
			// try link
			const { ok, path } = canLink(
				grid.map((row) => row.map((c) => ({ ...c }))),
				selected,
				cur
			)
			if (ok && path) {
				setLines(path)
				setTimeout(() => {
					setGrid((prev) => {
						const next = prev.map((row) => row.map((c) => ({ ...c })))
						next[selected.r][selected.c].cleared = true
						next[cur.r][cur.c].cleared = true
						next[selected.r][selected.c].iconIndex = null
						next[cur.r][cur.c].iconIndex = null
						return next
					})
					setSelected(null)
					setClearedCount((x) => x + 2)
					setLines(null)
				}, 150)
			} else {
				setSelected(cur)
				setLines(null)
			}
		},
		[grid, selected]
	)

	const remaining = useMemo(() => rows * cols - clearedCount, [rows, cols, clearedCount])

	return (
		<div className="board-wrap">
			<div className="hud">
				<span>Pack: {pack}</span>
				<span>Remaining: {remaining}</span>
			</div>
			<div className="board" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
				{grid.map((row, r) =>
					row.map((cell, c) => {
						const key = `${r}-${c}`
						const isSel = selected && selected.r === r && selected.c === c
						const icon = cell.iconIndex != null ? icons[cell.iconIndex % icons.length] : null
						return (
							<button
								key={key}
								className={`tile ${cell.cleared ? 'cleared' : ''} ${isSel ? 'selected' : ''}`}
								onClick={() => handleClick(r, c)}
							>
								{icon ? <icon.Component size={24} /> : null}
							</button>
						)
					})
				)}
			</div>
			{/* optional path overlay could be drawn via canvas/SVG. For simplicity, skip now. */}
		</div>
	)
}


