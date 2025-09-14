import React from 'react'
import {
	AlarmClock,
	Apple,
	Bug,
	Cake,
	Camera,
	Car,
	Dog,
	Dumbbell,
	Gamepad2,
	Heart,
	Leaf,
	Moon,
	Music2,
	Pizza,
	Rocket,
	Smile,
	Star,
	Sun,
	Umbrella,
} from 'lucide-react'

export type IconPackKey = 'classic' | 'nature' | 'fun'

export type IconDef = {
	name: string
	Component: React.ComponentType<{ size?: number; color?: string }>
}

export const iconPacks: Record<IconPackKey, IconDef[]> = {
	classic: [
		{ name: 'AlarmClock', Component: AlarmClock },
		{ name: 'Apple', Component: Apple },
		{ name: 'Bug', Component: Bug },
		{ name: 'Camera', Component: Camera },
		{ name: 'Car', Component: Car },
		{ name: 'Gamepad2', Component: Gamepad2 },
		{ name: 'Heart', Component: Heart },
		{ name: 'Moon', Component: Moon },
		{ name: 'Music2', Component: Music2 },
		{ name: 'Pizza', Component: Pizza },
		{ name: 'Rocket', Component: Rocket },
		{ name: 'Smile', Component: Smile },
		{ name: 'Star', Component: Star },
		{ name: 'Sun', Component: Sun },
		{ name: 'Umbrella', Component: Umbrella },
		{ name: 'Cake', Component: Cake },
		{ name: 'Dog', Component: Dog },
		{ name: 'Leaf', Component: Leaf },
	],
	/** slightly different mood */
	nature: [
		{ name: 'Leaf', Component: Leaf },
		{ name: 'Sun', Component: Sun },
		{ name: 'Moon', Component: Moon },
		{ name: 'Umbrella', Component: Umbrella },
		{ name: 'Apple', Component: Apple },
		{ name: 'Bug', Component: Bug },
		{ name: 'Heart', Component: Heart },
		{ name: 'Star', Component: Star },
		{ name: 'Smile', Component: Smile },
		{ name: 'Camera', Component: Camera },
		{ name: 'Gamepad2', Component: Gamepad2 },
		{ name: 'Music2', Component: Music2 },
		{ name: 'Pizza', Component: Pizza },
		{ name: 'Rocket', Component: Rocket },
		{ name: 'Cake', Component: Cake },
		{ name: 'Car', Component: Car },
		{ name: 'Dog', Component: Dog },
	],
	fun: [
		{ name: 'Smile', Component: Smile },
		{ name: 'Star', Component: Star },
		{ name: 'Heart', Component: Heart },
		{ name: 'Gamepad2', Component: Gamepad2 },
		{ name: 'Pizza', Component: Pizza },
		{ name: 'Rocket', Component: Rocket },
		{ name: 'Music2', Component: Music2 },
		{ name: 'Camera', Component: Camera },
		{ name: 'Bug', Component: Bug },
		{ name: 'Cake', Component: Cake },
		{ name: 'Apple', Component: Apple },
		{ name: 'Car', Component: Car },
		{ name: 'Dog', Component: Dog },
		{ name: 'Leaf', Component: Leaf },
		{ name: 'Sun', Component: Sun },
		{ name: 'Moon', Component: Moon },
		{ name: 'Umbrella', Component: Umbrella },
	],
}

export const IconPackSelector: React.FC<{
	value: IconPackKey
	onChange: (next: IconPackKey) => void
}> = ({ value, onChange }) => {
	return (
		<label className="field">
			<span>Icon Pack</span>
			<select value={value} onChange={(e) => onChange(e.target.value as IconPackKey)}>
				{(Object.keys(iconPacks) as IconPackKey[]).map((k) => (
					<option key={k} value={k}>
						{k}
					</option>
				))}
			</select>
		</label>
	)
}


