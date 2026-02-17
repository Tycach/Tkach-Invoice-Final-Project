import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(var(--primary))',
        'primary-light': 'hsl(var(--primary-light))',
        'background-light': 'hsl(var(--background-light))',
        'background-dark': 'hsl(var(--background-dark))',
        'surface-light': 'hsl(var(--surface-light))',
        surface: 'hsl(var(--surface))',
        'border-color': 'hsl(var(--border-color))',
        'border-color-light': 'hsl(var(--border-color-light))',
        'text-light': 'hsl(var(--text-light))',
        'text-dark': 'hsl(var(--text-dark))',
        'text-muted-light': 'hsl(var(--text-muted-light))',
        'text-muted-dark': 'hsl(var(--text-muted-dark))',
        accent: 'hsl(var(--accent))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
        md: 'calc(0.25rem - 2px)',
        sm: 'calc(0.25rem - 4px)',
      },
      boxShadow: {
        glow: '0 0 15px 0 rgba(0, 246, 255, 0.3)',
        'glow-light': '0 4px 15px 0 rgba(0, 123, 255, 0.2)',
        'glow-accent': '0 0 15px 0 rgba(255, 0, 229, 0.3)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
