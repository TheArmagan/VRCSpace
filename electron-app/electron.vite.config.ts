import { resolve } from 'node:path'
import { defineConfig } from 'electron-vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  main: {},
  preload: {},
  renderer: {
    resolve: {
      alias: {
        $lib: resolve(__dirname, 'src/renderer/src/lib'),
        '@': resolve(__dirname, 'src/renderer/src')
      }
    },
    plugins: [tailwindcss(), svelte()]
  }
})
