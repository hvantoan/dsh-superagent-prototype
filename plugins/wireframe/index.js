// Host half of the wireframe bundle: serves the editor and skill files read-only.
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

export const inject = ['webServer']

const ROUTE = '/wireframe'
const ROOT = fileURLToPath(new URL('.', import.meta.url))
const ALLOWED = new Set(['editor', 'skill'])
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
}

function notFound() {
  return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } })
}

export function apply(ctx) {
  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: ROUTE,
    auth: 'required',
    resource: async (request, peer) => {
      if (peer?.principal?.kind !== 'owner') return new Response('Forbidden', { status: 403 })
      const pathname = new URL(request.url).pathname
      let rel
      try {
        rel = decodeURIComponent(pathname.slice(ROUTE.length)).replace(/^\/+/, '')
      } catch {
        return notFound()
      }
      const [dir] = rel.split('/')
      if (!ALLOWED.has(dir)) return notFound()
      const file = resolve(ROOT, rel)
      if (!file.startsWith(resolve(ROOT, dir) + sep)) return notFound()
      try {
        const data = await readFile(file)
        return new Response(data, {
          status: 200,
          headers: {
            'content-type': MIME[extname(file)] || 'application/octet-stream',
            'cache-control': 'no-store',
          },
        })
      } catch (error) {
        return error?.code === 'ENOENT' || error?.code === 'EISDIR' ? notFound() : new Response('Read failed', { status: 500 })
      }
    },
  }), 'wireframe: static route')
}
