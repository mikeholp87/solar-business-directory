// tailwind.config.ts → theme.extend
// The Renewable Directory design tokens
import type { Config } from 'tailwindcss';

export const themeExtend: Config['theme'] = {
  extend: {
    colors: {
      brand: {
        green: '#00A651',
        'green-hover': '#008F46',
        'green-soft': '#E6F7EE',
        navy: '#102A43',
        'navy-hover': '#1B3A5C',
      },
      surface: {
        DEFAULT: '#F5F7FA',
        alt: '#EEF2F5',
      },
      ink: {
        DEFAULT: '#102A43',
        muted: '#486581',
        subtle: '#829AB1',
        'on-navy': '#9FB3C8',
      },
      line: '#E3E8EF',
    },
    fontFamily: {
      sans: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
    },
    borderRadius: {
      card: '16px',
      btn: '10px',
    },
    boxShadow: {
      card: '0 2px 10px rgba(16,42,67,.05)',
      hero: '0 8px 24px rgba(16,42,67,.08)',
      'card-hover': '0 10px 24px rgba(0,166,81,.12)',
    },
    maxWidth: {
      container: '1120px',
    },
  },
};

// app/layout.tsx — font setup
// import { Montserrat } from 'next/font/google';
// const montserrat = Montserrat({
//   subsets: ['latin'],
//   weight: ['400','500','600','700','800'],
//   variable: '--font-montserrat',
// });
// <html className={montserrat.variable}> ... </html>
