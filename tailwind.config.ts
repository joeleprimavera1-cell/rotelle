import type { Config } from "tailwindcss";

const config: Config = {
	darkMode: "class",
	content: [
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: 'hsl(var(--primary))',
				primaryForeground: 'hsl(var(--primary-foreground))',
				secondary: 'hsl(var(--secondary))',
				secondaryForeground: 'hsl(var(--secondary-foreground))',
				muted: 'hsl(var(--muted))',
				mutedForeground: 'hsl(var(--muted-foreground))',
				accent: 'hsl(var(--accent))',
				accentForeground: 'hsl(var(--accent-foreground))',
				destructive: 'hsl(var(--destructive))',
				destructiveForeground: 'hsl(var(--destructive-foreground))',
				popover: 'hsl(var(--popover))',
				popoverForeground: 'hsl(var(--popover-foreground))',
				card: 'hsl(var(--card))',
				cardForeground: 'hsl(var(--card-foreground))',
				brand: {
					50: '#f0fdfa',
					100: '#ccfbf1',
					200: '#99f6e4',
					300: '#5eead4',
					400: '#2dd4bf',
					500: '#14b8a6',
					600: '#0d9488',
					700: '#0f766e',
					800: '#115e59',
					900: '#134e4a',
					950: '#042f2e',
				},
				slate: {
					50: '#f8fafc',
					100: '#f1f5f9',
					200: '#e2e8f0',
					300: '#cbd5e1',
					400: '#94a3b8',
					500: '#64748b',
					600: '#475569',
					700: '#334155',
					800: '#1e293b',
					900: '#0f172a',
				},
				gray: {
					50: '#f9fafb',
					100: '#f3f4f6',
					200: '#e5e7eb',
					300: '#d1d5db',
					400: '#9ca3af',
					500: '#6b7280',
					600: '#4b5563',
					700: '#374151',
					800: '#1f2937',
					900: '#111827',
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			fontFamily: {
				sans: [
					'Inter',
					'sans-serif'
				]
			}
		}
	},
	plugins: [],
};

export default config;
