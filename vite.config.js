import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
// Build = one self-contained dist/index.html that opens with a double click.
export default defineConfig({ base: './', plugins: [react(), viteSingleFile()] })
