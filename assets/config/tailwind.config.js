/**
 * AN NHA Dental Studio — Tailwind CSS Configuration
 * Tương thích đồng thời Tailwind CSS Play CDN (dự án tĩnh)
 * và có thể copy trực tiếp sang tailwind.config.js của Next.js / React.
 * @type {import('tailwindcss').Config}
 */
globalThis.tailwind = globalThis.tailwind || {};

const anNhaTailwindConfig = {
  darkMode: 'class',
  content: [
    './*.html',
    './assets/js/**/*.js',
    './assets/data/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        // Brand Core Tokens
        'brand-teal': '#14919B',
        'champagne-gold': '#C8A97E',
        'champagne-gold-soft': '#F7F1E8',
        'surface-mint': '#EFF6F6',
        'surface-card': '#FFFFFF',
        'outline-subtle': '#DCE4E7',
        'success': '#0F766E',
        'on-success': '#FFFFFF',

        // Semantic Light Theme Tokens
        'light-primary': '#0F4C5C',
        'light-on-primary': '#FFFFFF',
        'light-primary-container': '#E0F2F1',
        'light-on-primary-container': '#0B252C',
        'light-secondary': '#006971',
        'light-on-secondary': '#FFFFFF',
        'light-secondary-container': '#EFF6F6',
        'light-on-secondary-container': '#0B252C',
        'light-background': '#F8FAFC',
        'light-on-background': '#0B252C',
        'light-surface': '#F8FAFC',
        'light-surface-container-low': '#EFF6F6',
        'light-surface-container': '#FFFFFF',
        'light-surface-container-high': '#E6EFEF',
        'light-on-surface': '#0B252C',
        'light-on-surface-variant': '#475569',
        'light-outline': '#CBD5E1',
        'light-outline-variant': '#E2E8F0',
      },
      borderRadius: {
        'sm': '8px',
        'DEFAULT': '12px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section-md': '64px',
        'section-lg': '96px',
        'page-margin': '32px',
      },
      fontFamily: {
        'display': ['"Plus Jakarta Sans"', 'sans-serif'],
        'headline': ['"Plus Jakarta Sans"', 'sans-serif'],
        'title': ['"Plus Jakarta Sans"', 'sans-serif'],
        'body': ['"Be Vietnam Pro"', 'sans-serif'],
        'label': ['"Be Vietnam Pro"', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['52px', { lineHeight: '62px', letterSpacing: '-0.8px', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.4px', fontWeight: '700' }],
        'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg-mobile': ['26px', { lineHeight: '34px', letterSpacing: '-0.3px', fontWeight: '700' }],
        'headline-md': ['28px', { lineHeight: '36px', letterSpacing: '-0.3px', fontWeight: '600' }],
        'headline-sm': ['22px', { lineHeight: '30px', letterSpacing: '-0.2px', fontWeight: '600' }],
        'title-lg': ['18px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['17px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['13px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '600' }],
        'label-md': ['13px', { lineHeight: '18px', letterSpacing: '0.1px', fontWeight: '500' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '250ms',
        'surface-exit': '150ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
        'surface-exit': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
};

globalThis.tailwind.config = anNhaTailwindConfig;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = anNhaTailwindConfig;
}
