import React, { useMemo, useState } from 'react'
import { IconPackSelector, iconPacks, type IconPackKey } from './IconPackSelector'
import { GameBoard } from './GameBoard'
import '../style.css'

export const App: React.FC = () => {
	const [pack, setPack] = useState<IconPackKey>('classic')
	const [rows, setRows] = useState<number>(8)
	const [cols, setCols] = useState<number>(12)

	const key = useMemo(() => `${pack}-${rows}x${cols}`, [pack, rows, cols])

	return (
		<div className="app crt">
			<header className="topbar">
				<h1 className="title">Retro Link-Link</h1>
				<div className="controls">
					<IconPackSelector value={pack} onChange={setPack} />
					<label className="field">
						<span>Rows</span>
						<input
							type="number"
							min={6}
							max={12}
							value={rows}
							onChange={(e) => setRows(Number(e.target.value) || 8)}
						/>
					</label>
					<label className="field">
						<span>Cols</span>
						<input
							type="number"
							min={8}
							max={16}
							value={cols}
							onChange={(e) => setCols(Number(e.target.value) || 12)}
						/>
					</label>
				</div>
			</header>
			<main>
				<GameBoard key={key} rows={rows} cols={cols} pack={pack} />
			</main>
			<footer className="footer">Made with lucide-react</footer>
		</div>
	)
}


