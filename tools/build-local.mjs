// Bundle each page as a classic script so it works from file:// without a web server.
import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'
import react from '@vitejs/plugin-react'

for (const page of ['index', 'resume']) {
  const output = 'local-preview'
  await build({
    configFile: false,
    mode: 'offline',
    base: './',
    plugins: [react()],
    build: {
      outDir: output,
      emptyOutDir: page === 'index',
      copyPublicDir: page === 'index',
      modulePreload: false,
      rollupOptions: {
        input: page + '.html',
        output: { format: 'iife', inlineDynamicImports: true },
      },
    },
  })
  const file = output + '/' + page + '.html'
  const html = await readFile(file, 'utf8')
  await writeFile(file, html.replace('type="module"', 'defer').replaceAll(' crossorigin', ''))
}
