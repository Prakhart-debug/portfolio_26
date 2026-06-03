import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ThemeContext = createContext(null)
const STORAGE_KEY = 'portfolio-theme'

const getInitialTheme = () => {
	if (typeof window === 'undefined') return 'dark'

	const storedTheme = window.localStorage.getItem(STORAGE_KEY)
	if (storedTheme === 'light' || storedTheme === 'dark') return storedTheme

	return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export const ThemeProvider = ({ children }) => {
	const [theme, setTheme] = useState(getInitialTheme)

	useEffect(() => {
		const root = document.documentElement
		root.dataset.theme = theme
		root.style.colorScheme = theme
		document.body.dataset.theme = theme
		window.localStorage.setItem(STORAGE_KEY, theme)
	}, [theme])

	const value = useMemo(
		() => ({
			theme,
			isDark: theme === 'dark',
			isLight: theme === 'light',
			setTheme,
			toggleTheme: () =>
				setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark')),
		}),
		[theme]
	)

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => {
	const context = useContext(ThemeContext)

	if (!context) {
		throw new Error('useTheme must be used within a ThemeProvider')
	}

	return context
}
