import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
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