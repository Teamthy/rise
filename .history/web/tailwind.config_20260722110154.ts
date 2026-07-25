import type { Config } from 'tailwindcss';

export default {
    content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
    theme: {
        extend: {
            colors: {
                brand: {
                    yellow: '#F8D613',
                    navy: '#111835',
                    blue: '#0248C1',
                    offwhite: '#FBFCFC',
                },
            },
        },
    },
    plugins: [],
} satisfies Config;
