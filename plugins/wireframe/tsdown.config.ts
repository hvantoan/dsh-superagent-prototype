import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { defineConfig } from 'tsdown'

const require = createRequire(import.meta.url)

const raw = {
  name: 'raw',
  resolveId(source: string, importer?: string) {
    if (!source.endsWith('?raw')) return undefined
    const spec = source.slice(0, -4)
    if (spec.startsWith('.') && importer) {
      return `${resolve(dirname(importer), spec)}?raw`
    }
    try {
      const resolved = require.resolve(spec, importer ? { paths: [dirname(importer), process.cwd()] } : undefined)
      return `${resolved}?raw`
    } catch {
      return importer ? resolve(dirname(importer), source) : undefined
    }
  },
  load(id: string) {
    if (!id.endsWith('?raw')) return undefined
    return {
      code: `export default ${JSON.stringify(readFileSync(id.slice(0, -4), 'utf8'))}`,
      moduleType: 'js' as const,
    }
  },
}

export default defineConfig({
  entry: { client: 'src/client/index.jsx' },
  outDir: '.',
  format: 'cjs',
  platform: 'browser',
  target: 'es2024',
  dts: false,
  clean: false,
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  plugins: [raw],
  deps: {
    neverBundle: [
      'react',
      'react/jsx-runtime',
      'react-dom',
      'react-dom/client',
      '@deepseek-ai/dsh-client-ui-primitives/client',
    ],
  },
  outputOptions: {
    entryFileNames: 'client.js',
    banner: 'window.__ModuleLoader__.load({ id: "vt-wireframe", factory: (require) => {',
    footer: 'return module.exports; } });',
    intro: 'var module = { exports: {} }; var exports = module.exports;',
  },
})
