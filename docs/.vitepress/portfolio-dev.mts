import { isAbsolute, relative, sep } from 'node:path'
import type { Plugin } from 'vite'

const atlasPath = '/ai-career-atlas/atlas'
const publicOrigin = 'https://chaseac-cpu.github.io'

export function portfolioDev(): Plugin {
  return {
    name: 'portfolio-dev',
    apply: 'serve',
    configureServer(server) {
      const assets = server.config.publicDir
      let reload: ReturnType<typeof setTimeout> | undefined

      if (assets) {
        server.watcher.add(assets)
        const onAsset = (file: string) => {
          const local = relative(assets, file)
          if (!local || local === '..' || local.startsWith('..' + sep) || isAbsolute(local)) return
          // Editors sometimes write a temporary file before replacing the original.
          clearTimeout(reload)
          reload = setTimeout(() => server.ws.send({ type: 'full-reload', path: '*' }), 90)
        }
        for (const event of ['add', 'change', 'unlink'] as const) server.watcher.on(event, onAsset)
        server.watcher.once('close', () => clearTimeout(reload))
      }

      // Atlas is independently built. From the portfolio-only dev server, open the
      // published Atlas rather than letting the local portfolio router return a 404.
      server.middlewares.use((req, res, next) => {
        if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) return next()
        const { pathname, search } = new URL(req.url, 'http://localhost')
        if (pathname !== atlasPath && !pathname.startsWith(atlasPath + '/')) return next()
        res.statusCode = 302
        res.setHeader('Location', publicOrigin + (pathname === atlasPath ? atlasPath + '/' : pathname) + search)
        res.setHeader('Cache-Control', 'no-store')
        res.end()
      })
    }
  }
}
