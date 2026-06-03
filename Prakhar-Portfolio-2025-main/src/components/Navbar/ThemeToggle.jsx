import React from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext'

const SunIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
		<path
			d="M12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-14v2m0 16v-2m9-7h-2M5 12H3m15.36 6.36-1.42-1.42M7.06 7.06 5.64 5.64m12.72 0-1.42 1.42M7.06 16.94l-1.42 1.42"
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth="1.8"
		/>
	</svg>
)

const MoonIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
		<path
			d="M20 14.5A8.5 8.5 0 0 1 9.5 4a7.5 7.5 0 1 0 10.5 10.5Z"
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth="1.8"
		/>
	</svg>
)

const ThemeToggle = () => {
	const { theme, toggleTheme } = useTheme()
	const isLight = theme === 'light'

	return (
		<motion.button
			type="button"
			onClick={toggleTheme}
			className="flex h-10 w-10 items-center justify-center rounded-full border border-themeborder bg-skin-panel text-skin-base shadow-sm transition hover:border-bordermain hover:text-skin-accent"
			whileTap={{ scale: 0.92 }}
			aria-label={`Switch to ${isLight ? 'dark' : 'light'} mode`}
			title={`Switch to ${isLight ? 'dark' : 'light'} mode`}
		>
			{isLight ? <MoonIcon /> : <SunIcon />}
		</motion.button>
	)
}

export default ThemeToggle
