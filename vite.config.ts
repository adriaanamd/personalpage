import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: '::',
    port: 8080,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [tanstackStart(), react()],
})
