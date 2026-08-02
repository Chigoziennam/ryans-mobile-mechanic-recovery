/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /**
         * MIDNIGHT-BEACON, DARK.  ·  Ryan's Mobile Mechanic & Recovery
         *
         * A 24-hour mobile mechanic AND recovery service — so the palette is a deep
         * MIDNIGHT NAVY-BLACK (the roadside at night), lit by a single warm AMBER
         * RECOVERY-BEACON accent (the rotating amber light on a recovery truck).
         * A cool STEEL-BLUE nods to Ryan's own round "Mobile Mechanic" logo badge;
         * a hotter orange is the dashboard-warning colour for the MOT/service
         * countdown; a signal red is reserved for genuine emergencies only. This is
         * deliberately NOTHING like the electric-blue Cheetham-Hill build NOR the
         * hi-vis-yellow M24 build — a different business, a different brand.
         *
         * The token NAMES are shared with the wider REACHLY component kit so the
         * component classes never change between clients; only the values are this
         * business's. Because the whole site is dark, the ramps are inverted:
         *   • `shell`  — midnight navy-black page backgrounds (low number = deepest)
         *   • `plum`   — the text/ink ramp, INVERTED (900 = brightest, 300 = dim)
         *   • `rose`   — the amber recovery-beacon accent (low = dark fill, high = bright)
         *   • `champagne` — hotter orange (the warning-light / countdown colour)
         *   • `coral`  — signal red (emergency only)
         *   • `lilac`  — cool steel-blue (hairlines, tech/diagnostic accents)
         */
        shell: {
          50: '#05070d',
          100: '#080b14',
          200: '#0e1320',
          300: '#161d30',
        },
        /** INK — inverted so a bigger number is a brighter (more prominent) tone. */
        plum: {
          900: '#f5f7fb',
          800: '#e4e8f1',
          700: '#c7cede',
          600: '#98a1b8',
          500: '#8892a8',
          400: '#5b657e',
          300: '#414b63',
        },
        /** Amber recovery-beacon — the one hot accent. Low numbers are deep amber
         *  fills on navy; high numbers are the bright rotating-beacon amber-gold. */
        rose: {
          50: '#241700',
          100: '#33210a',
          200: '#4d3510',
          300: '#7a5615',
          400: '#ffbb3d',
          500: '#ffa51e',
          600: '#f08a0a',
          700: '#c06f08',
        },
        /** Cool steel-blue — hairlines, secondary chips, diagnostic accents. */
        lilac: {
          200: '#141b2b',
          300: '#243248',
          400: '#6b7f9f',
          500: '#9db2d1',
        },
        /** Signal red — genuine emergencies only. Used sparingly. */
        coral: {
          300: '#3a1512',
          400: '#ff5a4d',
          500: '#e5372a',
        },
        wine: {
          500: '#c62828',
          600: '#9e1f1f',
        },
        /** Hot orange — the warning-light colour. MOT due, service due, countdown. */
        champagne: {
          200: '#3a2210',
          300: '#fb9a3c',
          400: '#f97316',
          500: '#ea6607',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      opacity: {
        6: '0.06',
        8: '0.08',
        12: '0.12',
        15: '0.15',
        65: '0.65',
        70: '0.7',
        85: '0.85',
        97: '0.97',
      },
      boxShadow: {
        petal: '0 24px 60px -30px rgba(255, 165, 30, 0.5)',
        lift: '0 30px 70px -32px rgba(0, 0, 0, 0.85)',
        gold: '0 20px 50px -26px rgba(249, 115, 22, 0.5)',
        inset: 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        /** Kept under the old key so App.tsx's page wash never needs to change. */
        'petal-mesh':
          'radial-gradient(at 12% 6%, rgba(255,165,30,0.15) 0px, transparent 46%), radial-gradient(at 88% 2%, rgba(107,127,159,0.12) 0px, transparent 42%), radial-gradient(at 74% 96%, rgba(249,115,22,0.08) 0px, transparent 52%)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-9px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '100%': { transform: 'scale(1.75)', opacity: '0' },
        },
        /** The chrome gloss that sweeps the logo tile. */
        glint: {
          '0%,72%': { transform: 'translateX(-160%) skewX(-18deg)' },
          '100%': { transform: 'translateX(260%) skewX(-18deg)' },
        },
        /** A diagnostic scan-line — used behind the hero + reminder tool. */
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 3.5s linear infinite',
        float: 'float 7s ease-in-out infinite',
        pulseRing: 'pulseRing 2.2s ease-out infinite',
        glint: 'glint 4.5s ease-in-out infinite',
        scan: 'scan 4s linear infinite',
      },
    },
  },
  plugins: [],
}
