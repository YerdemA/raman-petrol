import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// drei'nin bir alt paketi eski bir three sürümü getiriyor; tek kopya kullanılsın
export default defineConfig({ plugins: [react(), tailwindcss()], resolve: { dedupe: ['three'] } })
