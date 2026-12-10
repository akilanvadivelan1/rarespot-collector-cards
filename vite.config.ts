import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH is set when deploying to GitHub Pages (e.g. /rarespot-collector-cards/)
export default defineConfig({ base: process.env.BASE_PATH ?? '/', plugins: [react()] })
