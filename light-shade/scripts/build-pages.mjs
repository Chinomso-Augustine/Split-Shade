import { copyFileSync, cpSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const project = new URL('../', import.meta.url)
const repository = new URL('../../', import.meta.url)
const output = new URL('dist-pages/', project)
const outputAssets = new URL('pages-assets/', output)
const publishedAssets = new URL('pages-assets/', repository)

await build({
  root: fileURLToPath(project),
  base: '/Split-Shade/',
  build: { outDir: 'dist-pages', assetsDir: 'pages-assets' },
})

cpSync(outputAssets, publishedAssets, { recursive: true })

for (const page of ['index.html', 'mission/index.html', 'about/index.html']) {
  const destination = new URL(page, repository)
  mkdirSync(new URL('.', destination), { recursive: true })
  copyFileSync(new URL(page, output), destination)
}

const currentAssets = new Set(readdirSync(outputAssets))
for (const asset of readdirSync(publishedAssets, { withFileTypes: true })) {
  if (asset.isFile() && !currentAssets.has(asset.name)) {
    unlinkSync(new URL(encodeURIComponent(asset.name), publishedAssets))
  }
}
