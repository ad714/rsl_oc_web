import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
    ],
    server: {
        port: 5174,
        host: true,
        allowedHosts: ['ernie-worked-fitfully.ngrok-free.dev'],
        watch: {
            usePolling: true,
            interval: 100
        },
        hmr: true
    }
})
