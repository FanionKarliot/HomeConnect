// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default { 
  // CRITIQUE : Scanner TOUS les fichiers React
  content: [
    "./index.html", 
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {
      colors: {
        // Mappage de vos variables CSS (elles sont définies dans votre Color.css)
        'primary': 'var(--color-brand-primary)',
        'primary-hover': 'var(--color-brand-primary-hover)',
        'primary-light': 'var(--color-brand-primary-light)',
        'secondary': 'var(--color-brand-secondary)',
        'accent': 'var(--color-accent)',
        'bg-primary': 'var(--color-bg-primary)',
        'bg-secondary': 'var(--color-bg-secondary)',
        'bg-tertiary': 'var(--color-bg-tertiary)',
        'text-primary': 'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        'text-light': 'var(--color-text-light)', 
        'border': 'var(--color-border)', 
      },
      fontFamily: {
        // Mappage de vos polices (elles sont définies dans votre FontFamily.css)
        'heading': ['Playfair Display', 'serif'], 
        'body': ['Roboto', 'sans-serif'], 
      },
    },
  },
  plugins: [],
};