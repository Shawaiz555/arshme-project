/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#ffffff',
        bg: '#f4efe7',
        text: {
          DEFAULT: '#1a1a1a',
          mid: '#555555',
          muted: '#888888',
          light: '#bbbbbb',
        },
        border: {
          DEFAULT: '#e5e5e5',
          light: '#f0f0f0',
        },
        surface: {
          DEFAULT: '#f8f7f5',
          warm: '#f4f1ee',
        },
        sale: '#c41e3a',
        announcement: '#1a1a1a',
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Jost"', 'sans-serif'],
        sans: ['"Jost"', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.8125rem', { lineHeight: '1.25rem' }],
        base: ['0.9375rem', { lineHeight: '1.5rem' }],
        md: ['1.125rem', { lineHeight: '1.75rem' }],
        lg: ['1.25rem', { lineHeight: '1.75rem' }],
        xl: ['1.5rem', { lineHeight: '2rem' }],
        '2xl': ['2rem', { lineHeight: '2.25rem' }],
        '3xl': ['2.75rem', { lineHeight: '3rem' }],
        '4xl': ['3.5rem', { lineHeight: '3.75rem' }],
        '5xl': ['4.5rem', { lineHeight: '1' }],
        '6xl': ['6rem', { lineHeight: '1' }],
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semi: '600',
        bold: '700',
      },
      letterSpacing: {
        tight: '-0.02em',
        normal: '0',
        wide: '0.08em',
        wider: '0.15em',
        widest: '0.22em',
      },
      lineHeight: {
        tight: '1.1',
        snug: '1.3',
        normal: '1.5',
        relaxed: '1.7',
      },
      spacing: {
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '8': '2rem',
        '10': '2.5rem',
        '12': '3rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
        '32': '8rem',
      },
      maxWidth: {
        site: '1440px',
        'product': '1200px',
      },
      borderRadius: {
        sm: '2px',
        md: '4px',
      },
      boxShadow: {
        sm: '0 1px 4px rgba(0,0,0,0.06)',
        md: '0 4px 20px rgba(0,0,0,0.08)',
        lg: '0 8px 40px rgba(0,0,0,0.12)',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.4,0,0.2,1)',
        'brand-out': 'cubic-bezier(0,0,0.2,1)',
      },
      transitionDuration: {
        fast: '150ms',
        base: '250ms',
        slow: '400ms',
      },
      zIndex: {
        base: '1',
        dropdown: '100',
        sticky: '200',
        nav: '900',
        modal: '1000',
        toast: '1100',
        menu: '9998',
        drawer: '9999',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        slideInLeft: {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        contentFadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        msgIn: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 250ms ease forwards',
        slideDown: 'slideDown 300ms ease forwards',
        slideInRight: 'slideInRight 320ms cubic-bezier(0.4,0,0.2,1) forwards',
        slideInLeft: 'slideInLeft 320ms cubic-bezier(0.4,0,0.2,1) forwards',
        scaleIn: 'scaleIn 300ms ease forwards',
        contentFadeUp: 'contentFadeUp 700ms 200ms ease forwards',
        msgIn: 'msgIn 600ms ease forwards',
      },
      height: {
        'announcement': '70px',
        'navbar': '95px',
        'hero': '100vh',
      },
      minHeight: {
        'hero': '600px',
      },
      maxHeight: {
        'hero': '1000px',
      },
    },
  },
  plugins: [],
};
