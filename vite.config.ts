import react from '@vitejs/plugin-react'
import { dialkit } from 'dialkit/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // dialkit() enables "Save changes" in the panel during `npm run dev`
  plugins: [react(), dialkit()],
})
