/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: 'hsl(160 70% 45%)',
        primary: 'hsl(210 80% 50%)',
        surface: 'hsl(0 0% 100%)',
        background: 'hsl(215 20% 95%)',
        'text-primary': 'hsl(210 20% 15%)',
        'text-secondary': 'hsl(210 10% 40%)',
        border: 'hsl(214.3 31.8% 91.4%)',
        input: 'hsl(214.3 31.8% 91.4%)',
        ring: 'hsl(221.2 83.2% 53.3%)',
        card: 'hsl(0 0% 100%)',
        'card-foreground': 'hsl(222.2 84% 4.9%)',
        popover: 'hsl(0 0% 100%)',
        'popover-foreground': 'hsl(222.2 84% 4.9%)',
        muted: 'hsl(210 40% 98%)',
        'muted-foreground': 'hsl(215.4 16.3% 46.9%)',
        destructive: 'hsl(0 84.2% 60.2%)',
        'destructive-foreground': 'hsl(210 40% 98%)',
      },
      borderRadius: {
        lg: '16px',
        md: '10px',
        sm: '6px',
        xl: '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 20%, 15%, 0.1)',
        'modal': '0 16px 32px hsla(210, 20%, 15%, 0.15)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.25, 0.80, 0.25, 1.00)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.25, 0.80, 0.25, 1.00)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}