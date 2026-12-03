import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import { renderSiteMetadata } from './scripts/site-metadata.js'
import { arxivDevPlugin } from './scripts/arxiv-dev.js'
import { optimizeImagesPlugin } from './scripts/optimize-images.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), arxivDevPlugin(), optimizeImagesPlugin(), {
    name: 'site-metadata',
    transformIndexHtml(html) {
      const site = JSON.parse(fs.readFileSync(new URL('./config/site.json', import.meta.url), 'utf8'))
      return renderSiteMetadata(html, site)
    },
  }],
  server:{
    host: '0.0.0.0',
  },
  base: './'
})
