#!/usr/bin/env node
// Wireframe CLI: JSON spec -> self-contained static HTML preview.
// Usage: node render.mjs <wireframe.json> [out.html]
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { renderWireframe, SpecError } from './core.mjs'

export { renderWireframe } from './core.mjs'

async function main() {
  const [input, output] = process.argv.slice(2)
  if (!input || input === '-h' || input === '--help') {
    console.error('Usage: node render.mjs <wireframe.json> [out.html]')
    process.exit(input ? 0 : 1)
  }
  const inPath = resolve(input)
  const outPath = resolve(output || inPath.replace(/\.json$/i, '') + '.html')
  const spec = JSON.parse(await readFile(inPath, 'utf8'))
  const html = renderWireframe(spec)
  await mkdir(dirname(outPath), { recursive: true })
  await writeFile(outPath, html)
  console.log(outPath)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error instanceof SpecError || error instanceof SyntaxError ? error.message : (error.stack || String(error)))
    process.exit(1)
  })
}
