import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
    compatibilityDate: '2026-08-16',
    modules: [
        '@pinia/nuxt',
    ],

    devtools: {
        enabled: true,
    },

    css: [
        '~/assets/css/main.css',
    ],

    vite: {
        plugins: [
            tailwindcss(),
        ],
    },
});