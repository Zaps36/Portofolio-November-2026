/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        display: ['Anton', 'Impact', '"Arial Narrow"', 'sans-serif'],
      },
      colors: {
        // Room-aware billboard colors, driven by CSS variables set in App.jsx.
        stage: 'rgb(var(--stage) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        panel: 'rgb(var(--panel) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        pop: 'rgb(var(--pop) / <alpha-value>)',
        mega: 'rgb(var(--mega) / <alpha-value>)',
      },
    },
  },
  plugins: [],
};
