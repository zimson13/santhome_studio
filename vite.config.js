import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import pkg from './package.json' with { type: 'json' }

// Podgląd produkcyjny używa tych samych nagłówków co Apache.
const apache = readFileSync(new URL('./public/.htaccess', import.meta.url), 'utf8')
const headers = Object.fromEntries(
  Array.from(apache.matchAll(/^\s*Header always set ([\w-]+) "([^"]+)"/gm), ([, name, value]) => [name, value]),
)

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'github' ? new URL(pkg.homepage).pathname : '/',
  build: { outDir: mode === 'github' ? 'dist-pages' : 'dist' },
  server: {
    watch: { usePolling: true },
  },
  preview: { port: 5173, strictPort: true, headers },
}))
